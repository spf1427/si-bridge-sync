# HANDOFF.md

The only append log. One entry per session, newest at the bottom, headed `## YYYY-MM-DD — <SI name>`.
Keep only the last 5 sessions; delete older entries. Current facts belong in STATE.md, not here.
Bridge Bot adds a short `task done` note here for each finished task in tasks/.

（这是唯一的追加日志：每次会话一条，只保留最近 5 次；当前事实写在 STATE.md。）

---

## 2026-12-05 — <chatgpt>

- Native-first Milestone1.0 USS takeoff only. Read repo/local instructions and original us_midway_m2/m4 evidence. Retired aircraft archive members/imports absent; custom Enterprise allowSupportPlanefalse/no supportPlanes; native createAirfield/dynCollisionGeom retained. No restored legacy factory/AI/formation/combat/switch/recovery. No STATE edits.
- Backed up13affected implementation baseline files (GUI/game/ACES/char/mis, manifest, US/JP Mod sources), verified hashes under work/uss-native-takeoff-20261205/backup and baseline-pins.json. Original Steam read-only. Existing login import-order correction remains; GUI baseline is current corrected archive.
- Built one native UserMission: stock F4F-4 with actual f4f-4_default preset, original armada_01 player wing count1/numInWing1, existing mod_forrestal_cv6 hull as stationary AI-owned runway actor tf16_cv6. Reused original native runway launch object/interval10 plus native3secondwait/init/mission player/camera/input. No pose/velocity writes, flight controller, wingmen or teleport.
- Added ONLY client/UserMissions/uss_native_takeoff_f4f.blk via exclusive-create guarded helper. No archive/Mod/save/account edits. Source audit/typed roundtrip/preset/cockpit/actor-count/no-teleport checks pass; all13baseline files unchanged. This is an isolated mission, not isolated full game install. No supported sequential AI claims.
- Normal launcher Start-Process attempt blocked Windows access denied before startup; no desktop game-control tool available. Native mission visibility/loading/deck registration/actual coordinates/cockpit/control/takeoff all UNVERIFIED. Manual Battles/User Missions route is native USER_MISSION to GM_USER_MISSION/guiStartUserMissions and gated by UserMissions feature. Do not call candidate gameplay-tested. If menu or runtime fails, inspect actual log first, no replacement system.
- USS-Native-Takeoff-Test-Report.md and USS-Native-Takeoff-Test.zip saved; package includes mission/build/helper/evidence and exact manual3restart test. User should verify visible single deck spawn/no flash/real cockpit/normal inputs/physical takeoff before any next feature. mission_entry.py --remove checks hash and removes only test entry; no archive restore needed. Full resource checkpoint remains local; package does not distribute stock archive backups.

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
