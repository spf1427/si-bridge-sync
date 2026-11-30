import fs from 'node:fs/promises';
import path from 'node:path';
import express from 'express';

const ROOT_DIR = process.cwd();
const PORT = 3000;

const FACT_DAYS: Record<string, number> = {
  pricing: 7,
  status: 14,
  platform: 30,
  stable: 90,
};

function getReginaDate(offsetDays = 0): string {
  const now = new Date();
  if (offsetDays !== 0) {
    now.setUTCDate(now.getUTCDate() + offsetDays);
  }
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Regina',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

function addDaysToIsoDate(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() + days);
  return dt.toISOString().slice(0, 10);
}

function containsSecretPattern(text: string): string | null {
  const patterns: Array<[RegExp, string]> = [
    [/ghp_[A-Za-z0-9]{20,}/, 'GitHub personal access token'],
    [/github_pat_[A-Za-z0-9_]{20,}/, 'GitHub fine-grained PAT'],
    [/sk-[A-Za-z0-9]{20,}/, 'API secret key (sk-...)'],
    [/AIza[0-9A-Za-z-_]{30,}/, 'Google API key'],
    [/AKIA[0-9A-Z]{16}/, 'AWS access key'],
    [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'Private key block'],
  ];
  for (const [regex, label] of patterns) {
    if (regex.test(text)) return label;
  }
  return null;
}

async function readOptionalFile(relPath: string): Promise<string> {
  try {
    return await fs.readFile(path.join(ROOT_DIR, relPath), 'utf-8');
  } catch {
    return '';
  }
}

interface ParsedStateLine {
  lineNumber: number;
  section: string;
  rawLine: string;
  content: string;
  date: string | null;
  by: string | null;
  source: string | null;
  checkBy: string | null;
  health: 'valid' | 'unconfirmed' | 'invalid';
  isListItem: boolean;
}

function parseStateMd(raw: string, todayRegina: string) {
  const lines = raw.split(/\r?\n/);
  const sections: Array<{ title: string; lines: ParsedStateLine[] }> = [];
  let currentSection = { title: 'Overview', lines: [] as ParsedStateLine[] };

  const metaRegex =
    /\(date:\s*(\d{4}-\d{2}-\d{2}),\s*by:\s*([^,]+),\s*source:\s*(.+?),\s*check-by:\s*(\d{4}-\d{2}-\d{2})\)\s*$/;

  let total = 0;
  let valid = 0;
  let unconfirmed = 0;
  let invalid = 0;

  lines.forEach((rawLine, idx) => {
    const trimmed = rawLine.trim();
    if (trimmed.startsWith('## ')) {
      if (currentSection.lines.length > 0 || currentSection.title !== 'Overview') {
        sections.push(currentSection);
      }
      currentSection = { title: trimmed.slice(3).trim(), lines: [] };
      return;
    }

    if (trimmed.startsWith('- ')) {
      total += 1;
      const match = trimmed.match(metaRegex);
      let content = trimmed.slice(2).trim();
      let date: string | null = null;
      let by: string | null = null;
      let source: string | null = null;
      let checkBy: string | null = null;
      let health: 'valid' | 'unconfirmed' | 'invalid' = 'invalid';

      if (match) {
        date = match[1];
        by = match[2].trim();
        source = match[3].trim();
        checkBy = match[4];
        content = trimmed.slice(2, match.index).trim();
        if (checkBy < todayRegina) {
          health = 'unconfirmed';
          unconfirmed += 1;
        } else {
          health = 'valid';
          valid += 1;
        }
      } else {
        invalid += 1;
      }

      currentSection.lines.push({
        lineNumber: idx + 1,
        section: currentSection.title,
        rawLine,
        content,
        date,
        by,
        source,
        checkBy,
        health,
        isListItem: true,
      });
    }
  });

  if (currentSection.lines.length > 0 || currentSection.title !== 'Overview') {
    sections.push(currentSection);
  }

  return {
    sections,
    raw,
    counts: { total, valid, unconfirmed, invalid },
  };
}

