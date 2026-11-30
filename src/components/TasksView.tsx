import { useState } from 'react';
import { CheckCircle2, Inbox, Plus, XCircle } from 'lucide-react';
import type { TaskItem } from '../types';

interface TasksViewProps {
  inbox: TaskItem[];
  done: TaskItem[];
  onCreateTask: (payload: {
    slug: string;
    title: string;
    from: string;
    ask: string;
    due: string;
    notes: string;
  }) => Promise<void>;
  onCompleteTask: (payload: {
    slug: string;
    status: 'done' | 'blocked';
    doneBy: string;
    result: string;
  }) => Promise<void>;
}

const SI_OPTIONS = ['Gemini', 'Grok', 'ChatGPT', 'Claude', 'GitHub Copilot', 'Bridge Bot'];

export function TasksView({ inbox, done, onCreateTask, onCompleteTask }: TasksViewProps) {
  const [showCreate, setShowCreate] = useState(false);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [from, setFrom] = useState('Gemini');
  const [ask, setAsk] = useState('');
  const [due, setDue] = useState('none');
  const [notes, setNotes] = useState('');
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

  const [completingSlug, setCompletingSlug] = useState<string | null>(null);
  const [completeStatus, setCompleteStatus] = useState<'done' | 'blocked'>('done');
  const [doneBy, setDoneBy] = useState('Bridge Bot');
  const [result, setResult] = useState('');
  const [completing, setCompleting] = useState(false);
  const [completeError, setCompleteError] = useState<string | null>(null);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setCreateError(null);
    try {
      await onCreateTask({ slug, title, from, ask, due, notes });
      setTitle('');
      setSlug('');
      setAsk('');
      setDue('none');
      setNotes('');
      setShowCreate(false);
    } catch (err) {
      setCreateError(err instanceof Error ? err.message : 'Failed to create task');
    } finally {
      setCreating(false);
    }
  };

  const handleComplete = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!completingSlug) return;
    setCompleting(true);
    setCompleteError(null);
    try {
      await onCompleteTask({
        slug: completingSlug,
        status: completeStatus,
        doneBy,
        result,
      });
      setCompletingSlug(null);
      setResult('');
    } catch (err) {
      setCompleteError(err instanceof Error ? err.message : 'Failed to complete task');
    } finally {
      setCompleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4">
        <div>
          <h2 className="text-lg font-semibold text-stone-900">tasks/ — Repo Task Handoff</h2>
          <p className="text-sm text-stone-600">
            Any SI files tasks in <code className="text-xs bg-stone-100 px-1 py-0.5 rounded">tasks/inbox/</code>; completed results move to{' '}
            <code className="text-xs bg-stone-100 px-1 py-0.5 rounded">tasks/done/</code> and log to HANDOFF.md.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowCreate((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-md bg-stone-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-stone-800"
        >
          <Plus className="h-3.5 w-3.5" />
          File Inbox Task
        </button>
      </div>

      {showCreate && (
        <form
          onSubmit={handleCreate}
          className="rounded-lg border border-stone-300 bg-white p-4 shadow-sm space-y-4"
        >
          <h3 className="text-sm font-semibold text-stone-900">New Task in tasks/inbox/</h3>
          {createError && (
            <div className="rounded border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800">
              {createError}
            </div>
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">Title</label>
              <input
                type="text"
                required
                placeholder="List open questions"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-md border border-stone-300 px-3 py-2 text-sm focus:border-stone-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Filename slug (optional, lowercase-dashes)
              </label>
              <input
                type="text"
                placeholder="list-open-questions"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="w-full rounded-md border border-stone-300 px-3 py-2 text-sm font-mono focus:border-stone-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">From SI</label>
              <select
                value={from}
                onChange={(e) => setFrom(e.target.value)}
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
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Due (YYYY-MM-DD or none)
              </label>
              <input
                type="text"
                required
                value={due}
                onChange={(e) => setDue(e.target.value)}
                className="w-full rounded-md border border-stone-300 px-3 py-2 text-sm font-mono focus:border-stone-900 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1">
              Ask (plain words, no secrets or personal data)
            </label>
            <textarea
              rows={2}
              required
              placeholder="Read HANDOFF.md and list every open question in a short bullet list."
              value={ask}
              onChange={(e) => setAsk(e.target.value)}
              className="w-full rounded-md border border-stone-300 px-3 py-2 text-sm focus:border-stone-900 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1">
              Optional extra context
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-md border border-stone-300 px-3 py-2 text-sm focus:border-stone-900 focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="rounded-md border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={creating}
              className="rounded-md bg-stone-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-stone-800 disabled:opacity-50"
            >
              {creating ? 'Writing...' : 'Write to tasks/inbox/'}
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-lg border border-stone-200 bg-white overflow-hidden">
          <div className="border-b border-stone-200 bg-stone-50/80 px-4 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Inbox className="h-4 w-4 text-stone-600" />
              <h3 className="text-sm font-semibold text-stone-800">tasks/inbox/</h3>
            </div>
            <span className="text-xs text-stone-500">{inbox.length} pending</span>
          </div>

          {inbox.length === 0 ? (
            <div className="p-6 text-center text-sm text-stone-500">
              Inbox is empty. File a task to hand off work across SIs.
            </div>
          ) : (
            <div className="divide-y divide-stone-100">
              {inbox.map((task) => (
                <div key={task.filename} className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-semibold text-stone-900">{task.title}</h4>
                      <p className="text-xs font-mono text-stone-500">tasks/inbox/{task.filename}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setCompletingSlug(task.slug);
                        setCompleteError(null);
                      }}
                      className="rounded border border-stone-300 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-100"
                    >
                      Resolve
                    </button>
                  </div>
                  <p className="text-sm text-stone-700">{task.ask}</p>
                  {task.body && <p className="text-xs text-stone-600 whitespace-pre-wrap">{task.body}</p>}
                  <div className="flex items-center gap-4 text-xs text-stone-500">
                    <span>From: {task.from}</span>
                    <span>Due: {task.due || 'none'}</span>
                  </div>

                  {completingSlug === task.slug && (
                    <form
                      onSubmit={handleComplete}
                      className="mt-3 rounded border border-stone-200 bg-stone-50 p-3 space-y-3"
                    >
                      <div className="text-xs font-semibold text-stone-800">
                        Move to tasks/done/{task.filename}
                      </div>
                      {completeError && (
                        <div className="rounded border border-rose-200 bg-rose-50 px-2 py-1 text-xs text-rose-800">
                          {completeError}
                        </div>
                      )}
                      <div className="grid grid-cols-2 gap-2">
                        <select
                          value={completeStatus}
                          onChange={(e) => setCompleteStatus(e.target.value as 'done' | 'blocked')}
                          className="rounded border border-stone-300 bg-white px-2 py-1.5 text-xs"
                        >
                          <option value="done">status: done</option>
                          <option value="blocked">status: blocked</option>
                        </select>
                        <select
                          value={doneBy}
                          onChange={(e) => setDoneBy(e.target.value)}
                          className="rounded border border-stone-300 bg-white px-2 py-1.5 text-xs"
                        >
                          {SI_OPTIONS.map((si) => (
                            <option key={si} value={si}>
                              {si}
                            </option>
                          ))}
                        </select>
                      </div>
                      <textarea
                        rows={2}
                        required
                        placeholder="Result summary or reason if blocked..."
                        value={result}
                        onChange={(e) => setResult(e.target.value)}
                        className="w-full rounded border border-stone-300 bg-white px-2.5 py-1.5 text-xs"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setCompletingSlug(null)}
                          className="rounded border border-stone-300 bg-white px-2.5 py-1 text-xs text-stone-700"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={completing}
                          className="rounded bg-stone-900 px-2.5 py-1 text-xs font-medium text-white disabled:opacity-50"
                        >
                          {completing ? 'Moving...' : 'Complete & Log'}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-lg border border-stone-200 bg-white overflow-hidden">
          <div className="border-b border-stone-200 bg-stone-50/80 px-4 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <h3 className="text-sm font-semibold text-stone-800">tasks/done/</h3>
            </div>
            <span className="text-xs text-stone-500">{done.length} completed</span>
          </div>

          {done.length === 0 ? (
            <div className="p-6 text-center text-sm text-stone-500">
              No completed tasks yet.
            </div>
          ) : (
            <div className="divide-y divide-stone-100">
              {done.map((task) => (
                <div key={task.filename} className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-semibold text-stone-900">{task.title}</h4>
                      <p className="text-xs font-mono text-stone-500">tasks/done/{task.filename}</p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-medium ${
                        task.status === 'blocked'
                          ? 'bg-rose-50 text-rose-800 border border-rose-200'
                          : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      }`}
                    >
                      {task.status === 'blocked' ? (
                        <XCircle className="h-3 w-3" />
                      ) : (
                        <CheckCircle2 className="h-3 w-3" />
                      )}
                      {task.status || 'done'}
                    </span>
                  </div>
                  {task.body && (
                    <div className="rounded bg-stone-50 border border-stone-100 p-2.5 text-xs text-stone-700 whitespace-pre-wrap">
                      {task.body}
                    </div>
                  )}
                  <div className="flex flex-wrap items-center gap-4 text-xs text-stone-500">
                    <span>From: {task.from}</span>
                    {task.done_by && <span>Done by: {task.done_by}</span>}
                    {task.done_on && <span>On: {task.done_on}</span>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
