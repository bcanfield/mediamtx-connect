## [2.6.17](https://github.com/bcanfield/mediamtx-connect/compare/2.6.16...2.6.17) (2026-12-09)

### Bug Fixes

* abort the playback /get upstream when the client cancels ([#399](https://github.com/bcanfield/mediamtx-connect/issues/399)) ([4a0f971](https://github.com/bcanfield/mediamtx-connect/commit/4a0f971f46103ba0e1137cf56272e7c5c9aca5cd)), closes [#364](https://github.com/bcanfield/mediamtx-connect/issues/364) [#364](https://github.com/bcanfield/mediamtx-connect/issues/364)
* **contract:** refuse a non-positive writeQueueSize or udpMaxPayloadSize on updateGlobal ([#401](https://github.com/bcanfield/mediamtx-connect/issues/401)) ([2dc551c](https://github.com/bcanfield/mediamtx-connect/commit/2dc551c819be8e3c851e501e521ddb37c744c297)), closes [#363](https://github.com/bcanfield/mediamtx-connect/issues/363) [#352](https://github.com/bcanfield/mediamtx-connect/issues/352) [#341](https://github.com/bcanfield/mediamtx-connect/issues/341) [#363](https://github.com/bcanfield/mediamtx-connect/issues/363) [#363](https://github.com/bcanfield/mediamtx-connect/issues/363) [#363](https://github.com/bcanfield/mediamtx-connect/issues/363)
* count and list only recording segments ([#397](https://github.com/bcanfield/mediamtx-connect/issues/397)) ([13cf9ed](https://github.com/bcanfield/mediamtx-connect/commit/13cf9eda556548e999b9fc745507b3b4b2991829)), closes [#366](https://github.com/bcanfield/mediamtx-connect/issues/366)
* discard MediaMTX config edits back to the last saved values ([#398](https://github.com/bcanfield/mediamtx-connect/issues/398)) ([0e93b9a](https://github.com/bcanfield/mediamtx-connect/commit/0e93b9a1bc496707bdebf41ccc93ef3d6ec1a323)), closes [#395](https://github.com/bcanfield/mediamtx-connect/issues/395)
* keep the timeline's selected span across a refetch ([#407](https://github.com/bcanfield/mediamtx-connect/issues/407)) ([adfcacd](https://github.com/bcanfield/mediamtx-connect/commit/adfcacdb44e15e08af50e86b379e0461c870f28b))
* save only the edited keys from the global and path-defaults config pages ([#404](https://github.com/bcanfield/mediamtx-connect/issues/404)) ([385c752](https://github.com/bcanfield/mediamtx-connect/commit/385c7528073d3075f149c5ad79fbb9c9bae3386c)), closes [#398](https://github.com/bcanfield/mediamtx-connect/issues/398) [#398](https://github.com/bcanfield/mediamtx-connect/issues/398) [#360](https://github.com/bcanfield/mediamtx-connect/issues/360) [#341](https://github.com/bcanfield/mediamtx-connect/issues/341) [#398](https://github.com/bcanfield/mediamtx-connect/issues/398)
* stop overlapping thumbnail sweeps from hanging ffmpeg on an existing file ([#400](https://github.com/bcanfield/mediamtx-connect/issues/400)) ([ee01d98](https://github.com/bcanfield/mediamtx-connect/commit/ee01d98ac3216513146543b40aeafaf4299c92ef))

### Performance Improvements

* load hls.js only when a player starts on HLS ([#410](https://github.com/bcanfield/mediamtx-connect/issues/410)) ([4f5c095](https://github.com/bcanfield/mediamtx-connect/commit/4f5c095cafdc53ea0ea5d928f04d2f11110ffad3))

## [2.6.16](https://github.com/bcanfield/mediamtx-connect/compare/2.6.15...2.6.16) (2026-11-15)

### Bug Fixes

* **deps:** update all non-major dependencies ([#392](https://github.com/bcanfield/mediamtx-connect/issues/392)) ([b162e71](https://github.com/bcanfield/mediamtx-connect/commit/b162e71bc1520b45fcd9138be30e6c07773e1c90))
* **deps:** update dependency turbo to v2.11.11 ([#393](https://github.com/bcanfield/mediamtx-connect/issues/393)) ([5f5111c](https://github.com/bcanfield/mediamtx-connect/commit/5f5111ca320694d00bfe2dedfee22ea6e9d1551b))

## [2.6.15](https://github.com/bcanfield/mediamtx-connect/compare/2.6.14...2.6.15) (2026-11-14)

### Bug Fixes

* **deps:** update all non-major dependencies ([#391](https://github.com/bcanfield/mediamtx-connect/issues/391)) ([a361c36](https://github.com/bcanfield/mediamtx-connect/commit/a361c3685338ef4a4726f38f424244ceeff14a67))

## [2.6.14](https://github.com/bcanfield/mediamtx-connect/compare/2.6.13...2.6.14) (2026-11-13)

### Bug Fixes

* **deps:** update all non-major dependencies ([#390](https://github.com/bcanfield/mediamtx-connect/issues/390)) ([566bf4e](https://github.com/bcanfield/mediamtx-connect/commit/566bf4e13f2838bd3c35c53a31c394c96e1d6036))

## [2.6.13](https://github.com/bcanfield/mediamtx-connect/compare/2.6.12...2.6.13) (2026-11-10)

### Bug Fixes

* **deps:** update all non-major dependencies ([#389](https://github.com/bcanfield/mediamtx-connect/issues/389)) ([ed0ed80](https://github.com/bcanfield/mediamtx-connect/commit/ed0ed805e26fea74d5b3259816f23a30b145bd19))

## [2.6.12](https://github.com/bcanfield/mediamtx-connect/compare/2.6.11...2.6.12) (2026-11-08)

### Bug Fixes

* **deps:** update all non-major dependencies ([#387](https://github.com/bcanfield/mediamtx-connect/issues/387)) ([07246af](https://github.com/bcanfield/mediamtx-connect/commit/07246afacc981f88ae98e93502580e62600be906))

## [2.6.11](https://github.com/bcanfield/mediamtx-connect/compare/2.6.10...2.6.11) (2026-11-06)

### Bug Fixes

* **deps:** update all non-major dependencies ([#386](https://github.com/bcanfield/mediamtx-connect/issues/386)) ([efe9f5d](https://github.com/bcanfield/mediamtx-connect/commit/efe9f5dd6bd3e19e5024b14740802e542955fcde))

## [2.6.10](https://github.com/bcanfield/mediamtx-connect/compare/2.6.9...2.6.10) (2026-11-04)

### Bug Fixes

* **deps:** update dependency hono to v4.13.16 ([#385](https://github.com/bcanfield/mediamtx-connect/issues/385)) ([0d026c4](https://github.com/bcanfield/mediamtx-connect/commit/0d026c4abd152d209b792acffcbc5603b85fba06))
* **deps:** update pnpm to v11.28.10 ([#384](https://github.com/bcanfield/mediamtx-connect/issues/384)) ([76485f9](https://github.com/bcanfield/mediamtx-connect/commit/76485f9fc8d2f478749bdec81e5e4eed7a94c600))

## [2.6.9](https://github.com/bcanfield/mediamtx-connect/compare/2.6.8...2.6.9) (2026-11-02)

### Bug Fixes

* **deps:** update all non-major dependencies ([#383](https://github.com/bcanfield/mediamtx-connect/issues/383)) ([7609561](https://github.com/bcanfield/mediamtx-connect/commit/760956196e541324a5eee6e932636949bc1ca928))

## [2.6.8](https://github.com/bcanfield/mediamtx-connect/compare/2.6.7...2.6.8) (2026-10-30)

### Bug Fixes

* **deps:** update all dependencies ([#381](https://github.com/bcanfield/mediamtx-connect/issues/381)) ([91b6558](https://github.com/bcanfield/mediamtx-connect/commit/91b65589c79da008c055e0a2f5a3a272c4a93a34)), closes [#380](https://github.com/bcanfield/mediamtx-connect/issues/380) [#380](https://github.com/bcanfield/mediamtx-connect/issues/380) [#279](https://github.com/bcanfield/mediamtx-connect/issues/279)
* **deps:** update pnpm to v11.28.9 ([#380](https://github.com/bcanfield/mediamtx-connect/issues/380)) ([b3c3479](https://github.com/bcanfield/mediamtx-connect/commit/b3c347983a93c42effad74d5bd7f731d9e732275))

## [2.6.7](https://github.com/bcanfield/mediamtx-connect/compare/2.6.6...2.6.7) (2026-10-19)

### Bug Fixes

* **deps:** update all non-major dependencies ([#379](https://github.com/bcanfield/mediamtx-connect/issues/379)) ([ab2cd62](https://github.com/bcanfield/mediamtx-connect/commit/ab2cd62eebf5dc51a749b68a4cf2d1c89db12673))

## [2.6.6](https://github.com/bcanfield/mediamtx-connect/compare/2.6.5...2.6.6) (2026-10-15)

### Bug Fixes

* **deps:** update all non-major dependencies ([#378](https://github.com/bcanfield/mediamtx-connect/issues/378)) ([72ab4b8](https://github.com/bcanfield/mediamtx-connect/commit/72ab4b89be3f0902d3edc21ceaa062300956563b))

## [2.6.5](https://github.com/bcanfield/mediamtx-connect/compare/2.6.4...2.6.5) (2026-10-12)

### Bug Fixes

* **deps:** update all non-major dependencies ([#376](https://github.com/bcanfield/mediamtx-connect/issues/376)) ([e1ec1f1](https://github.com/bcanfield/mediamtx-connect/commit/e1ec1f199ba69d1a128adea6b01e5be19d4d43bc))
* **deps:** update all non-major dependencies ([#377](https://github.com/bcanfield/mediamtx-connect/issues/377)) ([c202b96](https://github.com/bcanfield/mediamtx-connect/commit/c202b96bf2090375be49566381961527b52ffc23))

## [2.6.4](https://github.com/bcanfield/mediamtx-connect/compare/2.6.3...2.6.4) (2026-10-10)

### Bug Fixes

* **deps:** update all non-major dependencies ([#375](https://github.com/bcanfield/mediamtx-connect/issues/375)) ([a3fb2ce](https://github.com/bcanfield/mediamtx-connect/commit/a3fb2ce8f8f1c5dbddbd083f067475a557a13e0a))

## [2.6.3](https://github.com/bcanfield/mediamtx-connect/compare/2.6.2...2.6.3) (2026-10-07)

### Bug Fixes

* **deps:** update all non-major dependencies ([#374](https://github.com/bcanfield/mediamtx-connect/issues/374)) ([b0d9413](https://github.com/bcanfield/mediamtx-connect/commit/b0d9413124dd64345787001743d2e756ec2efae0))

## [2.6.2](https://github.com/bcanfield/mediamtx-connect/compare/2.6.1...2.6.2) (2026-10-06)

### Bug Fixes

* **deps:** update all non-major dependencies ([#373](https://github.com/bcanfield/mediamtx-connect/issues/373)) ([023c0fe](https://github.com/bcanfield/mediamtx-connect/commit/023c0fe489cc6d327786ddad76c1073e0621a48e))

## [2.6.1](https://github.com/bcanfield/mediamtx-connect/compare/2.6.0...2.6.1) (2026-10-05)

### Bug Fixes

* **deps:** update all non-major dependencies ([#372](https://github.com/bcanfield/mediamtx-connect/issues/372)) ([06ff88c](https://github.com/bcanfield/mediamtx-connect/commit/06ff88ce1f2dfe53bb6de7fa02bb70a0d6e56226))

## [2.6.0](https://github.com/bcanfield/mediamtx-connect/compare/2.5.3...2.6.0) (2026-10-02)

### Features

* implement roadmap [#350](https://github.com/bcanfield/mediamtx-connect/issues/350) on top of the repo cleanup ([#351](https://github.com/bcanfield/mediamtx-connect/issues/351)) ([e26d296](https://github.com/bcanfield/mediamtx-connect/commit/e26d2966a32cef5cd18dc9a36b93d9b42d111da2)), closes [#369](https://github.com/bcanfield/mediamtx-connect/issues/369) [#368](https://github.com/bcanfield/mediamtx-connect/issues/368) [#369](https://github.com/bcanfield/mediamtx-connect/issues/369) [#336](https://github.com/bcanfield/mediamtx-connect/issues/336) [#338](https://github.com/bcanfield/mediamtx-connect/issues/338) [#316](https://github.com/bcanfield/mediamtx-connect/issues/316) [#304](https://github.com/bcanfield/mediamtx-connect/issues/304) [#326](https://github.com/bcanfield/mediamtx-connect/issues/326) [#293](https://github.com/bcanfield/mediamtx-connect/issues/293) [#353](https://github.com/bcanfield/mediamtx-connect/issues/353) [#340](https://github.com/bcanfield/mediamtx-connect/issues/340) [#352](https://github.com/bcanfield/mediamtx-connect/issues/352) [#341](https://github.com/bcanfield/mediamtx-connect/issues/341) [#354](https://github.com/bcanfield/mediamtx-connect/issues/354) [#342](https://github.com/bcanfield/mediamtx-connect/issues/342) [#355](https://github.com/bcanfield/mediamtx-connect/issues/355) [#346](https://github.com/bcanfield/mediamtx-connect/issues/346) [#356](https://github.com/bcanfield/mediamtx-connect/issues/356) [#343](https://github.com/bcanfield/mediamtx-connect/issues/343) [#357](https://github.com/bcanfield/mediamtx-connect/issues/357) [#345](https://github.com/bcanfield/mediamtx-connect/issues/345) [#360](https://github.com/bcanfield/mediamtx-connect/issues/360) [#344](https://github.com/bcanfield/mediamtx-connect/issues/344) [#362](https://github.com/bcanfield/mediamtx-connect/issues/362) [#344](https://github.com/bcanfield/mediamtx-connect/issues/344) [#361](https://github.com/bcanfield/mediamtx-connect/issues/361) [#349](https://github.com/bcanfield/mediamtx-connect/issues/349) [#358](https://github.com/bcanfield/mediamtx-connect/issues/358) [#347](https://github.com/bcanfield/mediamtx-connect/issues/347) [#368](https://github.com/bcanfield/mediamtx-connect/issues/368) [#359](https://github.com/bcanfield/mediamtx-connect/issues/359) [#348](https://github.com/bcanfield/mediamtx-connect/issues/348) [#369](https://github.com/bcanfield/mediamtx-connect/issues/369) [#370](https://github.com/bcanfield/mediamtx-connect/issues/370) [#340](https://github.com/bcanfield/mediamtx-connect/issues/340) [#341](https://github.com/bcanfield/mediamtx-connect/issues/341) [#342](https://github.com/bcanfield/mediamtx-connect/issues/342) [#343](https://github.com/bcanfield/mediamtx-connect/issues/343) [#344](https://github.com/bcanfield/mediamtx-connect/issues/344) [#345](https://github.com/bcanfield/mediamtx-connect/issues/345) [#346](https://github.com/bcanfield/mediamtx-connect/issues/346) [#347](https://github.com/bcanfield/mediamtx-connect/issues/347) [#348](https://github.com/bcanfield/mediamtx-connect/issues/348) [#349](https://github.com/bcanfield/mediamtx-connect/issues/349) [#293](https://github.com/bcanfield/mediamtx-connect/issues/293) [#304](https://github.com/bcanfield/mediamtx-connect/issues/304)

### Bug Fixes

* **deps:** update all non-major dependencies ([#333](https://github.com/bcanfield/mediamtx-connect/issues/333)) ([50692e7](https://github.com/bcanfield/mediamtx-connect/commit/50692e7e1677720f00e7e5dcadb34eb6129c2dda))

## [2.5.3](https://github.com/bcanfield/mediamtx-connect/compare/2.5.2...2.5.3) (2026-08-11)

### Bug Fixes

* **deps:** update all non-major dependencies ([#331](https://github.com/bcanfield/mediamtx-connect/issues/331)) ([2f531b3](https://github.com/bcanfield/mediamtx-connect/commit/2f531b3d3c6454785530d56170308f363b56784c))
* **deps:** update all non-major dependencies ([#332](https://github.com/bcanfield/mediamtx-connect/issues/332)) ([5180dff](https://github.com/bcanfield/mediamtx-connect/commit/5180dff58c446cbfb440a862660bbc78f9f96fae))

## [2.5.2](https://github.com/bcanfield/mediamtx-connect/compare/2.5.1...2.5.2) (2026-08-10)

### Bug Fixes

* **deps:** update all non-major dependencies ([#330](https://github.com/bcanfield/mediamtx-connect/issues/330)) ([69cf976](https://github.com/bcanfield/mediamtx-connect/commit/69cf976c5a6cbc5013e32bbfc9f7a62adcc848df))

## [2.5.1](https://github.com/bcanfield/mediamtx-connect/compare/2.5.0...2.5.1) (2026-08-08)

### Bug Fixes

* **deps:** update all non-major dependencies ([#328](https://github.com/bcanfield/mediamtx-connect/issues/328)) ([a872316](https://github.com/bcanfield/mediamtx-connect/commit/a872316f42e51be21652467f231b3d2248efdea8))
* **deps:** update all non-major dependencies ([#329](https://github.com/bcanfield/mediamtx-connect/issues/329)) ([9f5afc7](https://github.com/bcanfield/mediamtx-connect/commit/9f5afc7a9bc67db16175f7a3d952ce5b4e20175d))

## [2.5.0](https://github.com/bcanfield/mediamtx-connect/compare/2.4.0...2.5.0) (2026-08-06)

### Features

* Path configuration editing ([#325](https://github.com/bcanfield/mediamtx-connect/issues/325)) ([4a36ff7](https://github.com/bcanfield/mediamtx-connect/commit/4a36ff71bc72b40ca0b99978d73f2372c94fb550))

### Bug Fixes

* **deps:** update dependency tsx to v4.23.5 ([#327](https://github.com/bcanfield/mediamtx-connect/issues/327)) ([5c4bcaf](https://github.com/bcanfield/mediamtx-connect/commit/5c4bcaf8555b71b8ee2fb7a70d0b89b194a0419d))

## [2.4.0](https://github.com/bcanfield/mediamtx-connect/compare/2.3.0...2.4.0) (2026-08-05)

### Features

* Path deletion ([#322](https://github.com/bcanfield/mediamtx-connect/issues/322)) ([433c4fd](https://github.com/bcanfield/mediamtx-connect/commit/433c4fd56f1d9e4e0c1ceb677f465a4db726b57f))
* Per-path detail page ([#321](https://github.com/bcanfield/mediamtx-connect/issues/321)) ([7235983](https://github.com/bcanfield/mediamtx-connect/commit/7235983038b09c634504c5e8dd512b50297be7c1))
* Warn on the live view when MediaMTX advertises only loopback WebRTC hosts ([#319](https://github.com/bcanfield/mediamtx-connect/issues/319)) ([f87461e](https://github.com/bcanfield/mediamtx-connect/commit/f87461e8c02441d4b4e6966af6d3346dc1d1a527))

### Bug Fixes

* **deps:** update all non-major dependencies ([#320](https://github.com/bcanfield/mediamtx-connect/issues/320)) ([bd4d6a1](https://github.com/bcanfield/mediamtx-connect/commit/bd4d6a178c08c494d4e1c385267b15aa8ee6bcc1))

## [2.3.0](https://github.com/bcanfield/mediamtx-connect/compare/2.2.0...2.3.0) (2026-08-03)

### Features

* Guided RTSP add-camera wizard ([#317](https://github.com/bcanfield/mediamtx-connect/issues/317)) ([b78f97c](https://github.com/bcanfield/mediamtx-connect/commit/b78f97c4ec5581b0dea5e6930619aa295103b8f3))

### Bug Fixes

* **deps:** update all non-major dependencies ([#315](https://github.com/bcanfield/mediamtx-connect/issues/315)) ([fb75494](https://github.com/bcanfield/mediamtx-connect/commit/fb75494f422069fb8f6e05bfa725269c1f9f0dda))
* **deps:** update all non-major dependencies ([#318](https://github.com/bcanfield/mediamtx-connect/issues/318)) ([44fa6a4](https://github.com/bcanfield/mediamtx-connect/commit/44fa6a442733432c0485b872ca9bb9c9c8da31d5))

## [2.2.0](https://github.com/bcanfield/mediamtx-connect/compare/2.1.7...2.2.0) (2026-08-01)

### Features

* Paths catalog page ([#313](https://github.com/bcanfield/mediamtx-connect/issues/313)) ([713ef6f](https://github.com/bcanfield/mediamtx-connect/commit/713ef6f974afea5c1f52ff5896f2bbc6321cc997)), closes [#291](https://github.com/bcanfield/mediamtx-connect/issues/291)

### Bug Fixes

* `pnpm check --since` with no ref silently checks the working tree instead ([#302](https://github.com/bcanfield/mediamtx-connect/issues/302)) ([5fe3c92](https://github.com/bcanfield/mediamtx-connect/commit/5fe3c9242966a4f71fca0f584f6437c13ea14875)), closes [#300](https://github.com/bcanfield/mediamtx-connect/issues/300)
* Path config page dead-ends for idle wildcard-backed streams ([#311](https://github.com/bcanfield/mediamtx-connect/issues/311)) ([8c4c627](https://github.com/bcanfield/mediamtx-connect/commit/8c4c62749c50dbbc19febc3f1cd331bb4e470918)), closes [#209](https://github.com/bcanfield/mediamtx-connect/issues/209)
* Record toggle has no pending/optimistic state ([#310](https://github.com/bcanfield/mediamtx-connect/issues/310)) ([5c90761](https://github.com/bcanfield/mediamtx-connect/commit/5c90761bfd73ed835a62da67faecdb39a2442e6e)), closes [#206](https://github.com/bcanfield/mediamtx-connect/issues/206)
* webrtcAdditionalHosts hardcodes 127.0.0.1 — remote deployments silently lose WebRTC ([#314](https://github.com/bcanfield/mediamtx-connect/issues/314)) ([4e28f7a](https://github.com/bcanfield/mediamtx-connect/commit/4e28f7a3983f0851ea2a2789050a39f8b4c8efc7)), closes [#212](https://github.com/bcanfield/mediamtx-connect/issues/212)

## [2.1.7](https://github.com/bcanfield/mediamtx-connect/compare/2.1.6...2.1.7) (2026-07-31)

### Bug Fixes

* make the verify gate work without pnpm on its PATH ([#303](https://github.com/bcanfield/mediamtx-connect/issues/303)) ([4e11703](https://github.com/bcanfield/mediamtx-connect/commit/4e11703c8a1943d52972671bea2a581b56bcd0a2)), closes [#300](https://github.com/bcanfield/mediamtx-connect/issues/300)

## [2.1.6](https://github.com/bcanfield/mediamtx-connect/compare/2.1.5...2.1.6) (2026-07-30)

### Bug Fixes

* hold conventionalcommits preset at 9.x so release notes render ([#298](https://github.com/bcanfield/mediamtx-connect/issues/298)) ([3807101](https://github.com/bcanfield/mediamtx-connect/commit/380710110923ba678032c3ec761c5f7c1c102bb1))

## [2.1.5](https://github.com/bcanfield/mediamtx-connect/compare/2.1.4...2.1.5) (2026-07-29)

## [2.1.4](https://github.com/bcanfield/mediamtx-connect/compare/2.1.3...2.1.4) (2026-07-18)

### Bug Fixes

* Bugfixes, translations, error fixes ([49b1357](https://github.com/bcanfield/mediamtx-connect/commit/49b1357f7aa0909a1cbaaee960570b5d0a2b7e6a))
* Theming, spacing, bugfixes ([4e04022](https://github.com/bcanfield/mediamtx-connect/commit/4e04022929516bbd4759497c3ae8940ccd2e77a0))

## [2.1.3](https://github.com/bcanfield/mediamtx-connect/compare/2.1.2...2.1.3) (2026-07-10)

### Bug Fixes

* **deps:** update nextjs monorepo to v16.2.10 ([#163](https://github.com/bcanfield/mediamtx-connect/issues/163)) ([d6f0053](https://github.com/bcanfield/mediamtx-connect/commit/d6f0053debddebbe88e81759d0df99bfe73dc768))

## [2.1.2](https://github.com/bcanfield/mediamtx-connect/compare/2.1.1...2.1.2) (2026-06-13)

### Bug Fixes

* **deps:** update nextjs monorepo to v16.2.9 ([#149](https://github.com/bcanfield/mediamtx-connect/issues/149)) ([2e959e9](https://github.com/bcanfield/mediamtx-connect/commit/2e959e967ae35022f33113773eaaca2e3074b313))

## [2.1.1](https://github.com/bcanfield/mediamtx-connect/compare/2.1.0...2.1.1) (2026-06-07)

### Bug Fixes

* **deps:** update nextjs monorepo to v16.2.7 ([#127](https://github.com/bcanfield/mediamtx-connect/issues/127)) ([a92a80b](https://github.com/bcanfield/mediamtx-connect/commit/a92a80b1d8797a28d5afb04eeee4ef970b50c41c))

## [2.1.0](https://github.com/bcanfield/mediamtx-connect/compare/2.0.1...2.1.0) (2026-05-11)

### Features

* Expand i18n to 30 locales with translation-status guard ([3470ef5](https://github.com/bcanfield/mediamtx-connect/commit/3470ef5dd56431b5cb547ccf68fc9d794c13a603))

## [2.0.1](https://github.com/bcanfield/mediamtx-connect/compare/2.0.0...2.0.1) (2026-05-11)

### Bug Fixes

* **deps:** update nextjs monorepo to v16.2.6 ([#111](https://github.com/bcanfield/mediamtx-connect/issues/111)) ([3ecf372](https://github.com/bcanfield/mediamtx-connect/commit/3ecf372b7c8447d0edebe0ce6a476bd82a42ac63))

## [2.0.0](https://github.com/bcanfield/mediamtx-connect/compare/1.5.0...2.0.0) (2026-05-09)

### ⚠ BREAKING CHANGES

* feature-folder restructure under `src/features/*`; `process.env` access centralized through `@/lib/env`; shadcn-based UI shell replaces v1 layout (Sidebar + SidebarInset, redesigned Live View / Recordings / Client Config / MediaMTX Config pages); v1 internal layout removed.

### Features

* v2 — rewrite, test pyramid, UI redesign, robots ([#96](https://github.com/bcanfield/mediamtx-connect/issues/96)) ([c8105fe](https://github.com/bcanfield/mediamtx-connect/commit/c8105fe102581d896ae4e11c550e1b1c09062c79))

# [1.5.0](https://github.com/bcanfield/mediamtx-connect/compare/1.4.2...1.5.0) (2026-05-09)


### Bug Fixes

* bump Node.js to 22 in release job to satisfy semantic-release requirement ([#93](https://github.com/bcanfield/mediamtx-connect/issues/93)) ([ebae5fe](https://github.com/bcanfield/mediamtx-connect/commit/ebae5fea7c15da0d14f54f11840bd87bc70393d7))


### Features

* Organize for automaker ([97ff358](https://github.com/bcanfield/mediamtx-connect/commit/97ff3582892bbd3be6b2b3bfe49e009e0a2d3a58))
* Revive Repo ([524d8d4](https://github.com/bcanfield/mediamtx-connect/commit/524d8d4d67913308f537a3798f423509f110a0df)), closes [#71](https://github.com/bcanfield/mediamtx-connect/issues/71) [#66](https://github.com/bcanfield/mediamtx-connect/issues/66) [#66](https://github.com/bcanfield/mediamtx-connect/issues/66) [#62](https://github.com/bcanfield/mediamtx-connect/issues/62) [#66](https://github.com/bcanfield/mediamtx-connect/issues/66)

## [1.4.2](https://github.com/bcanfield/mediamtx-connect/compare/1.4.1...1.4.2) (2023-12-21)


### Bug Fixes

* Enhance recording viewing ([55cbe8e](https://github.com/bcanfield/mediamtx-connect/commit/55cbe8e89cb91961ab2be01aabd6c7f8584d7ed6))

## [1.4.1](https://github.com/bcanfield/mediamtx-connect/compare/1.4.0...1.4.1) (2023-12-21)


### Bug Fixes

* Add base path to work smoothly behind nginx reverse proxy ([fcba828](https://github.com/bcanfield/mediamtx-connect/commit/fcba8288e302cea9aee5bedbef6a822447e70e48))
* Add redirect following up basepath addition ([23edc04](https://github.com/bcanfield/mediamtx-connect/commit/23edc04c7b183ac0ce143e1a56ed0e0fdbe6e5b7))

# [1.4.0](https://github.com/bcanfield/mediamtx-connect/compare/1.3.8...1.4.0) (2023-12-17)


### Bug Fixes

* Migrate Prisma before Cross-Browser Tests ([72d0424](https://github.com/bcanfield/mediamtx-connect/commit/72d0424ffdb43ade18177330d977289f5f7263bd))
* Update Cypress Tests to match updated UI ([5ae62cf](https://github.com/bcanfield/mediamtx-connect/commit/5ae62cf3e0431687becf278d4b2209dfdb88e23e))


### Features

* Add forms for configuring MediaMTX API ([#57](https://github.com/bcanfield/mediamtx-connect/issues/57)) ([bbb2b0a](https://github.com/bcanfield/mediamtx-connect/commit/bbb2b0a3dbc578d432de8a2fab6e9f86dce7422e))

## [1.3.8](https://github.com/bcanfield/mediamtx-connect/compare/1.3.7...1.3.8) (2023-12-14)


### Bug Fixes

* **deps:** update dependency pino to v8.17.1 ([f8ff227](https://github.com/bcanfield/mediamtx-connect/commit/f8ff22760e9f649542f55b706d518f75a37488be))

## [1.3.7](https://github.com/bcanfield/mediamtx-connect/compare/1.3.6...1.3.7) (2023-12-13)


### Bug Fixes

* **deps:** update dependency pino to v8.17.0 ([1065990](https://github.com/bcanfield/mediamtx-connect/commit/10659906b4fc52fbce4eefe9e0fffcc3bbd0abcc))

## [1.3.6](https://github.com/bcanfield/mediamtx-connect/compare/1.3.5...1.3.6) (2023-12-12)


### Bug Fixes

* **deps:** update dependency @typescript-eslint/eslint-plugin to v6.14.0 ([bdfbe0f](https://github.com/bcanfield/mediamtx-connect/commit/bdfbe0fc104f1dee69d1b904001be269ff359dd6))

## [1.3.5](https://github.com/bcanfield/mediamtx-connect/compare/1.3.4...1.3.5) (2023-12-07)


### Bug Fixes

* **deps:** update dependency hls.js to v1.4.13 ([9a957d4](https://github.com/bcanfield/mediamtx-connect/commit/9a957d44079c7de072f6735a4c3ddf63bd188679))

## [1.3.4](https://github.com/bcanfield/mediamtx-connect/compare/1.3.3...1.3.4) (2023-12-05)


### Bug Fixes

* **deps:** update dependency @typescript-eslint/eslint-plugin to v6.13.2 ([a6628a2](https://github.com/bcanfield/mediamtx-connect/commit/a6628a2e9e14302cd497088870fea5f03d1361f3))

## [1.3.3](https://github.com/bcanfield/mediamtx-connect/compare/1.3.2...1.3.3) (2023-12-04)


### Bug Fixes

* **deps:** update dependency tailwind-merge to v2.1.0 ([e1ce8ea](https://github.com/bcanfield/mediamtx-connect/commit/e1ce8ea7d722bb5b6a5ddbfa69e5d37ebc684caa))

## [1.3.2](https://github.com/bcanfield/mediamtx-connect/compare/1.3.1...1.3.2) (2023-11-30)


### Bug Fixes

* Add alerts when directories dont exist ([92ae1e5](https://github.com/bcanfield/mediamtx-connect/commit/92ae1e5255cda879aeb90217d4ea6d2cf116675a))

## [1.3.1](https://github.com/bcanfield/mediamtx-connect/compare/v1.3.0...1.3.1) (2023-11-29)


### Bug Fixes

* Fix semantic release tag format ([7bcb8af](https://github.com/bcanfield/mediamtx-connect/commit/7bcb8af5db631bf8b9fdcc100fa4cb1afb498396))

# [1.3.0](https://github.com/bcanfield/mediamtx-connect/compare/v1.2.0...v1.3.0) (2023-11-29)


### Bug Fixes

* Add Linux webkit dependency ([1a64149](https://github.com/bcanfield/mediamtx-connect/commit/1a64149aedcc95ebcc4324fe221424ddfbbc76cd))


### Features

* Cross-browser testing and bugfixes on Docker setup ([d76134e](https://github.com/bcanfield/mediamtx-connect/commit/d76134e857e2bc1bd7c6c1226732e9074ffd7730))

# [1.2.0](https://github.com/bcanfield/mediamtx-connect/compare/v1.1.0...v1.2.0) (2023-11-28)


### Bug Fixes

* **deps:** update dependency next to v14.0.3 ([44ac2a0](https://github.com/bcanfield/mediamtx-connect/commit/44ac2a0e8ea88915a2d7025a7a4011a47added4e))


### Features

* Rename app ([#25](https://github.com/bcanfield/mediamtx-connect/issues/25)) ([e9acd20](https://github.com/bcanfield/mediamtx-connect/commit/e9acd2080ab5f4fc67970efaafdb942eebd4250e))

# [1.1.0](https://github.com/bcanfield/nextstream/compare/v1.0.1...v1.1.0) (2023-11-28)


### Bug Fixes

* **deps:** update dependency @typescript-eslint/eslint-plugin to v6.13.1 ([f7ec68a](https://github.com/bcanfield/nextstream/commit/f7ec68a375d97ca62c89d685043b6418f6f06407))


### Features

* Live Stream, Recordings, other general project enhancements ([#22](https://github.com/bcanfield/nextstream/issues/22)) ([60793c1](https://github.com/bcanfield/nextstream/commit/60793c179a2a26bbdd42978c576ea0f3ecf5a9cc))

## [1.0.1](https://github.com/bcanfield/nextstream/compare/v1.0.0...v1.0.1) (2023-11-27)


### Bug Fixes

* **deps:** update dependency @typescript-eslint/eslint-plugin to v6.13.0 ([37bd6fb](https://github.com/bcanfield/nextstream/commit/37bd6fb800643e66ca32eb859d599f96b5fad646))

# 1.0.0 (2023-11-22)


### Bug Fixes

* Tailwind config ([ce31f32](https://github.com/bcanfield/nextstream/commit/ce31f32f7e2dad0fd710c61d706cfd9a0cb0d727))


### Features

* Initial Commit ([81a8585](https://github.com/bcanfield/nextstream/commit/81a85855cc4a520d0dfcf86528f96400b2048c34))
