# HANDOFF.md

The only append log. One entry per session, newest at the bottom, headed `## YYYY-MM-DD — <SI name>`.
Keep only the last 5 sessions; delete older entries. Current facts belong in STATE.md, not here.
Bridge Bot adds a short `task done` note here for each finished task in tasks/.

（这是唯一的追加日志：每次会话一条，只保留最近 5 次；当前事实写在 STATE.md。）

---

## 2026-12-04 — <chatgpt>

- Read AGENTS/STATE/HANDOFF. Developed carrier combat milestones 1.4–1.6 only in work/carrier-combat-staged-20261204. No installation/deployment scripts executed and no active source/config edits. No STATE.md facts changed.
- Staged native selected-target combat arbitration for fighter, dive-bomber and torpedo roles, using existing unitAttackTarget, selected-target/army/category bindings, inventory ammo helper and native support defend/RTB orders. Player aircraft excluded; explicit attack objects need matching live stores. Native AI retains flight and weapon control.
- Added role state arbitration before ordinary follow/hunt, explicit disengage/rejoin, duplicate guards and recall/recovery priority. Existing M1.3 launch/recovery source blocks retained exactly. HUD uses the existing scoped carrier command bridge and native-style items; no new window or keybindings.
- Seven independently built capability selections: m14, m15, m16, combination-3/5/6, combined. Each is based on captured M1.3, with one GUI and one game member changed. They must not be stacked blindly; select the appropriate combination. Baseline resource copies, plans, source overlays, hashes, individual reports and combined report retained for future approved install/rollback.
- SDK adapter tests passed actual arbitration across three roles, friendly/neutral rejection, player exclusion, 100 duplicate ticks, exhaustion, target death/team change/time window, near/far rejoin and recall/recovery. Production ammo calculations passed with native enumeration adapted. All seven controller variants parsed and every staged GUI3338/game1281 payload verified.
- All3383 pinned active resource/executable/manifest/mod/save/source/config files matched after development; active M1.3 unchanged. No gameplay launched. Native host compilation, actual attack acceptance, weapon release and cancellation/rejoin remain unverified. No reliable aircraft release event established; automatic mirroring of the player's bombing action is explicitly not implemented. Explicit selected-target initiation is the staged fallback, not a certified engine fix.
- Stop pending M1.3 player verification and explicit installation approval; do not install these packages automatically.

## 2026-12-04 — <chatgpt>

- Prepared Milestone 1.3.1 only in work/carrier-m131-staged-20261204. NOT installed. No launcher, game, installation or deployment scripts executed. Active files and all isolated 1.4–1.6 packages preserved; no canonical STATE.md changes.
- Latest native gameplay log confirms the installed carrier controller never loaded: typed EventUnitDelayedStatusChanged handler incorrectly also supplied on_event, rejected by host ECS annotation finalization. Missing command templates follow. Earlier parser/mocked tests missed host registration. Candidate removes annotation conflict and restricts fresh formation placement to synchronous activation; recovered launches use one existing-group batch.
- Native executable inspection corrects earlier claims: support descriptor formation/distance fields are consumed; groupFormation spacing is model-scaled. Support order mapping is point0/attack1/hunt2/defend3/orbit4/rtb5. Earlier value4-as-return descriptions were wrong.
- Enterprise U/HUD return now uses existing command30 and native setControlledUnit, captures old aircraft heading/altitude/position/speed and retains aircraft leader. Native point/unitMoveTo continuation requests level cruise; no aircraft transform, velocity, creation or destruction in handoff. Explicit recall takes priority; Enterprise recall uses ordinary moving-target navigation and retains the existing500m logical same-entity deck recovery.
- Unexpected near-carrier relocation remains UNRESOLVED: latest failed module could not execute custom deck recovery; no before/after gameplay coordinates or identity evidence. Native proximity lifecycle is possible but unproven. Added bounded activation/actual-spawn/command/cruise/position/lifecycle/recovery diagnostics. Physical carrier touchdown in this offline implementation remains unverified; logical recovery is not physical landing.
- Production formation/recovery, complete Enterprise/Japanese controller, cruise continuation/recall priority, GUI function adapters and bounded observer contracts passed; full source syntax and staged3338GUI/1281game payload integrity passed. These are not host compilation or gameplay tests.360 mock seconds at fixed position are not actual sustained flight. First visible V, smooth dive/turn levelling,20native cycles and5minflight require approved playtest.
- Full15771-file audit unchanged; final5290 protected-boundary recheck unchanged. Exactly one GUI and one game member differ in candidate; rollback archives, plan, tests, evidence and reports included. All seven old combat variants require rebase for annotation, native order mapping, retained leader and cruise/combat arbitration; none altered or installed.
- Stop pending explicit installation approval for1.3.1 only. Do not treat candidate as gameplay accepted or automatically install1.4–1.6.

## 2026-12-04 — <chatgpt>

