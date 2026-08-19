import React, { useState } from 'react';
import { 
  KeyRound, 
  Plus, 
  Copy, 
  Check, 
  Trash2, 
  CreditCard, 
  Code2, 
  ExternalLink, 
  ShieldCheck,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { ApiKeyItem } from '../types';

interface ApiManagementViewProps {
  apiKeys: ApiKeyItem[];
  onCreateKey: (name: string, rateLimit: string) => void;
  onRevokeKey: (keyId: string) => void;
}

export const ApiManagementView: React.FC<ApiManagementViewProps> = ({
  apiKeys,
  onCreateKey,
  onRevokeKey,
}) => {
  const [copiedKeyId, setCopiedKeyId] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newKeyName, setNewKeyName] = useState('');
  const [newRateLimit, setNewRateLimit] = useState('1,000 req / min');
  const [activeCodeTab, setActiveCodeTab] = useState<'curl' | 'typescript' | 'python'>('typescript');

  const handleCopy = (prefix: string, id: string) => {
    navigator.clipboard.writeText(prefix);
    setCopiedKeyId(id);
    setTimeout(() => setCopiedKeyId(null), 2000);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyName.trim()) return;
    onCreateKey(newKeyName.trim(), newRateLimit);
    setNewKeyName('');
    setIsCreateModalOpen(false);
  };

  const snippets = {
    typescript: `import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.CLAUDE_API_KEY, // or custom on-prem endpoint
  baseURL: 'http://localhost:3000/api', // self-hosted gateway
});

const response = await anthropic.messages.create({
  model: 'claude-3-5-sonnet-20241022',
  max_tokens: 1024,
  messages: [{ role: 'user', content: 'Explain vector RAG pipeline.' }],
});

console.log(response.content[0].text);`,
    curl: `curl http://localhost:3000/api/chat \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer sk-ant-api03-prod-..." \\
  -d '{
    "model": "Claude 3.5 Sonnet",
    "messages": [{"role": "user", "content": "Analyze schema performance"}]
  }'`,
    python: `import os
from anthropic import Anthropic

client = Anthropic(
    api_key=os.environ.get("CLAUDE_API_KEY"),
    base_url="http://localhost:3000/api"
)

message = client.messages.create(
    model="claude-3-5-sonnet-20241022",
    max_tokens=1000,
    messages=[{"role": "user", "content": "Hello on-prem Claude!"}]
)
print(message.content[0].text)`
  };

  return (
    <div id="api-management-view" className="flex-1 flex flex-col h-full bg-[#fcf9f8] dark:bg-[#121113] overflow-y-auto p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e8e0da] dark:border-[#27212d]">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1c1b1b] dark:text-white tracking-tight">
            API Keys & Usage Metering
          </h2>
          <p className="text-sm text-[#736861] dark:text-[#9e939d] mt-1">
            Generate secure tokens for internal pipelines, n8n automations, and track monthly budget caps.
          </p>
        </div>

        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#99462a] hover:bg-[#833a22] text-white text-xs font-semibold shadow-xs transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Create New API Key</span>
        </button>
      </div>

      {/* Spend & Usage Bento Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Monthly Budget Tracker */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#18151e] border border-[#e5dcd6] dark:border-[#2b2432] space-y-3 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#6d6159] dark:text-[#a89fa7]">
            <span className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#99462a]" />
              Current Spend Cycle
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
              Tier 4 Enterprise
            </span>
          </div>

          <div className="space-y-1">
            <div className="flex items-baseline gap-1">
              <span className="font-serif text-3xl font-bold text-[#1c1b1b] dark:text-white">$124.50</span>
              <span className="text-xs text-[#8a7f78] dark:text-[#887e87]">/ $500.00 limit</span>
            </div>
            <div className="h-2 rounded-full bg-[#f1ebe6] dark:bg-[#28222e] overflow-hidden mt-2">
              <div 
                className="h-full bg-[#99462a] rounded-full transition-all duration-500" 
                style={{ width: '25%' }}
              />
            </div>
          </div>
          <p className="text-[11px] text-[#8a7f78] dark:text-[#837882]">
            25% of soft budget cap consumed • Resets in 18 days
          </p>
        </div>

        {/* Total Inferences */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#18151e] border border-[#e5dcd6] dark:border-[#2b2432] space-y-2 shadow-2xs">
          <span className="text-[11px] font-semibold text-[#8a7f78] dark:text-[#887d87] uppercase tracking-wider">
            Total Monthly Tokens
          </span>
          <p className="font-serif text-3xl font-bold text-[#523758] dark:text-[#d3b6dc]">
            4.82M
          </p>
          <div className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>92% routed through on-prem Ollama (zero cloud cost)</span>
          </div>
        </div>

        {/* Active Keys & Security */}
        <div className="p-5 rounded-2xl bg-white dark:bg-[#18151e] border border-[#e5dcd6] dark:border-[#2b2432] space-y-2 shadow-2xs flex flex-col justify-between">
          <div>
            <span className="text-[11px] font-semibold text-[#8a7f78] dark:text-[#887d87] uppercase tracking-wider">
              Token Security
            </span>
            <p className="font-serif text-3xl font-bold text-[#1c1b1b] dark:text-white">
              {apiKeys.length} Active Keys
            </p>
          </div>
          <p className="text-[11px] text-[#8a7f78] dark:text-[#837882]">
            Rotated periodically • Scoped per service
          </p>
        </div>
      </div>

      {/* API Keys Table */}
      <div className="space-y-3">
        <h3 className="font-serif text-lg font-bold text-[#1c1b1b] dark:text-white">
          Active API Keys
        </h3>

        <div className="rounded-2xl bg-white dark:bg-[#18151e] border border-[#e5dcd6] dark:border-[#2b2432] overflow-hidden shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#faf6f3] dark:bg-[#201c27] border-b border-[#e5dcd6] dark:border-[#2b2432] text-[#8a7f78] dark:text-[#8d828d] font-semibold uppercase tracking-wider">
                <tr>
                  <th className="p-3.5">Name / Purpose</th>
                  <th className="p-3.5">Token Prefix</th>
                  <th className="p-3.5">Created</th>
                  <th className="p-3.5">Last Used</th>
                  <th className="p-3.5">Rate Limit</th>
                  <th className="p-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f0e8e3] dark:divide-[#251f2b]">
                {apiKeys.map((key) => (
                  <tr key={key.id} className="hover:bg-[#faf6f3]/60 dark:hover:bg-[#201c27]/60">
                    <td className="p-3.5 font-semibold text-[#1c1b1b] dark:text-white">{key.name}</td>
                    <td className="p-3.5 font-mono text-[#756a63] dark:text-[#bfb2bc]">{key.keyPrefix}</td>
                    <td className="p-3.5 text-[#8a7e78] dark:text-[#887e87]">{key.created}</td>
                    <td className="p-3.5 text-[#8a7e78] dark:text-[#887e87]">{key.lastUsed}</td>
                    <td className="p-3.5 font-mono">{key.rateLimit}</td>
                    <td className="p-3.5 text-right space-x-1">
                      <button
                        onClick={() => handleCopy(key.keyPrefix, key.id)}
                        className="p-1.5 rounded-lg hover:bg-[#ede5df] dark:hover:bg-[#2c2433] text-[#786d66] hover:text-[#1c1b1b] dark:hover:text-white transition-colors"
                        title="Copy Key"
                      >
                        {copiedKeyId === key.id ? (
                          <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                      <button
                        onClick={() => onRevokeKey(key.id)}
                        className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/40 text-[#8a7f78] hover:text-red-600 transition-colors"
                        title="Revoke Key"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Developer SDK Quickstart Code Snippets */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#18151e] border border-[#e5dcd6] dark:border-[#2b2432] space-y-4 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Code2 className="w-5 h-5 text-[#99462a]" />
            <h3 className="font-serif text-lg font-bold text-[#1c1b1b] dark:text-white">
              Developer Gateway Quickstart
            </h3>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#faf6f3] dark:bg-[#221d28] border border-[#e5dcd6] dark:border-[#322939]">
            {(['typescript', 'curl', 'python'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveCodeTab(tab)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${
                  activeCodeTab === tab
                    ? 'bg-[#99462a] text-white shadow-2xs'
                    : 'text-[#6e635c] dark:text-[#a89ea8] hover:text-[#1c1b1b]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-[#17141b] text-white p-4 font-mono text-xs overflow-x-auto relative">
          <button
            onClick={() => navigator.clipboard.writeText(snippets[activeCodeTab])}
            className="absolute right-3 top-3 p-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white/80 hover:text-white text-xs flex items-center gap-1 transition-colors"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copy Snippet</span>
          </button>
          <pre className="leading-relaxed text-[#f3eff4]">
            <code>{snippets[activeCodeTab]}</code>
          </pre>
        </div>
      </div>

      {/* Create Key Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white dark:bg-[#1b1721] rounded-2xl border border-[#e2d8d1] dark:border-[#322939] shadow-2xl p-6 space-y-4 animate-fade-in">
            <h3 className="font-serif text-lg font-bold text-[#1c1b1b] dark:text-white">
              Create New API Token
            </h3>
            <form onSubmit={handleCreateSubmit} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-[#5a504a] dark:text-[#b4a9b3]">Key Description / Service</label>
                <input
                  type="text"
                  value={newKeyName}
                  onChange={(e) => setNewKeyName(e.target.value)}
                  placeholder="e.g. Production n8n Dispatcher"
                  required
                  className="w-full mt-1 px-3 py-2 rounded-xl border border-[#e0d6cf] dark:border-[#322938] bg-[#faf6f3] dark:bg-[#201c27] text-xs text-[#1c1b1b] dark:text-white outline-hidden focus:border-[#99462a]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#5a504a] dark:text-[#b4a9b3]">Rate Limit Tier</label>
                <select
                  value={newRateLimit}
                  onChange={(e) => setNewRateLimit(e.target.value)}
                  className="w-full mt-1 px-3 py-2 rounded-xl border border-[#e0d6cf] dark:border-[#322938] bg-[#faf6f3] dark:bg-[#201c27] text-xs text-[#1c1b1b] dark:text-white outline-hidden focus:border-[#99462a]"
                >
                  <option value="1,000 req / min">1,000 requests / minute (Standard)</option>
                  <option value="2,500 req / min">2,500 requests / minute (High Throughput)</option>
                  <option value="500 req / min">500 requests / minute (Sandboxed)</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-[#e0d6cf] dark:border-[#322938] text-xs font-medium text-[#6b6059] dark:text-[#a89ea8] hover:bg-[#f6efe9]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#99462a] hover:bg-[#833a22] text-white text-xs font-semibold shadow-xs"
                >
                  Generate Token
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
