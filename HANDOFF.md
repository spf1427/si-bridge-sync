# HANDOFF.md

The only append log. One entry per session, newest at the bottom, headed `## YYYY-MM-DD — <SI name>`.
Keep only the last 5 sessions; delete older entries. Current facts belong in STATE.md, not here.
Bridge Bot adds a short `task done` note here for each finished task in tasks/.

（这是唯一的追加日志：每次会话一条，只保留最近 5 次；当前事实写在 STATE.md。）

---

## 2026-12-05 — <chatgpt>

- Owner's native UserMission test failed with Hero in userMission must be a unit owned by player. Decoded actual09_50_51__5968.clog: F4F creation/ownership/control events occur, followed by assertion and quit to debrief. Not a confirmed pre-spawn shop purchase gate. Full engine ownership predicate unestablished; no account/ownership/save edits.
- Confirmed own initial mission bug: tf16_cv6 carrier incorrectly emitted as armada, engine searched gamedata/flightModels/mod_forrestal_cv6.blk and failed. Original us_midway_m2 uses ships. R1 fixes ships tag, retains one stock F4F-4 and native spawnOnAirfield.
- Installed R1 entry adapter using existing offline carrier-trial startMission/native GM_BUILDER/select_mission_full/explicit F4F class/loadout. One new existing-selector button Native Wildcat takeoff test (one F4F-4); no new aircraft factory/flight controller/control switching. Skip ship-readiness poll only for this test. One request-level diagnostic marker; not creation evidence.
- Controlled installer changed exactly3GUI members: carriertrial.nut/carrierselect.tpl/new test mission. Game unchanged, all unrelated GUI payloads verified, ACES/char/mis/Mods unchanged. Preimage backup work/uss-native-takeoff-r1-20261205-095826 plus full13file checkpoint under correction/backup. Faulty loose UserMission removed with original hash-guarded helper; retained preimage. Original Steam untouched.
- Source actor/preset/roundtrip/import checks passed. Native R1 compilation/deck creation/control/takeoff/ownership assertion absence NOT VERIFIED. Previous launcher access denied; no running-game desktop control available. Owner must restart and use carrier trial selector new button, not User Missions. Do not claim fixed gameplay or ask them to buy vehicles from this log.
- USS-Native-Takeoff-R1.md saved with actual log evidence, exact changes, new test steps/limits/rollback. Read repo instructions/STATE/HANDOFF; no STATE edits. Stop for native gameplay feedback; no squadron/combat/recovery features.

## 2026-12-05 — <chatgpt>

- Owner requested button fix. Actual10_01_48__11488.log confirms OfflineOptionsWindow and OfflineCarrierSelectWindow opened, no native takeoff launch marker/error. Physical button delivery/root cause not confirmed; found silent readiness/starting returns in test source.
- Installed single-GUI-member correction scripts/offline/carriertrial.nut: native defer after selector closes, click/dispatch/error diagnostic markers, explicit blocked-request messages, test-only bypass of hangar-model readiness gate. Ordinary ship trials retain readiness check. No mission/aircraft/physics/combat/control-switch/recovery changes.
- Controlled installer verified exactly1GUI change; game byte-identical and unrelated GUI payloads unchanged. Backup work/uss-native-takeoff-button-20261205-100652; staged source/preimage/plan/packages work/uss-native-takeoff-button-20261205. New GUI5de4158de153c8313d8396845e08dd6a53ec9973a74cbd68a24f9326749ac93e.
- Game/launcher not running at installation. No native GUI/runtime gameplay verification possible here; do not declare button execution/takeoff proven. Owner should restart and select Native Wildcat takeoff test in carrier selector; exact popup/new log resolves remaining blocker. Read repo instructions/STATE/HANDOFF, no STATE edits, no Steam/save/ownership changes.

## 2026-12-05 — <chatgpt>

- Owner reports test button still inactive and whole UI unclickable. Actual10_07_30__6372.log confirms selector handler loaded, no button-click marker. Prior readiness patch did not address root cause.
- Direct native framework source evidence: BaseGuiHandler.initHandlerSceneTpl calls getSceneTplView, returns without rendering if null; base implementation returns null. OfflineCarrierSelectWindow defined sceneTplName but never overrode getSceneTplView. Thus blank modal could block underlying UI without constructing buttons. No additional speculative launch-state fix.
- Added only native getSceneTplView=@(){} and one initScreen rendered marker to selector in scripts/offline/carriertrial.nut. Reuses native template renderer; no mission/flight/control/AI changes. Staged preimage/plan/native evidence/packages work/uss-native-selector-render-20261205.
- Controlled installation verified1GUI change/unrelated payloads identical, game unchanged; newGUI f7b3950ae62b1b3a562753ed4ff7549efa22309f8295a58f7f905d5b6eda2bb3. Backup work/uss-native-selector-render-20261205-101223. Game/launcher not running. Native GUI rendering/click/takeoff after install still UNVERIFIED; restart normal launcher and inspect rendered selector.
- Read repo instructions/STATE/HANDOFF; no STATE changes. No Steam/save/ownership or other carrier aircraft features touched. Source-confirmed missing render hook corrected; do not claim actual gameplay success.

