# SECURITY.md

Token hygiene, 2FA, and revocation for this bridged workspace (`spf1427/si-bridge-sync`, private).

（安全说明：仓库必须保持私有；不要把密钥、令牌或个人数据写入仓库文件。）

## Passwords

Use a password manager — **1Password** (recommended) or **Bitwarden** (open source). Every bridged account gets a unique, strong password stored in the vault. Never reuse passwords across platforms.

## 2FA

- Enable on every bridged account.
- Prefer authenticator apps or passkeys. Avoid SMS (GitHub is deprecating SMS for sensitive actions).
- Store TOTP backup codes in the password manager. 1Password can store and autofill TOTP codes.
- **Never read a live 2FA code aloud in chat.** Codes stay in the authenticator app.

## OAuth scope awareness

The GitHub `repo` scope is coarse: full read-write on every repo the user can touch, not just this one. After connecting, review grants at Settings → Applications → Authorized OAuth Apps and revoke anything unrecognized. This workspace is only `si-bridge-sync`; unused grants should be reviewed and revoked on the quarterly cycle logged in STATE.md.

## Revocation paths

- GitHub: Settings → Applications → Authorized OAuth Apps / Installed GitHub Apps
- ChatGPT: Settings → Apps & connectors
- Grok, Gemini, Claude, and GitHub Copilot: each has an equivalent — find it during setup and note it here.

## Rotation

Quarterly: review and revoke unused OAuth grants and tokens. Log the date in STATE.md. Tokens persist until manually revoked, so a breach of one platform exposes standing access to everything else.

## Data residency

Connected data can flow into prompts, caches, summaries, and training-adjacent artifacts, sometimes via downstream subprocessors. Mitigations: keep this repo private, put no secrets or personal data in repo files, only references to a vault, prefer connectors with documented retention policies, and audit what each platform has indexed.

## Reporting vulnerabilities

This working copy is a private repo, not the public template. For issues in the upstream template, open a GitHub issue on [CaliXVibe/bridge-bot](https://github.com/CaliXVibe/bridge-bot) rather than posting details publicly. Do not include secrets, tokens, or personal data in any report.
