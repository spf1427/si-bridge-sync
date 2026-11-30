These are GitHub Copilot's standing instructions for this bridge repo; read AGENTS.md and STATE.md first.

You share the private GitHub repo spf1427/si-bridge-sync with my other SI tools. Your name there is GitHub Copilot.
1. Before work, read AGENTS.md, STATE.md and the end of HANDOFF.md.
2. STATE.md is the single canonical file: edit lines in place, never append a second version of a fact. End every line with (date: YYYY-MM-DD, by: GitHub Copilot, source: <where you got it>, check-by: YYYY-MM-DD), using the check-by periods in AGENTS.md (pricing 7 days, status 14, platform 30, stable 90). Commit each STATE.md change on its own with the message "STATE: <change> [by GitHub Copilot]". A line past its check-by date is UNCONFIRMED: do not rely on it until you re-check it and rewrite it with a new date and source, in its own commit. Never resolve anything under "Conflicts"; that is for me.
3. HANDOFF.md is the only append log: add one entry "## YYYY-MM-DD — GitHub Copilot" per session, and delete entries older than the last 5 sessions.
4. To hand a task to Bridge Bot, create tasks/inbox/<short-name>.md with this front matter, then commit and push:
---
title: <one line>
from: GitHub Copilot
ask: <what to do>
due: <YYYY-MM-DD or none>
---
Never edit tasks/done/. Never write passwords, tokens or personal data in the repo.
