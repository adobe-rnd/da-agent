/**
 * @legacy Config-sheet skill loader.
 *
 * This module is the OLD path — it reads skill metadata and bodies from the
 * `skills` sheet in the site's DA config KV store.
 *
 * New code should use `./folder-loader.ts` instead, which reads from the
 * `.da/skills/<id>/skill.md` folder layout.  This file is kept as the legacy
 * fallback path and will be removed in PR-7 once telemetry confirms zero hits
 * for ≥7 days after PR-5 is stable.
 *
 * See `private-docs/skills-storage-redesign-plan.md` for the full sequence.
 */
import type { DAAdminClient } from '../da-admin/client.js';

export interface SkillSummary {
  id: string;
  /** Display text shown in the agent's system prompt (title or description). */
  title: string;
}

export interface SkillsIndex {
  skills: SkillSummary[];
  /** Where the index was loaded from. */
  source: 'site' | 'folder' | 'none';
}

const SKILLS_SHEET = 'skills';

type SkillRow = {
  key?: string;
  id?: string;
  content?: string;
  value?: string;
  body?: string;
  status?: string;
};

function skillRowStatus(row: SkillRow | undefined): 'draft' | 'approved' {
  if (!row) return 'approved';
  const s = String(row.status ?? '')
    .trim()
    .toLowerCase();
  if (s === 'draft') return 'draft';
  return 'approved';
}

function extractTitle(markdown: string): string {
  const lines = markdown.split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed) {
      const heading = trimmed.match(/^#+\s+(.+)/);
      if (heading) return heading[1];
      return trimmed;
    }
  }
  return '(untitled)';
}

function normalizeSkillId(skillId: string): string {
  return String(skillId || '')
    .trim()
    .replace(/\.md$/i, '');
}

function rowsFromConfig(cfg: Record<string, unknown> | null | undefined): SkillRow[] {
  if (!cfg || typeof cfg !== 'object') return [];
  const sheet = cfg[SKILLS_SHEET] as { data?: SkillRow[] } | undefined;
  return Array.isArray(sheet?.data) ? sheet!.data! : [];
}

/**
 * Load skill index from DA config KV (`skills` sheet: key + content columns).
 */
export async function loadSkillsIndex(
  client: DAAdminClient,
  org: string,
  site: string,
): Promise<SkillsIndex> {
  try {
    const cfg = await client.getSiteConfig(org, site);
    const rows = rowsFromConfig(cfg);
    const skills: SkillSummary[] = rows
      .map((row) => {
        const id = normalizeSkillId(String(row.key ?? row.id ?? ''));
        const raw = String(row.content ?? row.value ?? row.body ?? '');
        if (!id || !raw.trim()) return null;
        if (skillRowStatus(row) === 'draft') return null;
        return { id, title: extractTitle(raw) };
      })
      .filter((s): s is SkillSummary => s !== null);

    return { skills, source: skills.length > 0 ? 'site' : 'none' };
  } catch {
    return { skills: [], source: 'none' };
  }
}

/**
 * Load full markdown for one skill from the `skills` config sheet.
 */
export async function loadSkillContent(
  client: DAAdminClient,
  org: string,
  site: string,
  skillId: string,
): Promise<string | null> {
  const want = normalizeSkillId(skillId);
  try {
    const cfg = await client.getSiteConfig(org, site);
    const rows = rowsFromConfig(cfg);
    const row = rows.find((r) => normalizeSkillId(String(r.key ?? r.id ?? '')) === want);
    if (!row) return null;
    if (skillRowStatus(row) === 'draft') return null;
    const raw = String(row.content ?? row.value ?? row.body ?? '').trim();
    return raw || null;
  } catch {
    return null;
  }
}

const CONFIG_NOT_READABLE =
  "Could not read this site's config (it may still be propagating). Nothing was saved, to avoid overwriting it. " +
  'Try again in a minute; if the site has no config yet, create it in DA first.';
const CONFIG_SINGLE_SHEET =
  'This site config could not be read as a sheet. Nothing was saved, to avoid overwriting it.';

/**
 * True only for a real multi-sheet config holding at least one sheet. An empty
 * body (`request()` returns `{}` for an empty 200), a body without `:type`,
 * or one with no sheets can't be told apart from a bad read, and writing on
 * top of it would replace the whole config.
 */
