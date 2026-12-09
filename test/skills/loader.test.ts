import { describe, it, expect } from 'vitest';
import { loadSkillsIndex, loadSkillContent, saveSkillContent } from '../../src/skills/loader.js';
import type { DAAdminClient } from '../../src/da-admin/client.js';

function mockClient(opts: {
  configBySite?: Record<string, Record<string, unknown>>;
  saveError?: Error;
  saved?: Array<Record<string, unknown>>;
  readError?: Error;
  reads?: Array<{ fresh?: boolean }>;
}): DAAdminClient {
  return {
    getSiteConfig: async (_org: string, site: string, readOpts: { fresh?: boolean } = {}) => {
      opts.reads?.push(readOpts);
      if (opts.readError) throw opts.readError;
      const cfg = opts.configBySite?.[site];
      if (!cfg) throw Object.assign(new Error('not found'), { status: 404 });
      return cfg;
    },
    saveSiteConfig: async (_org: string, _site: string, cfg: Record<string, unknown>) => {
      opts.saved?.push(cfg);
      if (opts.saveError) throw opts.saveError;
      return { ok: true };
    },
  } as unknown as DAAdminClient;
}

// ---------------------------------------------------------------------------
// loadSkillsIndex
// ---------------------------------------------------------------------------

describe('loadSkillsIndex', () => {
  it('returns skills from config skills sheet', async () => {
    const client = mockClient({
      configBySite: {
        mysite: {
          skills: {
            data: [
              { key: 'brand-voice', content: '# Brand Voice\n\nUse formal tone.' },
              { key: 'seo-checklist', content: '# SEO Checklist\n\n1. Meta tags' },
            ],
            total: 2,
          },
        },
      },
    });

    const index = await loadSkillsIndex(client, 'org', 'mysite');
    expect(index.source).toBe('site');
    expect(index.skills).toHaveLength(2);
    expect(index.skills[0]).toEqual({ id: 'brand-voice', title: 'Brand Voice' });
    expect(index.skills[1]).toEqual({ id: 'seo-checklist', title: 'SEO Checklist' });
  });

  it('omits draft skills from the index', async () => {
    const client = mockClient({
      configBySite: {
        mysite: {
          skills: {
            data: [
              { key: 'live', content: '# Live\n\nok' },
              { key: 'wip', content: '# WIP\n\nnot ready', status: 'draft' },
            ],
            total: 2,
          },
        },
      },
    });

    const index = await loadSkillsIndex(client, 'org', 'mysite');
    expect(index.skills).toHaveLength(1);
    expect(index.skills[0]?.id).toBe('live');
  });

  it('returns none when sheet missing or empty', async () => {
    const client = mockClient({ configBySite: { mysite: {} } });
    const index = await loadSkillsIndex(client, 'org', 'mysite');
    expect(index.source).toBe('none');
    expect(index.skills).toHaveLength(0);
  });

  it('returns none when getSiteConfig fails', async () => {
    const client = {
      getSiteConfig: async () => {
        throw new Error('network');
      },
    } as unknown as DAAdminClient;
    const index = await loadSkillsIndex(client, 'org', 'mysite');
    expect(index.source).toBe('none');
    expect(index.skills).toHaveLength(0);
  });
});

// ---------------------------------------------------------------------------
// loadSkillContent
// ---------------------------------------------------------------------------

