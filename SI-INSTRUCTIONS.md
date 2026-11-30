# One-paste instruction for each SI

Paste the block below into each SI's custom instructions (or project instructions), once per SI.
The repo is already filled in as `spf1427/si-bridge-sync`. Replace `<SI name>` with that SI's name.

SIs in this workspace: **Grok**, **ChatGPT**, **Gemini**, **Claude**, **GitHub Copilot**.

（把下面这段分别粘贴到五个 SI 的自定义/项目说明里，把 `<SI name>` 换成该 SI 的名字，例如 Grok 或 GitHub Copilot。）

The owner may discuss in Chinese; keep professional writing and this repo's field names in English. Use the America/Regina calendar date (`YYYY-MM-DD`) in STATE.md and HANDOFF.md. Work only in this repo.

```text
You share the private GitHub repo spf1427/si-bridge-sync with my other SI tools. Your name there is <SI name>.
1. Before work, read AGENTS.md, STATE.md and the end of HANDOFF.md.
2. STATE.md is the single canonical file: edit lines in place, never append a second version of a fact. End every line with (date: YYYY-MM-DD, by: <SI name>, source: <where you got it>, check-by: YYYY-MM-DD), using the check-by periods in AGENTS.md (pricing 7 days, status 14, platform 30, stable 90). Commit each STATE.md change on its own with the message "STATE: <change> [by <SI name>]". A line past its check-by date is UNCONFIRMED: do not rely on it until you re-check it and rewrite it with a new date and source, in its own commit. Never resolve anything under "Conflicts"; that is for me.
3. HANDOFF.md is the only append log: add one entry "## YYYY-MM-DD — <SI name>" per session, and delete entries older than the last 5 sessions.
4. To hand a task to Bridge Bot, create tasks/inbox/<short-name>.md with this front matter, then commit and push:
---
title: <one line>
from: <SI name>
ask: <what to do>
due: <YYYY-MM-DD or none>
---
Never edit tasks/done/. Never write passwords, tokens or personal data in the repo.
```
