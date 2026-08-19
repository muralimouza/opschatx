import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  User, 
  Server, 
  Sliders, 
  Terminal, 
  Moon, 
  Sun, 
  Check, 
  Save, 
  RotateCcw, 
  Zap, 
  Workflow, 
  Cpu, 
  ShieldCheck,
  ToggleLeft,
  ToggleRight,
  Database
} from 'lucide-react';
import { UserSettings } from '../types';

interface SettingsViewProps {
  settings: UserSettings;
  onUpdateSettings: (newSettings: Partial<UserSettings>) => void;
  onOpenLogs: () => void;
  onClearLogs: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  onUpdateSettings,
  onOpenLogs,
  onClearLogs,
}) => {
  const [formData, setFormData] = useState<UserSettings>(settings);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleChange = (field: keyof UserSettings, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div id="settings-view" className="flex-1 flex flex-col h-full bg-[#fcf9f8] dark:bg-[#121113] overflow-y-auto p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e8e0da] dark:border-[#27212d]">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1c1b1b] dark:text-white tracking-tight">
            System Settings & Server Preferences
          </h2>
          <p className="text-sm text-[#736861] dark:text-[#9e939d] mt-1">
            Configure record selection defaults, on-premise Ollama & n8n host endpoints, telemetry logging, and appearance.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#99462a] hover:bg-[#833a22] text-white text-xs font-semibold shadow-xs transition-all active:scale-95"
        >
          {savedSuccess ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          <span>{savedSuccess ? "Saved Settings!" : "Save All Changes"}</span>
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
        {/* User Specific Record Selection & Priority Logic Card */}
        <div className="p-6 rounded-2xl bg-white dark:bg-[#18151e] border-2 border-[#99462a]/30 dark:border-[#ffab91]/20 space-y-4 shadow-xs">
          <div className="flex items-center gap-2 text-sm font-bold text-[#99462a] dark:text-[#ffab91]">
            <Database className="w-5 h-5" />
            <h3 className="font-serif text-lg font-bold text-[#1c1b1b] dark:text-white">
              Record Default Selection & Sorting Rules
            </h3>
          </div>
          <p className="text-xs text-[#70645d] dark:text-[#9e939d] leading-relaxed">
            Customize how identical pages or conversation threads are automatically resolved, prioritized, and displayed upon application load.
          </p>

          <div className="space-y-4 pt-2 border-t border-[#f0e8e2] dark:border-[#251f2b]">
            {/* Auto-Select First Record Toggle */}
            <div className="flex items-start justify-between gap-4 p-3 rounded-xl bg-[#faf6f3] dark:bg-[#201c27]">
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-[#1c1b1b] dark:text-white">
                  Auto-Select First Record / Page by Default
                </span>
                <p className="text-[11px] text-[#736861] dark:text-[#9e939d]">
                  In case multiple same pages or conversation records exist, select and load the first one automatically.
                </p>
              </div>
              <button
                type="button"
                id="toggle-auto-select-first"
                onClick={() => handleChange('autoSelectFirstRecord', !formData.autoSelectFirstRecord)}
                className={`p-1 rounded-full transition-colors flex-shrink-0 ${
                  formData.autoSelectFirstRecord ? 'text-[#99462a]' : 'text-gray-400'
                }`}
              >
                {formData.autoSelectFirstRecord ? (
                  <ToggleRight className="w-8 h-8 fill-current" />
                ) : (
                  <ToggleLeft className="w-8 h-8" />
                )}
              </button>
            </div>

            {/* Prioritize Recent Records First Toggle */}
            <div className="flex items-start justify-between gap-4 p-3 rounded-xl bg-[#faf6f3] dark:bg-[#201c27]">
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-[#1c1b1b] dark:text-white">
                  Prioritize Recent Records First (Sorting Logic)
                </span>
                <p className="text-[11px] text-[#736861] dark:text-[#9e939d]">
                  Sorts and displays the most recent chat threads, execution runs, and workspace items first in chronological order.
                </p>
              </div>
              <button
                type="button"
                id="toggle-prioritize-recent"
                onClick={() => handleChange('prioritizeRecentFirst', !formData.prioritizeRecentFirst)}
                className={`p-1 rounded-full transition-colors flex-shrink-0 ${
                  formData.prioritizeRecentFirst ? 'text-[#99462a]' : 'text-gray-400'
                }`}
              >
                {formData.prioritizeRecentFirst ? (
                  <ToggleRight className="w-8 h-8 fill-current" />
                ) : (
                  <ToggleLeft className="w-8 h-8" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* On-Premise Host & Node Configuration */}
        <div className="p-6 rounded-2xl bg-white dark:bg-[#18151e] border border-[#e5dcd6] dark:border-[#2b2432] space-y-4 shadow-2xs">
          <div className="flex items-center gap-2 text-sm font-bold text-[#1c1b1b] dark:text-white">
            <Server className="w-5 h-5 text-[#523758] dark:text-[#ffab91]" />
            <h3 className="font-serif text-lg font-bold">
              On-Premise Host & Daemon Endpoints
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-[#5a504a] dark:text-[#b4a9b3]">
                Ollama Daemon Base URL
              </label>
              <input
                type="text"
                value={formData.ollamaHost}
                onChange={(e) => handleChange('ollamaHost', e.target.value)}
                placeholder="http://localhost:11434"
                className="w-full mt-1 px-3 py-2 rounded-xl border border-[#e0d6cf] dark:border-[#322938] bg-[#faf6f3] dark:bg-[#201c27] font-mono text-xs text-[#1c1b1b] dark:text-white outline-hidden focus:border-[#99462a]"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-[#5a504a] dark:text-[#b4a9b3]">
                Default Ollama Model
              </label>
              <input
                type="text"
                value={formData.defaultOllamaModel}
                onChange={(e) => handleChange('defaultOllamaModel', e.target.value)}
                placeholder="llama3:8b"
                className="w-full mt-1 px-3 py-2 rounded-xl border border-[#e0d6cf] dark:border-[#322938] bg-[#faf6f3] dark:bg-[#201c27] font-mono text-xs text-[#1c1b1b] dark:text-white outline-hidden focus:border-[#99462a]"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-[#5a504a] dark:text-[#b4a9b3]">
                n8n Instance Base URL
              </label>
              <input
                type="text"
                value={formData.n8nHost}
                onChange={(e) => handleChange('n8nHost', e.target.value)}
                placeholder="http://localhost:5678"
                className="w-full mt-1 px-3 py-2 rounded-xl border border-[#e0d6cf] dark:border-[#322938] bg-[#faf6f3] dark:bg-[#201c27] font-mono text-xs text-[#1c1b1b] dark:text-white outline-hidden focus:border-[#99462a]"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-[#5a504a] dark:text-[#b4a9b3]">
                n8n API Key (X-N8N-API-KEY)
              </label>
              <input
                type="password"
                value={formData.n8nApiKey}
                onChange={(e) => handleChange('n8nApiKey', e.target.value)}
                placeholder="n8n_sec_..."
                className="w-full mt-1 px-3 py-2 rounded-xl border border-[#e0d6cf] dark:border-[#322938] bg-[#faf6f3] dark:bg-[#201c27] font-mono text-xs text-[#1c1b1b] dark:text-white outline-hidden focus:border-[#99462a]"
              />
            </div>
          </div>
        </div>

        {/* Telemetry & Request Logging */}
        <div className="p-6 rounded-2xl bg-white dark:bg-[#18151e] border border-[#e5dcd6] dark:border-[#2b2432] space-y-4 shadow-2xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Terminal className="w-5 h-5 text-[#99462a]" />
              <h3 className="font-serif text-lg font-bold text-[#1c1b1b] dark:text-white">
                Request Telemetry & Live Diagnostics Logging
              </h3>
            </div>

            <button
              type="button"
              onClick={onOpenLogs}
              className="text-xs text-[#99462a] dark:text-[#ffab91] font-semibold hover:underline"
            >
              Open Live Drawer
            </button>
          </div>

          <div className="flex items-start justify-between gap-4 p-3 rounded-xl bg-[#faf6f3] dark:bg-[#201c27]">
            <div className="space-y-0.5">
              <span className="text-xs font-bold text-[#1c1b1b] dark:text-white">
                Capture All Inbound/Outbound API Logs
              </span>
              <p className="text-[11px] text-[#736861] dark:text-[#9e939d]">
                Records timestamp, HTTP status codes, latency in ms, and payload summaries for easy troubleshooting.
              </p>
            </div>
            <button
              type="button"
              id="toggle-request-logging"
              onClick={() => handleChange('enableRequestLogging', !formData.enableRequestLogging)}
              className={`p-1 rounded-full transition-colors flex-shrink-0 ${
                formData.enableRequestLogging ? 'text-[#99462a]' : 'text-gray-400'
              }`}
            >
              {formData.enableRequestLogging ? (
                <ToggleRight className="w-8 h-8 fill-current" />
              ) : (
                <ToggleLeft className="w-8 h-8" />
              )}
            </button>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={onClearLogs}
              className="px-3 py-1.5 rounded-xl border border-[#e0d6cf] dark:border-[#322938] text-xs font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
            >
              Clear Telemetry History
            </button>
          </div>
        </div>

        {/* Profile & Appearance */}
        <div className="p-6 rounded-2xl bg-white dark:bg-[#18151e] border border-[#e5dcd6] dark:border-[#2b2432] space-y-4 shadow-2xs">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5 text-[#523758] dark:text-[#ffab91]" />
            <h3 className="font-serif text-lg font-bold text-[#1c1b1b] dark:text-white">
              Profile & Display Options
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-[#5a504a] dark:text-[#b4a9b3]">Display Name</label>
              <input
                type="text"
                value={formData.displayName}
                onChange={(e) => handleChange('displayName', e.target.value)}
                className="w-full mt-1 px-3 py-2 rounded-xl border border-[#e0d6cf] dark:border-[#322938] bg-[#faf6f3] dark:bg-[#201c27] text-xs text-[#1c1b1b] dark:text-white outline-hidden focus:border-[#99462a]"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-[#5a504a] dark:text-[#b4a9b3]">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="w-full mt-1 px-3 py-2 rounded-xl border border-[#e0d6cf] dark:border-[#322938] bg-[#faf6f3] dark:bg-[#201c27] text-xs text-[#1c1b1b] dark:text-white outline-hidden focus:border-[#99462a]"
              />
            </div>
          </div>

          <div className="flex items-start justify-between gap-4 p-3 rounded-xl bg-[#faf6f3] dark:bg-[#201c27] mt-2">
            <div className="space-y-0.5">
              <span className="text-xs font-bold text-[#1c1b1b] dark:text-white">
                Dark Mode Theme
              </span>
              <p className="text-[11px] text-[#736861] dark:text-[#9e939d]">
                Enhances contrast and reduces eye strain during extended development sessions.
              </p>
            </div>
            <button
              type="button"
              id="toggle-dark-mode-settings"
              onClick={() => handleChange('darkMode', !formData.darkMode)}
              className={`p-1 rounded-full transition-colors flex-shrink-0 ${
                formData.darkMode ? 'text-[#99462a]' : 'text-gray-400'
              }`}
            >
              {formData.darkMode ? (
                <ToggleRight className="w-8 h-8 fill-current" />
              ) : (
                <ToggleLeft className="w-8 h-8" />
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
