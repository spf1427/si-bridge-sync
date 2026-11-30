import { useState } from 'react';
import { Calendar, Plus, User } from 'lucide-react';
import type { HandoffSession } from '../types';

interface HandoffViewProps {
  sessions: HandoffSession[];
  todayRegina: string;
  onAddSession: (si: string, items: string[]) => Promise<void>;
}

const SI_OPTIONS = ['Gemini', 'Grok', 'ChatGPT', 'Claude', 'GitHub Copilot', 'Bridge Bot'];

export function HandoffView({ sessions, todayRegina, onAddSession }: HandoffViewProps) {
  const [si, setSi] = useState('Gemini');
  const [notesText, setNotesText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const lines = notesText
      .split(/\r?\n/)
      .map((l) => l.replace(/^-\s*/, '').trim())
      .filter(Boolean);

    if (lines.length === 0) {
      setError('Add at least one bullet note for this session.');
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      await onAddSession(si, lines);
      setNotesText('');
      setShowForm(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to append session');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4">
        <div>
          <h2 className="text-lg font-semibold text-stone-900">HANDOFF.md — Session Log</h2>
          <p className="text-sm text-stone-600">
            The only append log. Keeps the latest 5 sessions ({sessions.length}/5 active).
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-md bg-stone-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-stone-800"
        >
          <Plus className="h-3.5 w-3.5" />
          Log Session
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-lg border border-stone-300 bg-white p-4 shadow-sm space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-stone-900">
              Append Session ({todayRegina})
            </h3>
            <span className="text-xs text-stone-500">Older entries beyond 5 are auto-pruned</span>
          </div>

          {error && (
            <div className="rounded border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1">SI Platform</label>
            <select
              value={si}
              onChange={(e) => setSi(e.target.value)}
              className="w-full max-w-xs rounded-md border border-stone-300 bg-white px-3 py-2 text-sm focus:border-stone-900 focus:outline-none"
            >
              {SI_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1">
              Session notes (one bullet per line)
            </label>
            <textarea
              rows={4}
              required
              placeholder={'Read AGENTS.md, STATE.md, and HANDOFF.md.\nVerified workspace setup.'}
              value={notesText}
              onChange={(e) => setNotesText(e.target.value)}
              className="w-full rounded-md border border-stone-300 px-3 py-2 text-sm focus:border-stone-900 focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-md border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-md bg-stone-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-stone-800 disabled:opacity-50"
            >
              {submitting ? 'Appending...' : 'Append Entry'}
            </button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {[...sessions].reverse().map((session, idx) => (
          <article
            key={`${session.heading}-${idx}`}
            className="rounded-lg border border-stone-200 bg-white p-4 space-y-2.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-2">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-stone-500" />
                <span className="font-mono text-sm font-semibold text-stone-900">
                  {session.date || 'Undated'}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 rounded bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-700">
                <User className="h-3 w-3" />
                {session.si}
              </span>
            </div>

            <ul className="list-disc pl-5 space-y-1.5 text-sm text-stone-700">
              {session.items.map((item, itemIdx) => (
                <li key={itemIdx}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
