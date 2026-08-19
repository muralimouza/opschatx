import React, { useState } from 'react';
import { 
  Cpu, 
  Download, 
  Play, 
  Square, 
  RotateCw, 
  Trash2, 
  AlertTriangle, 
  CheckCircle2, 
  HardDrive, 
  Zap, 
  Search, 
  Activity, 
  Sparkles,
  Info
} from 'lucide-react';
import { OllamaModelInfo, SystemResourceMetrics } from '../types';

interface OllamaLibraryViewProps {
  models: OllamaModelInfo[];
  systemResources: SystemResourceMetrics;
  onPullModel: (modelName: string) => Promise<void>;
  onDeleteModel: (modelName: string) => void;
  onRunModelInChat: (modelName: string) => void;
  onRefreshStatus: () => void;
  ollamaHost: string;
}

export const OllamaLibraryView: React.FC<OllamaLibraryViewProps> = ({
  models,
  systemResources,
  onPullModel,
  onDeleteModel,
  onRunModelInChat,
  onRefreshStatus,
  ollamaHost,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isPullModalOpen, setIsPullModalOpen] = useState(false);
  const [pullModelInput, setPullModelInput] = useState('');
  const [isPulling, setIsPulling] = useState(false);
  const [pullProgress, setPullProgress] = useState(0);

  const filteredModels = models.filter((m) =>
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePullSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pullModelInput.trim()) return;

    setIsPulling(true);
    setPullProgress(10);
    
    const interval = setInterval(() => {
      setPullProgress((prev) => {
        if (prev >= 90) {
          clearInterval(interval);
          return 90;
        }
        return prev + 20;
      });
    }, 400);

    try {
      await onPullModel(pullModelInput.trim());
      setPullProgress(100);
      setTimeout(() => {
        setIsPulling(false);
        setIsPullModalOpen(false);
        setPullModelInput('');
        setPullProgress(0);
      }, 600);
    } catch {
      setIsPulling(false);
    }
  };

  const ramPercent = Math.round((systemResources.systemRamUsedGb / systemResources.systemRamTotalGb) * 100);
  const vramPercent = Math.round((systemResources.gpuVramUsedGb / systemResources.gpuVramTotalGb) * 100);

  return (
    <div id="ollama-library-view" className="flex-1 flex flex-col h-full bg-[#fcf9f8] dark:bg-[#121113] overflow-y-auto p-6 sm:p-8 space-y-6">
      {/* Header & Connection status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e8e0da] dark:border-[#27212d]">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1c1b1b] dark:text-white tracking-tight">
              Ollama Model Library
            </h2>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Connected: {ollamaHost}
            </span>
          </div>
          <p className="text-sm text-[#736861] dark:text-[#9e939d] mt-1">
            Manage local LLM weights, allocate GPU VRAM, and orchestrate on-premise air-gapped inference.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onRefreshStatus}
            className="p-2.5 rounded-xl border border-[#e2dad4] dark:border-[#322a38] text-xs font-semibold hover:bg-white dark:hover:bg-[#1f1b26] transition-colors"
            title="Refresh local GPU daemon"
          >
            <RotateCw className="w-4 h-4 text-[#756a63] dark:text-[#a89ea8]" />
          </button>
          <button
            onClick={() => setIsPullModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#99462a] hover:bg-[#833a22] text-white text-xs font-semibold shadow-xs transition-all active:scale-95"
          >
            <Download className="w-4 h-4" />
            <span>Pull Model</span>
          </button>
        </div>
      </div>

      {/* Hardware Telemetry & System Resource Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* System RAM */}
        <div className="p-4 rounded-2xl bg-white dark:bg-[#18151e] border border-[#e5dcd6] dark:border-[#2b2432] space-y-3 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#6d6159] dark:text-[#a89fa7]">
            <span className="flex items-center gap-2">
              <HardDrive className="w-4 h-4 text-[#523758] dark:text-[#ffab91]" />
              System RAM
            </span>
            <span className="font-mono">{ramPercent}%</span>
          </div>
          <div className="space-y-1">
            <div className="h-2 rounded-full bg-[#f1ebe6] dark:bg-[#28222e] overflow-hidden">
              <div 
                className="h-full bg-[#523758] dark:bg-[#ffab91] transition-all duration-500 rounded-full"
                style={{ width: `${ramPercent}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-[#8a7f78] dark:text-[#837882]">
              <span>{systemResources.systemRamUsedGb} GB Used</span>
              <span>{systemResources.systemRamTotalGb} GB Total</span>
            </div>
          </div>
        </div>

        {/* GPU VRAM & Compute */}
        <div className="p-4 rounded-2xl bg-white dark:bg-[#18151e] border border-[#e5dcd6] dark:border-[#2b2432] space-y-3 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#6d6159] dark:text-[#a89fa7]">
            <span className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#99462a]" />
              GPU VRAM Allocation
            </span>
            <span className={`font-mono text-xs px-2 py-0.5 rounded-full font-bold ${
              vramPercent > 75 
                ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300' 
                : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
            }`}>
              {vramPercent > 75 ? 'High Usage' : 'Nominal'}
            </span>
          </div>
          <div className="space-y-1">
            <div className="h-2 rounded-full bg-[#f1ebe6] dark:bg-[#28222e] overflow-hidden">
              <div 
                className={`h-full transition-all duration-500 rounded-full ${
                  vramPercent > 75 ? 'bg-[#99462a]' : 'bg-emerald-600'
                }`}
                style={{ width: `${vramPercent}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-[#8a7f78] dark:text-[#837882]">
              <span>{systemResources.gpuVramUsedGb} GB / {systemResources.gpuVramTotalGb} GB</span>
              <span className="truncate max-w-[130px]">{systemResources.gpuName.split('/')[0]}</span>
            </div>
          </div>
        </div>

        {/* Active Model Running Instance */}
        <div className="p-4 rounded-2xl bg-white dark:bg-[#18151e] border border-[#e5dcd6] dark:border-[#2b2432] space-y-2 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-semibold text-[#6d6159] dark:text-[#a89fa7]">
            <span className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-600" />
              Active Loaded Model
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          </div>
          <div>
            <div className="font-mono text-sm font-bold text-[#1c1b1b] dark:text-white">
              {systemResources.activeModel || "llama3:8b"}
            </div>
            <p className="text-[11px] text-[#8a7f78] dark:text-[#837882]">
              Hot in VRAM • Ready for instantaneous execution
            </p>
          </div>
          <div className="flex items-center gap-2 pt-1">
            <button
              onClick={() => onRunModelInChat(systemResources.activeModel || "llama3:8b")}
              className="flex-1 py-1.5 rounded-lg bg-[#523758] hover:bg-[#412a46] text-white text-xs font-medium text-center shadow-xs"
            >
              Open Chat
            </button>
            <button
              className="px-2.5 py-1.5 rounded-lg border border-[#e0d6cf] dark:border-[#322a38] text-xs font-medium text-[#7d716a] hover:text-red-600 transition-colors"
              title="Stop Model Instance to Free VRAM"
            >
              <Square className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#8a7f78] dark:text-[#8e848e] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search installed Ollama models..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-[#18151e] border border-[#e4dcd5] dark:border-[#2d2534] text-xs text-[#1c1b1b] dark:text-white placeholder-[#91857e] focus:outline-hidden focus:border-[#99462a]"
          />
        </div>
        <span className="text-xs text-[#7d716a] dark:text-[#9e939d]">
          {filteredModels.length} models installed on-premise
        </span>
      </div>

      {/* Model Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredModels.map((model) => {
          const isActive = model.name === systemResources.activeModel || model.isActive;
          return (
            <div
              key={model.name}
              className={`p-5 rounded-2xl bg-white dark:bg-[#18151e] border transition-all space-y-4 shadow-2xs ${
                isActive
                  ? 'border-[#99462a] ring-2 ring-[#99462a]/20'
                  : 'border-[#e5dcd6] dark:border-[#2b2432] hover:border-[#99462a]/40'
              }`}
            >
              {/* Top Meta */}
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-mono text-base font-bold text-[#1c1b1b] dark:text-white">
                      {model.name}
                    </h3>
                    {isActive && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                        Active in VRAM
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#70655e] dark:text-[#9e939d] leading-relaxed">
                    {model.description}
                  </p>
                </div>

                <div className="text-right flex-shrink-0">
                  <span className="font-mono text-sm font-bold text-[#99462a] dark:text-[#ffab91]">
                    {model.sizeFormatted}
                  </span>
                  <p className="text-[10px] text-[#8a7f78] dark:text-[#837882]">
                    {model.modified_at}
                  </p>
                </div>
              </div>

              {/* Specs Chips */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#f0e8e2] dark:border-[#251f2b] text-[11px]">
                <div className="p-2 rounded-xl bg-[#faf6f3] dark:bg-[#201c27]">
                  <span className="text-[#8c8078] dark:text-[#857b84] block text-[10px]">Parameters</span>
                  <span className="font-mono font-semibold text-[#1c1b1b] dark:text-white">{model.parameters || '8B'}</span>
                </div>
                <div className="p-2 rounded-xl bg-[#faf6f3] dark:bg-[#201c27]">
                  <span className="text-[#8c8078] dark:text-[#857b84] block text-[10px]">Quantization</span>
                  <span className="font-mono font-semibold text-[#1c1b1b] dark:text-white">{model.tag.split('-').pop() || 'Q4_K_M'}</span>
                </div>
                <div className="p-2 rounded-xl bg-[#faf6f3] dark:bg-[#201c27]">
                  <span className="text-[#8c8078] dark:text-[#857b84] block text-[10px]">Context Window</span>
                  <span className="font-mono font-semibold text-[#1c1b1b] dark:text-white">{model.contextLength || '8,192'}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onRunModelInChat(model.name)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#99462a] hover:bg-[#833a22] text-white text-xs font-semibold shadow-xs transition-colors"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Run in Chat</span>
                  </button>
                  <button
                    onClick={() => onPullModel(model.name)}
                    className="px-3 py-1.5 rounded-xl border border-[#e0d6cf] dark:border-[#322a38] text-xs font-medium text-[#6e635c] dark:text-[#a89ea8] hover:bg-[#f6efe9] transition-colors"
                  >
                    Update
                  </button>
                </div>

                <button
                  onClick={() => onDeleteModel(model.name)}
                  className="p-2 rounded-xl text-[#8a7f78] hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                  title="Remove Model from Disk"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pull Model Modal */}
      {isPullModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white dark:bg-[#1b1721] rounded-2xl border border-[#e2d8d1] dark:border-[#322939] shadow-2xl p-6 space-y-4 animate-fade-in">
            <h3 className="font-serif text-lg font-bold text-[#1c1b1b] dark:text-white">
              Pull Model from Ollama Registry
            </h3>
            <p className="text-xs text-[#756a63] dark:text-[#9e939d]">
              Download new open weights directly into your local compute node.
            </p>

            <form onSubmit={handlePullSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-[#5a504a] dark:text-[#b4a9b3]">Model Identifier</label>
                <input
                  type="text"
                  value={pullModelInput}
                  onChange={(e) => setPullModelInput(e.target.value)}
                  placeholder="e.g. deepseek-r1:8b, gemma2:9b, codellama:7b"
                  disabled={isPulling}
                  required
                  className="w-full mt-1 px-3 py-2 rounded-xl border border-[#e0d6cf] dark:border-[#322938] bg-[#faf6f3] dark:bg-[#201c27] font-mono text-xs text-[#1c1b1b] dark:text-white outline-hidden focus:border-[#99462a]"
                />
              </div>

              {/* Suggestions Chips */}
              <div className="space-y-1.5">
                <span className="text-[11px] text-[#8a7f78] dark:text-[#837882]">Popular On-Prem Models:</span>
                <div className="flex flex-wrap gap-1.5">
                  {['deepseek-r1:8b', 'gemma2:9b', 'codellama:7b', 'nomic-embed-text'].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setPullModelInput(s)}
                      className="px-2.5 py-1 rounded-lg bg-[#f4ece7] dark:bg-[#28212e] text-[11px] font-mono text-[#73665f] dark:text-[#bcaeb9] hover:bg-[#ede3dd]"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Progress Bar (If pulling) */}
              {isPulling && (
                <div className="space-y-1.5 p-3 rounded-xl bg-[#faf6f3] dark:bg-[#201c27] border border-[#e5dcd6] dark:border-[#2e2636]">
                  <div className="flex justify-between text-xs font-semibold text-[#99462a] dark:text-[#ffab91]">
                    <span>Pulling model layers from registry...</span>
                    <span>{pullProgress}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#eee5df] dark:bg-[#2b2432] overflow-hidden">
                    <div 
                      className="h-full bg-[#99462a] transition-all duration-300 rounded-full"
                      style={{ width: `${pullProgress}%` }}
                    />
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsPullModalOpen(false)}
                  disabled={isPulling}
                  className="px-4 py-2 rounded-xl border border-[#e0d6cf] dark:border-[#322938] text-xs font-medium text-[#6b6059] dark:text-[#a89ea8] hover:bg-[#f6efe9]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPulling}
                  className="px-4 py-2 rounded-xl bg-[#99462a] hover:bg-[#833a22] text-white text-xs font-semibold shadow-xs"
                >
                  {isPulling ? "Downloading..." : "Start Pull"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
