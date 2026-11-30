import { useCallback, useEffect, useState } from 'react';
import { BookOpen, ClipboardCheck, GitBranch, History, Inbox, Lock, RefreshCw } from 'lucide-react';
import { StateView } from './components/StateView';
import { HandoffView } from './components/HandoffView';
import { TasksView } from './components/TasksView';
import { BridgeSetupView } from './components/BridgeSetupView';
import type { FactType, WorkspaceData } from './types';

type TabKey = 'state' | 'handoff' | 'tasks' | 'bridge';

export default function App() {
  const [data, setData] = useState<WorkspaceData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabKey>('state');

  const fetchWorkspace = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/workspace');
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const json = (await res.json()) as WorkspaceData;
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load workspace');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWorkspace();
  }, [fetchWorkspace]);

  const handleUpdateStateLine = async (payload: {
    lineNumber: number;
    content: string;
    by: string;
    source: string;
    factType: FactType;
  }) => {
    const res = await fetch('/api/state/line', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const body = (await res.json()) as { error?: string };
    if (!res.ok) throw new Error(body.error || 'Failed to update STATE.md');
    await fetchWorkspace();
  };

  const handleAddHandoff = async (si: string, items: string[]) => {
    const res = await fetch('/api/handoff', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ si, items }),
    });
    const body = (await res.json()) as { error?: string };
    if (!res.ok) throw new Error(body.error || 'Failed to append HANDOFF.md');
    await fetchWorkspace();
  };

  const handleCreateTask = async (payload: {
    slug: string;
    title: string;
    from: string;
    ask: string;
    due: string;
    notes: string;
  }) => {
    const res = await fetch('/api/tasks/inbox', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const body = (await res.json()) as { error?: string };
    if (!res.ok) throw new Error(body.error || 'Failed to create task');
    await fetchWorkspace();
  };

  const handleCompleteTask = async (payload: {
    slug: string;
    status: 'done' | 'blocked';
    doneBy: string;
    result: string;
  }) => {
    const res = await fetch('/api/tasks/complete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const body = (await res.json()) as { error?: string };
    if (!res.ok) throw new Error(body.error || 'Failed to complete task');
    await fetchWorkspace();
  };

  const connectedSection = data?.state.sections.find((s) =>
    s.title.toLowerCase().includes('connected platforms')
  );

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-stone-900 text-white">
              <GitBranch className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-semibold tracking-tight text-stone-900">
                  spf1427/si-bridge-sync
                </h1>
                <span className="inline-flex items-center gap-1 rounded border border-stone-200 bg-stone-100 px-1.5 py-0.5 text-[11px] font-medium text-stone-700">
                  <Lock className="h-3 w-3" />
                  Private
                </span>
              </div>
              <p className="text-xs text-stone-500">
                Multi-SI Handoff Workspace · America/Regina{' '}
                {data ? `(${data.todayRegina})` : ''}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={fetchWorkspace}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            Reload Files
          </button>
        </div>

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav className="flex gap-1 overflow-x-auto" aria-label="Workspace views">
            {(
              [
                ['state', 'STATE.md', ClipboardCheck, data?.state.counts.unconfirmed || 0],
                ['handoff', 'HANDOFF.md', History, data?.handoff.sessions.length || 0],
                ['tasks', 'Tasks', Inbox, data?.tasks.inbox.length || 0],
                ['bridge', 'Platforms & Docs', BookOpen, 0],
              ] as const
            ).map(([key, label, Icon, count]) => {
              const active = activeTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveTab(key)}
                  className={`inline-flex items-center gap-2 border-b-2 px-3 py-2.5 text-sm font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'border-stone-900 text-stone-900'
                      : 'border-transparent text-stone-500 hover:text-stone-800'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                  {key === 'state' && count > 0 && (
                    <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[11px] font-semibold text-amber-800">
                      {count}
                    </span>
                  )}
                  {key === 'tasks' && count > 0 && (
                    <span className="rounded bg-stone-200 px-1.5 py-0.5 text-[11px] font-semibold text-stone-800">
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        {error && (
          <div className="mb-6 rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
            {error}
          </div>
        )}

        {loading && !data ? (
          <div className="rounded-lg border border-stone-200 bg-white p-8 text-center text-sm text-stone-500">
            Reading workspace files...
          </div>
        ) : data ? (
          <>
            {activeTab === 'state' && (
              <StateView
                sections={data.state.sections}
                counts={data.state.counts}
                todayRegina={data.todayRegina}
                onUpdateLine={handleUpdateStateLine}
              />
            )}
            {activeTab === 'handoff' && (
              <HandoffView
                sessions={data.handoff.sessions}
                todayRegina={data.todayRegina}
                onAddSession={handleAddHandoff}
              />
            )}
            {activeTab === 'tasks' && (
              <TasksView
                inbox={data.tasks.inbox}
                done={data.tasks.done}
                onCreateTask={handleCreateTask}
                onCompleteTask={handleCompleteTask}
              />
            )}
            {activeTab === 'bridge' && (
              <BridgeSetupView connectedSection={connectedSection} docs={data.docs} />
            )}
          </>
        ) : null}
      </main>
    </div>
  );
}
