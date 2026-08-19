import React, { useState } from 'react';
import { 
  Workflow, 
  Play, 
  CheckCircle2, 
  AlertCircle, 
  RotateCw, 
  Link2, 
  Activity, 
  Zap, 
  Settings2, 
  Copy, 
  Check, 
  ExternalLink,
  ShieldAlert,
  Clock
} from 'lucide-react';
import { N8nWorkflowItem, N8nExecutionRecord } from '../types';

interface N8nIntegrationViewProps {
  n8nHost: string;
  n8nApiKey: string;
  workflows: N8nWorkflowItem[];
  executions: N8nExecutionRecord[];
  onTriggerWorkflow: (workflowName: string, webhookUrl: string) => Promise<void>;
  onTestConnection: (host: string, key: string) => Promise<boolean>;
  onSaveConfig: (host: string, key: string) => void;
}

export const N8nIntegrationView: React.FC<N8nIntegrationViewProps> = ({
  n8nHost,
  n8nApiKey,
  workflows,
  executions,
  onTriggerWorkflow,
  onTestConnection,
  onSaveConfig,
}) => {
  const [hostInput, setHostInput] = useState(n8nHost);
  const [keyInput, setKeyInput] = useState(n8nApiKey);
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>({
    success: true,
    message: "Connected to n8n v1.42.0 instance successfully."
  });
  const [triggeringWfId, setTriggeringWfId] = useState<string | null>(null);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const handleTest = async () => {
    setIsTesting(true);
    try {
      const ok = await onTestConnection(hostInput, keyInput);
      setTestResult({
        success: ok,
        message: ok 
          ? `Connection verified: ${hostInput} (API Key Authorized)` 
          : `Failed to ping n8n instance at ${hostInput}`
      });
      if (ok) {
        onSaveConfig(hostInput, keyInput);
      }
    } finally {
      setIsTesting(false);
    }
  };

  const handleTrigger = async (wf: N8nWorkflowItem) => {
    setTriggeringWfId(wf.id);
    try {
      await onTriggerWorkflow(wf.name, wf.webhookUrl);
    } finally {
      setTimeout(() => setTriggeringWfId(null), 1000);
    }
  };

  const copyWebhook = (url: string) => {
    navigator.clipboard.writeText(`${hostInput}${url}`);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 2000);
  };

  return (
    <div id="n8n-integration-view" className="flex-1 flex flex-col h-full bg-[#fcf9f8] dark:bg-[#121113] overflow-y-auto p-6 sm:p-8 space-y-6">
      {/* Header & Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e8e0da] dark:border-[#27212d]">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1c1b1b] dark:text-white tracking-tight">
              n8n Workflow Automation Hub
            </h2>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Instance Active
            </span>
          </div>
          <p className="text-sm text-[#736861] dark:text-[#9e939d] mt-1">
            Trigger autonomous background agents, synchronize ETL jobs, and dispatch local webhook pipelines.
          </p>
        </div>
      </div>

      {/* Connection & Auth Configuration Banner */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#18151e] border border-[#e5dcd6] dark:border-[#2b2432] space-y-4 shadow-2xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-bold text-[#1c1b1b] dark:text-white">
            <Settings2 className="w-4 h-4 text-[#99462a]" />
            <span>Connection & API Authentication Settings</span>
          </div>
          <span className="text-[11px] font-mono text-[#8a7e77] dark:text-[#887e87]">
            Header: X-N8N-API-KEY
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-[#5a504a] dark:text-[#b4a9b3]">n8n Instance URL</label>
            <input
              type="text"
              value={hostInput}
              onChange={(e) => setHostInput(e.target.value)}
              placeholder="http://localhost:5678"
              className="w-full mt-1 px-3 py-2 rounded-xl border border-[#e0d6cf] dark:border-[#322938] bg-[#faf6f3] dark:bg-[#201c27] font-mono text-xs text-[#1c1b1b] dark:text-white outline-hidden focus:border-[#99462a]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-[#5a504a] dark:text-[#b4a9b3]">n8n API Key</label>
            <input
              type="password"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder="n8n_api_key_..."
              className="w-full mt-1 px-3 py-2 rounded-xl border border-[#e0d6cf] dark:border-[#322938] bg-[#faf6f3] dark:bg-[#201c27] font-mono text-xs text-[#1c1b1b] dark:text-white outline-hidden focus:border-[#99462a]"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
          {testResult ? (
            <div className={`flex items-center gap-2 text-xs font-medium ${
              testResult.success ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600'
            }`}>
              {testResult.success ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
              <span>{testResult.message}</span>
            </div>
          ) : <div />}

          <button
            onClick={handleTest}
            disabled={isTesting}
            className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#523758] hover:bg-[#412a46] text-white text-xs font-semibold shadow-xs transition-colors"
          >
            {isTesting ? "Testing Handshake..." : "Test & Save Connection"}
          </button>
        </div>
      </div>

      {/* System Status Bento */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-[#18151e] border border-[#e5dcd6] dark:border-[#2b2432] space-y-1 shadow-2xs">
          <span className="text-[11px] font-semibold text-[#8a7f78] dark:text-[#887d87] uppercase tracking-wider">Active Workflows</span>
          <p className="font-serif text-2xl font-bold text-[#1c1b1b] dark:text-white">24</p>
          <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">All nodes healthy</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#18151e] border border-[#e5dcd6] dark:border-[#2b2432] space-y-1 shadow-2xs">
          <span className="text-[11px] font-semibold text-[#8a7f78] dark:text-[#887d87] uppercase tracking-wider">Live Webhooks</span>
          <p className="font-serif text-2xl font-bold text-[#99462a] dark:text-[#ffab91]">8</p>
          <span className="text-[10px] text-[#8a7f78] dark:text-[#857b85]">Listening on HTTP</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#18151e] border border-[#e5dcd6] dark:border-[#2b2432] space-y-1 shadow-2xs">
          <span className="text-[11px] font-semibold text-[#8a7f78] dark:text-[#887d87] uppercase tracking-wider">Last Engine Sync</span>
          <p className="font-serif text-2xl font-bold text-[#1c1b1b] dark:text-white">2m ago</p>
          <span className="text-[10px] text-[#8a7f78] dark:text-[#857b85]">Auto-sync enabled</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#18151e] border border-[#e5dcd6] dark:border-[#2b2432] space-y-1 shadow-2xs">
          <span className="text-[11px] font-semibold text-[#8a7f78] dark:text-[#887d87] uppercase tracking-wider">Engine Version</span>
          <p className="font-mono text-xl font-bold text-[#523758] dark:text-[#d3b6dc]">v1.42.0</p>
          <span className="text-[10px] text-[#8a7f78] dark:text-[#857b85]">Enterprise On-Prem</span>
        </div>
      </div>

      {/* Workflows Management List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-lg font-bold text-[#1c1b1b] dark:text-white">
            Configured Pipelines & Trigger Endpoints
          </h3>
          <span className="text-xs text-[#8a7f78] dark:text-[#8e848e]">
            {workflows.length} registered pipelines
          </span>
        </div>

        <div className="space-y-3">
          {workflows.map((wf) => (
            <div
              key={wf.id}
              className="p-4 rounded-2xl bg-white dark:bg-[#18151e] border border-[#e5dcd6] dark:border-[#2b2432] flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs hover:border-[#99462a]/40 transition-colors"
            >
              <div className="space-y-1 min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${wf.active ? 'bg-emerald-500' : 'bg-gray-400'}`} />
                  <h4 className="font-semibold text-sm text-[#1c1b1b] dark:text-white">
                    {wf.name}
                  </h4>
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-medium bg-[#f2ebe5] dark:bg-[#28212e] text-[#6d6159] dark:text-[#b7abb6]">
                    {wf.category}
                  </span>
                </div>
                <p className="text-xs text-[#70645d] dark:text-[#9e939d]">
                  {wf.description}
                </p>
                <div className="flex items-center gap-3 text-[11px] text-[#8a7e77] dark:text-[#837882] pt-1">
                  <span>{wf.nodesCount} active nodes</span>
                  <span>•</span>
                  <span>Executed {wf.lastExecuted}</span>
                  <span>•</span>
                  <button
                    onClick={() => copyWebhook(wf.webhookUrl)}
                    className="font-mono text-[#99462a] dark:text-[#ffab91] hover:underline flex items-center gap-1"
                  >
                    <Link2 className="w-3 h-3" />
                    <span>{copiedUrl === wf.webhookUrl ? "Copied!" : wf.webhookUrl}</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => handleTrigger(wf)}
                  disabled={triggeringWfId === wf.id}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#523758] hover:bg-[#412a46] text-white text-xs font-semibold shadow-2xs transition-colors"
                >
                  <Play className={`w-3.5 h-3.5 fill-current ${triggeringWfId === wf.id ? 'animate-spin' : ''}`} />
                  <span>{triggeringWfId === wf.id ? "Triggering..." : "Trigger Webhook"}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Execution History */}
      <div className="space-y-3 pt-2">
        <h3 className="font-serif text-lg font-bold text-[#1c1b1b] dark:text-white">
          Recent Execution Telemetry
        </h3>

        <div className="rounded-2xl bg-white dark:bg-[#18151e] border border-[#e5dcd6] dark:border-[#2b2432] overflow-hidden shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#faf6f3] dark:bg-[#201c27] border-b border-[#e5dcd6] dark:border-[#2b2432] text-[#8a7f78] dark:text-[#8d828d] font-semibold uppercase tracking-wider">
                <tr>
                  <th className="p-3.5">Execution ID</th>
                  <th className="p-3.5">Workflow Name</th>
                  <th className="p-3.5">Trigger Mode</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5">Nodes</th>
                  <th className="p-3.5">Duration</th>
                  <th className="p-3.5">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f0e8e3] dark:divide-[#251f2b]">
                {executions.map((exec) => (
                  <tr key={exec.id} className="hover:bg-[#faf6f3]/60 dark:hover:bg-[#201c27]/60">
                    <td className="p-3.5 font-mono font-medium text-[#1c1b1b] dark:text-white">{exec.id}</td>
                    <td className="p-3.5 font-semibold text-[#1c1b1b] dark:text-white max-w-[220px] truncate">{exec.workflowName}</td>
                    <td className="p-3.5 font-mono text-[#736760] dark:text-[#a89ea8]">{exec.mode}</td>
                    <td className="p-3.5">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-bold text-[10px] ${
                        exec.status === 'success'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300'
                      }`}>
                        {exec.status === 'success' ? <Check className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                        {exec.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-3.5 font-mono">{exec.nodesExecuted}</td>
                    <td className="p-3.5 font-mono">{exec.duration}</td>
                    <td className="p-3.5 text-[#8a7e78] dark:text-[#887e87]">{exec.startedAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
