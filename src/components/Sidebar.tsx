import React from 'react';
import { 
  MessageSquarePlus, 
  FolderKanban, 
  Cpu, 
  Workflow, 
  Boxes, 
  KeyRound, 
  ShieldCheck, 
  Settings, 
  Sparkles, 
  Sun, 
  Moon, 
  Pin, 
  Server, 
  CheckCircle2, 
  ChevronRight,
  LogOut,
  Terminal
} from 'lucide-react';
import { NavigationTab, ChatThread, UserSettings } from '../types';

interface SidebarProps {
  currentTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  threads: ChatThread[];
  activeThreadId: string | null;
  onSelectThread: (id: string) => void;
  onNewChat: () => void;
  settings: UserSettings;
  onToggleTheme: () => void;
  onOpenLogs: () => void;
  onLogout: () => void;
  isLoggedIn: boolean;
  onOpenLogin: () => void;
  ollamaConnected: boolean;
  n8nConnected: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  threads,
  activeThreadId,
  onSelectThread,
  onNewChat,
  settings,
  onToggleTheme,
  onOpenLogs,
  onLogout,
  isLoggedIn,
  onOpenLogin,
  ollamaConnected,
  n8nConnected,
}) => {
  // Respect user sorting logic
  const sortedThreads = [...threads].sort((a, b) => {
    if (settings.prioritizeRecentFirst) {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
    return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
  });

  const pinnedThreads = sortedThreads.filter(t => t.isPinned);
  const recentThreads = sortedThreads.filter(t => !t.isPinned).slice(0, 6);

  const navItems: { id: NavigationTab; label: string; icon: React.ComponentType<{ className?: string }>; badge?: string }[] = [
    { id: 'chat', label: 'Chats', icon: MessageSquarePlus },
    { id: 'workspaces', label: 'Workspaces', icon: FolderKanban, badge: '4' },
    { id: 'library', label: 'Ollama Library', icon: Cpu, badge: '4' },
    { id: 'n8n', label: 'n8n Automation', icon: Workflow, badge: 'Active' },
    { id: 'models', label: 'Models Overview', icon: Boxes },
    { id: 'api', label: 'API Keys & Usage', icon: KeyRound },
    { id: 'safety', label: 'Safety & Trust', icon: ShieldCheck },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside 
      id="app-sidebar"
      className="w-72 flex-shrink-0 h-screen flex flex-col justify-between border-r border-[#e8e2de] dark:border-[#27242a] bg-[#f8f5f3] dark:bg-[#161518] text-[#1c1b1b] dark:text-[#ede8eb] select-none transition-colors duration-200"
    >
      {/* Top Header */}
      <div className="flex flex-col p-4 pb-2">
        {/* Brand Header */}
        <div className="flex items-center justify-between px-2 py-2 mb-3">
          <div 
            onClick={() => onSelectTab('chat')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            {/* Claude Terracotta Star Mark */}
            <div className="w-8 h-8 rounded-lg bg-[#99462a] text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl font-bold tracking-tight text-[#1c1b1b] dark:text-white leading-none">
                Claude
              </span>
              <span className="text-[10px] font-medium text-[#7d716a] dark:text-[#9e949c] uppercase tracking-wider mt-0.5">
                Self-Hosted Enterprise
              </span>
            </div>
          </div>

          {/* Quick Logs Trigger */}
          <button
            onClick={onOpenLogs}
            title="Open Live Request Telemetry"
            className="p-1.5 rounded-md text-[#7d716a] hover:text-[#99462a] dark:text-[#9e949c] dark:hover:text-amber-400 hover:bg-[#ede7e3] dark:hover:bg-[#252228] transition-colors"
          >
            <Terminal className="w-4 h-4" />
          </button>
        </div>

        {/* Start New Chat Button */}
        <button
          id="btn-new-chat-sidebar"
          onClick={onNewChat}
          className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#523758] hover:bg-[#432b48] text-white shadow-xs font-medium text-sm transition-all duration-150 group active:scale-[0.99]"
        >
          <div className="flex items-center gap-2.5">
            <MessageSquarePlus className="w-4 h-4 text-white/90 group-hover:scale-110 transition-transform" />
            <span>Start new chat</span>
          </div>
          <span className="text-[11px] font-mono text-white/60 bg-white/10 px-1.5 py-0.5 rounded">⌘N</span>
        </button>
      </div>

      {/* Scrollable Navigation & History */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-5">
        {/* Main Navigation Links */}
        <div className="space-y-1">
          <div className="px-2 py-1 text-[11px] font-semibold text-[#8a7f78] dark:text-[#90868f] uppercase tracking-wider">
            Workspace Hub
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#ede6e1] text-[#99462a] dark:bg-[#28232c] dark:text-[#ffab91] font-semibold shadow-2xs'
                    : 'text-[#48423f] dark:text-[#cfc7ce] hover:bg-[#ede7e3]/60 dark:hover:bg-[#211e25]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#99462a] dark:text-[#ffab91]' : 'text-[#7d716a] dark:text-[#9e949c]'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${
                    isActive 
                      ? 'bg-[#99462a]/15 text-[#99462a] dark:bg-[#ffab91]/20 dark:text-[#ffab91]' 
                      : 'bg-[#e5ded9] dark:bg-[#27232b] text-[#716862] dark:text-[#a59ba3]'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Pinned Threads */}
        {pinnedThreads.length > 0 && (
          <div className="space-y-1">
            <div className="flex items-center justify-between px-2 py-1">
              <span className="text-[11px] font-semibold text-[#8a7f78] dark:text-[#90868f] uppercase tracking-wider flex items-center gap-1.5">
                <Pin className="w-3 h-3 text-[#99462a]" /> Pinned Threads
              </span>
            </div>
            {pinnedThreads.map((t) => {
              const isSelected = activeThreadId === t.id && currentTab === 'chat';
              return (
                <button
                  key={t.id}
                  id={`pinned-thread-${t.id}`}
                  onClick={() => {
                    onSelectTab('chat');
                    onSelectThread(t.id);
                  }}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition-colors truncate block ${
                    isSelected
                      ? 'bg-[#ede6e1] text-[#99462a] font-medium dark:bg-[#28232c] dark:text-[#ffab91]'
                      : 'text-[#564e4a] dark:text-[#b8aeb7] hover:bg-[#ede7e3]/60 dark:hover:bg-[#211e25]'
                  }`}
                  title={t.title}
                >
                  <p className="truncate font-medium">{t.title}</p>
                  <span className="text-[10px] text-[#8e847e] dark:text-[#837a82]">{t.updatedAt}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Recent Conversations */}
        <div className="space-y-1">
          <div className="flex items-center justify-between px-2 py-1">
            <span className="text-[11px] font-semibold text-[#8a7f78] dark:text-[#90868f] uppercase tracking-wider">
              Recent History
            </span>
            <span className="text-[10px] text-[#9c918a] dark:text-[#7f7680]">
              {settings.prioritizeRecentFirst ? 'Recent first' : 'Standard'}
            </span>
          </div>
          {recentThreads.length === 0 ? (
            <div className="px-3 py-2 text-xs text-[#9c918a] dark:text-[#7f7680] italic">
              No recent conversations
            </div>
          ) : (
            recentThreads.map((t) => {
              const isSelected = activeThreadId === t.id && currentTab === 'chat';
              return (
                <button
                  key={t.id}
                  id={`recent-thread-${t.id}`}
                  onClick={() => {
                    onSelectTab('chat');
                    onSelectThread(t.id);
                  }}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition-colors truncate block ${
                    isSelected
                      ? 'bg-[#ede6e1] text-[#99462a] font-medium dark:bg-[#28232c] dark:text-[#ffab91]'
                      : 'text-[#564e4a] dark:text-[#b8aeb7] hover:bg-[#ede7e3]/60 dark:hover:bg-[#211e25]'
                  }`}
                  title={t.title}
                >
                  <p className="truncate">{t.title}</p>
                  <span className="text-[10px] text-[#8e847e] dark:text-[#837a82]">{t.updatedAt}</span>
                </button>
              );
            })
          )}
        </div>

        {/* On-Premise Node Connectivity Box */}
        <div className="p-2.5 rounded-xl bg-[#eee8e4] dark:bg-[#1e1a22] border border-[#e2dad5] dark:border-[#2a2430] space-y-2">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#665e58] dark:text-[#9d939c]">
            <span className="flex items-center gap-1.5">
              <Server className="w-3.5 h-3.5 text-[#99462a]" /> Local Node
            </span>
            <span className="text-[10px] text-[#857a74] dark:text-[#7a7079]">127.0.0.1</span>
          </div>

          <div className="space-y-1.5 text-xs">
            <div 
              onClick={() => onSelectTab('library')}
              className="flex items-center justify-between p-1.5 rounded bg-white/70 dark:bg-black/20 hover:bg-white dark:hover:bg-black/40 cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${ollamaConnected ? 'bg-emerald-500 animate-pulse' : 'bg-emerald-500'}`} />
                <span className="text-[11px] font-medium">Ollama Daemon</span>
              </div>
              <span className="text-[10px] font-mono text-[#8a7f78] dark:text-[#9e949c]">:11434</span>
            </div>

            <div 
              onClick={() => onSelectTab('n8n')}
              className="flex items-center justify-between p-1.5 rounded bg-white/70 dark:bg-black/20 hover:bg-white dark:hover:bg-black/40 cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${n8nConnected ? 'bg-emerald-500' : 'bg-emerald-500'}`} />
                <span className="text-[11px] font-medium">n8n Engine</span>
              </div>
              <span className="text-[10px] font-mono text-[#8a7f78] dark:text-[#9e949c]">:5678</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Profile & Theme Bar */}
      <div className="p-3 border-t border-[#e8e2de] dark:border-[#27242a] bg-[#f2ece8] dark:bg-[#1a181d]">
        <div className="flex items-center justify-between">
          {/* User Details */}
          <div 
            onClick={() => onSelectTab('settings')}
            className="flex items-center gap-2.5 flex-1 min-w-0 cursor-pointer p-1.5 rounded-lg hover:bg-[#e6dfda] dark:hover:bg-[#252129] transition-colors"
          >
            <img 
              src={settings.avatarUrl} 
              alt={settings.displayName}
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-full object-cover border border-[#c9beb7] dark:border-[#423b46]"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold text-[#1c1b1b] dark:text-white truncate">
                  {settings.displayName}
                </span>
              </div>
              <p className="text-[10px] text-[#7d716a] dark:text-[#9e949c] truncate">
                Pro & Self-Hosted
              </p>
            </div>
          </div>

          {/* Theme Toggle Button */}
          <button
            id="theme-toggle-sidebar"
            onClick={onToggleTheme}
            title={settings.darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="p-2 rounded-lg text-[#655d58] dark:text-[#9e949c] hover:text-[#99462a] dark:hover:text-amber-400 hover:bg-[#e6dfda] dark:hover:bg-[#252129] transition-colors"
          >
            {settings.darkMode ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-[#523758]" />
            )}
          </button>
        </div>
      </div>
    </aside>
  );
};
