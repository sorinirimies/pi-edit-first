# Changelog

Generated from [Conventional Commits](https://www.conventionalcommits.org) by
[git-cliff](https://git-cliff.org). Do not edit by hand.

## [0.2.10](https://github.com/sorinirimies/pi-edit-first/releases/tag/v0.2.10) — 2027-01-02


### 🐛 Fixes

- **ci:** Override vulnerable minimatch and settle pi-ai's AWS pin ([`89eea3c`](https://github.com/sorinirimies/pi-edit-first/commit/89eea3cb4701b7d659fba5a9c3f602e4844dd70e))
- Guard every reading of a write path on both pi generations ([`9b77da0`](https://github.com/sorinirimies/pi-edit-first/commit/9b77da04b83bb530771f5b369834b1d836be4ed8))

### 🔧 Build & CI

- **deps:** Bump taiki-e/install-action from 2.91.3 to 2.91.8 (#20) ([`d73d5da`](https://github.com/sorinirimies/pi-edit-first/commit/d73d5da46ca5625dcaf3bc4ab0ab2a216453c4ae))
- **deps:** Bump Gitea workflow actions ([`8fb51c9`](https://github.com/sorinirimies/pi-edit-first/commit/8fb51c938e3b3d557879795acedf5aec7ef73582))
## [0.2.9](https://github.com/sorinirimies/pi-edit-first/releases/tag/v0.2.9) — 2026-12-23


### 🐛 Fixes

- **ci:** Reject stale dependency update artifacts ([`7c216cc`](https://github.com/sorinirimies/pi-edit-first/commit/7c216cc3bb68b49073f9dbded2bfa9c837bfef45))
## [0.2.7](https://github.com/sorinirimies/pi-edit-first/releases/tag/v0.2.7) — 2026-12-22


### 🐛 Fixes

- **ci:** Override vulnerable semver dependency ([`09aa410`](https://github.com/sorinirimies/pi-edit-first/commit/09aa410eae6f2cbf4b1128f3ac375bdc5e735d61))

### 🔧 Build & CI

- Mirror the default branch and tags to Codeberg ([`bbca2a2`](https://github.com/sorinirimies/pi-edit-first/commit/bbca2a266d5ca14e39f743fb44a07a81d8a71b22))
- Skip the Git LFS pre-push check when mirroring to Codeberg ([`bc63e79`](https://github.com/sorinirimies/pi-edit-first/commit/bc63e7936dfff013bc91fbca91676a8950db3940))
- **deps:** Bump Gitea workflow actions ([`c70fcf2`](https://github.com/sorinirimies/pi-edit-first/commit/c70fcf23f980eab18504edc319935f429c3d4332))
- Move Codeberg mirror push into a tested nu script ([`fc9120b`](https://github.com/sorinirimies/pi-edit-first/commit/fc9120b824a374ef0253f9294b54da530c170998))
- **deps:** Bump taiki-e/install-action from 2.90.11 to 2.90.17 (#16) ([`cf87f4a`](https://github.com/sorinirimies/pi-edit-first/commit/cf87f4a3af573bbd18061c5e18a585dd011d9498))
- **deps:** Bump taiki-e/install-action from 2.90.17 to 2.90.19 (#18) ([`084726a`](https://github.com/sorinirimies/pi-edit-first/commit/084726a30a159c3a5103a06f1a7697d2a3c44b2a))
- **deps:** Bump Gitea workflow actions ([`f657c35`](https://github.com/sorinirimies/pi-edit-first/commit/f657c35c5e0d43d6103e5e21e7c7519ef1f0dcc0))
- **deps:** Bump taiki-e/install-action from 2.90.19 to 2.91.3 (#19) ([`9324dbe`](https://github.com/sorinirimies/pi-edit-first/commit/9324dbe02fd151dc209d939662f9fe5c2e01bd25))
- **deps:** Bump Gitea workflow actions ([`92e0998`](https://github.com/sorinirimies/pi-edit-first/commit/92e0998a5a67e9112dc836814b614b7e49267301))
- **deps:** Bump actions/setup-node from 7.1.0 to 7.2.0 (#17) ([`7a0b9cf`](https://github.com/sorinirimies/pi-edit-first/commit/7a0b9cf172f2ea684cebcb3025220d4278da39fe))

### 🧹 Chores

- **license:** Dual license under MIT OR Apache-2.0 ([`f99304b`](https://github.com/sorinirimies/pi-edit-first/commit/f99304b7a1020878e115eb414a754b9d8692fe85))
## [0.2.6](https://github.com/sorinirimies/pi-edit-first/releases/tag/v0.2.6) — 2026-12-05


### 🐛 Fixes

- Read both npm pack --json shapes in the quality gate (npm 12) ([`98ccf71`](https://github.com/sorinirimies/pi-edit-first/commit/98ccf712729814b22e3f352bc6f665e87ffcecc0))

### 🔧 Build & CI

- Run macOS nightly in macos.yml, not on every push ([`280286c`](https://github.com/sorinirimies/pi-edit-first/commit/280286ca1de800b9a48d2ad864cdbfe52a215649))
## [0.2.5](https://github.com/sorinirimies/pi-edit-first/releases/tag/v0.2.5) — 2026-12-04


### 🐛 Fixes

- **ci:** Override vulnerable transitive deps for security audit ([`55d3c48`](https://github.com/sorinirimies/pi-edit-first/commit/55d3c486ab5eb285a6fcb4f5703ed6f4efe0e45e))

### 🔧 Build & CI

- **deps:** Bump Gitea workflow actions ([`db32c9d`](https://github.com/sorinirimies/pi-edit-first/commit/db32c9d783da1df97d824371491c1adfe73fbbf5))
- **deps:** Bump taiki-e/install-action from 2.88.1 to 2.90.3 (#10) ([`152bd7f`](https://github.com/sorinirimies/pi-edit-first/commit/152bd7febf4f62ac88d0b3370ff6d1fec2d6adc2))
- **deps:** Bump Gitea workflow actions ([`4c61ddb`](https://github.com/sorinirimies/pi-edit-first/commit/4c61ddb08962cd48d21ea8324bf3045b1f458c73))
- **auto-merge:** Gate on dependabot/ head branch, not actor (#12) ([`a3d3c7c`](https://github.com/sorinirimies/pi-edit-first/commit/a3d3c7cb2ee2d9ba32fef45501c586c39997ebaa))
- **deps:** Bump hustcer/setup-nu from 3.29 to 3.30 (#11) ([`702cb29`](https://github.com/sorinirimies/pi-edit-first/commit/702cb295a6d699a1714bf1b99c6aa1657879ca81))
- **deps:** Bump taiki-e/install-action from 2.90.3 to 2.90.6 (#13) ([`39aa8a3`](https://github.com/sorinirimies/pi-edit-first/commit/39aa8a3228b2385031793cb5ce49bf7da1df21de))
- **deps:** Bump Gitea workflow actions ([`a5fab46`](https://github.com/sorinirimies/pi-edit-first/commit/a5fab468a7720dc70a0a1cdbc8d08181233f8f20))
- **deps:** Open an issue when the nightly fails; fix header comment ([`d4ef998`](https://github.com/sorinirimies/pi-edit-first/commit/d4ef99805a48d8965743c7036ce82921482a8a73))
- **deps:** Move the nightly failure notice into scripts/ci/notify_failure.nu ([`2be543e`](https://github.com/sorinirimies/pi-edit-first/commit/2be543e33873c17ec88ca0ae289492d99ce2a177))
- **deps:** Bump taiki-e/install-action from 2.90.6 to 2.90.11 (#15) ([`9f616f2`](https://github.com/sorinirimies/pi-edit-first/commit/9f616f2af75069051b12fee3a0c5f59e16cd1c51))
- **deps:** Bump Gitea workflow actions ([`0a1c125`](https://github.com/sorinirimies/pi-edit-first/commit/0a1c1257b1ed1f9bb2019ee3039462d85b4cea2e))

### 🧹 Chores

- Nightly dev-tooling lockfile update 2026-11-09 (not released) ([`3fa44dc`](https://github.com/sorinirimies/pi-edit-first/commit/3fa44dc1784d156db9dc397f7826d4fd7bf5ccdf))
- Nightly dev-tooling lockfile update 2026-11-10 (not released) ([`2f603e3`](https://github.com/sorinirimies/pi-edit-first/commit/2f603e3f94c1c204d7c91ce2b8d3ba2ea9d35d07))
- Nightly dev-tooling lockfile update 2026-11-11 (not released) ([`0195e56`](https://github.com/sorinirimies/pi-edit-first/commit/0195e5668233527d2aa81a23093b122499e719ee))
- Nightly dev-tooling lockfile update 2026-11-12 (not released) ([`0c92152`](https://github.com/sorinirimies/pi-edit-first/commit/0c921526d748380cdfa8192e3ccd16c3c89e57b1))
- Nightly dev-tooling lockfile update 2026-11-13 (not released) ([`ce1cc60`](https://github.com/sorinirimies/pi-edit-first/commit/ce1cc605f62938b44548b39effdcdab460711e4a))
- Nightly dev-tooling lockfile update 2026-11-17 (not released) ([`9cdf9b9`](https://github.com/sorinirimies/pi-edit-first/commit/9cdf9b9ce89a891df894bc5d9b56daa3d37c4900))
- Nightly dev-tooling lockfile update 2026-11-18 (not released) ([`4907891`](https://github.com/sorinirimies/pi-edit-first/commit/49078919ab8d269350027cea0b5dfd9c68c62ab4))
- Nightly dev-tooling lockfile update 2026-11-20 (not released) ([`cfbf194`](https://github.com/sorinirimies/pi-edit-first/commit/cfbf1941d17f38a461e77c02d260105155fca5da))
- Nightly dev-tooling lockfile update 2026-11-21 (not released) ([`24d2208`](https://github.com/sorinirimies/pi-edit-first/commit/24d2208abbc939010e7f7a0c8ee5b328fdf2542f))
- Nightly dev-tooling lockfile update 2026-11-22 (not released) ([`90291d6`](https://github.com/sorinirimies/pi-edit-first/commit/90291d6c210238d0d95dc2394b69ce3db3dcc9e1))
- Nightly dev-tooling lockfile update 2026-11-24 (not released) ([`3fbc5af`](https://github.com/sorinirimies/pi-edit-first/commit/3fbc5af95a8fb7a6c7494e0e5922f6ccb6d1f06a))
## [0.2.4](https://github.com/sorinirimies/pi-edit-first/releases/tag/v0.2.4) — 2026-11-08


### 🐛 Fixes

- **ci:** Nightly commit step accepts bool arg from nu ([`194a359`](https://github.com/sorinirimies/pi-edit-first/commit/194a359e3e077bc253825469076fffcc8f116c7f))

### 🔧 Build & CI

- **deps:** Bump Gitea workflow actions ([`3799607`](https://github.com/sorinirimies/pi-edit-first/commit/3799607469fb8acf2e35e411100e2e99794bd329))
- Align tooling with the plugin template ([`b2bc0ba`](https://github.com/sorinirimies/pi-edit-first/commit/b2bc0ba9939c784a8f0351a957d4e562fa17ffef))
- Scan the git history for secrets with gitleaks ([`a591ece`](https://github.com/sorinirimies/pi-edit-first/commit/a591ececdc0790d06e2d6e09af9bcb9d8f19b925))

### 🧹 Chores

- Nightly dev-tooling lockfile update 2026-11-03 (not released) ([`d918992`](https://github.com/sorinirimies/pi-edit-first/commit/d9189929af77561b2e7989993012f08a02170af0))
- Nightly dev-tooling lockfile update 2026-11-08 (not released) ([`96c03d8`](https://github.com/sorinirimies/pi-edit-first/commit/96c03d8cb57fbdda737a0ab35fc6a146fb3ba305))
## [0.2.3](https://github.com/sorinirimies/pi-edit-first/releases/tag/v0.2.3) — 2026-11-02


### 🐛 Fixes

- **ci:** A 409 from the other host publishing the same version first is not a failure ([`9b49913`](https://github.com/sorinirimies/pi-edit-first/commit/9b499137dbec86998e34f5d087703c40eeff693c))

### 📚 Docs

- **readme:** Add the Audit and Fuzz badges ([`07f8f6e`](https://github.com/sorinirimies/pi-edit-first/commit/07f8f6e301334086344c1257113563c2199850c5))
- This repo's agent rules as a project skill in .agents/skills ([`8d3793a`](https://github.com/sorinirimies/pi-edit-first/commit/8d3793abe27cb51ff17bd94371e93c464382cefc))
- Drop the per-repo agent rules skill; the shared skills cover it ([`bd361ff`](https://github.com/sorinirimies/pi-edit-first/commit/bd361ff6a4e46096d76b4e5d3d2f53d5994447ca))

### 🔧 Build & CI

- **deps-dev:** Pin minimatch 11.0.3 via overrides ([`40a704b`](https://github.com/sorinirimies/pi-edit-first/commit/40a704b9a8a4616f939d2d03be5a131e2ff0da59))
- Cut a release from the Release workflow (bump, changelog, tag, push, publish) ([`6e9f140`](https://github.com/sorinirimies/pi-edit-first/commit/6e9f14095baec4c6280dbe3ec7cdad7fbb9508f3))
- **deps:** Bump taiki-e/install-action from 2.87.31 to 2.88.1 (#8) ([`5fcb5c6`](https://github.com/sorinirimies/pi-edit-first/commit/5fcb5c6c5a4fddfc79c6094f512045c5626d3bf0))

### 🧹 Chores

- Nightly dev-tooling lockfile update 2026-11-01 (not released) ([`b8d0e56`](https://github.com/sorinirimies/pi-edit-first/commit/b8d0e565c6d43feacf03fcbe2b7aa26d6180fb11))
## [0.2.2](https://github.com/sorinirimies/pi-edit-first/releases/tag/v0.2.2) — 2026-10-31


### 🐛 Fixes

- `?` in an ignore glob matches one character (it reached the RegExp unescaped and threw on every tool call) ([`5a905c0`](https://github.com/sorinirimies/pi-edit-first/commit/5a905c0efb9f1d7506de11b9c46c3607e51896cc))

### 🧪 Tests

- Seeded fuzz tests (FUZZ_ITERS / FUZZ_SEED; a failure prints the seed that reproduces it) ([`9563eb3`](https://github.com/sorinirimies/pi-edit-first/commit/9563eb389b0e31d995287db599a6e84907b70b17))

### 🔧 Build & CI

- Fuzz and Security workflows on GitHub and Gitea ([`b043cb1`](https://github.com/sorinirimies/pi-edit-first/commit/b043cb11bb4f48f5205a64631a9ccef7c2e1f519))
## [0.2.1](https://github.com/sorinirimies/pi-edit-first/releases/tag/v0.2.1) — 2026-10-31


### 🔧 Build & CI

- **deps-dev:** Pin undici 8.12.3 via overrides ([`78a6c9e`](https://github.com/sorinirimies/pi-edit-first/commit/78a6c9e7d6e4ae761bb2ba7f926d1df92632bef9))
- Keep .gitea workflow actions up to date; auto-merge needs GH_PAT for action bumps ([`c697b14`](https://github.com/sorinirimies/pi-edit-first/commit/c697b14ab08d7ddd3d08b1113113a3ef00314297))
- **deps:** Bump Gitea workflow actions ([`d230115`](https://github.com/sorinirimies/pi-edit-first/commit/d230115bdd869cfcf75d57601a974ae68b5e49d2))
- One nightly (GitHub); Gitea mirrors GitHub's main and tags hourly ([`c6eb52e`](https://github.com/sorinirimies/pi-edit-first/commit/c6eb52ec57efd8fa7ed3d812e4c7a8822cec1024))

### 🧹 Chores

- Nightly dev-tooling lockfile update 2026-10-31 (not released) ([`ea168ae`](https://github.com/sorinirimies/pi-edit-first/commit/ea168ae53ca47c3f7ebd8eebbbdd26b248ae1b42))
- Nightly dev-tooling lockfile update 2026-10-31 (not released) ([`e48d074`](https://github.com/sorinirimies/pi-edit-first/commit/e48d0749f5f29b0ef378d55f749ffa67557dac51))
- Merge Gitea's main (both hosts ran their own nightly) ([`3dac1d7`](https://github.com/sorinirimies/pi-edit-first/commit/3dac1d76169facf1ffd3cac0ac15257764d3e6f2))
## [0.2.0](https://github.com/sorinirimies/pi-edit-first/releases/tag/v0.2.0) — 2026-10-30


### ✨ Features

- One-shot allow, spelling-proof ignore, command usage + completions ([`a16611c`](https://github.com/sorinirimies/pi-edit-first/commit/a16611c126a937e82b1d5b00dc385042889ceae4))

### 🔧 Build & CI

- Ignore commits already released via the other host's parallel nightly (no phantom patch release) ([`1768152`](https://github.com/sorinirimies/pi-edit-first/commit/17681520cfcc7b8f7051b1dcb016bd6705adcccd))
- **deps:** Bump taiki-e/install-action from 2.87.27 to 2.87.29 (#5) ([`24b7524`](https://github.com/sorinirimies/pi-edit-first/commit/24b7524a875d1bed6daee00e03ea78f7d1e804fb))
- **deps:** Bump hustcer/setup-nu from 3.28 to 3.29 (#6) ([`5e3908a`](https://github.com/sorinirimies/pi-edit-first/commit/5e3908a0dfa883844b0a258845d5ad96faa4f977))
- Auto-merge with GH_PAT, drop forbidden self-approve ([`88c4260`](https://github.com/sorinirimies/pi-edit-first/commit/88c42608e43dd2f19d23d16c3d578f49f39b5b81))
- **deps:** Bump taiki-e/install-action from 2.87.29 to 2.87.31 (#7) ([`71f12e2`](https://github.com/sorinirimies/pi-edit-first/commit/71f12e22b3e647bfd0f79d96061013f50c7f2870))

### 🧹 Chores

- Nightly dev-tooling lockfile update 2026-10-15 (not released) ([`c42a330`](https://github.com/sorinirimies/pi-edit-first/commit/c42a330a8518a36c6b5a6dceef12fea2cbc1c623))
- Nightly dev-tooling lockfile update 2026-10-16 (not released) ([`bcae717`](https://github.com/sorinirimies/pi-edit-first/commit/bcae7177638d5340a9394876626604b57195d7da))
- Nightly dev-tooling lockfile update 2026-10-20 (not released) ([`12efaed`](https://github.com/sorinirimies/pi-edit-first/commit/12efaeda0d0aa53ac0d37819e6e850bc7c0945e2))
- Nightly dev-tooling lockfile update 2026-10-21 (not released) ([`0dbd86a`](https://github.com/sorinirimies/pi-edit-first/commit/0dbd86abed57af0933e45ae47e40bac26904407b))
- Nightly dev-tooling lockfile update 2026-10-22 (not released) ([`ff75c5e`](https://github.com/sorinirimies/pi-edit-first/commit/ff75c5e17c5ba7d62ad2ce40b2665945be796a18))
- Nightly dev-tooling lockfile update 2026-10-23 (not released) ([`096e05d`](https://github.com/sorinirimies/pi-edit-first/commit/096e05d195274849087f7227b5c0ad5407ab34b7))
- Nightly dev-tooling lockfile update 2026-10-27 (not released) ([`4c0ba1b`](https://github.com/sorinirimies/pi-edit-first/commit/4c0ba1bddfcdedd302ef0ee357facf6f074dbd73))
- Nightly dev-tooling lockfile update 2026-10-29 (not released) ([`5604f6d`](https://github.com/sorinirimies/pi-edit-first/commit/5604f6dc8ea97f3bef46717d2770a7d580e58ab7))
- Nightly dev-tooling lockfile update 2026-10-30 (not released) ([`e053043`](https://github.com/sorinirimies/pi-edit-first/commit/e053043c232f880f68cf9f6c872bbc52fbd62e5e))
- Ignore the local .codegraph index ([`e0047f5`](https://github.com/sorinirimies/pi-edit-first/commit/e0047f571d5a2ae89fadcb9c9df41137b2c52222))
## [0.1.9](https://github.com/sorinirimies/pi-edit-first/releases/tag/v0.1.9) — 2026-10-15


### 🔧 Build & CI

- Publish only when a runtime dependency really upgrades (or feat/fix/perf); dev-tooling updates no longer release ([`3c71170`](https://github.com/sorinirimies/pi-edit-first/commit/3c7117041d6fa7d281c45d3f02b0697d46622aa0))

### 🧹 Chores

- **justfile:** Push/pull current branch instead of hardcoded main ([`ec260a6`](https://github.com/sorinirimies/pi-edit-first/commit/ec260a6580116945306b7f347b1a843244cc3a70))
- Nightly dev-tooling lockfile update 2026-10-15 (not released) ([`40a6fd1`](https://github.com/sorinirimies/pi-edit-first/commit/40a6fd13ed67ff59afad4dce470897b997357e22))
## [0.1.8](https://github.com/sorinirimies/pi-edit-first/releases/tag/v0.1.8) — 2026-10-14


### 📚 Docs

- Separate install commands for individual copy ([`6295e15`](https://github.com/sorinirimies/pi-edit-first/commit/6295e15bf9448635e8a260f38707672a0f232d56))
- Separate install commands for individual copy ([`5b4fe19`](https://github.com/sorinirimies/pi-edit-first/commit/5b4fe19f545a491d0bbee943658eba6caa3b0b1e))

### 🔧 Build & CI

- Don't release on ci(deps) (GitHub Actions) bumps ([`950a74d`](https://github.com/sorinirimies/pi-edit-first/commit/950a74d39098dbb8031dbdcd66dabae81cabd053))
- Don't release on ci(deps) (GitHub Actions) bumps ([`ef1be66`](https://github.com/sorinirimies/pi-edit-first/commit/ef1be665ba3066e05340efabdc4f90064074862f))
## [0.1.7](https://github.com/sorinirimies/pi-edit-first/releases/tag/v0.1.7) — 2026-10-13


### 🔧 Build & CI

- Restore the Gitea nightly and release workflows (both hosts run the full pipeline in parallel) ([`fc6472d`](https://github.com/sorinirimies/pi-edit-first/commit/fc6472d4d401dd5532539af4d4a16c377f30c0c2))

### 🧹 Chores

- Just recipes to push, pull and force-push to several remotes (push-all, pull-all, push-tags-all, *-force, sync-starscream, setup-remotes; release-push goes to every remote) ([`fdf9ecf`](https://github.com/sorinirimies/pi-edit-first/commit/fdf9ecff67d16f1735225ad5b79c56ab4c35e8ce))
- Justfile remotes and release recipes in the gitkraft style (gitea-microlab, gitea-starscream, gitea-nexus-lab: push, pull, release, sync, all-remotes and force variants; unconfigured remotes are skipped) ([`dc852f0`](https://github.com/sorinirimies/pi-edit-first/commit/dc852f08983714c37bd36ed43e7049a2d9ed35b8))
## [0.1.6](https://github.com/sorinirimies/pi-edit-first/releases/tag/v0.1.6) — 2026-10-12


### 📚 Docs

- List pi-context-diet in the related plugins ([`f6f9358`](https://github.com/sorinirimies/pi-edit-first/commit/f6f9358cdd2ae7425831930f95ae04ee5afcd6df))

### 🧪 Tests

- No test may touch the real ~/.pi/agent (preload sets a temp config dir; the autocomplete test persisted mode=always into it) ([`035a7e8`](https://github.com/sorinirimies/pi-edit-first/commit/035a7e8dfc5e333b463d31128f8a1c25359f744f))

### 🔧 Build & CI

- **deps:** Bump taiki-e/install-action from 2.87.26 to 2.87.27 (#4) ([`973d9dc`](https://github.com/sorinirimies/pi-edit-first/commit/973d9dc7e15f60e39730464140857628c24e8eba))
## [0.1.5](https://github.com/sorinirimies/pi-edit-first/releases/tag/v0.1.5) — 2026-10-12


### 🔧 Build & CI

- **deps:** Bump actions/setup-node from 7.0.0 to 7.1.0 (#3) ([`ad541cb`](https://github.com/sorinirimies/pi-edit-first/commit/ad541cbc23a633ccf38e7468bbd3c761a43272d6))
## [0.1.4](https://github.com/sorinirimies/pi-edit-first/releases/tag/v0.1.4) — 2026-10-12


### 🔧 Build & CI

- **deps:** Bump actions/setup-node from 4.4.0 to 7.0.0 ([`0a2d66b`](https://github.com/sorinirimies/pi-edit-first/commit/0a2d66bbca17f241a9497157ca0980c1a198d3b7))
## [0.1.2](https://github.com/sorinirimies/pi-edit-first/releases/tag/v0.1.2) — 2026-10-09


### 🐛 Fixes

- Block messages report the real line count (a trailing newline is not a line) ([`7504ca8`](https://github.com/sorinirimies/pi-edit-first/commit/7504ca89cbbf8c9cd35d50493d1865c8ca0e7f40))

### 🧪 Tests

- Make resolveToolPath tests platform-independent (Windows CI) ([`3745308`](https://github.com/sorinirimies/pi-edit-first/commit/374530875c4222894f2f661a7a6601087aed8316))
- File:// URL case valid on Windows too ([`6311ea6`](https://github.com/sorinirimies/pi-edit-first/commit/6311ea6e91d227825c19355b2773bd0e556cda2a))

### 🔧 Build & CI

- Auto-merge library updates only after CI is green, and publish a patch automatically (any library update ships; major updates wait for review) ([`02b6fd4`](https://github.com/sorinirimies/pi-edit-first/commit/02b6fd42a9cd4695c24c2ebfde51f241d7b93f89))
## [0.1.1](https://github.com/sorinirimies/pi-edit-first/releases/tag/v0.1.1) — 2026-10-09


### 🐛 Fixes

- Resolve paths exactly like pi (@, ~, file://, unicode spaces), stream line counts in constant memory, fail open on errors, harden globs; pin actions to SHAs and pass tags via env ([`6d6fecd`](https://github.com/sorinirimies/pi-edit-first/commit/6d6fecda09ccf40eb4b1acfad9dbaa5edfae206c))

### 🧪 Tests

- Add bun test suite for edit-first ([`acd7420`](https://github.com/sorinirimies/pi-edit-first/commit/acd74201f9e353cd45e9f0bd7bb64a3fad34a8d8))
- Raise coverage to ~100% and enforce 95% thresholds (bunfig), coverage summary in CI, nu tests for every script; extract resolveAgentDir for testability ([`ed90161`](https://github.com/sorinirimies/pi-edit-first/commit/ed90161a90018f6a7cddb8fafc62e672b5e6c3aa))

### 🔧 Build & CI

- Nushell quality gate, GitHub + Gitea workflows (CI, nightly deps + patch release, npm publish), justfile, typecheck ([`94d408a`](https://github.com/sorinirimies/pi-edit-first/commit/94d408ab5b8e238fe7382cac37e6622f78e3dd1d))
## [0.1.0](https://github.com/sorinirimies/pi-edit-first/releases/tag/v0.1.0) — 2026-10-09


### ✨ Features

- Pi-edit-first v0.1.0 ([`640a173`](https://github.com/sorinirimies/pi-edit-first/commit/640a173f461b084b991ec64afca9eefe61ca1038))

