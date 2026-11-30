# si-bridge-sync

Private SI bridge workspace for **spf1427**. Grok, ChatGPT, Gemini, Claude, and GitHub Copilot share this repo so they can hand work off to each other.

这是主人的私有 SI 共享工作区，用于五个 SI 之间的同步与交接。只在本仓库做桥接工作，与其它 GitHub 仓库分开。讨论可用中文；结构和专业写作用英文。时区：America/Regina。

Created from the [CaliXVibe/bridge-bot](https://github.com/CaliXVibe/bridge-bot) template. Keep this repository **private**.

## What's in the repo

- **SETUP.md** — the full bridge instructions. Any SI can read this and continue setup. This is what makes the bot disposable: delete it, and the knowledge survives in the repo.
- **AGENTS.md** — standing rules every SI reads before working.
- **STATE.md** — the single canonical status file. Edited in place, never appended. Every line carries a date, the SI that wrote it, a source and a check-by date.
- **HANDOFF.md** — the only append log: session notes for cross-SI continuity, pruned to the last 5 sessions.
- **tasks/** — repo task handoff: any SI files a task in `tasks/inbox/`, Bridge Bot does it and writes the result to `tasks/done/`. See tasks/README.md.
- **SI-INSTRUCTIONS.md** — the one-paste block you give each SI so it follows these rules and knows how to file a task.
- **SECURITY.md** — token hygiene, 2FA, revocation, rotation, data residency.

## Remaining setup

1. Connect GitHub on each SI (Grok: grok.com/connectors; ChatGPT: GitHub app; Gemini: Google AI Studio two-way sync; Claude: MCP server; GitHub Copilot: built-in).
2. Paste SI-INSTRUCTIONS.md into each SI once, filling in that SI's name.
3. Complete the security checklist in SECURITY.md.
4. Optional: turn on branch protection for `main`, and a task-handoff trigger or schedule. See SETUP.md.

Nothing is pushed or connected without the owner's exact yes.

## Task handoff

Any SI can hand Bridge Bot a job by writing a markdown file to `tasks/inbox/` (fields: title, from, ask, due). Bridge Bot picks it up when it is pushed (a GitHub push/PR trigger routine where available, otherwise a schedule you pick), writes the result to `tasks/done/<same-name>.md`, and adds a short note to HANDOFF.md. No webhook endpoint is used. Details: tasks/README.md.

## Staying current

Bridge Bot checks STATE.md structure only: it rejects appends, flags undated or unsourced lines, and marks lines past their check-by date UNCONFIRMED (no SI relies on them until re-checked). Real conflicts go to you; it never decides which fact is true. Each STATE.md change is its own commit naming the SI, so git history is the audit trail. Turn on branch protection for `main` to block force pushes.

## Update checks

Every session, the bot reads the version line in SETUP.md and compares it to the canonical template at [CaliXVibe/bridge-bot](https://github.com/CaliXVibe/bridge-bot). If a newer template is available, it tells you — never auto-applies. Updates are opt-in so your copy stays stable.

## Security

- This repo stays private — the single point you can audit and delete.
- No secrets in repo files; references to a vault only (1Password recommended).
- Review OAuth grants after connecting; the `repo` scope is full read-write.
- Quarterly: review and revoke unused OAuth grants and tokens, logged in STATE.md.
- 2FA via authenticator app or passkey; backup codes in the vault, never in chat.

## License

MIT — see LICENSE (copyright of the upstream template).
