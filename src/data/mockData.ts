import { ChatThread, N8nWorkflowItem, N8nExecutionRecord, OllamaModelInfo, SystemResourceMetrics, WorkspaceProject, WorkspaceDocument, ApiKeyItem, UserSettings } from '../types';

export const initialUserSettings: UserSettings = {
  displayName: "Alex Vance",
  email: "alex.vance@enterprise-local.internal",
  role: "AI Infrastructure Lead",
  avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  darkMode: false,
  compactMode: false,
  
  // User's specific logic requirements:
  autoSelectFirstRecord: true,
  prioritizeRecentFirst: true,
  
  // Local On-Prem Host Configuration
  ollamaHost: "http://localhost:11434",
  defaultOllamaModel: "llama3:8b",
  n8nHost: "http://localhost:5678",
  n8nApiKey: "n8n_sec_k98a72c4e1f89012bc55",
  autoSyncN8nWorkflows: true,
  enableRequestLogging: true,
  
  defaultClaudeModel: "Claude 3.5 Sonnet",
  systemPrompt: "You are Claude, operating in an on-prem enterprise workspace connected with local Ollama weights and n8n pipelines.",
  temperature: 0.7,
};

export const initialThreads: ChatThread[] = [
  {
    id: "thread-1",
    title: "System Architecture Review for Local Vector Store",
    preview: "Reviewed PostgreSQL pgvector schema and index concurrency for on-prem embedding pipeline.",
    model: "Claude 3.5 Sonnet",
    updatedAt: "10 mins ago",
    createdAt: "2025-05-10T14:30:00Z",
    isPinned: true,
    tags: ["Architecture", "Postgres", "Local RAG"],
    messages: [
      {
        id: "msg-1-1",
        role: "user",
        content: "Can you analyze the bottleneck in our local pgvector indexing during bulk upserts from the n8n ingestion worker?",
        timestamp: "10 mins ago",
      },
      {
        id: "msg-1-2",
        role: "assistant",
        content: `### Vector Ingestion & HNSW Indexing Analysis

When performing high-throughput bulk embeddings from **n8n** to **pgvector**, the primary performance constraints usually arise from concurrent HNSW graph construction and WAL write contention.

#### Recommended Optimizations:
1. **Staged Ingestion Pattern**:
   - Temporarily drop the HNSW index before bulk upserting >100k vectors.
   - Recreate the index using \`CREATE INDEX ON embeddings USING hnsw (embedding vector_cosine_ops) WITH (m = 16, ef_construction = 64);\`.
2. **Buffer Management**:
   \`\`\`sql
   -- Increase maintenance work memory during index build
   SET maintenance_work_mem = '2GB';
   SET max_parallel_maintenance_workers = 4;
   \`\`\`
3. **Local Ollama Batching**:
   - Ensure the Ollama embedding worker uses batch requests (\`/api/embed\`) rather than single-call loops to minimize HTTP socket roundtrips.`,
        timestamp: "9 mins ago",
        model: "Claude 3.5 Sonnet",
        tokensUsed: 284,
        durationMs: 430,
        provider: "claude",
      }
    ]
  },
  {
    id: "thread-2",
    title: "Llama 3 Local Prompt Optimization & Function Schema",
    preview: "Designed JSON schema formatting for local 8B model function calling without tool failure.",
    model: "llama3:8b",
    updatedAt: "2 hours ago",
    createdAt: "2025-05-10T12:00:00Z",
    isPinned: true,
    tags: ["Ollama", "Tool Calling", "Llama3"],
    messages: [
      {
        id: "msg-2-1",
        role: "user",
        content: "How should I structure the system prompt for local Llama 3 8B to strictly return JSON without markdown backticks?",
        timestamp: "2 hours ago",
      },
      {
        id: "msg-2-2",
        role: "assistant",
        content: `### Llama 3 8B Strict JSON Extraction

For quantized models running on Ollama, use strict XML wrappers or raw JSON schema guidance in the system instruction:

\`\`\`json
{
  "system": "You are a database parser. Respond ONLY with valid JSON conforming to the schema. Do not include markdown tags, preamble, or explanation.",
  "format": "json"
}
\`\`\`

When executing through the **Ollama API**, pass the \`format: "json"\` parameter directly in the payload to force grammar constraint sampling in llama.cpp.`,
        timestamp: "2 hours ago",
        model: "llama3:8b",
        tokensUsed: 178,
        durationMs: 290,
        provider: "ollama-local",
      }
    ]
  },
  {
    id: "thread-3",
    title: "n8n Webhook Payload Transformation Pipeline",
    preview: "Constructed JavaScript code node for transforming multipart form payloads into structured JSON.",
    model: "Claude 3.5 Sonnet",
    updatedAt: "Yesterday",
    createdAt: "2025-05-09T16:20:00Z",
    isPinned: false,
    tags: ["n8n", "Webhooks", "ETL"],
    messages: [
      {
        id: "msg-3-1",
        role: "user",
        content: "Write a JavaScript code node snippet for n8n that normalizes email webhook headers and strips HTML tags.",
        timestamp: "Yesterday",
      },
      {
        id: "msg-3-2",
        role: "assistant",
        content: `Here is the clean **n8n Code Node (JavaScript)** implementation:

\`\`\`javascript
// n8n Code Node: Email Webhook Normalizer
const items = $input.all();

return items.map(item => {
  const json = item.json;
  const rawBody = json.body?.html || json.body?.text || '';
  
  // Strip HTML tags & normalize whitespace
  const cleanText = rawBody
    .replace(/<[^>]*>?/gm, ' ')
    .replace(/\\s+/g, ' ')
    .trim();

  return {
    json: {
      sender: (json.headers?.from || 'unknown').toLowerCase(),
      subject: json.headers?.subject || 'No Subject',
      cleanedBody: cleanText,
      receivedAt: new Date().toISOString(),
      requiresAiSummary: cleanText.length > 200
    }
  };
});
\`\`\``,
        timestamp: "Yesterday",
        model: "Claude 3.5 Sonnet",
        tokensUsed: 210,
        durationMs: 380,
        provider: "claude",
      }
    ]
  },
  {
    id: "thread-4",
    title: "Mistral 7B Local Fine-Tuning LoRA Setup",
    preview: "Discussed memory requirements and gradient checkpointing for RTX 4090 24GB node.",
    model: "mistral:7b",
    updatedAt: "3 days ago",
    createdAt: "2025-05-07T09:15:00Z",
    isPinned: false,
    tags: ["Fine-Tuning", "LoRA", "Mistral"],
    messages: [
      {
        id: "msg-4-1",
        role: "user",
        content: "Can we run 4-bit QLoRA fine-tuning for Mistral 7B on our local GPU?",
        timestamp: "3 days ago",
      },
      {
        id: "msg-4-2",
        role: "assistant",
        content: `Yes, comfortably. A 4-bit QLoRA on **Mistral 7B** with a sequence length of 2048 requires approximately **11.8 GB VRAM** with gradient checkpointing enabled, fitting well within an RTX 4090 or RTX 3090.`,
        timestamp: "3 days ago",
        model: "mistral:7b",
        tokensUsed: 92,
        durationMs: 210,
        provider: "ollama-local",
      }
    ]
  }
];

