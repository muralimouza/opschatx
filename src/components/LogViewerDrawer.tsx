import React, { useState } from 'react';
import { 
  X, 
  Terminal, 
  RotateCw, 
  Trash2, 
  Download, 
  Filter, 
  Search, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Server, 
  Zap, 
  Workflow, 
  Sparkles 
} from 'lucide-react';
import { ApiLogEntry } from '../types';

interface LogViewerDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  logs: ApiLogEntry[];
  onRefresh: () => void;
  onClear: () => void;
}

export const LogViewerDrawer: React.FC<LogViewerDrawerProps> = ({
  isOpen,
  onClose,
  logs,
  onRefresh,
  onClear,
}) => {
  const [serviceFilter, setServiceFilter] = useState<'all' | 'ollama' | 'n8n' | 'claude_core' | 'system'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const filteredLogs = logs.filter((l) => {
    const matchesService = serviceFilter === 'all' || l.service === serviceFilter;
    const matchesSearch = 
      l.path.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.requestSummary?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.responseSummary?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.method.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesService && matchesSearch;
  });

  const exportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(logs, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `claude_onprem_logs_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const getServiceBadge = (service: string) => {
    switch (service) {
      case 'ollama':
        return <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">Ollama</span>;
      case 'n8n':
        return <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300">n8n</span>;
      case 'claude_core':
        return <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-orange-100 text-orange-800 dark:bg-orange-950/60 dark:text-orange-300">Claude</span>;
      default:
        return <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300">System</span>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-2xl bg-white dark:bg-[#15121a] border-l border-[#e4dcd5] dark:border-[#2d2534] shadow-2xl flex flex-col">
          {/* Drawer Header */}
          <div className="p-4 sm:p-5 border-b border-[#e8e0da] dark:border-[#27212d] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-[#99462a]/10 dark:bg-[#ffab91]/10 text-[#99462a] dark:text-[#ffab91]">
                <Terminal className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#1c1b1b] dark:text-white">
                  Request Telemetry & Diagnostics
                </h3>
                <p className="text-xs text-[#736861] dark:text-[#9e939d]">
                  Live inspection of local Ollama, n8n, and Claude gateway calls.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={onRefresh}
                className="p-2 rounded-lg text-[#736861] hover:text-[#1c1b1b] dark:text-[#9e939d] dark:hover:text-white hover:bg-[#faf5f1] dark:hover:bg-[#201c27] transition-colors"
                title="Refresh logs"
              >
                <RotateCw className="w-4 h-4" />
              </button>
              <button
                onClick={exportJson}
                className="p-2 rounded-lg text-[#736861] hover:text-[#1c1b1b] dark:text-[#9e939d] dark:hover:text-white hover:bg-[#faf5f1] dark:hover:bg-[#201c27] transition-colors"
                title="Export JSON"
              >
                <Download className="w-4 h-4" />
              </button>
              <button
                onClick={onClear}
                className="p-2 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                title="Clear logs"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-[#736861] hover:text-[#1c1b1b] dark:text-[#9e939d] dark:hover:text-white hover:bg-[#faf5f1] dark:hover:bg-[#201c27] transition-colors ml-2"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Filter & Search Bar */}
          <div className="p-3 bg-[#faf6f3] dark:bg-[#1c1822] border-b border-[#e8e0da] dark:border-[#27212d] space-y-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#8a7f78] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search endpoints, statuses, or payload content..."
                className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-white dark:bg-[#141217] border border-[#e4dcd5] dark:border-[#2c2432] text-xs text-[#1c1b1b] dark:text-white placeholder-[#91857e] focus:outline-hidden focus:border-[#99462a]"
              />
            </div>

            {/* Service Filters */}
            <div className="flex items-center gap-1 overflow-x-auto pb-1">
              {(['all', 'ollama', 'n8n', 'claude_core', 'system'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setServiceFilter(s)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium uppercase tracking-wider transition-colors ${
                    serviceFilter === s
                      ? 'bg-[#99462a] text-white font-semibold'
                      : 'bg-white dark:bg-[#141217] text-[#6d6159] dark:text-[#a89ea8] border border-[#e4dcd5] dark:border-[#2c2432]'
                  }`}
                >
                  {s.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>

          {/* Logs List Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 font-mono text-xs">
            {filteredLogs.length === 0 ? (
              <div className="p-8 text-center text-xs text-[#8c8078] dark:text-[#827781] italic">
                No telemetry entries match your filter.
              </div>
            ) : (
              filteredLogs.map((log) => {
                const isError = log.status >= 400;
                return (
                  <div
                    key={log.id}
                    className={`p-3.5 rounded-xl border transition-colors space-y-2 ${
                      isError
                        ? 'bg-red-50/50 dark:bg-red-950/20 border-red-200 dark:border-red-900/50'
                        : 'bg-[#faf6f3] dark:bg-[#1a1720] border-[#e8e0da] dark:border-[#2b2432]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[#1c1b1b] dark:text-white px-1.5 py-0.5 rounded bg-white dark:bg-[#25202c] border border-[#e2dad4] dark:border-[#322938]">
                          {log.method}
                        </span>
                        <span className="text-[#99462a] dark:text-[#ffab91] font-semibold">
                          {log.path}
                        </span>
                        {getServiceBadge(log.service)}
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`px-1.5 py-0.5 rounded font-bold ${
                          isError
                            ? 'bg-red-100 text-red-800 dark:bg-red-900/80 dark:text-red-200'
                            : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300'
                        }`}>
                          HTTP {log.status}
                        </span>
                        <span className="text-[#8a7e78] dark:text-[#887e87]">
                          {log.durationMs}ms
                        </span>
                      </div>
                    </div>

                    <div className="text-[11px] text-[#5a504a] dark:text-[#bfb4be] space-y-1">
                      {log.requestSummary && (
                        <div className="bg-white/70 dark:bg-black/30 p-2 rounded-lg border border-[#e8e0da] dark:border-[#2b2432] truncate">
                          <span className="text-[#8c8078] dark:text-[#837882]">Req: </span>
                          <span>{log.requestSummary}</span>
                        </div>
                      )}
                      {log.responseSummary && (
                        <div className="bg-white/70 dark:bg-black/30 p-2 rounded-lg border border-[#e8e0da] dark:border-[#2b2432] truncate">
                          <span className="text-[#8c8078] dark:text-[#837882]">Res: </span>
                          <span>{log.responseSummary}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-[#8c8078] dark:text-[#7f7481] pt-1">
                      <span>Client IP: {log.ip}</span>
                      <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