## 2026-12-05 — <chatgpt>

- Owner confirms Milestone1.0 native deck spawn/physical takeoff/normal flight work, requests1.1one controllable F4F launch while initially driving Enterprise. Preserved full13file affected baseline under work/uss-native-dynamic-20261205/backup; pinned active hashes unchanged. No installation performed, working1.0 entry intact. Read repo workflow, no STATE edits.
- Native-first boundaries: spawnOnAirfield places mission-declared actors; unitWakeUp/native MPlayer control calls exist; inspected GUI had no direct native mission-action bridge. Candidate uses one delayed stock F4F mission actor activated on explicit button, not unlimited entity factory or old support pool.
- Dedicated dynamic test mission player starts as tf16_cv6/mod_forrestal_cv6, delayed uss_dynamic_wildcat actor. Native Esc Launch Fighter button appears only in this mission. Minimal new GUI ECS request plus standalone uss_native_launch.das calls native runway/wake, checks actual activation/carrier-relative sanity, requests setControlledUnit once and requires acknowledgement.20sdeadline/one-shot duplicate guard/missionObject cleanup; no pose/velocity writes/custom flight/AI/switchback/squad/combat/recovery.
- Candidate7GUIchanges/1new game member; full resource payload checks/typed mission roundtrip/aircraft and ship preset checks/retired import audit pass. No native host compilation or actual dynamic gameplay/repeated-fresh-session tests. Native ownership prerequisites, delayed activation timing/live runway placement/cleanup remain UNVERIFIED. No native failure workaround or success claim.
- Normal launcher retry blocked Windows access denied. No controllable game desktop. Found SDK executable after local search; formatter dispatcher failed to resolve tool through Unicode installation path. No formatter/native compile pass claimed.
- Milestone-1.1-Dynamic-Launch.md and .zip saved with implementation/native evidence, source-vs-gameplay distinction, package/checkpoint paths, controlled install and rollback/manual3fresh-session instructions. packages are STAGED, NOT INSTALLED; active archives/Mods/saves/Steam unchanged. Native1.1 requires installation approval and gameplay verification before further features.

## 2026-12-05 — <chatgpt>

- Owner explicitly approved installation of staged Milestone1.1. Checked exact published ZIP/package/payloads, pinned active1.0 baseline and13file checkpoint. Captured3443Save/Mod protected-file hashes privately. Read repo/local instructions; no STATE edits or new features.
- Installed via tools/install_client_packages.py --packages work/uss-native-dynamic-20261205/packages --label uss-native-dynamic-approved. Success. Pre-install resource/manifest backup work/uss-native-dynamic-approved-20261205-105441; older full affected checkpoint remains candidate/backup.
- Verified all GUI3339/game1278payload digests, exact7GUIchanges/1new game member, unrelated members unchanged, active1.0mission byte-identical, manifest hashes match. Active GUI9a416e13d2b22fab2f2d75f76bd1a4385a1c2212f6525b6057285975839d467f; gamef5648ea242b1fab70ea117c06bf8160e2b303dbb9d4c6b0c98f7d080464d1882. All3443protected files and ACES/char/mis/Mods unchanged; no Steam writes.
- Normal launcher Start-Process attempt returned Windows access denied before startup. Native compiler/deck activation/control/cockpit/flash/duplicates/repeated fresh sessions remain UNVERIFIED. Do not represent install/resource validation as gameplay proof; no extra permissions bypass or requested milestone beyond1.1.
- Exact test: hangar Options/Offline settings/Carrier trial &commands -> Dynamic fighter launch test (start on Enterprise), NOT old1.0entry or normal carrier trial. Initially carrier; stop ship; Esc -> Launch Fighter, one click/wait20seconds. No dedicated keybind/actionbar/Yentry in published candidate. Test3fresh sessions, then old1.0regression. Preserve newestclog for native diagnostics.
- Installed-Milestone-1.1.md saved with installed-vs-tested distinction,8active member list, exact buttons, backup and guarded controlled rollback instructions. approved-install/preflight.json and verification.json are local receipts; private protected inventories not published. Stop for gameplay testing; no further development.
