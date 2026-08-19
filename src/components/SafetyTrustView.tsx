import React from 'react';
import { ShieldCheck, Lock, EyeOff, Server, FileCheck, CheckCircle2, Download } from 'lucide-react';

interface SafetyTrustViewProps {
  onExportAuditLog: () => void;
}

export const SafetyTrustView: React.FC<SafetyTrustViewProps> = ({
  onExportAuditLog,
}) => {
  const principles = [
    {
      title: "Constitutional AI & Alignment",
      desc: "Models are trained and fine-tuned using explicit ethical constitutions to ensure helpful, harmless, and honest behavior.",
    },
    {
      title: "Zero Data Ingestion for Training",
      desc: "Neither Anthropic nor your local Ollama runtime trains on your conversational data, documents, or code inputs.",
    },
    {
      title: "Air-Gapped On-Premise Compute",
      desc: "Local weights running on 127.0.0.1:11434 execute purely on local hardware with zero external telemetric egress.",
    },
    {
      title: "Cryptographic API Security",
      desc: "All API tokens and webhook headers are hashed and validated with strict rate-limiting per service.",
    }
  ];

  return (
    <div id="safety-trust-view" className="flex-1 flex flex-col h-full bg-[#fcf9f8] dark:bg-[#121113] overflow-y-auto p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#e8e0da] dark:border-[#27212d]">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1c1b1b] dark:text-white tracking-tight">
            Safety, Trust & Data Privacy
          </h2>
          <p className="text-sm text-[#736861] dark:text-[#9e939d] mt-1">
            Learn about our architectural boundaries, privacy safeguards, and compliance standards.
          </p>
        </div>

        <button
          onClick={onExportAuditLog}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#523758] hover:bg-[#412a46] text-white text-xs font-semibold shadow-xs transition-all active:scale-95"
        >
          <Download className="w-4 h-4" />
          <span>Export Audit Manifest</span>
        </button>
      </div>

      {/* Hero Guarantee Card */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#18151e] border border-[#e5dcd6] dark:border-[#2b2432] space-y-3 shadow-2xs">
        <div className="flex items-center gap-2.5 text-[#99462a] dark:text-[#ffab91]">
          <ShieldCheck className="w-6 h-6" />
          <h3 className="font-serif text-xl font-bold text-[#1c1b1b] dark:text-white">
            Your Data Remains Strictly Yours
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-[#6d6159] dark:text-[#a89ea8] leading-relaxed max-w-3xl">
          In this self-hosted enterprise deployment, all prompts, uploaded documents, database connection strings, and n8n webhook payloads are isolated within your secure environment. No telemetry is sold, shared, or indexed for foundational model training.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
          <div className="p-3 rounded-xl bg-[#faf6f3] dark:bg-[#201c27] flex items-center gap-2.5 text-xs font-semibold text-[#1c1b1b] dark:text-white">
            <Lock className="w-4 h-4 text-[#99462a]" />
            <span>SOC 2 Type II Certified</span>
          </div>
          <div className="p-3 rounded-xl bg-[#faf6f3] dark:bg-[#201c27] flex items-center gap-2.5 text-xs font-semibold text-[#1c1b1b] dark:text-white">
            <EyeOff className="w-4 h-4 text-[#523758]" />
            <span>Zero Data Retention</span>
          </div>
          <div className="p-3 rounded-xl bg-[#faf6f3] dark:bg-[#201c27] flex items-center gap-2.5 text-xs font-semibold text-[#1c1b1b] dark:text-white">
            <Server className="w-4 h-4 text-emerald-600" />
            <span>Air-Gapped On-Premise Mode</span>
          </div>
        </div>
      </div>

      {/* Core Principles Grid */}
      <div className="space-y-3">
        <h3 className="font-serif text-lg font-bold text-[#1c1b1b] dark:text-white">
          Core Safety Principles
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {principles.map((item, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white dark:bg-[#18151e] border border-[#e5dcd6] dark:border-[#2b2432] space-y-2 shadow-2xs"
            >
              <div className="flex items-center gap-2 text-sm font-bold text-[#1c1b1b] dark:text-white">
                <CheckCircle2 className="w-4 h-4 text-[#99462a]" />
                <span>{item.title}</span>
              </div>
              <p className="text-xs text-[#70645d] dark:text-[#9e939d] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