export const initialOllamaModels: OllamaModelInfo[] = [
  {
    name: "llama3:8b",
    tag: "8b-instruct-q4_K_M",
    size: 4700000000,
    sizeFormatted: "4.7 GB",
    modified_at: "2 hours ago",
    digest: "sha256:7b42ef01a89c",
    description: "Meta's flagship open-weights 8B foundation model, balanced for coding, dialogue, and analytical reasoning.",
    isActive: true,
    parameters: "8.03B",
    contextLength: "8,192 tokens",
  },
  {
    name: "mistral:7b",
    tag: "7b-instruct-v0.3-q4_0",
    size: 4100000000,
    sizeFormatted: "4.1 GB",
    modified_at: "1 day ago",
    digest: "sha256:61e88e88e606",
    description: "Sliding-window attention 7B model offering high tokens-per-second throughput and strong instruction following.",
    isActive: false,
    parameters: "7.24B",
    contextLength: "32,768 tokens",
  },
  {
    name: "phi3:mini",
    tag: "3.8b-instruct-q4_K_M",
    size: 2200000000,
    sizeFormatted: "2.2 GB",
    modified_at: "3 days ago",
    digest: "sha256:a68297b83c5e",
    description: "Ultra-compact 3.8B edge-optimized model for rapid summarization and low-resource embedded deployment.",
    isActive: false,
    parameters: "3.82B",
    contextLength: "4,096 tokens",
  },
  {
    name: "qwen2.5-coder:7b",
    tag: "7b-instruct-q5_K_M",
    size: 4900000000,
    sizeFormatted: "4.9 GB",
    modified_at: "5 days ago",
    digest: "sha256:39d6f83a45c2",
    description: "State-of-the-art code synthesis model with multi-file reasoning and deep algorithmic logic.",
    isActive: false,
    parameters: "7.61B",
    contextLength: "32,768 tokens",
  }
];

