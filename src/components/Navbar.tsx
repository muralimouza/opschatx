import React, { useState } from 'react';
import { 
  ChevronDown, 
  Sparkles, 
  Cpu, 
  Activity, 
  Shield, 
  Terminal, 
  Check, 
  Moon, 
  Sun,
  Server,
  Zap
} from 'lucide-react';
import { NavigationTab, UserSettings } from '../types';

interface NavbarProps {
  currentTab: NavigationTab;
  selectedModel: string;
  onSelectModel: (model: string) => void;
  settings: UserSettings;
  onToggleTheme: () => void;
  onOpenLogs: () => void;
  totalLogsCount: number;
  ollamaConnected: boolean;
  n8nConnected: boolean;
  onOpenAuth: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  selectedModel,
  onSelectModel,
  settings,
  onToggleTheme,
  onOpenLogs,
  totalLogsCount,
  ollamaConnected,
  n8nConnected,
  onOpenAuth,
}) => {
  const [modelDropdownOpen, setModelDropdownOpen] = useState(false);

  const modelOptions = [
    {
      group: "Anthropic Claude 3 Family",
      items: [
        { id: "Claude 3.5 Sonnet", name: "Claude 3.5 Sonnet", desc: "Recommended • Balanced speed, reasoning & coding", badge: "Smartest" },
        { id: "Claude 3 Opus", name: "Claude 3 Opus", desc: "Complex analysis, mathematics & deep reasoning", badge: "Max Intel" },
        { id: "Claude 3 Haiku", name: "Claude 3 Haiku", desc: "Ultra-fast response latency & light workflows", badge: "Fast" },
      ]
    },
    {
      group: "On-Premise Ollama Local Weights",
      items: [
        { id: "llama3:8b", name: "Llama 3 (8B)", desc: "Meta open weights • Local air-gapped inference", badge: "Local GPU" },
        { id: "mistral:7b", name: "Mistral 7B Instruct", desc: "Sliding window attention • Fast local throughput", badge: "Local" },
        { id: "phi3:mini", name: "Phi-3 Mini (3.8B)", desc: "Edge reasoning & low memory consumption", badge: "Lightweight" },
        { id: "qwen2.5-coder:7b", name: "Qwen 2.5 Coder (7B)", desc: "Specialized syntax & algorithmic generation", badge: "Code" },
      ]
    }
  ];

  const getPageTitle = () => {
    switch (currentTab) {
      case 'chat': return 'Interactive Chat & Reasoning';
      case 'workspaces': return 'Workspaces & Project Knowledge';
      case 'library': return 'Ollama Model Library & Local GPU';
      case 'n8n': return 'n8n Workflow Automation Hub';
      case 'models': return 'Claude & Local Model Matrix';
      case 'api': return 'API Keys & Token Metering';
      case 'safety': return 'Safety, Trust & Data Privacy';
      case 'settings': return 'System Settings & Server Preferences';
      default: return 'Claude Workspace';
    }
  };

  return (
    <header 
      id="app-navbar"
      className="h-16 border-b border-[#e8e2de] dark:border-[#27242a] bg-[#fcf9f8]/90 dark:bg-[#121113]/90 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-30 transition-colors duration-200"
    >
      {/* Left Title & Breadcrumbs */}
      <div className="flex items-center gap-4">
        <h1 className="font-serif text-lg font-bold text-[#1c1b1b] dark:text-white tracking-tight">
          {getPageTitle()}
        </h1>

        {/* Status Pills */}
        <div className="hidden md:flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f1ebe7] dark:bg-[#1e1b22] border border-[#e2d8d2] dark:border-[#2c2633] text-[11px] font-medium text-[#5c544e] dark:text-[#a89fa7]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-emerald-700 dark:text-emerald-400 font-semibold">Ollama Local</span>
            <span className="text-[10px] opacity-70">11434</span>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f1ebe7] dark:bg-[#1e1b22] border border-[#e2d8d2] dark:border-[#2c2633] text-[11px] font-medium text-[#5c544e] dark:text-[#a89fa7]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-emerald-700 dark:text-emerald-400 font-semibold">n8n Engine</span>
            <span className="text-[10px] opacity-70">5678</span>
          </div>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Model Selector Dropdown (When on Chat view or generic) */}
        <div className="relative">
          <button
            id="model-selector-button"
            onClick={() => setModelDropdownOpen(!modelDropdownOpen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[#e2dad4] dark:border-[#322c38] bg-white dark:bg-[#1c1822] hover:bg-[#faf7f5] dark:hover:bg-[#25202d] text-xs font-semibold text-[#1c1b1b] dark:text-white shadow-2xs transition-colors"
          >
            {selectedModel.includes("llama") || selectedModel.includes("mistral") || selectedModel.includes("phi") || selectedModel.includes("qwen") ? (
              <Cpu className="w-3.5 h-3.5 text-[#99462a]" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 text-[#523758] dark:text-[#ffab91]" />
            )}
            <span>{selectedModel}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#867c76] dark:text-[#90868f]" />
          </button>

          {modelDropdownOpen && (
            <>
              <div 
                className="fixed inset-0 z-40"
                onClick={() => setModelDropdownOpen(false)}
              />
              <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-white dark:bg-[#1b1720] border border-[#e2dad4] dark:border-[#2e2735] shadow-xl z-50 p-2 space-y-3">
                {modelOptions.map((group, gIdx) => (
                  <div key={gIdx} className="space-y-1">
                    <div className="px-2.5 py-1 text-[10px] font-bold text-[#8a7f78] dark:text-[#8d828c] uppercase tracking-wider">
                      {group.group}
                    </div>
                    {group.items.map((m) => {
                      const isSelected = selectedModel === m.id;
                      return (
                        <button
                          key={m.id}
                          onClick={() => {
                            onSelectModel(m.id);
                            setModelDropdownOpen(false);
                          }}
                          className={`w-full text-left p-2 rounded-xl text-xs transition-colors flex items-start justify-between ${
                            isSelected 
                              ? 'bg-[#f4eee9] text-[#99462a] dark:bg-[#2c2432] dark:text-[#ffab91]' 
                              : 'text-[#3c3633] dark:text-[#cfc7ce] hover:bg-[#f6f2ee] dark:hover:bg-[#231e28]'
                          }`}
                        >
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-semibold">{m.name}</span>
                              <span className="text-[9px] px-1.5 py-0.2 rounded-full font-medium bg-[#ece4de] dark:bg-[#382f3f] text-[#695f59] dark:text-[#b3a8b2]">
                                {m.badge}
                              </span>
                            </div>
                            <p className="text-[11px] text-[#7d716a] dark:text-[#91868f] mt-0.5 leading-snug">
                              {m.desc}
                            </p>
                          </div>
                          {isSelected && <Check className="w-4 h-4 text-[#99462a] dark:text-[#ffab91] flex-shrink-0 mt-0.5" />}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Telemetry Logs Drawer Trigger */}
        <button
          id="btn-open-telemetry-logs"
          onClick={onOpenLogs}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-[#e2dad4] dark:border-[#322c38] bg-white dark:bg-[#1c1822] hover:bg-[#faf7f5] dark:hover:bg-[#25202d] text-xs font-medium text-[#463f3b] dark:text-[#cfc7ce] shadow-2xs transition-colors"
          title="Open API & On-Prem Request Logs"
        >
          <Terminal className="w-3.5 h-3.5 text-[#99462a]" />
          <span className="hidden sm:inline">Telemetry Logs</span>
          <span className="text-[10px] font-mono bg-[#f0e9e4] dark:bg-[#2d2633] text-[#706660] dark:text-[#a89fa7] px-1.5 py-0.5 rounded-full">
            {totalLogsCount}
          </span>
        </button>

        {/* Dark Mode Switcher */}
        <button
          onClick={onToggleTheme}
          className="p-2 rounded-xl border border-[#e2dad4] dark:border-[#322c38] bg-white dark:bg-[#1c1822] hover:bg-[#faf7f5] dark:hover:bg-[#25202d] text-[#655d58] dark:text-[#9e949c] shadow-2xs transition-colors"
          title={settings.darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {settings.darkMode ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-[#523758]" />
          )}
        </button>

        {/* User Account / Direct Access Action */}
        <button
          id="btn-auth-switch"
          onClick={onOpenAuth}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#99462a] hover:bg-[#833a22] text-white text-xs font-medium shadow-xs transition-colors"
        >
          <Zap className="w-3.5 h-3.5" />
          <span>Access Demo</span>
        </button>
      </div>
    </header>
  );
};
