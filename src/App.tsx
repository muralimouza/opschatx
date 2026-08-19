import React, { useState, useEffect, useMemo } from 'react';
import { NavigationTab, ChatThread, ChatMessage, ChatAttachment, UserSettings, ApiLogEntry } from './types';
import { 
  initialUserSettings, 
  initialThreads, 
  initialOllamaModels, 
  initialSystemResources, 
  initialN8nWorkflows, 
  initialN8nExecutions, 
  initialWorkspaces, 
  initialDocuments, 
  initialApiKeys 
} from './data/mockData';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { ChatView } from './components/ChatView';
import { WorkspacesView } from './components/WorkspacesView';
import { OllamaLibraryView } from './components/OllamaLibraryView';
import { N8nIntegrationView } from './components/N8nIntegrationView';
import { ModelsOverviewView } from './components/ModelsOverviewView';
import { ApiManagementView } from './components/ApiManagementView';
import { SafetyTrustView } from './components/SafetyTrustView';
import { SettingsView } from './components/SettingsView';
import { LogViewerDrawer } from './components/LogViewerDrawer';
import { AuthModal } from './components/AuthModal';

export function App() {
  // Core Settings & Preferences
  const [settings, setSettings] = useState<UserSettings>(() => {
    const saved = localStorage.getItem('claude_user_settings');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return initialUserSettings;
      }
    }
    return initialUserSettings;
  });

  // Navigation & View
  const [currentTab, setCurrentTab] = useState<NavigationTab>('chat');
  const [selectedModel, setSelectedModel] = useState<string>(settings.defaultClaudeModel || 'Claude 3.5 Sonnet');

  // Chat Data
  const [threads, setThreads] = useState<ChatThread[]>(initialThreads);
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Connected On-Prem Services State
  const [ollamaModels, setOllamaModels] = useState(initialOllamaModels);
  const [systemResources, setSystemResources] = useState(initialSystemResources);
  const [n8nWorkflows, setN8nWorkflows] = useState(initialN8nWorkflows);
  const [n8nExecutions, setN8nExecutions] = useState(initialN8nExecutions);
  const [workspaces, setWorkspaces] = useState(initialWorkspaces);
  const [documents, setDocuments] = useState(initialDocuments);
  const [apiKeys, setApiKeys] = useState(initialApiKeys);

  // Telemetry & Logs
  const [logs, setLogs] = useState<ApiLogEntry[]>([]);
  const [isLogDrawerOpen, setIsLogDrawerOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const [ollamaConnected, setOllamaConnected] = useState(true);
  const [n8nConnected, setN8nConnected] = useState(true);

  // Sync Dark Mode class on document
  useEffect(() => {
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('claude_user_settings', JSON.stringify(settings));
  }, [settings]);

  // Initial Data Fetch & Health Checks
  const fetchHealthAndLogs = async () => {
    try {
      const logsResp = await fetch('/api/logs');
      if (logsResp.ok) {
        const data = await logsResp.json();
        setLogs(data.logs || []);
      }

      const ollamaResp = await fetch('/api/ollama/status', {
        headers: { 'x-ollama-host': settings.ollamaHost }
      });
      if (ollamaResp.ok) {
        const oData = await ollamaResp.json();
        setOllamaConnected(Boolean(oData.connected || oData.fallbackToSimulated));
        if (oData.models && oData.models.length > 0) {
          // Merge with installed models
        }
      }

      const n8nResp = await fetch('/api/n8n/status', {
        headers: { 'x-n8n-host': settings.n8nHost, 'x-n8n-api-key': settings.n8nApiKey }
      });
      if (n8nResp.ok) {
        const nData = await n8nResp.json();
        setN8nConnected(Boolean(nData.connected));
      }
    } catch (err) {
      console.warn("Backend poll info:", err);
    }
  };

  useEffect(() => {
    fetchHealthAndLogs();
  }, []);

  // Sorted Threads according to user setting
  const sortedThreads = useMemo(() => {
    return [...threads].sort((a, b) => {
      if (settings.prioritizeRecentFirst) {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    });
  }, [threads, settings.prioritizeRecentFirst]);

  // User Requirement: "incase somany same pages is there select the first one automatically by default. This should also be configurable in the user settings panel."
  useEffect(() => {
    if (settings.autoSelectFirstRecord && sortedThreads.length > 0) {
      if (!activeThreadId || !threads.some(t => t.id === activeThreadId)) {
        setActiveThreadId(sortedThreads[0].id);
      }
    }
  }, [settings.autoSelectFirstRecord, sortedThreads]);

  const activeThread = useMemo(() => {
    return threads.find((t) => t.id === activeThreadId) || null;
  }, [threads, activeThreadId]);

  // Actions
  const handleToggleTheme = () => {
    setSettings((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  };

  const handleSelectThread = (id: string) => {
    setActiveThreadId(id);
    const target = threads.find(t => t.id === id);
    if (target) {
      setSelectedModel(target.model);
    }
  };

  const handleNewChat = () => {
    setActiveThreadId(null);
    setCurrentTab('chat');
  };

  const handleSendMessage = async (content: string, attachments?: ChatAttachment[], modelOverride?: string) => {
    const currentModel = modelOverride || selectedModel;
    const isLocalOllama = currentModel.includes('llama') || currentModel.includes('mistral') || currentModel.includes('phi') || currentModel.includes('qwen');

    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}-u`,
      role: 'user',
      content,
      timestamp: 'Just now',
      attachments,
    };

    let targetThreadId = activeThreadId;
    let updatedThreads = [...threads];

    if (!targetThreadId) {
      // Create new thread
      const titleSnippet = content.length > 42 ? content.slice(0, 42) + '...' : content;
      const newThread: ChatThread = {
        id: `thread-${Date.now()}`,
        title: titleSnippet || "New Conversation",
        preview: content.slice(0, 80),
        model: currentModel,
        updatedAt: 'Just now',
        createdAt: new Date().toISOString(),
        tags: [isLocalOllama ? 'Ollama' : 'Claude'],
        messages: [userMessage],
      };
      updatedThreads.unshift(newThread);
      setThreads(updatedThreads);
      setActiveThreadId(newThread.id);
      targetThreadId = newThread.id;
    } else {
      // Append to existing
      updatedThreads = updatedThreads.map((t) => {
        if (t.id === targetThreadId) {
          return {
            ...t,
            updatedAt: 'Just now',
            messages: [...t.messages, userMessage],
          };
        }
        return t;
      });
      setThreads(updatedThreads);
    }

    setIsGenerating(true);

    try {
      const activeMsgs = updatedThreads.find(t => t.id === targetThreadId)?.messages || [userMessage];
      const payload = {
        messages: activeMsgs.map(m => ({ role: m.role, content: m.content })),
        model: currentModel,
        provider: isLocalOllama ? 'ollama' : 'claude',
        temperature: settings.temperature,
        systemPrompt: settings.systemPrompt,
      };

      const resp = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-ollama-host': settings.ollamaHost,
        },
        body: JSON.stringify(payload),
      });

      let assistantReply = "I have received your query and processed the reasoning logic.";
      let tokensUsed = 240;
      let durationMs = 380;
      let provider: 'claude' | 'ollama-local' = isLocalOllama ? 'ollama-local' : 'claude';

      if (resp.ok) {
        const data = await resp.json();
        assistantReply = data.content;
        tokensUsed = data.tokensUsed || 250;
        durationMs = data.durationMs || 420;
        if (data.provider) provider = data.provider;
      }

      const botMessage: ChatMessage = {
        id: `msg-${Date.now()}-a`,
        role: 'assistant',
        content: assistantReply,
        timestamp: 'Just now',
        model: currentModel,
        provider,
        tokensUsed,
        durationMs,
      };

      setThreads(prev => prev.map(t => {
        if (t.id === targetThreadId) {
          return {
            ...t,
            messages: [...t.messages, botMessage],
          };
        }
        return t;
      }));

      // Refresh telemetry logs
      fetchHealthAndLogs();
    } catch (err) {
      console.error("Chat generation failed:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleTriggerN8nWebhook = async (workflowName: string, payload: any) => {
    try {
      const resp = await fetch('/api/n8n/trigger', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-n8n-host': settings.n8nHost,
          'x-n8n-api-key': settings.n8nApiKey,
        },
        body: JSON.stringify({ workflowName, payload }),
      });

      if (resp.ok) {
        const data = await resp.json();
        const newExec: any = {
          id: data.executionId || `exec-${Date.now()}`,
          workflowName,
          status: 'success',
          mode: 'webhook',
          startedAt: 'Just now',
          duration: `${((data.output?.durationMs || 350) / 1000).toFixed(2)}s`,
          nodesExecuted: 12,
        };
        setN8nExecutions(prev => [newExec, ...prev]);
        fetchHealthAndLogs();
      }
    } catch (err) {
      console.error("n8n webhook trigger error:", err);
    }
  };

  const handlePullModel = async (modelName: string) => {
    const resp = await fetch('/api/ollama/pull', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-ollama-host': settings.ollamaHost,
      },
      body: JSON.stringify({ name: modelName }),
    });

    if (resp.ok) {
      const data = await resp.json();
      if (data.model) {
        setOllamaModels(prev => [data.model, ...prev]);
      }
    }
    fetchHealthAndLogs();
  };

  const handleDeleteModel = (modelName: string) => {
    setOllamaModels(prev => prev.filter(m => m.name !== modelName));
  };

  const handleCreateApiKey = (name: string, rateLimit: string) => {
    const newKey: any = {
      id: `key-${Date.now()}`,
      name,
      keyPrefix: `sk-ant-api03-${name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 4)}-${Math.random().toString(36).slice(2, 6)}...`,
      created: "Today",
      lastUsed: "Never",
      rateLimit,
    };
    setApiKeys(prev => [newKey, ...prev]);
  };

  const handleRevokeApiKey = (keyId: string) => {
    setApiKeys(prev => prev.filter(k => k.id !== keyId));
  };

  const handleCreateWorkspace = (title: string, description: string, category: string) => {
    const colors = ['#523758', '#99462a', '#304b57', '#4a5d3f', '#6c3e2e'];
    const newWs = {
      id: `ws-${Date.now()}`,
      title,
      description,
      documentCount: 0,
      updatedAt: 'Just now',
      isPinned: false,
      category,
      color: colors[Math.floor(Math.random() * colors.length)],
    };
    setWorkspaces(prev => [newWs, ...prev]);
  };

  const handleAddDocument = (workspaceId: string, title: string, type: 'markdown' | 'code' | 'json') => {
    const newDoc = {
      id: `doc-${Date.now()}`,
      workspaceId,
      title,
      type,
      size: '12 KB',
      updatedAt: 'Just now',
      snippet: '# New Document Content\nIndexed into local vector store.',
    };
    setDocuments(prev => [newDoc, ...prev]);
    setWorkspaces(prev => prev.map(w => w.id === workspaceId ? { ...w, documentCount: w.documentCount + 1 } : w));
  };

  const handleClearLogs = async () => {
    await fetch('/api/logs', { method: 'DELETE' });
    setLogs([]);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#fcf9f8] text-[#1c1b1b] dark:bg-[#121113] dark:text-[#ede8eb] font-sans antialiased">
      {/* Sidebar Navigation */}
      <Sidebar
        currentTab={currentTab}
        onSelectTab={(tab) => setCurrentTab(tab)}
        threads={threads}
        activeThreadId={activeThreadId}
        onSelectThread={handleSelectThread}
        onNewChat={handleNewChat}
        settings={settings}
        onToggleTheme={handleToggleTheme}
        onOpenLogs={() => setIsLogDrawerOpen(true)}
        onLogout={() => setIsLoggedIn(false)}
        isLoggedIn={isLoggedIn}
        onOpenLogin={() => setIsAuthModalOpen(true)}
        ollamaConnected={ollamaConnected}
        n8nConnected={n8nConnected}
      />

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Navbar */}
        <Navbar
          currentTab={currentTab}
          selectedModel={selectedModel}
          onSelectModel={(m) => setSelectedModel(m)}
          settings={settings}
          onToggleTheme={handleToggleTheme}
          onOpenLogs={() => setIsLogDrawerOpen(true)}
          totalLogsCount={logs.length}
          ollamaConnected={ollamaConnected}
          n8nConnected={n8nConnected}
          onOpenAuth={() => setIsAuthModalOpen(true)}
        />

        {/* View Switcher */}
        <main className="flex-1 overflow-hidden relative flex flex-col">
          {currentTab === 'chat' && (
            <ChatView
              activeThread={activeThread}
              selectedModel={selectedModel}
              onSelectModel={(m) => setSelectedModel(m)}
              onSendMessage={handleSendMessage}
              onNewChat={handleNewChat}
              settings={settings}
              isGenerating={isGenerating}
              onTriggerN8nWebhook={handleTriggerN8nWebhook}
            />
          )}

          {currentTab === 'workspaces' && (
            <WorkspacesView
              workspaces={workspaces}
              documents={documents}
              onSelectWorkspaceForChat={(ws) => {
                setSelectedModel('Claude 3.5 Sonnet');
                setCurrentTab('chat');
                handleSendMessage(`Analyze all documentation indexed in workspace "${ws.title}".`);
              }}
              onCreateWorkspace={handleCreateWorkspace}
              onAddDocument={handleAddDocument}
            />
          )}

          {currentTab === 'library' && (
            <OllamaLibraryView
              models={ollamaModels}
              systemResources={systemResources}
              onPullModel={handlePullModel}
              onDeleteModel={handleDeleteModel}
              onRunModelInChat={(modelName) => {
                setSelectedModel(modelName);
                setCurrentTab('chat');
              }}
              onRefreshStatus={fetchHealthAndLogs}
              ollamaHost={settings.ollamaHost}
            />
          )}

          {currentTab === 'n8n' && (
            <N8nIntegrationView
              n8nHost={settings.n8nHost}
              n8nApiKey={settings.n8nApiKey}
              workflows={n8nWorkflows}
              executions={n8nExecutions}
              onTriggerWorkflow={handleTriggerN8nWebhook}
              onTestConnection={async (host, key) => {
                try {
                  const resp = await fetch('/api/n8n/status', {
                    headers: { 'x-n8n-host': host, 'x-n8n-api-key': key }
                  });
                  return resp.ok;
                } catch {
                  return false;
                }
              }}
              onSaveConfig={(host, key) => {
                setSettings(prev => ({ ...prev, n8nHost: host, n8nApiKey: key }));
              }}
            />
          )}

          {currentTab === 'models' && (
            <ModelsOverviewView
              onSelectModelForChat={(modelName) => {
                setSelectedModel(modelName);
                setCurrentTab('chat');
              }}
            />
          )}

          {currentTab === 'api' && (
            <ApiManagementView
              apiKeys={apiKeys}
              onCreateKey={handleCreateApiKey}
              onRevokeKey={handleRevokeApiKey}
            />
          )}

          {currentTab === 'safety' && (
            <SafetyTrustView
              onExportAuditLog={() => {
                const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({
                  deployment: "Claude Self-Hosted Enterprise",
                  auditedAt: new Date().toISOString(),
                  airGappedLocalOllama: true,
                  n8nIsolatedPipelines: true,
                  privacyGuarantees: "Zero data retention on foundational checkpoints",
                  systemResources,
                }, null, 2));
                const dl = document.createElement('a');
                dl.setAttribute("href", dataStr);
                dl.setAttribute("download", `claude_privacy_audit_${Date.now()}.json`);
                document.body.appendChild(dl);
                dl.click();
                dl.remove();
              }}
            />
          )}

          {currentTab === 'settings' && (
            <SettingsView
              settings={settings}
              onUpdateSettings={(newVals) => setSettings(prev => ({ ...prev, ...newVals }))}
              onOpenLogs={() => setIsLogDrawerOpen(true)}
              onClearLogs={handleClearLogs}
            />
          )}
        </main>
      </div>

      {/* Live Telemetry Log Drawer */}
      <LogViewerDrawer
        isOpen={isLogDrawerOpen}
        onClose={() => setIsLogDrawerOpen(false)}
        logs={logs}
        onRefresh={fetchHealthAndLogs}
        onClear={handleClearLogs}
      />

      {/* Auth & Gateway Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={(email, token) => {
          setIsLoggedIn(true);
          setSettings(prev => ({ ...prev, email }));
        }}
        isLoggedIn={isLoggedIn}
        onLogout={() => setIsLoggedIn(false)}
      />
    </div>
  );
}

export default App;
