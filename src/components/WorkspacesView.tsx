import React, { useState } from 'react';
import { 
  FolderKanban, 
  Search, 
  Plus, 
  Pin, 
  FileText, 
  FileCode, 
  FileSpreadsheet, 
  ChevronRight, 
  Sparkles, 
  Upload, 
  Trash2,
  ExternalLink,
  MessageSquarePlus
} from 'lucide-react';
import { WorkspaceProject, WorkspaceDocument } from '../types';

interface WorkspacesViewProps {
  workspaces: WorkspaceProject[];
  documents: WorkspaceDocument[];
  onSelectWorkspaceForChat: (ws: WorkspaceProject) => void;
  onCreateWorkspace: (title: string, description: string, category: string) => void;
  onAddDocument: (workspaceId: string, title: string, type: 'markdown' | 'code' | 'json') => void;
}

export const WorkspacesView: React.FC<WorkspacesViewProps> = ({
  workspaces,
  documents,
  onSelectWorkspaceForChat,
  onCreateWorkspace,
  onAddDocument,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeWorkspaceId, setActiveWorkspaceId] = useState<string>(workspaces[0]?.id || '');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCategory, setNewCategory] = useState('Infrastructure');

  const categories = ['All', 'Infrastructure', 'Automation', 'Research', 'Product'];

  const filteredWorkspaces = workspaces.filter((ws) => {
    const matchesCat = selectedCategory === 'All' || ws.category === selectedCategory;
    const matchesSearch = ws.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          ws.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const activeWorkspace = workspaces.find((w) => w.id === activeWorkspaceId) || workspaces[0];
  const activeDocs = documents.filter((d) => d.workspaceId === activeWorkspace?.id);

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onCreateWorkspace(newTitle, newDesc || "Self-hosted workspace repository", newCategory);
    setNewTitle('');
    setNewDesc('');
    setIsCreateModalOpen(false);
  };

  return (
    <div id="workspaces-view" className="flex-1 flex flex-col h-full bg-[#fcf9f8] dark:bg-[#121113] overflow-y-auto p-6 sm:p-8 space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e8e0da] dark:border-[#27212d]">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1c1b1b] dark:text-white tracking-tight">
            Workspaces & Project Knowledge
          </h2>
          <p className="text-sm text-[#736861] dark:text-[#9e939d] mt-1">
            Organize local documentation, prompt templates, and on-prem vector embeddings.
          </p>
        </div>

        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#523758] hover:bg-[#412a46] text-white text-xs font-semibold shadow-xs transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>New Workspace</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#8a7f78] dark:text-[#8e848e] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search workspaces or files..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-[#18151e] border border-[#e4dcd5] dark:border-[#2d2534] text-xs text-[#1c1b1b] dark:text-white placeholder-[#91857e] focus:outline-hidden focus:border-[#99462a]"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#99462a] text-white'
                  : 'bg-white dark:bg-[#18151e] text-[#6d625b] dark:text-[#aba1aa] border border-[#e4dcd5] dark:border-[#2d2534] hover:bg-[#f5eee9]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Workspaces Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredWorkspaces.map((ws) => {
          const isSelected = ws.id === activeWorkspaceId;
          return (
            <div
              key={ws.id}
              onClick={() => setActiveWorkspaceId(ws.id)}
              className={`p-4 rounded-2xl bg-white dark:bg-[#19151f] border transition-all cursor-pointer space-y-3 relative group ${
                isSelected
                  ? 'border-[#99462a] ring-2 ring-[#99462a]/20 shadow-md'
                  : 'border-[#e8e0da] dark:border-[#2a2432] hover:border-[#99462a]/50 hover:shadow-xs'
              }`}
            >
              <div className="flex items-start justify-between">
                <div 
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-serif font-bold text-sm shadow-xs"
                  style={{ backgroundColor: ws.color }}
                >
                  {ws.title.charAt(0)}
                </div>
                {ws.isPinned && (
                  <span className="p-1 rounded-md bg-[#f6eee8] dark:bg-[#2c2432] text-[#99462a] dark:text-[#ffab91]">
                    <Pin className="w-3 h-3" />
                  </span>
                )}
              </div>

              <div className="space-y-1">
                <h3 className="font-semibold text-sm text-[#1c1b1b] dark:text-white line-clamp-1">
                  {ws.title}
                </h3>
                <p className="text-xs text-[#70655e] dark:text-[#9e939d] line-clamp-2 leading-relaxed">
                  {ws.description}
                </p>
              </div>

              <div className="pt-2 border-t border-[#f0e8e2] dark:border-[#251f2b] flex items-center justify-between text-[11px] text-[#8c8078] dark:text-[#837882]">
                <span className="font-medium">{ws.documentCount} documents</span>
                <span>{ws.updatedAt}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Workspace Deep-Dive Pane */}
      {activeWorkspace && (
        <div className="p-6 rounded-2xl bg-white dark:bg-[#18151e] border border-[#e4dcd5] dark:border-[#2e2636] shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#f0e8e3] dark:border-[#251f2b]">
            <div className="flex items-center gap-3">
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-serif font-bold shadow-xs"
                style={{ backgroundColor: activeWorkspace.color }}
              >
                {activeWorkspace.title.charAt(0)}
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#1c1b1b] dark:text-white">
                  {activeWorkspace.title}
                </h3>
                <p className="text-xs text-[#736861] dark:text-[#9e939d]">
                  {activeWorkspace.description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onSelectWorkspaceForChat(activeWorkspace)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#99462a] hover:bg-[#833a22] text-white text-xs font-semibold shadow-2xs transition-colors"
              >
                <MessageSquarePlus className="w-3.5 h-3.5" />
                <span>Chat with Workspace</span>
              </button>
            </div>
          </div>

          {/* Files & Documents Table */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#8a7f78] dark:text-[#8f858e]">
                Attached Knowledge Files ({activeDocs.length})
              </span>
              <button
                onClick={() => onAddDocument(activeWorkspace.id, "new_knowledge_memo.md", "markdown")}
                className="text-xs text-[#99462a] dark:text-[#ffab91] hover:underline flex items-center gap-1 font-medium"
              >
                <Upload className="w-3 h-3" />
                <span>Upload Document</span>
              </button>
            </div>

            <div className="space-y-2">
              {activeDocs.length === 0 ? (
                <div className="p-6 text-center text-xs text-[#8c8078] dark:text-[#827781] bg-[#faf6f3] dark:bg-[#1f1b25] rounded-xl border border-dashed border-[#e4dcd5] dark:border-[#2e2636]">
                  No documents in this workspace yet. Upload PDFs, markdown files, or SQL schemas for local RAG indexing.
                </div>
              ) : (
                activeDocs.map((doc) => (
                  <div
                    key={doc.id}
                    className="p-3 rounded-xl bg-[#faf6f3] dark:bg-[#1f1b25] border border-[#e8e0da] dark:border-[#2c2432] flex items-center justify-between hover:border-[#99462a]/40 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-white dark:bg-[#28212e] text-[#99462a]">
                        {doc.type === 'code' ? <FileCode className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#1c1b1b] dark:text-white">
                          {doc.title}
                        </p>
                        <p className="text-[11px] font-mono text-[#8a7e77] dark:text-[#8d828c]">
                          {doc.size} • Updated {doc.updatedAt}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white dark:bg-[#29222f] text-[#6d625b] dark:text-[#aba0a9] border border-[#e4dcd5] dark:border-[#382f3f]">
                        Indexed in Postgres
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Create Workspace Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white dark:bg-[#1b1721] rounded-2xl border border-[#e2d8d1] dark:border-[#322939] shadow-2xl p-6 space-y-4 animate-fade-in">
            <h3 className="font-serif text-lg font-bold text-[#1c1b1b] dark:text-white">
              Create New Knowledge Workspace
            </h3>
            <form onSubmit={handleCreateSubmit} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-[#5a504a] dark:text-[#b4a9b3]">Workspace Name</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Infrastructure Security & VPC"
                  required
                  className="w-full mt-1 px-3 py-2 rounded-xl border border-[#e0d6cf] dark:border-[#322938] bg-[#faf6f3] dark:bg-[#201c27] text-xs text-[#1c1b1b] dark:text-white outline-hidden focus:border-[#99462a]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#5a504a] dark:text-[#b4a9b3]">Description</label>
                <textarea
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Purpose of this workspace and context for Claude..."
                  rows={2}
                  className="w-full mt-1 px-3 py-2 rounded-xl border border-[#e0d6cf] dark:border-[#322938] bg-[#faf6f3] dark:bg-[#201c27] text-xs text-[#1c1b1b] dark:text-white outline-hidden focus:border-[#99462a]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#5a504a] dark:text-[#b4a9b3]">Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full mt-1 px-3 py-2 rounded-xl border border-[#e0d6cf] dark:border-[#322938] bg-[#faf6f3] dark:bg-[#201c27] text-xs text-[#1c1b1b] dark:text-white outline-hidden focus:border-[#99462a]"
                >
                  <option value="Infrastructure">Infrastructure</option>
                  <option value="Automation">Automation</option>
                  <option value="Research">Research</option>
                  <option value="Product">Product</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-[#e0d6cf] dark:border-[#322938] text-xs font-medium text-[#6b6059] dark:text-[#a89ea8] hover:bg-[#f6efe9]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#523758] hover:bg-[#412a46] text-white text-xs font-semibold shadow-xs"
                >
                  Create Workspace
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
