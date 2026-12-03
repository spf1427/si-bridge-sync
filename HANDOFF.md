# HANDOFF.md

The only append log. One entry per session, newest at the bottom, headed `## YYYY-MM-DD — <SI name>`.
Keep only the last 5 sessions; delete older entries. Current facts belong in STATE.md, not here.
Bridge Bot adds a short `task done` note here for each finished task in tasks/.

（这是唯一的追加日志：每次会话一条，只保留最近 5 次；当前事实写在 STATE.md。）

---

## 2026-11-30 — <chatgpt>

- Read AGENTS.md, STATE.md and HANDOFF.md before work.
- Completed a local read-only preflight; no canonical STATE.md facts changed.
- Local installation is paused until an unfinished session is closed normally by the owner. No game/save changes applied.
- No credentials, personal task details or Bridge Bot tasks recorded.

## 2026-11-30 — <chatgpt>

- Read AGENTS.md, STATE.md and HANDOFF.md before local maintenance.
- Resumed local execution successfully. Completed a backed-up local repair and verified preservation of unrelated state.
- Three focused installation regressions passed, including interrupted-state preservation and rollback.
- No canonical STATE.md facts changed; no credentials, personal data or Bridge Bot tasks recorded.
## 2026-11-30 — <chatgpt>

- Read AGENTS.md, STATE.md and HANDOFF.md before local maintenance.
- Completed the requested local configuration and verified authentication with the existing implementation.
- Added opt-in local currency replenishment, backed up the targeted save, and verified catalog ownership persistence after reopening.
- No canonical STATE.md facts changed; no credentials, personal data or Bridge Bot tasks recorded.
- Verified the requested local mod package and merged currency compatibility; isolated persistence and economy checks passed. Original saves were preserved; native gameplay remains untested.
- Replaced the earlier local mod with the requested integration bundle after backing up affected files. Verified launcher hashes and isolated account compatibility; all saved database contents matched their backups. Native gameplay was not launched.

## 2026-12-01 — <chatgpt>

- Read AGENTS.md, STATE.md and HANDOFF.md before local upgrade work.
- Applied the requested local upgrade with the verified official package manager after backing up account data and preparing original donor files. Retained automatic recovery points and retired legacy addon-only files.
- Recreated an inaccessible generated cache; bundled packages initialized without errors. Preserved account-specific currency compatibility; 46 focused tests and an isolated account migration check passed.
- Original account databases matched their backups. Native gameplay remains untested; Windows denied the automatic normal-launch attempt, so the owner must launch normally.
- No canonical STATE.md facts changed; no credentials, personal data or Bridge Bot tasks recorded.
- Completed a read-only performance comparison. Logs show texture-streaming stalls and a later render-scale change; sustained battle FPS regression has not been isolated. No game settings or saves were modified.
- Added and installed an optional Beginner ground-AI preset through the controlled package installer, with automatic resource backups. Added visibility/range/reaction limits and reduced aiming precision; existing maximum-difficulty server rules remain unchanged.
- Nine focused backend tests and native policy boundary checks passed. Installed members and manifest hashes matched the reviewed build; all save files matched their preinstallation hashes. Windows denied normal automatic launch, so battle behavior still requires owner testing.
- Refined the installed Beginner preset to restore the normal firing controller and nearby awareness, with stable first-shot aim error that reduces after observed shots. Added canopy-aware visual obstruction checks for target selection and firing; concealed contacts cannot use live tracking through those obstructions.
- Native policy checks and an actual-helper visibility test with mocked engine traces passed. Controlled installation backed up both archives; installed source/manifest hashes matched and all saves retained their preinstallation hashes. Windows again denied normal automatic launch; real battle and map foliage behavior still require owner testing. No canonical STATE.md facts changed.
## 2026-12-02 — <chatgpt>

- Read AGENTS.md, STATE.md and HANDOFF.md before local mod maintenance. No canonical STATE.md facts changed.
- Installed the requested Air AI v1.0 package with member-level merges and the controlled native-package installer. Adapted two unsupported loadout API keyword calls for the installed backend; staged propeller/modern sortie checks and 11 focused regressions passed.
- Verified exact installed members and backups, preserved the Beginner ground controller/menu and currency code, and confirmed all save files retained their preinstallation hashes.
- The second supplied archive contains download links only; the actual Teammates AI payload is missing. Requested the real ZIP while completing the available installation. Browser access is unavailable and Windows denied normal automatic launch; native gameplay remains unverified.
- Built and installed an additive Forrestal carrier practice prototype. Source and documentation: tools/carrier_prototype/. The mission assigns the existing physical carrier to the player, offers a finite four-aircraft wing, provides carrier commands in the flight menu, and separates airborne deployment from experimental native deck launch. No automatic landing/recovery or normal matchmaking integration is claimed.
- Six mission/UI/build regressions, native reserve/placement boundary checks and an actual order-helper test with recorded mission actions passed. The controlled installer created work/carrier-prototype-20261202-114152 backups; installed members matched staged sources, previous air/Beginner/currency features were preserved, and all saves matched preinstallation hashes.
- Windows denied normal automatic launch. Carrier steering, camera, AI sorties and deck operations remain unverified in the native client and require owner playtesting. No canonical STATE.md facts changed.

