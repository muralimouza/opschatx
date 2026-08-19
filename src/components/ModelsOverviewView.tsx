import React from 'react';
import { Sparkles, Cpu, Zap, Shield, Check, ArrowRight, Gauge } from 'lucide-react';

interface ModelsOverviewViewProps {
  onSelectModelForChat: (modelName: string) => void;
}

export const ModelsOverviewView: React.FC<ModelsOverviewViewProps> = ({
  onSelectModelForChat,
}) => {
  const claudeFamily = [
    {
      id: "Claude 3.5 Sonnet",
      name: "Claude 3.5 Sonnet",
      tagline: "Most Intelligent & Recommended",
      desc: "Sets the industry standard for reasoning, coding, and spatial tasks. Operates at 2x the speed of Claude 3 Opus with superior intelligence.",
      contextWindow: "200,000 tokens",
      throughput: "High (Fast)",
      strengths: ["Advanced code synthesis", "Multi-step reasoning", "Visual chart & diagram understanding", "Autonomous tool use"],
      badge: "Recommended",
      isRecommended: true,
    },
    {
      id: "Claude 3 Opus",
      name: "Claude 3 Opus",
      tagline: "Deep Analysis & Complexity",
      desc: "Anthropic's flagship powerhouse for open-ended problem solving, deep mathematical evaluation, and multi-domain syntheses.",
      contextWindow: "200,000 tokens",
      throughput: "Moderate",
      strengths: ["Complex mathematical logic", "Deep literature synthesis", "Multi-lingual document parsing", "Constitutional alignment"],
      badge: "Max Depth",
      isRecommended: false,
    },
    {
      id: "Claude 3 Haiku",
      name: "Claude 3 Haiku",
      tagline: "Lightweight & Near-Instant",
      desc: "The fastest, most cost-efficient intelligence tier designed to handle high-frequency triage, basic summarization, and interactive agents.",
      contextWindow: "200,000 tokens",
      throughput: "Ultra-Fast (Instant)",
      strengths: ["Real-time customer triage", "Instant data extraction", "Low-latency webhook responses", "Light text editing"],
      badge: "Fastest",
      isRecommended: false,
    }
  ];

  const localModels = [
    {
      id: "llama3:8b",
      name: "Llama 3 (8B Instruct)",
      provider: "Meta (Ollama On-Prem)",
      specs: "4.7 GB • Q4_K_M • 8K Context",
      strengths: "Air-gapped coding, reasoning, and strict local JSON schema validation.",
    },
    {
      id: "mistral:7b",
      name: "Mistral 7B Instruct v0.3",
      provider: "Mistral AI (Ollama On-Prem)",
      specs: "4.1 GB • Q4_0 • 32K Context",
      strengths: "Sliding-window attention for high token per second local throughput.",
    },
    {
      id: "phi3:mini",
      name: "Phi-3 Mini (3.8B)",
      provider: "Microsoft (Ollama On-Prem)",
      specs: "2.2 GB • Q4_K_M • 4K Context",
      strengths: "Ultra-compact embedded execution for edge nodes and low memory instances.",
    },
    {
      id: "qwen2.5-coder:7b",
      name: "Qwen 2.5 Coder (7B)",
      provider: "Alibaba Cloud (Ollama On-Prem)",
      specs: "4.9 GB • Q5_K_M • 32K Context",
      strengths: "Specialized algorithmic programming, SQL schema generation, and multi-file code editing.",
    }
  ];

  return (
    <div id="models-overview-view" className="flex-1 flex flex-col h-full bg-[#fcf9f8] dark:bg-[#121113] overflow-y-auto p-6 sm:p-8 space-y-8">
      {/* Header */}
      <div className="pb-4 border-b border-[#e8e0da] dark:border-[#27212d] space-y-1">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1c1b1b] dark:text-white tracking-tight">
          Claude 3 Model Matrix & On-Prem Compute
        </h2>
        <p className="text-sm text-[#736861] dark:text-[#9e939d]">
          Explore the Anthropic frontier model family alongside your self-hosted local weights.
        </p>
      </div>

      {/* Claude Family Grid */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#99462a]" />
          <h3 className="font-serif text-lg font-bold text-[#1c1b1b] dark:text-white">
            Anthropic Claude 3 Family
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {claudeFamily.map((model) => (
            <div
              key={model.id}
              className={`p-6 rounded-2xl bg-white dark:bg-[#18151e] border transition-all flex flex-col justify-between space-y-5 shadow-2xs ${
                model.isRecommended
                  ? 'border-[#99462a] ring-2 ring-[#99462a]/20 shadow-md relative'
                  : 'border-[#e5dcd6] dark:border-[#2b2432] hover:border-[#99462a]/40'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold font-mono text-[#99462a] dark:text-[#ffab91] uppercase tracking-wider">
                    {model.tagline}
                  </span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    model.isRecommended 
                      ? 'bg-[#99462a] text-white' 
                      : 'bg-[#ede6e1] dark:bg-[#2c2432] text-[#6d6159] dark:text-[#baafb8]'
                  }`}>
                    {model.badge}
                  </span>
                </div>

                <div>
                  <h4 className="font-serif text-xl font-bold text-[#1c1b1b] dark:text-white">
                    {model.name}
                  </h4>
                  <p className="text-xs text-[#70645d] dark:text-[#9e939d] mt-1 leading-relaxed">
                    {model.desc}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-[#f0e8e2] dark:border-[#251f2b] text-xs">
                  <div className="flex justify-between text-[#8a7f78] dark:text-[#887d87]">
                    <span>Context Window</span>
                    <span className="font-mono font-medium text-[#1c1b1b] dark:text-white">{model.contextWindow}</span>
                  </div>
                  <div className="flex justify-between text-[#8a7f78] dark:text-[#887d87]">
                    <span>Throughput Speed</span>
                    <span className="font-medium text-[#1c1b1b] dark:text-white">{model.throughput}</span>
                  </div>
                </div>

                <div className="space-y-1.5 pt-2">
                  <span className="text-[11px] font-bold text-[#8a7f78] dark:text-[#887d87] uppercase tracking-wider block">
                    Key Capabilities:
                  </span>
                  {model.strengths.map((str, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-2 text-xs text-[#524944] dark:text-[#cfc7ce]">
                      <Check className="w-3.5 h-3.5 text-[#99462a] flex-shrink-0" />
                      <span>{str}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onSelectModelForChat(model.id)}
                className={`w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-xs ${
                  model.isRecommended
                    ? 'bg-[#99462a] hover:bg-[#833a22] text-white'
                    : 'bg-[#523758] hover:bg-[#412a46] text-white'
                }`}
              >
                <span>Select {model.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* On-Premise Local Model Family */}
      <div className="space-y-4 pt-4 border-t border-[#e8e0da] dark:border-[#27212d]">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-[#523758] dark:text-[#ffab91]" />
          <h3 className="font-serif text-lg font-bold text-[#1c1b1b] dark:text-white">
            Connected On-Premise Ollama Weights
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {localModels.map((local) => (
            <div
              key={local.id}
              className="p-4 rounded-2xl bg-white dark:bg-[#18151e] border border-[#e5dcd6] dark:border-[#2b2432] space-y-2 shadow-2xs hover:border-[#99462a]/40 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-mono text-sm font-bold text-[#1c1b1b] dark:text-white">
                    {local.name}
                  </h4>
                  <span className="text-[11px] text-[#8a7f78] dark:text-[#887e87]">
                    {local.provider}
                  </span>
                </div>
                <button
                  onClick={() => onSelectModelForChat(local.id)}
                  className="px-3 py-1 rounded-lg bg-[#faf6f3] dark:bg-[#251f2b] border border-[#e0d6cf] dark:border-[#352c3c] text-xs font-semibold text-[#99462a] dark:text-[#ffab91] hover:bg-[#99462a] hover:text-white transition-colors"
                >
                  Load
                </button>
              </div>

              <div className="p-2 rounded-xl bg-[#faf6f3] dark:bg-[#201c27] text-[11px] font-mono text-[#6d6159] dark:text-[#bcaeb9]">
                {local.specs}
              </div>

              <p className="text-xs text-[#70645d] dark:text-[#9e939d]">
                {local.strengths}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