function isWritableConfig(cfg: Record<string, unknown> | null | undefined): boolean {
  if (!cfg || typeof cfg !== 'object' || Array.isArray(cfg)) return false;
  if (cfg[':type'] !== 'multi-sheet') return false;
  return Object.keys(cfg).some((k) => {
    if (k.startsWith(':')) return false;
    const sheet = cfg[k] as { data?: unknown } | null;
    return !!sheet && typeof sheet === 'object' && Array.isArray(sheet.data);
  });
}

/**
 * DA's config editor saves a one-sheet config as a single sheet (`:type`:
 * 'sheet', `:sheetname`, data at the top level). Adding a sheet means turning
 * it into the multi-sheet shape DA itself writes for 2+ sheets. Returns null
 * when it isn't a recognizable single sheet.
 */
function singleToMultiSheet(cfg: Record<string, unknown>): Record<string, unknown> | null {
  const name = cfg[':sheetname'];
  if (typeof name !== 'string' || !name || name.startsWith(':') || !Array.isArray(cfg.data)) return null;
  const sheet = Object.fromEntries(Object.entries(cfg).filter(([k]) => !k.startsWith(':')));
  return {
    [name]: sheet,
    ':names': [name],
    ':version': cfg[':version'] ?? 3,
    ':type': 'multi-sheet',
    ...(cfg[':private'] ? { ':private': cfg[':private'] } : {}),
  };
}

/**
 * Create or update a skill row in the `skills` config sheet.
 */
export async function saveSkillContent(
  client: DAAdminClient,
  org: string,
  site: string,
  skillId: string,
  content: string,
  options?: { status?: 'draft' | 'approved' },
): Promise<{ success: boolean; error?: string }> {
  const id = normalizeSkillId(skillId);
  if (!id) {
    return { success: false, error: 'Missing skill id' };
  }

  try {
    // DA's POST /config replaces the whole site config and keeps no history.
    // Never build a write on a 404 (it can be a config that exists but hasn't
    // propagated yet) or on anything but an existing multi-sheet config:
    // doing so wiped every other sheet of the site config.
    let read: Record<string, unknown>;
    try {
      read = await client.getSiteConfig(org, site, { fresh: true });
    } catch (e: unknown) {
      const err = e as { status?: number };
      if (err?.status === 404) return { success: false, error: CONFIG_NOT_READABLE };
      throw e;
    }
    let base: Record<string, unknown> | null = read;
    if (read && typeof read === 'object' && read[':type'] === 'sheet') {
      base = singleToMultiSheet(read);
      if (!base) return { success: false, error: CONFIG_SINGLE_SHEET };
    }
    if (!isWritableConfig(base)) return { success: false, error: CONFIG_NOT_READABLE };
    const cfg: Record<string, unknown> = { ...base };

    if (!cfg[SKILLS_SHEET]) {
      cfg[SKILLS_SHEET] = { total: 0, limit: 1000, offset: 0, data: [] };
    }
    // List the sheet, or DA treats it as hidden (older writes never added it).
    if (Array.isArray(cfg[':names']) && !(cfg[':names'] as unknown[]).includes(SKILLS_SHEET)) {
      cfg[':names'] = [...(cfg[':names'] as unknown[]), SKILLS_SHEET];
    }
    const sheet = cfg[SKILLS_SHEET] as {
      total?: number;
      limit?: number;
      offset?: number;
      data: SkillRow[];
    };
    const data = [...(sheet.data || [])];
    const idx = data.findIndex((r) => normalizeSkillId(String(r.key ?? r.id ?? '')) === id);
    const prev = idx >= 0 ? data[idx] : undefined;
    const nextStatus =
      options?.status === 'draft' || options?.status === 'approved'
        ? options.status
        : skillRowStatus(prev);
    const row: SkillRow = { ...(prev || {}), key: id, content, status: nextStatus };
    if (idx >= 0) data[idx] = row;
    else data.push(row);
    cfg[SKILLS_SHEET] = {
      ...sheet,
      data,
      total: data.length,
    };

    await client.saveSiteConfig(org, site, cfg);
    return { success: true };
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : String(e);
    return { success: false, error: msg };
  }
}