function parseHandoffMd(raw: string) {
  const lines = raw.split(/\r?\n/);
  const sessions: Array<{
    heading: string;
    date: string;
    si: string;
    items: string[];
  }> = [];

  let current: { heading: string; date: string; si: string; items: string[] } | null = null;

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('## ')) {
      if (current) sessions.push(current);
      const heading = trimmed.slice(3).trim();
      const parts = heading.split(/\s+[—-]\s+/);
      current = {
        heading,
        date: parts[0]?.trim() || '',
        si: parts.slice(1).join(' — ').trim() || 'Unknown',
        items: [],
      };
    } else if (current && trimmed.startsWith('- ')) {
      current.items.push(trimmed.slice(2).trim());
    }
  }
  if (current) sessions.push(current);

  return { sessions, raw };
}

function parseTaskFile(raw: string, filename: string, folder: 'inbox' | 'done') {
  const slug = filename.replace(/\.md$/, '');
  const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  const meta: Record<string, string> = {};
  let body = raw.trim();

  if (fmMatch) {
    const fmLines = fmMatch[1].split(/\r?\n/);
    for (const line of fmLines) {
      const colonIdx = line.indexOf(':');
      if (colonIdx > 0) {
        const key = line.slice(0, colonIdx).trim();
        const val = line.slice(colonIdx + 1).trim();
        meta[key] = val;
      }
    }
    body = fmMatch[2].trim();
  }

  return {
    slug,
    filename,
    folder,
    title: meta.title || slug,
    from: meta.from || 'Unknown',
    ask: meta.ask,
    due: meta.due,
    status: meta.status,
    done_by: meta.done_by,
    done_on: meta.done_on,
    body,
    raw,
  };
}

async function readTaskFolder(folder: 'inbox' | 'done') {
  const dir = path.join(ROOT_DIR, 'tasks', folder);
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    const mdFiles = entries
      .filter((e) => e.isFile() && e.name.endsWith('.md'))
      .map((e) => e.name)
      .sort();
    const items = await Promise.all(
      mdFiles.map(async (name) => {
        const raw = await fs.readFile(path.join(dir, name), 'utf-8');
        return parseTaskFile(raw, name, folder);
      })
    );
    return items;
  } catch {
    return [];
  }
}

function sanitizeSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