export const initialSystemResources: SystemResourceMetrics = {
  systemRamUsedGb: 12.4,
  systemRamTotalGb: 32.0,
  gpuVramUsedGb: 6.5,
  gpuVramTotalGb: 8.0,
  gpuLoadPercent: 44,
  gpuName: "NVIDIA RTX 4090 (On-Prem Server)",
  activeModel: "llama3:8b",
};

export const initialN8nWorkflows: N8nWorkflowItem[] = [
  {
    id: "wf-1",
    name: "Claude Autonomous Research & Web Scraping",
    active: true,
    nodesCount: 14,
    lastExecuted: "3 mins ago",
    webhookUrl: "/webhook/claude-research-agent",
    category: "Agent Automation",
    description: "Searches documentation, pulls live API specs, and feeds structured context into Claude prompt.",
  },
  {
    id: "wf-2",
    name: "Ollama Embeddings Indexer & Vector Store Sync",
    active: true,
    nodesCount: 8,
    lastExecuted: "18 mins ago",
    webhookUrl: "/webhook/vector-sync",
    category: "RAG & Knowledge",
    description: "Batches new documents through local Ollama nomic-embed model into Postgres pgvector table.",
  },
  {
    id: "wf-3",
    name: "Database ETL & Nightly Report Compiler",
    active: true,
    nodesCount: 19,
    lastExecuted: "1 hour ago",
    webhookUrl: "/webhook/etl-daily",
    category: "Data Pipeline",
    description: "Queries MySQL and Mongo replicas, formats weekly revenue analytics, and sends PDF brief.",
  },
  {
    id: "wf-4",
    name: "Slack & Email Alert Dispatcher for Error Logs",
    active: true,
    nodesCount: 6,
    lastExecuted: "4 hours ago",
    webhookUrl: "/webhook/alerts-dispatcher",
    category: "DevOps",
    description: "Monitors 5xx HTTP error logs and pings on-call engineering channel with stack traces.",
  },
  {
    id: "wf-5",
    name: "GitHub PR Reviewer with Ollama Code Analyzer",
    active: false,
    nodesCount: 11,
    lastExecuted: "Yesterday",
    webhookUrl: "/webhook/github-pr-review",
    category: "Code Review",
    description: "Triggered on new pull requests to run static lint checks and provide inline review comments.",
  }
];

