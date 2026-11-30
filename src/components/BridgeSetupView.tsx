import { useState } from 'react';
import { Check, Copy, FileText, Shield, Terminal } from 'lucide-react';
import type { StateSection } from '../types';

interface BridgeSetupViewProps {
  connectedSection?: StateSection;
  docs: {
    agents: string;
    setup: string;
    security: string;
    siInstructions: string;
    readme: string;
    setupVersion: string;
    siTemplateBlock: string;
  };
}

const BRIDGED_SIS = [
  { name: 'Grok', path: 'grok.com/connectors GitHub' },
  { name: 'ChatGPT', path: 'GitHub app / connectors' },
  { name: 'Gemini', path: 'Google AI Studio two-way sync' },
  { name: 'Claude', path: 'GitHub MCP server' },
  { name: 'GitHub Copilot', path: 'Built-in GitHub access' },
];

type DocKey = 'agents' | 'setup' | 'security' | 'readme';

export function BridgeSetupView({ connectedSection, docs }: BridgeSetupViewProps) {
  const [selectedSi, setSelectedSi] = useState('Gemini');
  const [copied, setCopied] = useState(false);
  const [activeDoc, setActiveDoc] = useState<DocKey>('agents');

  const customizedBlock = docs.siTemplateBlock.replaceAll('<SI name>', selectedSi);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(customizedBlock);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors in restricted frames
    }
  };

  const docContentMap: Record<DocKey, string> = {
    agents: docs.agents,
    setup: docs.setup,
    security: docs.security,
    readme: docs.readme,
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-stone-200 pb-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-stone-900">
            Platforms, SI Instructions & Docs
          </h2>
          <p className="text-sm text-stone-600">
            Connector status, one-paste SI instructions, and workspace governance markdown files.
          </p>
        </div>
        <span className="rounded-md border border-stone-200 bg-stone-100 px-2.5 py-1 text-xs font-mono text-stone-700">
          SETUP.md v{docs.setupVersion}
        </span>
      </div>

      <section className="rounded-lg border border-stone-200 bg-white overflow-hidden">
        <div className="border-b border-stone-200 bg-stone-50/80 px-4 py-2.5">
          <h3 className="text-sm font-semibold text-stone-800">Bridged SI Platforms</h3>
        </div>
        <div className="divide-y divide-stone-100">
          {BRIDGED_SIS.map((si) => {
            const stateLine = connectedSection?.lines.find((l) =>
              l.content.toLowerCase().startsWith(si.name.toLowerCase())
            );
            const isPending = stateLine?.content.toLowerCase().includes('pending');
            return (
              <div
                key={si.name}
                className="px-4 py-3 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-stone-900">{si.name}</span>
                    <span
                      className={`rounded px-2 py-0.5 text-xs font-medium ${
                        isPending
                          ? 'bg-amber-50 text-amber-800 border border-amber-200'
                          : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      }`}
                    >
                      {isPending ? 'Pending' : 'Connected'}
                    </span>
                  </div>
                  <p className="text-xs text-stone-500 mt-0.5">{si.path}</p>
                </div>
                {stateLine && (
                  <p className="text-xs text-stone-600 sm:text-right max-w-md">
                    {stateLine.content}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-lg border border-stone-200 bg-white p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-stone-700" />
            <h3 className="text-sm font-semibold text-stone-900">
              SI-INSTRUCTIONS.md — One-Paste Block
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={selectedSi}
              onChange={(e) => setSelectedSi(e.target.value)}
              className="rounded-md border border-stone-300 bg-white px-2.5 py-1 text-xs font-medium text-stone-800"
            >
              {BRIDGED_SIS.map((si) => (
                <option key={si.name} value={si.name}>
                  {si.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-md bg-stone-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-stone-800"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy Block'}
            </button>
          </div>
        </div>
        <pre className="overflow-x-auto rounded-md border border-stone-200 bg-stone-50 p-3 text-xs leading-relaxed text-stone-800 whitespace-pre-wrap">
          {customizedBlock}
        </pre>
      </section>

      <section className="rounded-lg border border-stone-200 bg-white overflow-hidden">
        <div className="border-b border-stone-200 bg-stone-50/80 px-4 py-2 flex flex-wrap items-center gap-2">
          {(
            [
              ['agents', 'AGENTS.md', FileText],
              ['setup', 'SETUP.md', FileText],
              ['security', 'SECURITY.md', Shield],
              ['readme', 'README.md', FileText],
            ] as const
          ).map(([key, label, Icon]) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveDoc(key)}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                activeDoc === key
                  ? 'bg-stone-900 text-white'
                  : 'text-stone-700 hover:bg-stone-200/70'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>
        <pre className="max-h-[32rem] overflow-auto p-4 text-xs leading-relaxed text-stone-800 whitespace-pre-wrap">
          {docContentMap[activeDoc]}
        </pre>
      </section>
    </div>
  );
}
