# HANDOFF.md

The only append log. One entry per session, newest at the bottom, headed `## YYYY-MM-DD — <SI name>`.
Keep only the last 5 sessions; delete older entries. Current facts belong in STATE.md, not here.
Bridge Bot adds a short `task done` note here for each finished task in tasks/.

（这是唯一的追加日志：每次会话一条，只保留最近 5 次；当前事实写在 STATE.md。）

---

## 2026-12-05 — <chatgpt>

- Owner explicitly approved installation of staged Milestone1.1. Checked exact published ZIP/package/payloads, pinned active1.0 baseline and13file checkpoint. Captured3443Save/Mod protected-file hashes privately. Read repo/local instructions; no STATE edits or new features.
- Installed via tools/install_client_packages.py --packages work/uss-native-dynamic-20261205/packages --label uss-native-dynamic-approved. Success. Pre-install resource/manifest backup work/uss-native-dynamic-approved-20261205-105441; older full affected checkpoint remains candidate/backup.
- Verified all GUI3339/game1278payload digests, exact7GUIchanges/1new game member, unrelated members unchanged, active1.0mission byte-identical, manifest hashes match. Active GUI9a416e13d2b22fab2f2d75f76bd1a4385a1c2212f6525b6057285975839d467f; gamef5648ea242b1fab70ea117c06bf8160e2b303dbb9d4c6b0c98f7d080464d1882. All3443protected files and ACES/char/mis/Mods unchanged; no Steam writes.
- Normal launcher Start-Process attempt returned Windows access denied before startup. Native compiler/deck activation/control/cockpit/flash/duplicates/repeated fresh sessions remain UNVERIFIED. Do not represent install/resource validation as gameplay proof; no extra permissions bypass or requested milestone beyond1.1.
- Exact test: hangar Options/Offline settings/Carrier trial &commands -> Dynamic fighter launch test (start on Enterprise), NOT old1.0entry or normal carrier trial. Initially carrier; stop ship; Esc -> Launch Fighter, one click/wait20seconds. No dedicated keybind/actionbar/Yentry in published candidate. Test3fresh sessions, then old1.0regression. Preserve newestclog for native diagnostics.
- Installed-Milestone-1.1.md saved with installed-vs-tested distinction,8active member list, exact buttons, backup and guarded controlled rollback instructions. approved-install/preflight.json and verification.json are local receipts; private protected inventories not published. Stop for gameplay testing; no further development.

## 2026-12-05 — <chatgpt>

- Owner accepted1.1, cockpit waived; requested1.2U-to-USS/native AI handoff and explicit installation. Backed up13affected current files under work/uss-native-return-20261205/backup. Read repo/local instructions, no STATE changes. No obsolete aircraft module/template reactivated.
- Investigated shipped WTInput.is_shortcut_down/ShortcutEventId callers, native MPlayer control API and shipped set_destination_way_point callers. Return input reads ID_START_SUPPORT_PLANE_SHIP or contextual ID_SUPPORT_PLANE_GROUP_RETURN_SHIP (normally U), not global key remapping/shortcut emulation. Scope is accepted1.1single-aircraft launch state only.
- Added rising-edge/one-shot native ship-control request,3secondack check, invalid/dead/delayed guards and no repeated toggles. If native shortcut already returned ship, avoid second transfer. On actual ship ack, shipaiEnabledfalse and aircraftaiEnabledtrue/native forward5km waypoint with altitude floor150m and requested75..100mps. Navigation matrix only, no plane pose/input/health/ammo/fuel writes, recall/landing/respawn/despawn. No switch back to aircraft/squad/formation/combat/recovery/cockpit changes.
- Controlled installation success: exactly game/es/uss_native_launch.das changed. Accepted launch function text identical; GUI/mission/aircraft/hulls/Mods/other game payloads unchanged. Resource backup work/uss-native-return-approved-20261205-110843. Active game9120fd1b24194e7c38de63bd70d9a8764690c03dfe5cbb4975b35c184212cbf4; GUI remains9a416e13d2b22fab2f2d75f76bd1a4385a1c2212f6525b6057285975839d467f. All archive digests/backup preimages verified.
- SDK formatter alias creation denied by filesystem; no formatter/native compiler pass. Normal launcher attempt Windows access denied before startup. Native key delivery/AI flight/ship camera-HUD-movement-weapons/invalid-return handling and3fresh-session gameplay remain UNVERIFIED. No source check presented as gameplay proof. Existing key rebinding/context and native behavior after5km destination remain limitations.
- Installed-Milestone-1.2.md saved with exact test/controls/diagnostics/rollback. Test same dynamic Enterprise mission, Esc Launch Fighter, take off to safe altitude, press/releaseU once, verify shipcontrols/guns and same airborne F4F continues60s without teleport/recall, repeat3fresh sessions and held/repeatedU. USS_RETURN logs identify input/ownership/AI stages. Original Steam/saves untouched; stop for native gameplay feedback.

