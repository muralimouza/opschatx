import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  Send, 
  Paperclip, 
  Globe, 
  Workflow, 
  Mic, 
  MicOff, 
  FileText, 
  PenLine, 
  Code2, 
  Lightbulb, 
  Copy, 
  Check, 
  RotateCw, 
  ThumbsUp, 
  ThumbsDown, 
  Cpu, 
  Zap, 
  AlertCircle,
  Plus,
  Trash2,
  X,
  FileCode,
  Image as ImageIcon
} from 'lucide-react';
import { ChatThread, ChatMessage, ChatAttachment, UserSettings } from '../types';

interface ChatViewProps {
  activeThread: ChatThread | null;
  selectedModel: string;
  onSelectModel: (model: string) => void;
  onSendMessage: (content: string, attachments?: ChatAttachment[], customModel?: string) => Promise<void>;
  onNewChat: () => void;
  settings: UserSettings;
  isGenerating: boolean;
  onTriggerN8nWebhook: (workflowName: string, payload: any) => Promise<void>;
}

export const ChatView: React.FC<ChatViewProps> = ({
  activeThread,
  selectedModel,
  onSelectModel,
  onSendMessage,
  onNewChat,
  settings,
  isGenerating,
  onTriggerN8nWebhook,
}) => {
  const [inputText, setInputText] = useState('');
  const [useWebSearch, setUseWebSearch] = useState(false);
  const [useN8nTrigger, setUseN8nTrigger] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [attachments, setAttachments] = useState<ChatAttachment[]>([]);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
  const [likedMsgs, setLikedMsgs] = useState<Record<string, 'up' | 'down'>>({});
  const [n8nStatusBanner, setN8nStatusBanner] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeThread?.messages, isGenerating]);

  // Adjust textarea height
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [inputText]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSend = async () => {
    if ((!inputText.trim() && attachments.length === 0) || isGenerating) return;
    
    let text = inputText.trim();
    if (useWebSearch) {
      text = `[Live Web Search Enabled] ${text}`;
    }
    if (useN8nTrigger) {
      setN8nStatusBanner("Triggering on-prem n8n workflow pipeline in background...");
      onTriggerN8nWebhook("Claude Chat Automation Node", { query: text, model: selectedModel })
        .then(() => {
          setTimeout(() => setN8nStatusBanner(null), 4000);
        });
    }

    const currentAttachments = [...attachments];
    setInputText('');
    setAttachments([]);
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }

    await onSendMessage(text, currentAttachments, selectedModel);
  };

  const handleSuggestionClick = (promptText: string) => {
    setInputText(promptText);
    textareaRef.current?.focus();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newAttachments: ChatAttachment[] = Array.from(files).map((f: File, idx: number) => ({
      id: `att-${Date.now()}-${idx}`,
      name: f.name,
      size: `${(f.size / 1024).toFixed(1)} KB`,
      type: f.type.includes('image') ? 'image' : f.name.endsWith('.ts') || f.name.endsWith('.js') || f.name.endsWith('.sql') ? 'code' : 'document',
    }));

    setAttachments(prev => [...prev, ...newAttachments]);
  };

  const copyToClipboard = (text: string, msgId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMsgId(msgId);
    setTimeout(() => setCopiedMsgId(null), 2000);
  };

  const toggleMic = () => {
    if (isRecording) {
      setIsRecording(false);
    } else {
      setIsRecording(true);
      // Simulate speech-to-text
      setTimeout(() => {
        setInputText(prev => prev + (prev ? ' ' : '') + "Explain how on-premise Ollama models synchronize with our n8n automation pipelines.");
        setIsRecording(false);
      }, 2500);
    }
  };

  const suggestionCards = [
    {
      title: "Analyze Document",
      desc: "Extract key metrics and architectural patterns from on-prem docs",
      icon: FileText,
      prompt: "Analyze our on-premise system architecture and suggest optimizations for local vector embeddings.",
    },
    {
      title: "Draft Communication",
      desc: "Craft executive briefings, release announcements, and emails",
      icon: PenLine,
      prompt: "Draft an internal release announcement for our team's new self-hosted Claude workspace.",
    },
    {
      title: "Review Code",
      desc: "Debug TypeScript algorithms, inspect SQL indexes, and optimize pipelines",
      icon: Code2,
      prompt: "Review our n8n JavaScript webhook transformation node and propose error handling improvements.",
    },
    {
      title: "Brainstorm Ideas",
      desc: "Explore multi-agent workflows, RAG strategies, and GPU scheduling",
      prompt: "Brainstorm 4 high-impact automated pipelines we can build using Claude and our local n8n instance.",
      icon: Lightbulb,
    },
  ];

  const hasMessages = activeThread && activeThread.messages.length > 0;

  return (
    <div id="chat-view-container" className="flex-1 flex flex-col h-full bg-[#fcf9f8] dark:bg-[#121113] relative overflow-hidden">
      {/* n8n Status Banner */}
      {n8nStatusBanner && (
        <div className="bg-[#523758] text-white text-xs px-4 py-2 flex items-center justify-between shadow-md animate-fade-in z-20">
          <div className="flex items-center gap-2">
            <Workflow className="w-4 h-4 text-[#ffab91] animate-spin" />
            <span>{n8nStatusBanner}</span>
          </div>
          <button onClick={() => setN8nStatusBanner(null)} className="text-white/70 hover:text-white">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Conversation Scroll Area */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 max-w-4xl mx-auto w-full">
        {!hasMessages ? (
          /* Landing Screen State */
          <div className="h-full flex flex-col justify-center items-center text-center py-8 space-y-8 animate-fade-in">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#f2eae4] dark:bg-[#231e29] border border-[#e5dcd5] dark:border-[#352c3c] text-xs font-semibold text-[#99462a] dark:text-[#ffab91] shadow-2xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Digital Humanism & Self-Hosted Intelligence</span>
            </div>

            {/* Greeting Header */}
            <div className="space-y-3 max-w-2xl">
              <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-[#1c1b1b] dark:text-white leading-tight">
                Good morning, {settings.displayName.split(' ')[0]}.
              </h1>
              <p className="text-[#6d635c] dark:text-[#a89ea7] text-base sm:text-lg font-normal max-w-lg mx-auto">
                How can I help you create, automate, or reason today?
              </p>
            </div>

            {/* Bento Grid Suggestions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full max-w-2xl pt-2">
              {suggestionCards.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <button
                    key={idx}
                    id={`suggestion-card-${idx}`}
                    onClick={() => handleSuggestionClick(card.prompt)}
                    className="p-4 rounded-2xl bg-white dark:bg-[#19161e] border border-[#e8e0da] dark:border-[#2d2634] text-left hover:border-[#99462a]/40 dark:hover:border-[#ffab91]/40 hover:shadow-md transition-all duration-200 group relative overflow-hidden"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="p-2.5 rounded-xl bg-[#f7f2ef] dark:bg-[#251f2b] text-[#99462a] dark:text-[#ffab91] group-hover:scale-110 transition-transform">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="space-y-1 min-w-0 flex-1">
                        <h3 className="font-semibold text-sm text-[#1c1b1b] dark:text-white tracking-tight">
                          {card.title}
                        </h3>
                        <p className="text-xs text-[#756a64] dark:text-[#9c919a] leading-relaxed">
                          {card.desc}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          /* Active Chat Thread State */
          <div className="space-y-6 pb-24">
            {/* Thread Header Info */}
            <div className="pb-4 border-b border-[#ece4de] dark:border-[#25202a] flex items-center justify-between">
              <div>
                <h2 className="font-serif text-xl font-bold text-[#1c1b1b] dark:text-white">
                  {activeThread.title}
                </h2>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs font-mono text-[#8a7e78] dark:text-[#8f858e]">
                    Model: {activeThread.model}
                  </span>
                  <span className="text-[#c5bbb4] dark:text-[#423946]">•</span>
                  <span className="text-xs text-[#8a7e78] dark:text-[#8f858e]">
                    {activeThread.messages.length} messages
                  </span>
                </div>
              </div>
              <button
                onClick={onNewChat}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl border border-[#e2dad4] dark:border-[#322a38] text-xs font-medium hover:bg-white dark:hover:bg-[#1d1924] transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New Topic</span>
              </button>
            </div>

            {/* Messages Stream */}
            {activeThread.messages.map((msg) => {
              const isUser = msg.role === 'user';
              const isLiked = likedMsgs[msg.id];
              return (
                <div 
                  key={msg.id}
                  id={`msg-${msg.id}`}
                  className={`flex gap-3.5 ${isUser ? 'justify-end' : 'justify-start'} group`}
                >
                  {!isUser && (
                    <div className="w-8 h-8 rounded-xl bg-[#523758] text-white flex items-center justify-center flex-shrink-0 mt-0.5 shadow-2xs">
                      {msg.provider === 'ollama-local' ? (
                        <Cpu className="w-4 h-4 text-[#ffab91]" />
                      ) : (
                        <Sparkles className="w-4 h-4" />
                      )}
                    </div>
                  )}

                  <div className={`max-w-[85%] sm:max-w-[78%] space-y-2 ${isUser ? 'items-end' : 'items-start'}`}>
                    {/* Message Bubble Container */}
                    <div
                      className={`p-4 rounded-2xl text-sm leading-relaxed ${
                        isUser
                          ? 'bg-[#99462a] text-white rounded-br-xs shadow-xs'
                          : 'bg-white dark:bg-[#19161f] border border-[#e8e0da] dark:border-[#2b2432] text-[#1c1b1b] dark:text-[#ece6eb] rounded-tl-xs shadow-2xs'
                      }`}
                    >
                      {/* Attached Files (if any) */}
                      {msg.attachments && msg.attachments.length > 0 && (
                        <div className="mb-3 flex flex-wrap gap-2">
                          {msg.attachments.map((att) => (
                            <div 
                              key={att.id}
                              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${
                                isUser 
                                  ? 'bg-white/20 text-white' 
                                  : 'bg-[#f4eee9] dark:bg-[#28212e] text-[#6d625b] dark:text-[#b4a9b3]'
                              }`}
                            >
                              {att.type === 'code' ? <FileCode className="w-3.5 h-3.5" /> : <FileText className="w-3.5 h-3.5" />}
                              <span>{att.name}</span>
                              <span className="text-[10px] opacity-70">({att.size})</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Content Renderer with Markdown/Code formatting */}
                      <div className="prose prose-sm dark:prose-invert max-w-none break-words whitespace-pre-wrap font-sans space-y-2">
                        {renderFormattedContent(msg.content)}
                      </div>
                    </div>

                    {/* Metadata & Actions for Assistant */}
                    {!isUser && (
                      <div className="flex items-center justify-between px-1 text-[11px] text-[#867b74] dark:text-[#8b818a]">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] bg-[#f0e8e3] dark:bg-[#251f2b] px-2 py-0.5 rounded text-[#70645d] dark:text-[#a89fa7]">
                            {msg.model || selectedModel}
                          </span>
                          {msg.tokensUsed && (
                            <span>{msg.tokensUsed} tokens</span>
                          )}
                          {msg.durationMs && (
                            <span>• {msg.durationMs}ms</span>
                          )}
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => copyToClipboard(msg.content, msg.id)}
                            className="p-1 rounded hover:bg-[#ede5df] dark:hover:bg-[#28222f] transition-colors"
                            title="Copy to clipboard"
                          >
                            {copiedMsgId === msg.id ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <button
                            onClick={() => setLikedMsgs(prev => ({ ...prev, [msg.id]: prev[msg.id] === 'up' ? undefined : 'up' as any }))}
                            className={`p-1 rounded hover:bg-[#ede5df] dark:hover:bg-[#28222f] transition-colors ${
                              isLiked === 'up' ? 'text-[#99462a] dark:text-[#ffab91]' : ''
                            }`}
                            title="Good response"
                          >
                            <ThumbsUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setLikedMsgs(prev => ({ ...prev, [msg.id]: prev[msg.id] === 'down' ? undefined : 'down' as any }))}
                            className={`p-1 rounded hover:bg-[#ede5df] dark:hover:bg-[#28222f] transition-colors ${
                              isLiked === 'down' ? 'text-red-500' : ''
                            }`}
                            title="Bad response"
                          >
                            <ThumbsDown className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Generating Skeleton */}
            {isGenerating && (
              <div className="flex gap-3.5 justify-start animate-fade-in">
                <div className="w-8 h-8 rounded-xl bg-[#523758] text-white flex items-center justify-center flex-shrink-0 mt-0.5 shadow-2xs">
                  <Sparkles className="w-4 h-4 animate-spin" />
                </div>
                <div className="p-4 rounded-2xl bg-white dark:bg-[#19161f] border border-[#e8e0da] dark:border-[#2b2432] space-y-2 max-w-[70%]">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#99462a] dark:text-[#ffab91]">
                    <span className="w-2 h-2 rounded-full bg-[#99462a] animate-ping" />
                    <span>Claude is reasoning & querying node...</span>
                  </div>
                  <div className="h-3 bg-[#f2eae4] dark:bg-[#2a2330] rounded-full w-48 animate-pulse" />
                  <div className="h-3 bg-[#f2eae4] dark:bg-[#2a2330] rounded-full w-64 animate-pulse" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Floating Prompt Input Box (Anchored at Bottom) */}
      <div className="p-4 sm:p-6 bg-gradient-to-t from-[#fcf9f8] via-[#fcf9f8]/95 to-transparent dark:from-[#121113] dark:via-[#121113]/95 dark:to-transparent z-10">
        <div className="max-w-3xl mx-auto">
          {/* File Attachment Previews */}
          {attachments.length > 0 && (
            <div className="mb-2 flex flex-wrap gap-2 px-1">
              {attachments.map((att) => (
                <div
                  key={att.id}
                  className="flex items-center gap-2 px-3 py-1 rounded-xl bg-white dark:bg-[#1c1822] border border-[#e2d8d1] dark:border-[#322a38] text-xs shadow-2xs"
                >
                  {att.type === 'code' ? <FileCode className="w-3.5 h-3.5 text-[#99462a]" /> : <FileText className="w-3.5 h-3.5 text-[#523758]" />}
                  <span className="font-medium text-[#1c1b1b] dark:text-white truncate max-w-[140px]">{att.name}</span>
                  <button
                    onClick={() => setAttachments(attachments.filter(a => a.id !== att.id))}
                    className="text-[#8c8078] hover:text-red-500"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Prompt Container Card */}
          <div className="rounded-2xl bg-white dark:bg-[#18151e] border border-[#e4dcd5] dark:border-[#2e2636] shadow-lg p-3 space-y-2 focus-within:border-[#99462a]/60 dark:focus-within:border-[#ffab91]/60 transition-all">
            {/* Multi-line Auto-expanding Textarea */}
            <textarea
              id="chat-prompt-textarea"
              ref={textareaRef}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask Claude anything, run on-prem Ollama models, or trigger n8n workflows..."
              rows={1}
              className="w-full bg-transparent border-0 resize-none outline-hidden text-sm sm:text-base text-[#1c1b1b] dark:text-white placeholder-[#8f827a] dark:placeholder-[#7f7481] max-h-48 py-1 px-1"
            />

            {/* Input Footer with Feature Toggles & Send Action */}
            <div className="flex items-center justify-between pt-2 border-t border-[#f0e8e3] dark:border-[#251f2b]">
              {/* Left Attachment & Pipeline Toggles */}
              <div className="flex items-center gap-1.5 sm:gap-2">
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileUpload} 
                  multiple 
                  className="hidden" 
                />
                <button
                  type="button"
                  id="btn-attach-file"
                  onClick={() => fileInputRef.current?.click()}
                  title="Attach Documents or Code"
                  className="p-2 rounded-xl text-[#756a63] dark:text-[#9e929c] hover:text-[#99462a] dark:hover:text-[#ffab91] hover:bg-[#f6f0ec] dark:hover:bg-[#251f2c] transition-colors"
                >
                  <Paperclip className="w-4 h-4" />
                </button>

                {/* Web Search Grounding Toggle */}
                <button
                  type="button"
                  onClick={() => setUseWebSearch(!useWebSearch)}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-medium transition-colors ${
                    useWebSearch
                      ? 'bg-[#99462a]/15 text-[#99462a] dark:bg-[#ffab91]/20 dark:text-[#ffab91]'
                      : 'text-[#756a63] dark:text-[#9e929c] hover:bg-[#f6f0ec] dark:hover:bg-[#251f2c]'
                  }`}
                  title="Enable Web Search Grounding"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Web Search</span>
                </button>

                {/* n8n Automated Trigger Toggle */}
                <button
                  type="button"
                  onClick={() => setUseN8nTrigger(!useN8nTrigger)}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-medium transition-colors ${
                    useN8nTrigger
                      ? 'bg-[#523758] text-white'
                      : 'text-[#756a63] dark:text-[#9e929c] hover:bg-[#f6f0ec] dark:hover:bg-[#251f2c]'
                  }`}
                  title="Forward query to active n8n automation pipeline"
                >
                  <Workflow className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">n8n Pipeline</span>
                </button>
              </div>

              {/* Right Mic & Send Button */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleMic}
                  className={`p-2 rounded-xl transition-colors ${
                    isRecording
                      ? 'bg-red-500 text-white animate-pulse'
                      : 'text-[#756a63] dark:text-[#9e929c] hover:text-[#99462a] hover:bg-[#f6f0ec] dark:hover:bg-[#251f2c]'
                  }`}
                  title={isRecording ? "Listening..." : "Dictate via voice input"}
                >
                  {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </button>

                <button
                  type="button"
                  id="btn-submit-chat"
                  onClick={handleSend}
                  disabled={(!inputText.trim() && attachments.length === 0) || isGenerating}
                  className={`p-2 sm:px-3.5 sm:py-2 rounded-xl font-medium text-xs flex items-center gap-1.5 transition-all duration-150 ${
                    (!inputText.trim() && attachments.length === 0) || isGenerating
                      ? 'bg-[#e5dcd6] dark:bg-[#29222e] text-[#9b8f88] dark:text-[#675c69] cursor-not-allowed'
                      : 'bg-[#99462a] hover:bg-[#833a22] text-white shadow-xs active:scale-95'
                  }`}
                >
                  <span className="hidden sm:inline">Send</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between px-2 pt-2 text-[11px] text-[#8e827b] dark:text-[#7f7481]">
            <span>Claude self-hosted can make mistakes. Verify important code & facts.</span>
            <span className="font-mono">Local Node: 127.0.0.1</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper for rendering code blocks and headers nicely
function renderFormattedContent(content: string) {
  const parts = content.split(/(```[\s\S]*?```)/g);

  return parts.map((part, index) => {
    if (part.startsWith('```') && part.endsWith('```')) {
      const firstLineEnd = part.indexOf('\n');
      const language = part.slice(3, firstLineEnd).trim() || 'text';
      const code = part.slice(firstLineEnd + 1, -3);

      return (
        <div key={index} className="my-3 rounded-xl overflow-hidden border border-[#dfd7d1] dark:border-[#382f40] bg-[#1a171e] text-white font-mono text-xs">
          <div className="flex items-center justify-between px-3 py-1.5 bg-[#231f28] border-b border-[#382f40] text-[11px] text-[#a59ba7]">
            <span className="uppercase tracking-wider">{language}</span>
            <button
              onClick={() => navigator.clipboard.writeText(code)}
              className="flex items-center gap-1 hover:text-white transition-colors"
            >
              <Copy className="w-3 h-3" />
              <span>Copy</span>
            </button>
          </div>
          <pre className="p-3.5 overflow-x-auto leading-relaxed text-[#f3eff4]">
            <code>{code}</code>
          </pre>
        </div>
      );
    }

    return (
      <div key={index} className="whitespace-pre-wrap">
        {part}
      </div>
    );
  });
}