async function appendHandoffEntry(siName: string, bullets: string[], todayRegina: string) {
  const filePath = path.join(ROOT_DIR, 'HANDOFF.md');
  const raw = await readOptionalFile('HANDOFF.md');
  const separatorIndex = raw.indexOf('\n---');
  const header =
    separatorIndex >= 0
      ? raw.slice(0, separatorIndex + 4).trimEnd()
      : '# HANDOFF.md\n\n---';

  const parsed = parseHandoffMd(raw);
  const existing = parsed.sessions;

  const newEntry = {
    heading: `${todayRegina} — ${siName}`,
    date: todayRegina,
    si: siName,
    items: bullets,
  };

  const combined = [...existing, newEntry];
  const kept = combined.slice(-5);

  const renderedSessions = kept
    .map((s) => {
      const itemLines = s.items.map((item) => `- ${item}`).join('\n');
      return `## ${s.heading}\n\n${itemLines}`;
    })
    .join('\n\n');

  const nextContent = `${header}\n\n${renderedSessions}\n`;
  await fs.writeFile(filePath, nextContent, 'utf-8');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/workspace', async (_req, res) => {
    try {
      const todayRegina = getReginaDate();
      const [stateRaw, handoffRaw, agents, setup, security, siInstructions, readme, inbox, done] =
        await Promise.all([
          readOptionalFile('STATE.md'),
          readOptionalFile('HANDOFF.md'),
          readOptionalFile('AGENTS.md'),
          readOptionalFile('SETUP.md'),
          readOptionalFile('SECURITY.md'),
          readOptionalFile('SI-INSTRUCTIONS.md'),
          readOptionalFile('README.md'),
          readTaskFolder('inbox'),
          readTaskFolder('done'),
        ]);

      const versionMatch = setup.match(/SETUP\.md version:\s*([^\r\n]+)/i);
      const setupVersion = versionMatch ? versionMatch[1].trim() : 'unknown';

      const blockMatch = siInstructions.match(/```text\r?\n([\s\S]*?)```/);
      const siTemplateBlock = blockMatch ? blockMatch[1].trim() : '';

      res.json({
        todayRegina,
        state: parseStateMd(stateRaw, todayRegina),
        handoff: parseHandoffMd(handoffRaw),
        tasks: { inbox, done },
        docs: {
          agents,
          setup,
          security,
          siInstructions,
          readme,
          setupVersion,
          siTemplateBlock,
        },
      });
    } catch (error) {
      res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to load workspace' });
    }
  });

  app.put('/api/state/line', async (req, res) => {
    try {
      const { lineNumber, content, by, source, factType } = req.body as {
        lineNumber?: number;
        content?: string;
        by?: string;
        source?: string;
        factType?: string;
      };

      if (!lineNumber || !content?.trim() || !by?.trim() || !source?.trim()) {
        return res.status(400).json({ error: 'lineNumber, content, by, and source are required.' });
      }

      const secretFound = containsSecretPattern(`${content} ${source}`);
      if (secretFound) {
        return res.status(400).json({ error: `Blocked: detected potential secret (${secretFound}).` });
      }

      const statePath = path.join(ROOT_DIR, 'STATE.md');
      const raw = await fs.readFile(statePath, 'utf-8');
      const lines = raw.split(/\r?\n/);

      if (lineNumber < 1 || lineNumber > lines.length) {
        return res.status(400).json({ error: 'Invalid lineNumber.' });
      }

      const existing = lines[lineNumber - 1];
      if (!existing.trim().startsWith('- ')) {
        return res.status(400).json({ error: 'Target line is not a STATE list item.' });
      }

      const todayRegina = getReginaDate();
      const days = FACT_DAYS[factType || 'status'] ?? 14;
      const checkBy = addDaysToIsoDate(todayRegina, days);

      const cleanContent = content.trim().replace(/^-+\s*/, '');
      lines[lineNumber - 1] = `- ${cleanContent} (date: ${todayRegina}, by: ${by.trim()}, source: ${source.trim()}, check-by: ${checkBy})`;

      await fs.writeFile(statePath, lines.join('\n'), 'utf-8');
      return res.json({ ok: true, line: lines[lineNumber - 1] });
    } catch (error) {
      return res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to update STATE.md' });
    }
  });

  app.post('/api/handoff', async (req, res) => {
    try {
      const { si, items } = req.body as { si?: string; items?: string[] };
      if (!si?.trim() || !Array.isArray(items) || items.filter((i) => i.trim()).length === 0) {
        return res.status(400).json({ error: 'SI name and at least one session note are required.' });
      }

      const cleanItems = items.map((i) => i.trim()).filter(Boolean);
      const secretFound = containsSecretPattern(`${si} ${cleanItems.join(' ')}`);
      if (secretFound) {
        return res.status(400).json({ error: `Blocked: detected potential secret (${secretFound}).` });
      }

      const todayRegina = getReginaDate();
      await appendHandoffEntry(si.trim(), cleanItems, todayRegina);
      return res.json({ ok: true });
    } catch (error) {
      return res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to append HANDOFF.md' });
    }
  });

  app.post('/api/tasks/inbox', async (req, res) => {
    try {
      const { slug, title, from, ask, due, notes } = req.body as {
        slug?: string;
        title?: string;
        from?: string;
        ask?: string;
        due?: string;
        notes?: string;
      };

      if (!title?.trim() || !from?.trim() || !ask?.trim()) {
        return res.status(400).json({ error: 'title, from, and ask are required.' });
      }

      const safeSlug = sanitizeSlug(slug || title);
      if (!safeSlug) {
        return res.status(400).json({ error: 'Valid lowercase-dash filename slug is required.' });
      }

      const combinedText = `${title} ${from} ${ask} ${notes || ''}`;
      const secretFound = containsSecretPattern(combinedText);
      if (secretFound) {
        return res.status(400).json({ error: `Blocked: detected potential secret (${secretFound}).` });
      }

      const dueVal = due?.trim() || 'none';
      const md = [
        '---',
        `title: ${title.trim()}`,
        `from: ${from.trim()}`,
        `ask: ${ask.trim()}`,
        `due: ${dueVal}`,
        '---',
        notes?.trim() ? `\n${notes.trim()}\n` : '',
      ]
        .join('\n')
        .replace(/\n{3,}/g, '\n\n');

      const inboxPath = path.join(ROOT_DIR, 'tasks', 'inbox', `${safeSlug}.md`);
      await fs.mkdir(path.dirname(inboxPath), { recursive: true });
      await fs.writeFile(inboxPath, md, 'utf-8');

      return res.json({ ok: true, filename: `${safeSlug}.md` });
    } catch (error) {
      return res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to create task' });
    }
  });

  app.post('/api/tasks/complete', async (req, res) => {
    try {
      const { slug, status, doneBy, result } = req.body as {
        slug?: string;
        status?: 'done' | 'blocked';
        doneBy?: string;
        result?: string;
      };

      const safeSlug = sanitizeSlug(slug || '');
      if (!safeSlug || !result?.trim()) {
        return res.status(400).json({ error: 'Valid task slug and result summary are required.' });
      }

      const secretFound = containsSecretPattern(result);
      if (secretFound) {
        return res.status(400).json({ error: `Blocked: detected potential secret (${secretFound}).` });
      }

      const inboxPath = path.join(ROOT_DIR, 'tasks', 'inbox', `${safeSlug}.md`);
      const donePath = path.join(ROOT_DIR, 'tasks', 'done', `${safeSlug}.md`);
      const raw = await fs.readFile(inboxPath, 'utf-8');
      const parsed = parseTaskFile(raw, `${safeSlug}.md`, 'inbox');
      const todayRegina = getReginaDate();
      const actor = doneBy?.trim() || 'Bridge Bot';
      const finalStatus = status === 'blocked' ? 'blocked' : 'done';

      const doneMd = [
        '---',
        `title: ${parsed.title}`,
        `from: ${parsed.from}`,
        `status: ${finalStatus}`,
        `done_by: ${actor}`,
        `done_on: ${todayRegina}`,
        '---',
        '',
        result.trim(),
        '',
      ].join('\n');

      await fs.mkdir(path.dirname(donePath), { recursive: true });
      await fs.writeFile(donePath, doneMd, 'utf-8');
      await fs.unlink(inboxPath);

      const handoffRaw = await readOptionalFile('HANDOFF.md');
      const handoffParsed = parseHandoffMd(handoffRaw);
      const taskNote = `task ${finalStatus}: ${safeSlug} (from ${parsed.from}) -> tasks/done/${safeSlug}.md (${todayRegina}, ${actor})`;

      if (handoffParsed.sessions.length > 0) {
        const updatedSessions = handoffParsed.sessions.map((s, i) =>
          i === handoffParsed.sessions.length - 1 ? { ...s, items: [...s.items, taskNote] } : s
        );
        const sepIdx = handoffRaw.indexOf('\n---');
        const header = sepIdx >= 0 ? handoffRaw.slice(0, sepIdx + 4).trimEnd() : '# HANDOFF.md\n\n---';
        const rendered = updatedSessions
          .slice(-5)
          .map((s) => `## ${s.heading}\n\n${s.items.map((item) => `- ${item}`).join('\n')}`)
          .join('\n\n');
        await fs.writeFile(path.join(ROOT_DIR, 'HANDOFF.md'), `${header}\n\n${rendered}\n`, 'utf-8');
      } else {
        await appendHandoffEntry(actor, [taskNote], todayRegina);
      }

      return res.json({ ok: true });
    } catch (error) {
      return res.status(500).json({ error: error instanceof Error ? error.message : 'Failed to complete task' });
    }
  });

  const distDir = path.join(ROOT_DIR, 'dist');
  const isProd = process.env.NODE_ENV === 'production';

  if (isProd) {
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SI Bridge Sync server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