- Owner explicitly approved installation of1.3.1. Installed only the previously reviewed GUI/game candidate through tools/install_client_packages.py; no new gameplay implementation in this pass. Backup work/carrier-m131-approved-20261204-104422; receipt work/carrier-m131-staged-20261204/installed.json; installation report Installation-1.3.1.md.
- Baseline pins and staged source/archive hashes passed before replacement. Verified all3338GUI/1281game payloads afterward; exactly carrieractions.nut and offline_carrier_escort.das changed and match reviewed source. Manifest changes limited to archive hashes. All3331saves,82isolatedcombat-packagefiles and5287otherprotectedfiles unchanged at post-install check, including vehicle archive and executable.
- Normal WarThunderOffline.exe startup attempted after installation; Windows returned access denied. Owner must launch normally. Native host compilation, first-visible-frame V, smooth AI levelling,20native control cycles,5mincontinuedflight and recovery remain unverified. Exact remote relocation cause unresolved; installed bounded diagnostics should capture actual positions/lifecycle in next playtest.
- Combat milestones1.4–1.6 remain uninstalled and require rebase. No further features or canonical STATE.md changes. Stop for player's1.3.1gameplay feedback.

## 2026-12-04 — <chatgpt>

- Owner requested removal of unnecessary carrier UI, specifically Esc-menu carrier controls. Removed the redundant Carrier commands button definition, flight-menu listing and its callback. Kept in-battle commands/keybindings, carrier trial entry points and gameplay code unchanged. No speculative removal of other functionality.
- Installed this narrow cleanup through tools/install_client_packages.py. Stage/receipt work/carrier-esc-cleanup-20261204; backup work/carrier-esc-cleanup-20261204-110132. Verified all3338GUI members; exactly three flightmenu scripts changed and removed symbols have no remaining GUI source references.
- Game archive byte-identical to installed1.3.1. Vehicle archive, executable,3331saves and82isolatedcombatpackagefiles unchanged. No1.4–1.6installation or aircraft/control/formation/recall changes.
- Normal launcher start attempted; Windows access denied. Actual Esc-menu rendering remains unverified; player should restart normally. No STATE.md fact changes. Stop after UI cleanup.

## 2026-12-04 — <chatgpt>

- Read AGENTS/STATE/HANDOFF. Built the requested carrier 2.0 reconstruction candidate only in work/carrier-m20-20261204; no active game edits, launcher/game execution, installation or deployment. No canonical STATE changes.
- Backed up 72 implementation/resource/source files and pinned 3414 protected files. Final verification unchanged, including 3331 saves, 82 isolated combat-package files and executable. Original mission/cockpit inputs read-only.
- Latest real 1.3.1 log shows invalid p3 target/lookat parameters to native unitMoveTo, actual column coordinates and an unfinished fourth native activation despite V-initialized logging. Per-role heads/flags cannot represent independent same-role waves. Native delayed state and later reused-UID support respawn documented; exact instantaneous near-carrier relocation remains unresolved.
- Clean four-module ECS replacement uses individual native aircraft creation, per-squadron/member identity, initial 50m V offsets at carrier+1000m, actual-coordinate rejection gate, native named actor follow offsets and typed native waypoint continuation. No flight transform correction, support-pool spawning or proximity recovery.
- One acknowledged asynchronous native ownership transaction handles U without implicit recall; pending/late acknowledgement, timeout and recall priority tested in adapters. Explicit recall targets current flight or all active waves of a role and submits native landing. Landing requested is not touchdown/recovered; no repair/refuel/rearm or recovered-flight reuse claimed.
- Retired legacy controller entry/common policy modules, GUI callbacks/command-window hook and support launch descriptors in candidate only. General player deck-spawn bridge, existing assets, mission configurations and ship gun data retained. Old 1.4–1.6 packages untouched/uninstalled and incompatible until ported to new records.
- Production manager bodies passed SDK tests with explicit native/ECS mocks: independent waves, 20 adapted U handoffs, asynchronous control/late timeout, recall override, invalid/native column rejection, leader loss, state retention, capacity and fixed-position 360 simulated seconds. GUI 15 adapted checks and four-file syntax parse passed. Native host compilation/gameplay/cockpit/physical landing/FPS remain UNVERIFIED.
- Verified every candidate payload: GUI3338 with5 reviewed changes, game1285 with7, ACES26063 with3; unrelated payloads identical and no active legacy controller source in candidate. Runtime checker rejects old native log and SDK stdout as new gameplay evidence.
- Staged Carrier-2.0-Staged-Candidate.zip includes source, reviewed archives, baseline, diagnostics, research, reports and manual/rollback instructions; SHA256 76f4b791740ff3abb7e633f999dcec9b8f982de13b95feeeba89e7a943d62993. Full gameplay log excluded. Future approval-guarded transaction script NOT executed. Stop for review and separately approved native playtest installation.