export const initialN8nExecutions: N8nExecutionRecord[] = [
  {
    id: "exec-9821",
    workflowName: "Claude Autonomous Research & Web Scraping",
    status: "success",
    mode: "webhook",
    startedAt: "3 mins ago",
    duration: "1.42s",
    nodesExecuted: 14,
  },
  {
    id: "exec-9820",
    workflowName: "Ollama Embeddings Indexer & Vector Store Sync",
    status: "success",
    mode: "trigger",
    startedAt: "18 mins ago",
    duration: "0.85s",
    nodesExecuted: 8,
  },
  {
    id: "exec-9819",
    workflowName: "Database ETL & Nightly Report Compiler",
    status: "success",
    mode: "schedule",
    startedAt: "1 hour ago",
    duration: "4.12s",
    nodesExecuted: 19,
  },
  {
    id: "exec-9818",
    workflowName: "Slack & Email Alert Dispatcher for Error Logs",
    status: "error",
    mode: "webhook",
    startedAt: "4 hours ago",
    duration: "0.22s",
    nodesExecuted: 2,
    errorMessage: "Connection timeout to Slack webhook endpoint (HTTP 504)",
  }
];

export const initialWorkspaces: WorkspaceProject[] = [
  {
    id: "ws-1",
    title: "Enterprise Knowledge Base & RAG",
    description: "Internal architecture wikis, security whitepapers, and local Ollama vector index definitions.",
    documentCount: 18,
    updatedAt: "15 mins ago",
    isPinned: true,
    category: "Infrastructure",
    color: "#523758",
  },
  {
    id: "ws-2",
    title: "n8n Automation Playbooks",
    description: "JSON workflow blueprints, webhook security protocols, and event-driven worker scripts.",
    documentCount: 9,
    updatedAt: "2 hours ago",
    isPinned: true,
    category: "Automation",
    color: "#99462a",
  },
  {
    id: "ws-3",
    title: "Local LLM Benchmarking Suite",
    description: "Latency metrics, VRAM throughput test cases, and quality evaluation matrices.",
    documentCount: 12,
    updatedAt: "Yesterday",
    isPinned: false,
    category: "Research",
    color: "#304b57",
  },
  {
    id: "ws-4",
    title: "Product Specs & API Standards",
    description: "OpenAPI definitions, frontend design tokens, and compliance safety manifests.",
    documentCount: 24,
    updatedAt: "3 days ago",
    isPinned: false,
    category: "Product",
    color: "#4a5d3f",
  }
];

export const initialDocuments: WorkspaceDocument[] = [
  {
    id: "doc-1",
    workspaceId: "ws-1",
    title: "OnPrem_Security_Baseline_v2.md",
    type: "markdown",
    size: "42 KB",
    updatedAt: "15 mins ago",
    snippet: "# Security Baseline\n1. All LLM calls must remain inside the isolated VPC.\n2. Ollama ports 11434 restricted via iptables.",
  },
  {
    id: "doc-2",
    workspaceId: "ws-1",
    title: "Vector_DB_PostgreSQL_pgvector.sql",
    type: "code",
    size: "18 KB",
    updatedAt: "1 hour ago",
    snippet: "CREATE TABLE document_embeddings (id UUID PRIMARY KEY, content TEXT, vector vector(1536));",
  },
  {
    id: "doc-3",
    workspaceId: "ws-2",
    title: "n8n_webhook_dispatcher_spec.json",
    type: "json",
    size: "9 KB",
    updatedAt: "2 hours ago",
    snippet: "{\n  \"name\": \"Claude Webhook Dispatcher\",\n  \"nodes\": [\"Webhook\", \"Function\", \"Ollama\", \"Slack\"]\n}",
  }
];

export const initialApiKeys: ApiKeyItem[] = [
  {
    id: "key-1",
    name: "Production Agent Ingestion Service",
    keyPrefix: "sk-ant-api03-prod-9a8b...",
    created: "May 01, 2025",
    lastUsed: "2 mins ago",
    rateLimit: "1,000 req / min",
  },
  {
    id: "key-2",
    name: "Local n8n Workflow Webhook Key",
    keyPrefix: "sk-ant-api03-n8n-4f12...",
    created: "Apr 28, 2025",
    lastUsed: "18 mins ago",
    rateLimit: "500 req / min",
  },
  {
    id: "key-3",
    name: "Dev Sandbox & Staging Pipeline",
    keyPrefix: "sk-ant-api03-dev-7e33...",
    created: "Apr 15, 2025",
    lastUsed: "3 days ago",
    rateLimit: "200 req / min",
  }
];