describe('loadSkillContent', () => {
  it('loads skill markdown by id', async () => {
    const client = mockClient({
      configBySite: {
        mysite: {
          skills: {
            data: [{ key: 'brand-voice', content: '# Brand Voice\n\nBe concise.' }],
          },
        },
      },
    });

    const content = await loadSkillContent(client, 'org', 'mysite', 'brand-voice');
    expect(content).toBe('# Brand Voice\n\nBe concise.');
  });

  it('returns null when skill not in sheet', async () => {
    const client = mockClient({ configBySite: { mysite: { skills: { data: [] } } } });
    const content = await loadSkillContent(client, 'org', 'mysite', 'nonexistent');
    expect(content).toBeNull();
  });

  it('returns null for draft skills', async () => {
    const client = mockClient({
      configBySite: {
        mysite: {
          skills: {
            data: [{ key: 'wip', content: '# WIP\n\nx', status: 'draft' }],
          },
        },
      },
    });
    const content = await loadSkillContent(client, 'org', 'mysite', 'wip');
    expect(content).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// saveSkillContent
// ---------------------------------------------------------------------------

describe('saveSkillContent', () => {
  it('merges into skills sheet', async () => {
    const client = mockClient({
      configBySite: {
        mysite: {
          ':type': 'multi-sheet',
          skills: {
            data: [{ key: 'a', content: 'x' }],
            total: 1,
            limit: 1000,
            offset: 0,
          },
          'mcp-servers': { data: [], total: 0 },
        },
      },
    });

    const result = await saveSkillContent(client, 'org', 'mysite', 'new-skill', '# New\n\nContent');
    expect(result.success).toBe(true);
  });

  it('returns error when save fails', async () => {
    const client = mockClient({
      configBySite: {
        mysite: { ':type': 'multi-sheet', skills: { data: [], total: 0, limit: 1000, offset: 0 } },
      },
      saveError: new Error('Permission denied'),
    });

    const result = await saveSkillContent(client, 'org', 'mysite', 'fail-skill', '# Fail');
    expect(result.success).toBe(false);
    expect(result.error).toContain('Permission denied');
  });

  // Regression: saving a skill on a new site wiped the site config.
  it('a 404 read refuses and never writes (no config built from scratch)', async () => {
    const saved: Array<Record<string, unknown>> = [];
    const result = await saveSkillContent(mockClient({ configBySite: {}, saved }), 'org', 'newsite', 's', '# S');
    expect(result.success).toBe(false);
    expect(result.error).toContain('Nothing was saved');
    expect(saved).toHaveLength(0);
  });

  it('keeps every other sheet and lists the new skills sheet in :names', async () => {
    const saved: Array<Record<string, unknown>> = [];
    const client = mockClient({
      saved,
      configBySite: {
        mysite: {
          ':names': ['flags', 'mcp-servers', 'private-acl'],
          ':type': 'multi-sheet',
          flags: { data: [{ key: 'ew.coworker', value: 'true' }] },
          'mcp-servers': { data: [{ key: 'm1', url: 'https://m1.example.com/' }] },
          'private-acl': { data: [{ path: '/x' }] },
        },
      },
    });
    const result = await saveSkillContent(client, 'org', 'mysite', 'brand', '# B');
    expect(result.success).toBe(true);
    const cfg = saved[0];
    expect(cfg.flags).toEqual({ data: [{ key: 'ew.coworker', value: 'true' }] });
    expect(cfg['mcp-servers']).toBeDefined();
    expect(cfg['private-acl']).toBeDefined();
    expect(cfg[':names']).toEqual(['flags', 'mcp-servers', 'private-acl', 'skills']);
  });

  it('converts a DA single-sheet config to multi-sheet, keeping its sheet and private sheets', async () => {
    const saved: Array<Record<string, unknown>> = [];
    const privateSheets = { 'private-acl': { data: [{ path: '/x' }] } };
    const client = mockClient({
      saved,
      configBySite: {
        mysite: {
          total: 1, limit: 1, offset: 0, data: [{ key: 'ew.coworker', value: 'cma' }],
          ':sheetname': 'flags', ':type': 'sheet', ':private': privateSheets,
        },
      },
    });
    const result = await saveSkillContent(client, 'org', 'mysite', 's', '# S');
    expect(result.success).toBe(true);
    const cfg = saved[0];
    expect(cfg[':type']).toBe('multi-sheet');
    expect(cfg[':names']).toEqual(['flags', 'skills']);
    expect((cfg.flags as { data: unknown[] }).data).toEqual([{ key: 'ew.coworker', value: 'cma' }]);
    expect(cfg[':private']).toEqual(privateSheets);
    expect(cfg.data).toBeUndefined();
  });

  it('refuses a single-sheet body it cannot recognize (no :sheetname)', async () => {
    const saved: Array<Record<string, unknown>> = [];
    const client = mockClient({ saved, configBySite: { mysite: { ':type': 'sheet', data: [{ key: 'a' }], total: 1 } } });
    const result = await saveSkillContent(client, 'org', 'mysite', 's', '# S');
    expect(result.success).toBe(false);
    expect(saved).toHaveLength(0);
  });

  it('reads the config fresh (not the request cache) before writing', async () => {
    const reads: Array<{ fresh?: boolean }> = [];
    const client = mockClient({ reads, configBySite: { mysite: { ':type': 'multi-sheet', ':names': ['flags'], flags: { data: [] } } } });
    await saveSkillContent(client, 'org', 'mysite', 's', '# S');
    expect(reads).toEqual([{ fresh: true }]);
  });

  it('a non-404 read error writes nothing', async () => {
    const saved: Array<Record<string, unknown>> = [];
    const client = mockClient({ saved, readError: Object.assign(new Error('boom'), { status: 500 }) });
    const result = await saveSkillContent(client, 'org', 'mysite', 's', '# S');
    expect(result.success).toBe(false);
    expect(saved).toHaveLength(0);
  });

  it('lists an existing but unlisted skills sheet (written by older code)', async () => {
    const saved: Array<Record<string, unknown>> = [];
    const client = mockClient({
      saved,
      configBySite: { mysite: { ':type': 'multi-sheet', ':names': ['flags'], flags: { data: [] }, skills: { data: [] } } },
    });
    await saveSkillContent(client, 'org', 'mysite', 's', '# S');
    expect(saved[0][':names']).toEqual(['flags', 'skills']);
  });

  // Review (#84): an empty or unrecognizable 200 must never be written over.
  it.each([
    ['an empty {} body', {}],
    ['a body without :type', { skills: { data: [] }, flags: { data: [] } }],
    ['a multi-sheet body with no sheets', { ':type': 'multi-sheet', ':names': [] }],
    ['a sheet without a data array', { ':type': 'multi-sheet', flags: { rows: [] } }],
  ])('refuses %s and never calls saveSiteConfig', async (_label, body) => {
    const saved: Array<Record<string, unknown>> = [];
    const client = mockClient({ saved, configBySite: { mysite: body as Record<string, unknown> } });
    const result = await saveSkillContent(client, 'org', 'mysite', 's', '# S');
    expect(result.success).toBe(false);
    expect(result.error).toContain('Nothing was saved');
    expect(saved).toHaveLength(0);
  });
});
