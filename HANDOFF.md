# HANDOFF.md

The only append log. One entry per session, newest at the bottom, headed `## YYYY-MM-DD — <SI name>`.
Keep only the last 5 sessions; delete older entries. Current facts belong in STATE.md, not here.
Bridge Bot adds a short `task done` note here for each finished task in tasks/.

（这是唯一的追加日志：每次会话一条，只保留最近 5 次；当前事实写在 STATE.md。）

---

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

## 2026-12-04 — <chatgpt>

- Continued owner sections8–18 only in work/carrier-m20-core-20261204, a separate continuation of the clean2.0 architecture. Active1.3.1, previous2.0candidate and all isolated1.4–1.6 packages unchanged. No installation/deployment script, game or launcher execution. Read AGENTS/STATE/HANDOFF; no canonical STATE edits.
- Added two-way primary U switching through one acknowledged native transaction: ship resumes the selected surviving leader; initial use can launch; other role launch shortcuts retained. Captured course/altitude/speed feed native level waypoint continuation only when no assigned mission. Ownership never overwrites mission metadata or initiates recall. Bounded native individual-cycling rejection preserves leader restriction.
- Reused installed offline_player_ownership ECS/native ownedByPlr contract for confirmed controlled leader and released it after ship acknowledgement. Native owned-root aircraft flag remains false, stock cockpit/character/animation initialization retained. Native root/camera/HUD propagation and actual cockpit restoration remain UNVERIFIED.
- Explicit return uses per-aircraft named carrier actor following, allowing native dynamic target tracking independently across waves. Separate approach gate submits unitLandOnAirfield with native rearm requested and disappearAfterLanding=false. No proximity recovered flag, teleport, hidden replacement, artificial stores/health/fuel restoration or completed recovery/relaunch claim.
- Shared graph defines spawning/player/formation/level/assigned/disengaging/return/approach/landed/service/ready/destroyed plus unavailable/failed; ordinary runtime cannot enter landed/service/ready without native completion evidence. Generic FlightModelWrap ground contact is observation only. Assigned/disengagement integration states do not enable combat packages.
- Added requested-versus-observed diagnostics for pose/velocity, native controller/player/root/contact, assignments and state/return/landing transitions. Read-only legacy record probes block conflicting commands; broader custom-air-controller eligibility is logged as conflict. Runtime checker never equates task submission or SDK stdout with gameplay.
- Production function-body SDK adapters passed20actual command/ack roundtrips, async timeout/lateack, mission retention, native association requests, individual cycling restriction, independent first/second/third records, simultaneous recall requests, moving target identity, launch during return, guarded landing/service states, leader loss, missing entity, legacy conflict and column rejection. Physics/ECS/native boundaries remain explicit mocks.15GUI checks/four-file parsing and all archive payload checks passed.
- Final verification matched72baseline and3414protected files, prior candidate source/archive, original research inputs and unrelated payloads. Candidate GUI3338/5changes, game1285/7changes, ACES26063/3changes. All13running-game acceptance items are NOT RUN; no native host compilation, flight/camera/cockpit/landing/service/crash/FPS success claimed.
- Deliverables: core report, native capabilities, Architecture.md, manual verification and Carrier-2.0-Core-Staged-Candidate.zip with source/baseline/install-rollback instructions. ZIP SHA25655cf0598874f40e788ac13e18d2cd20bd2fff19531b89fbb7752df4f6c6174cd. Future transaction remains unexecuted. Stop pending explicit installation approval; old combat overlays incompatible until ported after core gameplay acceptance.

## 2026-12-04 — <chatgpt>

- Owner explicitly approved installation. Installed only the frozen Carrier2.0Core candidate from work/carrier-m20-core-20261204; no aircraft feature changes in this pass and no1.4–1.6 installation. Read AGENTS/STATE/HANDOFF; no canonical STATE edits.
- Checked approved ZIP SHA25655cf0598874f40e788ac13e18d2cd20bd2fff19531b89fbb7752df4f6c6174cd and exact staged source/plan/transaction/baseline against that ZIP. Game/launcher closed. Captured fresh3331-save hash inventory before replacement.
- Ran the approved transaction through the existing controlled GUI/game installer, then pinned ACES, loose carrier sources, registry and manifest. Controlled backup work/carrier2-approved-20261204-134124; full baseline work/carrier-m20-core-20261204/baseline. Receipt installed.json and detailed approved-install-verification.json in that stage.
- Post-install verified every actual payload: GUI3338 with5reviewed changes, game1285 with7, ACES26063 with3; all unrelated members identical. Installed hashes match reviewed candidate. All3331current saves,82isolatedcombat files, executable and unrelated pinned implementation sources unchanged. Manifest changed only GUI/game/ACES hashes and mod fingerprint; fresh native mod compilation matches approved fingerprint.
- Normal WarThunderOffline.exe start attempted after verification. Windows returned WinError740 (operation requires elevation); no bypass, direct-client alternate or automatic elevation attempted. Owner must open the launcher normally. Native host compilation and all13gameplay acceptance items remain UNVERIFIED/NOT RUN.
- Installation report Installation-2.0-Core.md and Installation-2.0-Core-Audit.zip record current deployed state, exact hashes, Windows launch result and guarded rollback command. Original staged report/verification remains historical staging evidence.
- Stop after installation. First owner test: fresh Enterprise battle, one fighter launch, U to ship, U to resume same leader; then full manual acceptance checklist. Physical touchdown/service completion/recovered relaunch remain unverified/incomplete. No claim of gameplay correctness.