## 2026-12-05 — <chatgpt>

- Owner accepted all11Milestone1.2gameplay tests; requests1.3native smooth level flight afterU, maintain last horizontal heading/safe speed; install authorized. Created named full13file affected accepted1.2checkpoint work/checkpoints/uss-native-1.2-accepted-20261205/pins.json and saved full Accepted-Milestone-1.2-Rollback.zip persistently. No saves included. Read workflow; no STATE edits.
- Rechecked original Steam us_midway_m4/vb6_inAir native airborne/nav gate and gamecommon/routing.das set_destination_way_point; missionFighter native flyToPos/waypoint branches reviewed. Minimal navigation integration only; no custom physical attitude/axes/pose/velocity writes or recalled carrier target.
-1.3captures latest player-flight position/horizontal nose direction (horizontal velocity/last valid fallback), altitude/speed before explicit ownership transfer, or previous-frame snapshot if native shortcut already returned ship. Native waypoint20km along captured horizontal line, altitude floor200m/requested80..100mps.2Hzprogress check extends by20km only within3kmgoal; no frame-steering/continuous logging. Actual vectors/velocity samples1/5/15/60sec support straight/dive/climb/bank debugging.
- Accepted launch function text unchanged and1.2control guards/ack path retained. Changed only game/es/uss_native_launch.das, new snapshot/route state fields and native waypoint continuation; GUI/mission/hulls/aircraft/loadouts/Mods/other archive payloads unchanged. No obsolete controllers, squadrons/combat/formation/recovery/cockpit work.
- SDK formatter syntax parse succeeded exit0 on disposable ASCII-path SDK copy; not native host API compilation/gameplay. Full resource payload/preimage/hash checks pass. Installed controlled label uss-native-level-approved; resource backup work/uss-native-level-approved-20261205-112002. Active game08b9f0e05ea416641875bb7e0b204a39c5d0d83a87e1a4f8551fc3b1f175cd78; GUIunchanged9a416e13d2b22fab2f2d75f76bd1a4385a1c2212f6525b6057285975839d467f.
- Normal launcher again blocked Windows access denied. Four actual transitions/recovery smoothness/heading/airspeed/5minute route continuation and regressions NOT gameplay-tested. No native pass claim. Near-water steep dives/vertical yaw/map bounds/native AI behavior remain limits; no guaranteed safe recovery. Original Steam read-only/accounts/saves untouched.
- Installed-Milestone-1.3.md, Accepted-Milestone-1.2-Rollback.zip and Native-Level-Flight-1.3-Sources.zip saved. Report includes exact native evidence, installed-vs-tested status, source/SDK checks, four safe-altitude manual cases and5minstraight-flight/1.1-1.2regression tests, diagnostics and permanent1.2rollback. Stop for native feedback; no further milestones.

## 2026-12-10 — <chatgpt>

- Reviewed the requested native HUD integration. The exact vehicle-action script entry point remains unverified. No feature installation or gameplay test.

## 2026-12-10 — <chatgpt>

- Installed an assisted-recovery test candidate with three individual airframe scenarios. Package checks passed. Local startup could not reach its profile service and desktop launch approval timed out. Actual recoveries remain unverified.
