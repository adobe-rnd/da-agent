## [1.30.8](https://github.com/adobe-rnd/da-agent/compare/v1.30.7...v1.30.8) (2026-12-09)


### Bug Fixes

* **skills:** convert DA single-sheet configs instead of refusing them ([137fc2a](https://github.com/adobe-rnd/da-agent/commit/137fc2adea71ffbec4f519b761746d0e79e583c7)), closes [Adobe-AEM-Sites/aem-sites-claudebridge#533](https://github.com/Adobe-AEM-Sites/aem-sites-claudebridge/issues/533)
* **skills:** never overwrite a site config from a 404 or single-sheet read ([b01ba16](https://github.com/adobe-rnd/da-agent/commit/b01ba161ceefb6b3e39037881a10cb5e01b997cd))
* **skills:** read the config fresh before saving a skill; always list the sheet ([3b93ff6](https://github.com/adobe-rnd/da-agent/commit/3b93ff6e010549501b534b24ddf15b494ca0ad30))
* **skills:** refuse to save over an empty or unrecognizable config read ([f23ad9f](https://github.com/adobe-rnd/da-agent/commit/f23ad9f11ce8e98aa2062920c73b8421d97f9f25)), closes [Adobe-AEM-Sites/aem-sites-claudebridge#533](https://github.com/Adobe-AEM-Sites/aem-sites-claudebridge/issues/533)

## [1.30.7](https://github.com/adobe-rnd/da-agent/compare/v1.30.6...v1.30.7) (2026-11-26)


### Bug Fixes

* log compact streamText errors without request body ([24220c4](https://github.com/adobe-rnd/da-agent/commit/24220c4be17ffaac4a084c5b0c33c29f308388de))

## [1.30.6](https://github.com/adobe-rnd/da-agent/compare/v1.30.5...v1.30.6) (2026-10-28)


### Bug Fixes

* **skills:** da_create_skill saves approved so skills are readable immediately ([e336179](https://github.com/adobe-rnd/da-agent/commit/e3361790ac654544dab66898c987f6948b0af96f))
* **skills:** require approval for da_create_skill before it writes ([de5e40e](https://github.com/adobe-rnd/da-agent/commit/de5e40ec6e95065ad14efdce8af9cabba70239ec))

## [1.30.5](https://github.com/adobe-rnd/da-agent/compare/v1.30.4...v1.30.5) (2026-09-29)


### Bug Fixes

* remove binary media lookup tool ([f18ee81](https://github.com/adobe-rnd/da-agent/commit/f18ee81812b6ebbb6529a49724b15e1b54e20839))

## [1.30.4](https://github.com/adobe-rnd/da-agent/compare/v1.30.3...v1.30.4) (2026-08-22)


### Bug Fixes

* **tools:** unregister enter_plan_mode/exit_plan_mode (complete [#73](https://github.com/adobe-rnd/da-agent/issues/73)) ([4d6889d](https://github.com/adobe-rnd/da-agent/commit/4d6889d8106f2618dcc38254bea8eb2c55010835)), closes [da-nx#658](https://github.com/da-nx/issues/658)

## [1.30.3](https://github.com/adobe-rnd/da-agent/compare/v1.30.2...v1.30.3) (2026-08-19)


### Bug Fixes

* **tools:** content_read returns graceful not-found on 404 instead of error ([cab0e06](https://github.com/adobe-rnd/da-agent/commit/cab0e06e39fa1ce0545d75f9c524a51678296f9a))

## [1.30.2](https://github.com/adobe-rnd/da-agent/compare/v1.30.1...v1.30.2) (2026-08-19)


### Bug Fixes

* **prompt:** disable plan mode until da-nx client renders it (da-nx[#658](https://github.com/adobe-rnd/da-agent/issues/658)) ([02e2d05](https://github.com/adobe-rnd/da-agent/commit/02e2d05e8a8a412fe9da89330aff22342453088b))

## [1.30.1](https://github.com/adobe-rnd/da-agent/compare/v1.30.0...v1.30.1) (2026-08-14)


### Bug Fixes

* remove leading slash from schema save path in structured-content skills ([120a5b7](https://github.com/adobe-rnd/da-agent/commit/120a5b7f35b6ac1743ee7af5e3ac49ff151ec20c))
* remove leading slash from schema save path in structured-content skills [#72](https://github.com/adobe-rnd/da-agent/issues/72) ([464f9e2](https://github.com/adobe-rnd/da-agent/commit/464f9e23e6945b909ffcb4ebf27919569212768d))

# [1.30.0](https://github.com/adobe-rnd/da-agent/compare/v1.29.1...v1.30.0) (2026-08-11)


### Bug Fixes

* **agents:** address review feedback on da-sc integration ([7055ce3](https://github.com/adobe-rnd/da-agent/commit/7055ce3ca5a2e38eff0dca2774308501cd975ca5))
* **config:** align DA_SC_MCP_URL trailing slash with GOVERNANCE_AGENT_URL ([228cb33](https://github.com/adobe-rnd/da-agent/commit/228cb3372adf22182490e2d0fbe876a44c3d9260))


### Features

* **mcp:** integrate da-sc-mcp as built-in server with adapted skills and expert preset ([9ad5cbf](https://github.com/adobe-rnd/da-agent/commit/9ad5cbf84aa7d444bc10d236895096a026dd4487))

## [1.29.1](https://github.com/adobe-rnd/da-agent/compare/v1.29.0...v1.29.1) (2026-08-11)


### Bug Fixes

* **mcp:** disable evaluate_* continuation gate until client supports it ([d6660ba](https://github.com/adobe-rnd/da-agent/commit/d6660ba39bcd9dd82b0d1e6ecbff4728ab65b2d4)), closes [#648](https://github.com/adobe-rnd/da-agent/issues/648) [#522](https://github.com/adobe-rnd/da-agent/issues/522) [#648](https://github.com/adobe-rnd/da-agent/issues/648)
* **mcp:** disable evaluate_* continuation gate until client supports it ([c6f752c](https://github.com/adobe-rnd/da-agent/commit/c6f752c759ec64711a3f97185cc8b4b45b0c8d1f)), closes [#648](https://github.com/adobe-rnd/da-agent/issues/648) [#522](https://github.com/adobe-rnd/da-agent/issues/522) [#648](https://github.com/adobe-rnd/da-agent/issues/648)

# [1.29.0](https://github.com/adobe-rnd/da-agent/compare/v1.28.0...v1.29.0) (2026-08-11)


### Bug Fixes

* **cleanup:** remove complexity. tools can have both pre and continuation approval ([0adb183](https://github.com/adobe-rnd/da-agent/commit/0adb183578b00791c9c8edcfebb0467bb6c3e26f))
* **prompt:** harden task-item directive rules for plan execution ([696533d](https://github.com/adobe-rnd/da-agent/commit/696533d90e041b8b2cb5063fb6fa15fc17521cfc))
* Remove preflight tool -> LLM should not decide whether show continuation pop-up. It should be code driven ([23ad3fe](https://github.com/adobe-rnd/da-agent/commit/23ad3fe27a5195c9de6b16d5d3ac7c092b541235))
* Tools requiring approval were not being returned to the browser ([a0a6ad9](https://github.com/adobe-rnd/da-agent/commit/a0a6ad95590de03af05143941d9273d00bd17dde))


### Features

* **preflight:** add run_preflight tool and agent instructions ([6692f12](https://github.com/adobe-rnd/da-agent/commit/6692f12e66589da4ab0d0f27e06b8c3c81852cd8))
* **preflight:** wire evaluate_page governance REST call in run_preflight ([0f47247](https://github.com/adobe-rnd/da-agent/commit/0f472477c7f38be573394340d55d2a7abf613d2b))
* Tools that require approval to continue ([ca4ff9a](https://github.com/adobe-rnd/da-agent/commit/ca4ff9a49b2c0b1b8bbcefbcbb33bf0fd2a91db1))
* **tools:** add submit_plan tool for user-reviewed multi-step execution ([5613c8a](https://github.com/adobe-rnd/da-agent/commit/5613c8a7433c26a16c4a5edc2191edd234deba41))

# [1.28.0](https://github.com/adobe-rnd/da-agent/compare/v1.27.2...v1.28.0) (2026-08-06)


### Features

* **skills:** add built-in code skills resolvable by presets ([a899f1e](https://github.com/adobe-rnd/da-agent/commit/a899f1e565770aa8c0b5dccd7a2dbf7328c38eb6))

## [1.27.2](https://github.com/adobe-rnd/da-agent/compare/v1.27.1...v1.27.2) (2026-07-31)


### Bug Fixes

* **approvals:** reconcile batched tool approvals; remove custom flow ([a3e4081](https://github.com/adobe-rnd/da-agent/commit/a3e40819bcbf855ef096e6f6eab34fe269b72bbd))

## [1.27.1](https://github.com/adobe-rnd/da-agent/compare/v1.27.0...v1.27.1) (2026-07-29)


### Bug Fixes

* add Nerve Center Prod domain to trusted MCP domains ([971f502](https://github.com/adobe-rnd/da-agent/commit/971f502f9082cc9fc3c967a4a09a7254ba0b838b))

# [1.27.0](https://github.com/adobe-rnd/da-agent/compare/v1.26.1...v1.27.0) (2026-07-29)


### Features

* **mcp:** allow list preview deployments of ABV MCP Server to work with EW ([6a34d87](https://github.com/adobe-rnd/da-agent/commit/6a34d874960f30c1c16c36db18f9afda3b9a4254))

## [1.26.1](https://github.com/adobe-rnd/da-agent/compare/v1.26.0...v1.26.1) (2026-07-28)


### Bug Fixes

* trigger deployment ([#65](https://github.com/adobe-rnd/da-agent/issues/65)) ([01a9150](https://github.com/adobe-rnd/da-agent/commit/01a915021ba99292853b159dfb7330f4f215ae75))

# [1.26.0](https://github.com/adobe-rnd/da-agent/compare/v1.25.2...v1.26.0) (2026-07-16)


### Features

* add user's timezone to the agent context ([1ce2764](https://github.com/adobe-rnd/da-agent/commit/1ce2764772a06d8d2064d77b0af92a1033c21989))

## [1.25.2](https://github.com/adobe-rnd/da-agent/compare/v1.25.1...v1.25.2) (2026-07-16)


### Bug Fixes

* config ([eb6867d](https://github.com/adobe-rnd/da-agent/commit/eb6867d1c0ce29fe8eec32911123f61cb8df8a68))

## [1.25.1](https://github.com/adobe-rnd/da-agent/compare/v1.25.0...v1.25.1) (2026-07-16)


### Bug Fixes

* add trusted domain ([0239d56](https://github.com/adobe-rnd/da-agent/commit/0239d56b994ba5c14169bdebc82a230017d5d065))

# [1.25.0](https://github.com/adobe-rnd/da-agent/compare/v1.24.9...v1.25.0) (2026-07-13)


### Bug Fixes

* **mcp:** fail-closed approval gating for MCP tools ([9ce5aa4](https://github.com/adobe-rnd/da-agent/commit/9ce5aa4ae5876483345674451841606c6626051e))


### Features

* **mcp:** gate destructive MCP tools behind approval ([5fca251](https://github.com/adobe-rnd/da-agent/commit/5fca251b44f78cb8e00c4fbab387384c8b5d92a8))

## [1.24.9](https://github.com/adobe-rnd/da-agent/compare/v1.24.8...v1.24.9) (2026-07-08)


### Bug Fixes

* **agent:** also stop narrating internal plan/progress steps to users ([80ea711](https://github.com/adobe-rnd/da-agent/commit/80ea711ab52bdd21f0862d9db0f4f96f9d4c2b1b))
* **agent:** do not disclose internal error details (status codes, services, retries) to users ([9a3f788](https://github.com/adobe-rnd/da-agent/commit/9a3f7884c34abc6d48690a6b4a2f779c0593a590))

## [1.24.8](https://github.com/adobe-rnd/da-agent/compare/v1.24.7...v1.24.8) (2026-06-30)


### Bug Fixes

* **pipeline:** inject synthetic results for orphaned tool calls ([a7e8939](https://github.com/adobe-rnd/da-agent/commit/a7e89394a728a4ea7928cf0edaec94237e949f71))

## [1.24.7](https://github.com/adobe-rnd/da-agent/compare/v1.24.6...v1.24.7) (2026-06-30)


### Bug Fixes

* **mcp:** bind global fetch to avoid Illegal invocation on remote MCP servers ([0cde01c](https://github.com/adobe-rnd/da-agent/commit/0cde01c557f7efb32d56c96b897e01bc504168e9))

## [1.24.6](https://github.com/adobe-rnd/da-agent/compare/v1.24.5...v1.24.6) (2026-06-26)


### Bug Fixes

* **mcp:** route same-account workers.dev MCP servers via service binding ([1428d74](https://github.com/adobe-rnd/da-agent/commit/1428d7438630210773ea3ee23a34a3733f0ee931))

## [1.24.5](https://github.com/adobe-rnd/da-agent/compare/v1.24.4...v1.24.5) (2026-06-25)


### Bug Fixes

* add support for file/folder ([#52](https://github.com/adobe-rnd/da-agent/issues/52)) ([4682e28](https://github.com/adobe-rnd/da-agent/commit/4682e28f6613105ad67c8a36c40abf89d88b77ee))

## [1.24.4](https://github.com/adobe-rnd/da-agent/compare/v1.24.3...v1.24.4) (2026-06-23)


### Bug Fixes

* remove aem.page from allowlist ([753b751](https://github.com/adobe-rnd/da-agent/commit/753b75125e3f76c197b093943d02fc0f2e1d134e))

## [1.24.3](https://github.com/adobe-rnd/da-agent/compare/v1.24.2...v1.24.3) (2026-06-11)


### Bug Fixes

* Separate timeouts for tool calls ([#46](https://github.com/adobe-rnd/da-agent/issues/46)) ([b4be885](https://github.com/adobe-rnd/da-agent/commit/b4be8858e8c5fb54dedc9f8839e08115bdd27ce3))

## [1.24.2](https://github.com/adobe-rnd/da-agent/compare/v1.24.1...v1.24.2) (2026-06-05)


### Bug Fixes

* **mcp:** inject IMS token in /mcp-tools validation endpoint ([7959a66](https://github.com/adobe-rnd/da-agent/commit/7959a668c44d0ce68157394b4356bf4c7f722e3d))

## [1.24.1](https://github.com/adobe-rnd/da-agent/compare/v1.24.0...v1.24.1) (2026-06-05)


### Bug Fixes

* **perf:** harden parallelization correctness and cache safety ([2ddb591](https://github.com/adobe-rnd/da-agent/commit/2ddb59137f19d187e3978094a8819b6aea91280f))


### Performance Improvements

* **da-admin:** memoize getSiteConfig per client instance ([23d67d2](https://github.com/adobe-rnd/da-agent/commit/23d67d2277fa730bd4c8e117bc69009b44704393))
* **generated-tools:** merge index + approved loading into single pass ([193a298](https://github.com/adobe-rnd/da-agent/commit/193a2982cff57135b473eb2bcc348a83e9596deb))
* **server:** parallelize pre-stream pipeline and reduce collab timeout ([404d059](https://github.com/adobe-rnd/da-agent/commit/404d059664ae19dece9ce74789420461c78191a0))

# [1.24.0](https://github.com/adobe-rnd/da-agent/compare/v1.23.0...v1.24.0) (2026-06-05)


### Features

* **mcp:** auto-inject IMS token for MCP servers on trusted domains ([a0ab8ca](https://github.com/adobe-rnd/da-agent/commit/a0ab8ca5c25fabfc06b6a5bc03144c5129febe13))

# [1.23.0](https://github.com/adobe-rnd/da-agent/compare/v1.22.2...v1.23.0) (2026-06-04)


### Bug Fixes

* **skills:** address AITA batch-1 issues in frontmatter + folder-loader ([346e3ca](https://github.com/adobe-rnd/da-agent/commit/346e3ca00b51449a1652f195388b1ae8c1c317fb))
* **skills:** address AITA batch-2+3 issues in folder-loader and tools ([8953df4](https://github.com/adobe-rnd/da-agent/commit/8953df4ab7a8aeb5396ad4914f966101315a5679))


### Features

* **skills:** read from folder layout + da_read_skill tool + legacy fallback ([1dc0a17](https://github.com/adobe-rnd/da-agent/commit/1dc0a17920ac5ae8d44b29f843c8b2a714c36acb))

## [1.22.2](https://github.com/adobe-rnd/da-agent/compare/v1.22.1...v1.22.2) (2026-06-04)


### Bug Fixes

* **mcp:** add timeout coverage for body streaming and surface errors to UI ([a3576fa](https://github.com/adobe-rnd/da-agent/commit/a3576fa4a171d97ce148f67a4a25d4faf98da3cb))

## [1.22.1](https://github.com/adobe-rnd/da-agent/compare/v1.22.0...v1.22.1) (2026-06-04)


### Bug Fixes

* **mcp:** prune unreachable servers from system prompt and improve diagnostics ([d85d3cb](https://github.com/adobe-rnd/da-agent/commit/d85d3cb97d7193c751c21ddfb830a53a0c23787b))

# [1.22.0](https://github.com/adobe-rnd/da-agent/compare/v1.21.0...v1.22.0) (2026-06-04)


### Features

* Deeper integration of Experience Context into the Enterprise Flywheel ([c3a3f38](https://github.com/adobe-rnd/da-agent/commit/c3a3f38ca13ea5dbfdf32c9262f4160bfb991412))

# [1.21.0](https://github.com/adobe-rnd/da-agent/compare/v1.20.0...v1.21.0) (2026-06-04)


### Features

* Deeper integration of Experience Context into the Enterprise Flywheel ([#39](https://github.com/adobe-rnd/da-agent/issues/39)) ([8c9f377](https://github.com/adobe-rnd/da-agent/commit/8c9f377a9d70ea69091ff0f6d71faba6c5844819))

# [1.20.0](https://github.com/adobe-rnd/da-agent/compare/v1.19.0...v1.20.0) (2026-06-01)


### Bug Fixes

* **linter:** remove adobeaem.workers.dev from allowed domains ([5c1a829](https://github.com/adobe-rnd/da-agent/commit/5c1a82923c9b1ffbed8b002d154d076d0e014b89))
* register compact tool for user-requested path, use _compact_ key ([a19015e](https://github.com/adobe-rnd/da-agent/commit/a19015edfe124370309c41b2ad719ca5a44568ce))
* remove deprecated hlx.live and hlx.page from allowed domains ([cca8b65](https://github.com/adobe-rnd/da-agent/commit/cca8b65d930c5311aad83795a29437aa87f94c33))


### Features

* **agents:** add built-in presets with skills-engineer persona ([20c805b](https://github.com/adobe-rnd/da-agent/commit/20c805bf49a76ed2bf56738c8edfd5e41ebd4d2d))
* **agents:** add preset linter to block prompt injection and structural violations ([bb524d4](https://github.com/adobe-rnd/da-agent/commit/bb524d48a93216b90503d71c4247c2102ac02c37))
* **compact:** auto-compact context window when history exceeds threshold ([59f7ccb](https://github.com/adobe-rnd/da-agent/commit/59f7ccbf507aea56cf6cf2201edff2236be21792))
* support reading markdown ([#29](https://github.com/adobe-rnd/da-agent/issues/29)) ([34794ab](https://github.com/adobe-rnd/da-agent/commit/34794abeb17bf6c2024082fe7b91ac6ab8df6b96))

# [1.19.0](https://github.com/adobe-rnd/da-agent/compare/v1.18.0...v1.19.0) (2026-05-26)


### Bug Fixes

* **server:** add CORS headers to handleChat error responses ([65702fb](https://github.com/adobe-rnd/da-agent/commit/65702fba389c1961fb93a9d5bb54e1f027ca1501)), closes [#24](https://github.com/adobe-rnd/da-agent/issues/24)


### Features

* Restore the governance agent functionality ([#35](https://github.com/adobe-rnd/da-agent/issues/35)) ([4462c1a](https://github.com/adobe-rnd/da-agent/commit/4462c1adbf2b4f5bbd4787166024a5ee517880c1))

# [1.18.0](https://github.com/adobe-rnd/da-agent/compare/v1.17.0...v1.18.0) (2026-05-22)


### Features

* add max(128) validation to sessionId ([6c0b370](https://github.com/adobe-rnd/da-agent/commit/6c0b370be239b039144ffc5bf97278b9d16128a2))
* propagate sessionId from request to LangFuse as native session identifier ([fa9b296](https://github.com/adobe-rnd/da-agent/commit/fa9b2963bd690e798af3086e38cccd09f72b201e))
* propagate sessionId to LangFuse as native session identifier [#33](https://github.com/adobe-rnd/da-agent/issues/33) ([a5a4492](https://github.com/adobe-rnd/da-agent/commit/a5a4492058bb8326495ed9e354d40dcb5b29f50f))

# [1.17.0](https://github.com/adobe-rnd/da-agent/compare/v1.16.0...v1.17.0) (2026-05-19)


### Bug Fixes

* address code review findings before merge ([aee3d39](https://github.com/adobe-rnd/da-agent/commit/aee3d394cb2e3fcfdc40fd5d2bf4a1e7695be0d9))
* address PR review feedback and merge main ([9608975](https://github.com/adobe-rnd/da-agent/commit/9608975402edf6ce80f3f912ea4b66fdb0a47902))
* move private-docs to docs, gitignore private-docs/ ([c1327a4](https://github.com/adobe-rnd/da-agent/commit/c1327a46131c628cfbe7890fe862b3768e2237a8))


### Features

* **tools:** wire tool-overrides into handleChat ([be6d7c3](https://github.com/adobe-rnd/da-agent/commit/be6d7c33bd99a9147ba3c5a969c7f31280850486))

# [1.16.0](https://github.com/adobe-rnd/da-agent/compare/v1.15.0...v1.16.0) (2026-05-08)


### Features

* support ref url for attachments ([#27](https://github.com/adobe-rnd/da-agent/issues/27)) ([3d0b73b](https://github.com/adobe-rnd/da-agent/commit/3d0b73b5e14d349f03519116dc257de026ca61b4))

# [1.15.0](https://github.com/adobe-rnd/da-agent/compare/v1.14.1...v1.15.0) (2026-05-07)


### Features

* improve skill invocation ([#26](https://github.com/adobe-rnd/da-agent/issues/26)) ([c161d29](https://github.com/adobe-rnd/da-agent/commit/c161d29b7b9910357c767bbe26cda0f96b95a143))

## [1.14.1](https://github.com/adobe-rnd/da-agent/compare/v1.14.0...v1.14.1) (2026-04-27)


### Bug Fixes

* release ([c1e2e7c](https://github.com/adobe-rnd/da-agent/commit/c1e2e7cd3b42fddbba2df4222c33acfc06886ea7))

# [1.14.0](https://github.com/adobe-rnd/da-agent/compare/v1.13.0...v1.14.0) (2026-04-16)


### Features

* skills lab ([#19](https://github.com/adobe-rnd/da-agent/issues/19)) ([fd3577d](https://github.com/adobe-rnd/da-agent/commit/fd3577d94b0cc32368c9cadb58d8247f27840a32))

# [1.13.0](https://github.com/adobe-rnd/da-agent/compare/v1.12.0...v1.13.0) (2026-04-09)


### Features

* support setting headers for mcp ([f5284d7](https://github.com/adobe-rnd/da-agent/commit/f5284d709dca22932be18c4c5e21f060159887a9))

# [1.12.0](https://github.com/adobe-rnd/da-agent/compare/v1.11.0...v1.12.0) (2026-04-08)


### Features

* Connect to the governance agent ([#16](https://github.com/adobe-rnd/da-agent/issues/16)) ([c4882e5](https://github.com/adobe-rnd/da-agent/commit/c4882e564d78edbd6683457406143ecaae651a12))

# [1.11.0](https://github.com/adobe-rnd/da-agent/compare/v1.10.1...v1.11.0) (2026-03-31)


### Bug Fixes

* deduplicate memory headings, gate instructions on adminClient, move blocks adjacent ([1915bbf](https://github.com/adobe-rnd/da-agent/commit/1915bbf4b35198216ff8a30526b79763c09521ce))
* handle pre-parsed JSON array from DA client in updateRecentPages ([f2464c9](https://github.com/adobe-rnd/da-agent/commit/f2464c9574885f8df24c1d4aa281566f1224913a))
* separate network and JSON parse errors in updateRecentPages ([fecf0eb](https://github.com/adobe-rnd/da-agent/commit/fecf0eb9c76445c0e1835f6ae17b96319cac703b))
* update ([113f418](https://github.com/adobe-rnd/da-agent/commit/113f4180554e62e549934c1504b4f8fd3e0a319d))
* use context org/site in update_recent_pages and tighten description ([aad876e](https://github.com/adobe-rnd/da-agent/commit/aad876ef9a69c68714722ee08eb72a079c4a4ec8))
* validate non-empty memory content and document no-approval intent ([4d81357](https://github.com/adobe-rnd/da-agent/commit/4d813575a22d8da557967ad16d06585b0ee60bbf))


### Features

* add memory loader for project memory and recent pages ([ddbc120](https://github.com/adobe-rnd/da-agent/commit/ddbc1207be50213e3aeaa1a762a876774f654610))
* add write_project_memory and update_recent_pages tools ([a41bea7](https://github.com/adobe-rnd/da-agent/commit/a41bea7c8bb93f00a52cb8dc60c6643c679fe5ba))
* implement memory ([097ae69](https://github.com/adobe-rnd/da-agent/commit/097ae6923cd2b7d720d8fad1a114b98aa714e8e5))
* inject project memory into system prompt and replace session memory footer ([447bf58](https://github.com/adobe-rnd/da-agent/commit/447bf587b4ca8c0f934d3abf385ba96737784160))

## [1.10.1](https://github.com/adobe-rnd/da-agent/compare/v1.10.0...v1.10.1) (2026-03-26)


### Bug Fixes

* **mcp:** adapt MCP tools with Zod schemas for Bedrock / AI SDK v6 ([#14](https://github.com/adobe-rnd/da-agent/issues/14)) ([8c9051d](https://github.com/adobe-rnd/da-agent/commit/8c9051d56dc40aafe882e22a9b5342253dea1559))

# [1.10.0](https://github.com/adobe-rnd/da-agent/compare/v1.9.0...v1.10.0) (2026-03-26)


### Features

* make publish workflow return full url ([d6f3ca7](https://github.com/adobe-rnd/da-agent/commit/d6f3ca742602662b3893405d3782c40d93e63c06))

# [1.9.0](https://github.com/adobe-rnd/da-agent/compare/v1.8.1...v1.9.0) (2026-03-26)


### Features

* skills Lab -- MCP client, agent presets, skills loader, and skill suggestions ([#4](https://github.com/adobe-rnd/da-agent/issues/4)) ([a2ae192](https://github.com/adobe-rnd/da-agent/commit/a2ae1921657e08c5ab133d56b8c4695e2e0f5087))

## [1.8.1](https://github.com/adobe-rnd/da-agent/compare/v1.8.0...v1.8.1) (2026-03-26)


### Bug Fixes

* instruct system prompt to use correct image urls ([25057f7](https://github.com/adobe-rnd/da-agent/commit/25057f75fdd375d5ac6c6e1bdcd40f36fe768928))

# [1.8.0](https://github.com/adobe-rnd/da-agent/compare/v1.7.0...v1.8.0) (2026-03-26)


### Features

* track IMS user ID in Langfuse telemetry ([27e84fa](https://github.com/adobe-rnd/da-agent/commit/27e84fa7283604eddb0f0c7ec8e05d7e96e8aefa))

# [1.7.0](https://github.com/adobe-rnd/da-agent/compare/v1.6.0...v1.7.0) (2026-03-26)


### Bug Fixes

* vibe workflow ([8badacc](https://github.com/adobe-rnd/da-agent/commit/8badaccd1a35f970356561946af9caa13a120348))


### Features

* image upload ([ee3b1bd](https://github.com/adobe-rnd/da-agent/commit/ee3b1bd4383bee549cc85ae5bc182873ac76c689))

# [1.6.0](https://github.com/adobe-rnd/da-agent/compare/v1.5.0...v1.6.0) (2026-03-25)


### Features

* support revert ([edf5b95](https://github.com/adobe-rnd/da-agent/commit/edf5b95e24aa51ed189deae529ce89909eecd2db))

# [1.5.0](https://github.com/adobe-rnd/da-agent/compare/v1.4.2...v1.5.0) (2026-03-25)


### Features

* add human message to edit tool ([cac7abb](https://github.com/adobe-rnd/da-agent/commit/cac7abb864f0cd9d72a29f128332bf267e280839))

## [1.4.2](https://github.com/adobe-rnd/da-agent/compare/v1.4.1...v1.4.2) (2026-03-25)


### Bug Fixes

* use correct external URLs ([52aa81c](https://github.com/adobe-rnd/da-agent/commit/52aa81cd4746e6d3442cffab3c0741710526b164))

## [1.4.1](https://github.com/adobe-rnd/da-agent/compare/v1.4.0...v1.4.1) (2026-03-25)


### Bug Fixes

* update default Langfuse URL in telemetry test ([50069d0](https://github.com/adobe-rnd/da-agent/commit/50069d0c3aeb34a3769accecccad515ccfce264f))
* use Langfuse secrets instead of vars, set Adobe Langfuse URL ([f283e77](https://github.com/adobe-rnd/da-agent/commit/f283e77a6b70b7cf6dc0746d4dbcb7d8c72286a8))

# [1.4.0](https://github.com/adobe-rnd/da-agent/compare/v1.3.0...v1.4.0) (2026-03-25)


### Bug Fixes

* revert Langfuse placeholder to empty string ([3175df3](https://github.com/adobe-rnd/da-agent/commit/3175df342b98f2c4054caf986b8bbead497fcd3e))


### Features

* add Langfuse telemetry module with lazy OTEL init ([358653f](https://github.com/adobe-rnd/da-agent/commit/358653f178580fd554bfbdf04e335240418cac60))
* add path to telemetry metadata ([2aa1f37](https://github.com/adobe-rnd/da-agent/commit/2aa1f3759622daf02fa979ae2cebe3ca5f550b21))
* wire Langfuse telemetry into streamText ([a24ad2a](https://github.com/adobe-rnd/da-agent/commit/a24ad2ab30767244612db835f2d8174f54d4cf64))

# [1.3.0](https://github.com/adobe-rnd/da-agent/compare/v1.2.2...v1.3.0) (2026-03-25)


### Features

* add client-side only tools ([9bc5be7](https://github.com/adobe-rnd/da-agent/commit/9bc5be718914e7e8cc44b4647d6286078db7099d))

## [1.2.2](https://github.com/adobe-rnd/da-agent/compare/v1.2.1...v1.2.2) (2026-03-25)


### Bug Fixes

* auth and unpublish ([b6ca41c](https://github.com/adobe-rnd/da-agent/commit/b6ca41c0ea96d76e1309922abb740db124619aad))
* clean up ([daf4abd](https://github.com/adobe-rnd/da-agent/commit/daf4abd2db848b7657313c422656eec70de2b97f))
* cleanup tool naming ([727869a](https://github.com/adobe-rnd/da-agent/commit/727869aa71a394395b974b9dd40248662e8d1cb2))

## [1.2.1](https://github.com/adobe-rnd/da-agent/compare/v1.2.0...v1.2.1) (2026-03-25)


### Bug Fixes

* auth fix for preview ([645cb03](https://github.com/adobe-rnd/da-agent/commit/645cb03f0d8bce439cd9511ca04e6fb00eec019f))

# [1.2.0](https://github.com/adobe-rnd/da-agent/compare/v1.1.0...v1.2.0) (2026-03-25)


### Bug Fixes

* surface inner status from EDS API response, improve error test coverage ([9e2c253](https://github.com/adobe-rnd/da-agent/commit/9e2c253e4726f0069c7ef19c66191545d0b31ec5))
* use null consistently for absent clients in server and tools options ([a1539a7](https://github.com/adobe-rnd/da-agent/commit/a1539a7114dfac2c4f3ec9c6bffe0b7962499f7a))


### Features

* add EDS admin API types ([2ea4843](https://github.com/adobe-rnd/da-agent/commit/2ea4843c7c6b6b941193a1c519d2c51b1efba88d))
* add eds_preview and eds_publish tools ([0ec4a1a](https://github.com/adobe-rnd/da-agent/commit/0ec4a1adb789cde24e699d6f104944bc6523b167))
* add EDSAdminClient for preview and live publish ([29cb543](https://github.com/adobe-rnd/da-agent/commit/29cb5439d3c383eb0e87f60f98abaa7dc916877e))
* add preview and publish support ([e4aa296](https://github.com/adobe-rnd/da-agent/commit/e4aa2960771f72f9b1e44cbd1a28829d47bb0d20))
* wire up EDSAdminClient in server for preview/publish tools ([be5797b](https://github.com/adobe-rnd/da-agent/commit/be5797b72f2e67cd7137c991e06e0fc0562f5116))

# [1.1.0](https://github.com/adobe-rnd/da-agent/compare/v1.0.2...v1.1.0) (2026-03-25)


### Features

* release ([a1e83ea](https://github.com/adobe-rnd/da-agent/commit/a1e83ea968f46681dbc45b27bbe83cc37da96661))

## [1.0.2](https://github.com/adobe-rnd/da-agent/compare/v1.0.1...v1.0.2) (2026-03-24)


### Reverts

* Revert "fix: decode IMS token to get real user name for collab presence" ([bf1ab19](https://github.com/adobe-rnd/da-agent/commit/bf1ab19c22d48aab4ddb84958b23bb83b84aa01e))

## [1.0.1](https://github.com/adobe-rnd/da-agent/compare/v1.0.0...v1.0.1) (2026-03-24)


### Bug Fixes

* decode IMS token to get real user name for collab presence ([f383474](https://github.com/adobe-rnd/da-agent/commit/f383474d9d3ca3bc6f9b07ca4d1a4b168eeb4269))

# 1.0.0 (2026-03-24)


### Bug Fixes

* call ws.accept() before using service binding WebSocket ([cc19c1b](https://github.com/adobe-rnd/da-agent/commit/cc19c1bdc15701545c67f1ceb75b7c9176f13e41))
* move to bedrock ([5745b9c](https://github.com/adobe-rnd/da-agent/commit/5745b9c8403df2764110ee7d6fa9f1b361a0b18e))
* rework ([8e3235f](https://github.com/adobe-rnd/da-agent/commit/8e3235f712483fde98f1e7277f19e49ad45af284))
* tighten system prompt to prevent HTML in chat responses ([fdb4560](https://github.com/adobe-rnd/da-agent/commit/fdb4560800d917e80d74e7c73e179341f3d94021))


### Features

* add HEAD /chat endpoint ([2f30f5b](https://github.com/adobe-rnd/da-agent/commit/2f30f5b75e7d960b5a9230e1d626381058ab20e4))
* add skills support loaded from .da/skills/ folder ([8c4f7d0](https://github.com/adobe-rnd/da-agent/commit/8c4f7d0bc367da8ca28b97d15d8cd9f64b4c7684))
* add support for version and approval step ([ec7220f](https://github.com/adobe-rnd/da-agent/commit/ec7220fe6ac336afd5432838ad145a1320f9ece7))
* implement stateless tool approval flow for human-in-the-loop ([1adcb70](https://github.com/adobe-rnd/da-agent/commit/1adcb70140d2d0471f7af6386607c405b391a810))

# 1.0.0 (2026-03-24)


### Bug Fixes

* call ws.accept() before using service binding WebSocket ([cc19c1b](https://github.com/adobe-rnd/da-agent/commit/cc19c1bdc15701545c67f1ceb75b7c9176f13e41))
* move to bedrock ([5745b9c](https://github.com/adobe-rnd/da-agent/commit/5745b9c8403df2764110ee7d6fa9f1b361a0b18e))
* rework ([8e3235f](https://github.com/adobe-rnd/da-agent/commit/8e3235f712483fde98f1e7277f19e49ad45af284))
* tighten system prompt to prevent HTML in chat responses ([fdb4560](https://github.com/adobe-rnd/da-agent/commit/fdb4560800d917e80d74e7c73e179341f3d94021))


### Features

* add HEAD /chat endpoint ([2f30f5b](https://github.com/adobe-rnd/da-agent/commit/2f30f5b75e7d960b5a9230e1d626381058ab20e4))
* add skills support loaded from .da/skills/ folder ([8c4f7d0](https://github.com/adobe-rnd/da-agent/commit/8c4f7d0bc367da8ca28b97d15d8cd9f64b4c7684))
* add support for version and approval step ([ec7220f](https://github.com/adobe-rnd/da-agent/commit/ec7220fe6ac336afd5432838ad145a1320f9ece7))
* implement stateless tool approval flow for human-in-the-loop ([1adcb70](https://github.com/adobe-rnd/da-agent/commit/1adcb70140d2d0471f7af6386607c405b391a810))