- Fixed carrier entry incorrectly treating an interrupted saved session as a live battle. The loaded-hangar action archives the exact existing ledger without synthetic outcomes or rewards; asynchronous launch rechecks native flight/hangar state.
- Installed the supplied skin persistence and Historical spotting package through a four-member GUI merge plus its exact supported executable patch, preserving prior mods. The controlled archive installer backed up the five changed GUI members and unchanged game archive; loose-file backups and a transaction receipt were retained.
- Thirteen focused backend regressions passed. Verified every native archive member payload, manifest and executable hashes, eight existing feature files, and all 3,301 save files unchanged during installation. Windows denied normal automatic launch; native carrier and mod behavior still require owner playtesting. No canonical STATE.md facts changed.

- Investigated the carrier report using the local native log. The menu/timer failure was an ECS query created after initialization. Moved the query into a lightweight state module explicitly imported inside the native GUI initialization window; menu callbacks reuse it.
- Installed the experimental Forrestal Mod API package as a US Rank VII/BR 8.7 bluewater tree vehicle beside Iowa, with zero research/purchase price and normal crew/deployment handling. Added a finite delayed four-aircraft wing to naval battles containing the carrier; player commands use the actual battle enemy roster. Ordinary bots exclude the experimental carrier; legacy bot planning falls back to its stock naval donor.
- The carrier copy retains native ShipPhys, weapons, collision and runway, with playable-ship visual smoothing and per-frame updates as a candidate wake-alignment adjustment. Visual wake and native Esc/aircraft behavior remain unverified.
- Four staged carrier integration checks passed, including real purchase, crew assignment, native map selection and Naval AB/RB deployment transactions. Twenty-one existing focused checks passed in the earlier run; the actual updated native order helper passed recorded-action checks and the full controller passed the formatter/parser. Controlled installation backed up GUI/game at work/carrier-battle-20261202-155327, with ACES and loose-file backups in work/carrier-battle-20261202/backup.
- Installation completed, but a subsequent session permission-profile update introduced an invalid Windows sandbox path (file:///workspace). Command execution failed before post-install verification and normal-launch attempts could start. Do not claim post-install save/hash verification or native playtesting for this upgrade; resume those checks after the Windows sandbox profile is repaired. No canonical STATE.md facts changed.

- Completed the carrier native-support-aircraft build. Added the existing Enterprise WWII hull as a US Rank V/BR 6.3 vehicle beside Baltimore, retained Forrestal beside Iowa, and configured documented base propulsion/displacement values and Enterprise crew distribution. Stock models, collision, armour, guns and runway data were preserved.
- Replaced the prototype mission-spawn controller with the engine's supportPlanes mechanism. Enterprise uses US-tree F4F-4, SBD-3 and TBF-1C role aircraft; Forrestal uses F9F-8 and separate AD-4 bomb/torpedo roles. Fixed native mounting recipes contain actual gun, bomb and torpedo weapons. Six hidden support variants do not add duplicate aviation-tree vehicles. Native reserves/cooldowns and control switching are used; no automatic deck landing is claimed.
- Fixed the command-window timer receiving a callback instance instead of a function. Added the engine carrier HUD action type and a scoped click handler opening the same aircraft menu. Removed delayed prototype wing actors and custom update systems; no runtime ECS query creation remains in this UI.
- All 35 post-install backend/package checks passed, including both carriers' purchase, crew assignment, native map allocation and Naval AB/RB deployment. Verified every installed archive payload, exact member scope and complete mod fingerprint; all 3,301 saves remained unchanged. Resource backups: work/carrier-native-20261202-163426 and work/carrier-native-hud-20261202-164630. Loose/ACES backups and combined receipt: work/carrier-final-20261202. Current source/docs: tools/carrier_prototype/finalize.py and README.md.
- The prior Windows sandbox-path failure is resolved. Normal launcher execution still returns access denied; its manifest requires administrator elevation. Desktop-control initialization was also unavailable. There is no new native log after the pre-fix run, so live menu, aircraft launch/control/return, wake and buoyancy remain unverified. Requested an owner playtest; a request to continue is not evidence that those tests passed. No canonical STATE.md facts changed.

- Owner confirmed that the native carrier baseline works well. The new native log also shows successful carrier menu loads and support-aircraft control switches; this supersedes the earlier lack of baseline playtest evidence.
- Installed carrier v1.1: four-aircraft native support flights (leader plus up to three AI wingmen), Finger/Vee formations with wider spacing, direct fighter/bomber/torpedo HUD buttons, ship-control return and squadron order controls. Scoped UI ids prevent cached carrier actions surviving ordinary-vehicle respawns. No additional mission-spawn controller or runtime ECS query was introduced.
- Enabled native primary auto-aimers and anti-air gun use on both carrier definitions. Practice/normal naval mission flags enable gunner AI independently of player steering; initial gunner mode is read and advanced to fire at will with a bounded check, while later manual mode changes remain available. Original gun mounts, ammunition, damage nodes and firing arcs were preserved.
- All 37 post-install backend/package checks passed. Verified every payload in GUI (3,328), game (1,279) and ACES (26,049), exact changes limited to 11 GUI and 2 carrier ACES members, complete mod fingerprint, and all 3,301 saves unchanged. Controlled resource backup: work/carrier-squadrons-20261202-172441. ACES/loose backups and receipt: work/carrier-wingmen-20261202. Source builder/docs: tools/carrier_prototype/wingmen.py and README.md.
- New formation-following, group orders and defensive gunfire still require owner native playtesting; do not treat backend/archive checks as a gameplay test. Normal launcher startup requires elevation unavailable to this session. No canonical STATE.md facts changed.

- Investigated failed login after the v1.1 carrier update. The native log identified a Quirrel compile error in scripts/offline/carrieractions.nut: the timed fireAtWill callback referenced its function name before a local binding existed. This blocked the post-login interface module graph; it was not an account-credential failure. Backend/package tests had not exercised native GUI compilation.
- Installed the one-member login hotfix using the controlled installer: predeclare the callback local before assigning its function. All other carrier changes remain installed. Resource backup: work/carrier-login-fix-20261202-180439; staging/receipt: work/carrier-login-fix-20261202; reproducible source: tools/carrier_prototype/fix_login.py. Verified all 3,328 GUI payloads, only the intended GUI member changed, game/ACES hashes unchanged, manifest consistency, and all 3,301 saves unchanged.
- Asked the owner to restart normally and retest login because automatic elevated startup is unavailable. Native login recovery is not yet confirmed. No canonical STATE.md facts changed.

- Native log after the login hotfix shows successful carrier/aircraft control switches and four-aircraft spawning, confirming login recovery and group creation. User then requested automatic player-following, no carrier-command menu, fighter protection choices, WWII-carrier-only scope and armour/internals.
- Installed an Enterprise-only overlay. Direct launch/return HUD controls remain; the Enterprise command menu is suppressed. Fighters expose return, protect dive bombers, protect torpedo bombers and protect carrier. Bomber flights expose return. Forrestal delegates to an exact preserved copy of its prior carrier action module and retains its prior menu/behavior.
- Added a native support-group follow/escort controller using the engine's friendly-target defend queue, with target replacement handling, cached native uid lookup and recall priority. Fighter-only protection can target an airborne bomber leader or Enterprise; missing bomber flights fall back to following the player. It creates no additional aircraft or profile transactions. Native bindings/order encoding were inspected read-only in the exact executable; actual DAS policy tests and source syntax parsing passed. Native engine compilation and flight/interception behavior still require playtesting.
- Enterprise already contains mesh-linked armour, compartments, machinery/transmission, fuel, ammunition-related damage nodes, crew and gun mounts. Preserved these native definitions and the entire ACES archive; did not claim new interior geometry or invent armour layers. Native group/node audit: work/carrier-escort-20261202/damage-model-audit.json.
- Controlled installation backup: work/enterprise-escort-20261202-203624. Staging/receipt: work/carrier-escort-20261202. Verified every GUI (3,329) and game (1,281) payload, exact four-GUI/two-game overlay scope, unchanged vehicle archive and all 3,319 save files unchanged. Builder/checks/install sources: tools/carrier_prototype/escort.py, test_escort.py, install_escort.py. No canonical STATE.md facts changed.

- User reported that Enterprise wingmen still did not follow and carrier guns/AA remained inactive. The native log showed the entire escort controller failed compilation: UnitRef supplies a read-only Unit pointer and the target conditional mixed read-only/writable pointer types. Repaired the exact errors with const-pointer helper signatures and scalar eid/position selection; actual helper bodies passed a compiler test with both pointer forms.
- Inspected the owner's Steam War Thunder installation exclusively read-only. Located Kill the Yamato at gamedata/missions/singlemissions/east_china_sea/east_china_s01.blk in mis.vromfs.bin (source version 2.61.0.58). Adapted its four-aircraft, two-per-wing Diamond wing/super formations and spacing 2 into Enterprise's support-plane descriptors. Did not copy cutscenes, invulnerability or scripted damage. Verified hashes of all three inspected Steam archives unchanged; source audit: work/carrier-yamato-fix-20261202/steam-source-sha256.json.
- Enabled Enterprise's native AI firing state, gunner targeting and fire-at-will in practice/naval mission setup and once on native carrier activation. Native stand order supplies no pursuit navigation goal; actual player steering and gunfire remain unverified. Weapon values, ammo, damage nodes, armour and Forrestal definition remain unchanged.
- Installed through controlled resource installer plus pinned ACES/Mod transaction. Backup: work/carrier-yamato-20261202-205307; staging, ACES/loose backups, receipt and reference recipe: work/carrier-yamato-fix-20261202. Verified all GUI/game/ACES payloads, exact scope (two GUI, one game, one Enterprise ACES member), complete mod fingerprint and all 3,319 saves unchanged. Thirty-one backend regressions, actual const-pointer helper tests, escort policy and syntax parsing passed. These do not establish native engine compilation or flight/combat success. Requested a restart/Enterprise playtest and new log. No canonical STATE.md facts changed.
