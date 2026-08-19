export type NavigationTab = 
  | 'chat'
  | 'workspaces'
  | 'library'
  | 'n8n'
  | 'models'
  | 'api'
  | 'safety'
  | 'settings';

export interface UserSettings {
  displayName: string;
  email: string;
  role: string;
  avatarUrl: string;
  darkMode: boolean;
  compactMode: boolean;
  
  // Specific user requirements:
  autoSelectFirstRecord: boolean;    // If multiple pages/threads exist, select the first one automatically
  prioritizeRecentFirst: boolean;    // Sorting logic: prioritize recent records first
  
  // Connectivity
  ollamaHost: string;
  defaultOllamaModel: string;
  n8nHost: string;
  n8nApiKey: string;
  autoSyncN8nWorkflows: boolean;
  enableRequestLogging: boolean;
  
  // AI Defaults
  defaultClaudeModel: string;
  systemPrompt: string;
  temperature: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  model?: string;
  provider?: 'claude' | 'ollama-local' | 'claude-selfhosted';
  tokensUsed?: number;
  durationMs?: number;
  attachments?: ChatAttachment[];
}

export interface ChatAttachment {
  id: string;
  name: string;
  size: string;
  type: 'image' | 'code' | 'document';
  url?: string;
  contentPreview?: string;
}

export interface ChatThread {
  id: string;
  title: string;
  preview: string;
  model: string;
  updatedAt: string;
  createdAt: string;
  isPinned?: boolean;
  tags: string[];
  messages: ChatMessage[];
  workspaceId?: string;
}

export interface OllamaModelInfo {
  name: string;
  tag: string;
  sizeFormatted: string;
  size: number;
  modified_at: string;
  digest: string;
  description: string;
  isActive?: boolean;
  parameters?: string;
  contextLength?: string;
}

export interface SystemResourceMetrics {
  systemRamUsedGb: number;
  systemRamTotalGb: number;
  gpuVramUsedGb: number;
  gpuVramTotalGb: number;
  gpuLoadPercent: number;
  gpuName: string;
  activeModel?: string;
}

export interface N8nWorkflowItem {
  id: string;
  name: string;
  active: boolean;
  nodesCount: number;
  lastExecuted: string;
  webhookUrl: string;
  category: string;
  description?: string;
}

export interface N8nExecutionRecord {
  id: string;
  workflowName: string;
  status: 'success' | 'error' | 'running';
  mode: string;
  startedAt: string;
  duration: string;
  nodesExecuted: number;
  errorMessage?: string;
}

export interface ApiLogEntry {
  id: string;
  timestamp: string;
  method: string;
  path: string;
  status: number;
  durationMs: number;
  service: 'ollama' | 'n8n' | 'claude_core' | 'system';
  requestSummary?: string;
  responseSummary?: string;
  error?: string;
  ip: string;
}

export interface ApiKeyItem {
  id: string;
  name: string;
  keyPrefix: string;
  created: string;
  lastUsed: string;
  rateLimit: string;
}

export interface WorkspaceProject {
  id: string;
  title: string;
  description: string;
  documentCount: number;
  updatedAt: string;
  isPinned?: boolean;
  category: string;
  color: string;
}

export interface WorkspaceDocument {
  id: string;
  workspaceId: string;
  title: string;
  type: 'markdown' | 'pdf' | 'code' | 'json';
  size: string;
  updatedAt: string;
  snippet: string;
}
