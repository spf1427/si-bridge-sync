# STATE.md

The single canonical status file. Rewrite lines in place; never append a second version of a fact.
Every line ends with `(date: YYYY-MM-DD, by: <SI>, source: <where it came from>, check-by: YYYY-MM-DD)`.
Check-by periods by fact type are in AGENTS.md. Commit every STATE.md change on its own, with the
author SI in the message (`STATE: <change> [by <SI>]`), so git history is the audit trail and a
replaced line can simply be removed. A line past check-by is UNCONFIRMED: re-check it, give it a new date and source, commit that alone. Bridge Bot checks structure only; real
conflicts go under "Conflicts" for the owner to decide.

（这是唯一的权威状态文件：只原地改行，不要追加同一事实的第二个版本。过了 check-by 的行视为 UNCONFIRMED。）

## Owner and repo

- Owner GitHub login: spf1427 (date: 2026-11-29, by: Bridge Bot, source: owner in chat, check-by: 2027-02-27)
- Repo: spf1427/si-bridge-sync, PUBLIC (owner chose 2026-11-29 so Gemini/AI Studio can read it), default branch main, created from github.com/CaliXVibe/bridge-bot (date: 2026-11-29, by: Bridge Bot, source: GitHub repo settings/ruleset, check-by: 2027-02-27)
- Ruleset protect-main (id 28368922) is active on main, blocking force pushes and deletion, no bypass (date: 2026-11-29, by: Bridge Bot, source: GitHub repo settings/ruleset, check-by: 2027-02-27)
- Time zone: America/Regina (date: 2026-11-29, by: Bridge Bot, source: owner in chat, check-by: 2027-02-27)
- Languages: Chinese for discussion with the owner; English for professional writing and for structure/field names in this repo (date: 2026-11-29, by: Bridge Bot, source: owner in chat, check-by: 2027-02-27)
- Scope: this repo is the SI bridge workspace only; do not change spf1427/steve or spf1427/backup (date: 2026-11-29, by: Bridge Bot, source: owner in chat, check-by: 2027-02-27)

## Status

- Phase: personalized files were pushed to main on 2026-11-29 (commits 45bad78, 98405ca, 1339a40) (date: 2026-11-29, by: Bridge Bot, source: GitHub commits on main, check-by: 2026-12-13)

## In progress

- None (date: 2026-11-29, by: Bridge Bot, source: GitHub commits on main, check-by: 2026-12-13)

## Next steps

- Connect GitHub on each bridged SI: Grok, ChatGPT, Gemini, Claude, GitHub Copilot (date: 2026-11-29, by: Bridge Bot, source: SETUP.md and owner in chat, check-by: 2026-12-13)
- Complete the security checklist in SECURITY.md (date: 2026-11-29, by: Bridge Bot, source: SECURITY.md, check-by: 2026-12-13)
- Paste SI-INSTRUCTIONS.md into each SI's custom or project instructions (date: 2026-11-29, by: Bridge Bot, source: SI-INSTRUCTIONS.md, check-by: 2026-12-13)
- Optional: a task-handoff trigger or schedule (date: 2026-11-29, by: Bridge Bot, source: SETUP.md, check-by: 2026-12-13)

## Quarterly rotation reminder

- Quarterly: review and revoke unused OAuth grants and tokens. Next review: 2027-02-27 (date: 2026-11-29, by: Bridge Bot, source: SECURITY.md, check-by: 2027-02-27)

## Connected platforms

- Grok: connected via grok.com/connectors GitHub (date: 2026-11-29, by: Grok, source: successful file reads and update in this session, check-by: 2026-12-29)
- ChatGPT: GitHub connector read and write access confirmed (date: 2026-11-29, by: <chatgpt>, source: successful GitHub connector reads and commit d3daffe, check-by: 2026-12-29)
- Gemini: pending, Google AI Studio two-way sync (date: 2026-11-29, by: Bridge Bot, source: owner in chat, check-by: 2026-12-29)
- Claude: pending, MCP server (date: 2026-11-29, by: Bridge Bot, source: owner in chat, check-by: 2026-12-29)
- GitHub Copilot: pending, built-in (date: 2026-11-29, by: Bridge Bot, source: owner in chat, check-by: 2026-12-29)

## Conflicts

Bridge Bot lists real conflicts here for the owner. Nobody else resolves them.
（冲突只列在这里，由主人决定，其它 SI 不要自行裁决。）
