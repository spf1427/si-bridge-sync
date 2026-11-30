import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Edit3, RefreshCw, ShieldAlert, X } from 'lucide-react';
import type { FactType, StateLine, StateSection } from '../types';

interface StateViewProps {
  sections: StateSection[];
  counts: {
    total: number;
    valid: number;
    unconfirmed: number;
    invalid: number;
  };
  todayRegina: string;
  onUpdateLine: (payload: {
    lineNumber: number;
    content: string;
    by: string;
    source: string;
    factType: FactType;
  }) => Promise<void>;
}

const SI_OPTIONS = ['Gemini', 'Grok', 'ChatGPT', 'Claude', 'GitHub Copilot', 'Bridge Bot'];

const FACT_TYPE_OPTIONS: Array<{ value: FactType; label: string }> = [
  { value: 'pricing', label: 'Pricing / Quotas (7 days)' },
  { value: 'status', label: 'Status / Next Steps (14 days)' },
  { value: 'platform', label: 'Platform Connector (30 days)' },
  { value: 'stable', label: 'Stable Policy / Repo Info (90 days)' },
];

export function StateView({ sections, counts, todayRegina, onUpdateLine }: StateViewProps) {
  const [editingLine, setEditingLine] = useState<StateLine | null>(null);
  const [content, setContent] = useState('');
  const [by, setBy] = useState('Gemini');
  const [source, setSource] = useState('');
  const [factType, setFactType] = useState<FactType>('status');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startEdit = (line: StateLine) => {
    setEditingLine(line);
    setContent(line.content);
    setBy(line.by && SI_OPTIONS.includes(line.by) ? line.by : 'Gemini');
    setSource(line.source || '');
    setFactType(
      line.section.toLowerCase().includes('platform')
        ? 'platform'
        : line.section.toLowerCase().includes('owner') || line.section.toLowerCase().includes('rotation')
          ? 'stable'
          : 'status'
    );
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingLine) return;
    setSaving(true);
    setError(null);
    try {
      await onUpdateLine({
        lineNumber: editingLine.lineNumber,
        content,
        by,
        source,
        factType,
      });
      setEditingLine(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save line');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4">
        <div>
          <h2 className="text-lg font-semibold text-stone-900">STATE.md — Canonical Status</h2>
          <p className="text-sm text-stone-600">
            Edited in place, never appended. Checked against America/Regina date{' '}
            <span className="font-mono font-medium text-stone-800">{todayRegina}</span>.
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs font-medium">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-emerald-800">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {counts.valid} Confirmed
          </span>
          {counts.unconfirmed > 0 && (
            <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1 text-amber-800">
              <AlertTriangle className="h-3.5 w-3.5" />
              {counts.unconfirmed} Unconfirmed
            </span>
          )}
          {counts.invalid > 0 && (
            <span className="inline-flex items-center gap-1.5 rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1 text-rose-800">
              <ShieldAlert className="h-3.5 w-3.5" />
              {counts.invalid} Missing Metadata
            </span>
          )}
        </div>
      </div>

      {editingLine && (
        <form
          onSubmit={handleSubmit}
          className="rounded-lg border border-stone-300 bg-white p-4 shadow-sm space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-stone-900">
              Edit Line #{editingLine.lineNumber} in {editingLine.section}
            </h3>
            <button
              type="button"
              onClick={() => setEditingLine(null)}
              className="rounded p-1 text-stone-500 hover:bg-stone-100 hover:text-stone-800"
              aria-label="Cancel edit"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {error && (
            <div className="rounded border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1">Fact statement</label>
            <input
              type="text"
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full rounded-md border border-stone-300 px-3 py-2 text-sm focus:border-stone-900 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">Updated by (SI)</label>
              <select
                value={by}
                onChange={(e) => setBy(e.target.value)}
                className="w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm focus:border-stone-900 focus:outline-none"
              >
                {SI_OPTIONS.map((si) => (
                  <option key={si} value={si}>
                    {si}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">Fact type (check-by)</label>
              <select
                value={factType}
                onChange={(e) => setFactType(e.target.value as FactType)}
                className="w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm focus:border-stone-900 focus:outline-none"
              >
                {FACT_TYPE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">Source</label>
              <input
                type="text"
                required
                placeholder="e.g. owner in chat, GitHub repo"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                className="w-full rounded-md border border-stone-300 px-3 py-2 text-sm focus:border-stone-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setEditingLine(null)}
              className="rounded-md border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-md bg-stone-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-stone-800 disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Rewrite Line In Place'}
            </button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {sections.map((section) => (
          <section
            key={section.title}
            className="rounded-lg border border-stone-200 bg-white overflow-hidden"
          >
            <div className="border-b border-stone-200 bg-stone-50/80 px-4 py-2.5 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-stone-800">{section.title}</h3>
              <span className="text-xs text-stone-500">{section.lines.length} entries</span>
            </div>

            {section.lines.length === 0 ? (
              <div className="px-4 py-3 text-sm text-stone-500 italic">
                No active entries in this section.
              </div>
            ) : (
              <ul className="divide-y divide-stone-100">
                {section.lines.map((line) => (
                  <li
                    key={line.lineNumber}
                    className="px-4 py-3 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between hover:bg-stone-50/60"
                  >
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex items-start gap-2">
                        {line.health === 'valid' && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                        )}
                        {line.health === 'unconfirmed' && (
                          <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
                        )}
                        {line.health === 'invalid' && (
                          <ShieldAlert className="h-4 w-4 shrink-0 text-rose-600 mt-0.5" />
                        )}
                        <p className="text-sm text-stone-900 break-words">{line.content}</p>
                      </div>

                      {line.date ? (
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pl-6 text-xs text-stone-500">
                          <span>
                            date: <span className="font-mono text-stone-700">{line.date}</span>
                          </span>
                          <span>
                            by: <span className="font-medium text-stone-700">{line.by}</span>
                          </span>
                          <span>
                            source: <span className="text-stone-700">{line.source}</span>
                          </span>
                          <span
                            className={
                              line.health === 'unconfirmed' ? 'font-semibold text-amber-700' : ''
                            }
                          >
                            check-by: <span className="font-mono">{line.checkBy}</span>
                            {line.health === 'unconfirmed' ? ' (UNCONFIRMED)' : ''}
                          </span>
                        </div>
                      ) : (
                        <p className="pl-6 text-xs text-rose-700">
                          Missing required (date, by, source, check-by) metadata.
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => startEdit(line)}
                      className="inline-flex shrink-0 items-center gap-1 rounded border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-100 self-start"
                    >
                      {line.health === 'unconfirmed' ? (
                        <>
                          <RefreshCw className="h-3 w-3" />
                          Re-check
                        </>
                      ) : (
                        <>
                          <Edit3 className="h-3 w-3" />
                          Edit
                        </>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
