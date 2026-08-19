import React, { useState } from 'react';
import { 
  Sparkles, 
  Lock, 
  KeyRound, 
  Mail, 
  Server, 
  Check, 
  ArrowRight, 
  X, 
  ShieldCheck,
  Zap,
  Cpu,
  Workflow
} from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (email: string, token: string) => void;
  isLoggedIn: boolean;
  onLogout: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
  isLoggedIn,
  onLogout,
}) => {
  const [authMode, setAuthMode] = useState<'login' | 'api_token' | 'landing_info'>('login');
  const [email, setEmail] = useState('alex.vance@enterprise-local.internal');
  const [password, setPassword] = useState('••••••••••••');
  const [apiToken, setApiToken] = useState('sk-ant-api03-prod-9a8b...');
  const [rememberSession, setRememberSession] = useState(true);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess(email, apiToken);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white dark:bg-[#16131a] rounded-3xl border border-[#e4dcd5] dark:border-[#2f2737] shadow-2xl overflow-hidden animate-fade-in">
        {/* Modal Banner */}
        <div className="bg-[#523758] text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <X className="w-4 h-4 text-white" />
          </button>

          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-8 h-8 rounded-xl bg-[#99462a] text-white flex items-center justify-center shadow-xs">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-serif text-xl font-bold tracking-tight">Claude AI</span>
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-white/15">
              Self-Hosted Gateway
            </span>
          </div>

          <h3 className="font-serif text-lg font-bold">
            {isLoggedIn ? "Enterprise Session Active" : "Sign In to On-Premise Workspace"}
          </h3>
          <p className="text-xs text-white/80 mt-0.5">
            Secure, air-gapped authentication for your local Ollama daemon & n8n engine.
          </p>
        </div>

        {/* Auth Body */}
        <div className="p-6 space-y-5">
          {isLoggedIn ? (
            <div className="space-y-4 text-center py-2">
              <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center mx-auto">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif text-lg font-bold text-[#1c1b1b] dark:text-white">
                  Connected as Alex Vance
                </h4>
                <p className="text-xs text-[#756a63] dark:text-[#9e939d]">
                  alex.vance@enterprise-local.internal • Role: AI Infrastructure Lead
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-[#faf6f3] dark:bg-[#201c27] text-left text-xs space-y-1.5 border border-[#e8e0da] dark:border-[#2f2738]">
                <div className="flex justify-between">
                  <span className="text-[#8c8078] dark:text-[#837882]">Ollama Local Daemon:</span>
                  <span className="font-mono text-emerald-600 font-semibold">127.0.0.1:11434 (Online)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8c8078] dark:text-[#837882]">n8n Automation Engine:</span>
                  <span className="font-mono text-emerald-600 font-semibold">127.0.0.1:5678 (Active)</span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  onClick={onClose}
                  className="flex-1 py-2.5 rounded-xl bg-[#99462a] hover:bg-[#833a22] text-white text-xs font-semibold shadow-xs"
                >
                  Continue Workspace
                </button>
                <button
                  onClick={() => {
                    onLogout();
                    onClose();
                  }}
                  className="px-4 py-2.5 rounded-xl border border-red-200 dark:border-red-900/50 text-red-600 text-xs font-semibold hover:bg-red-50 dark:hover:bg-red-950/40"
                >
                  Sign Out
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Tab Selector */}
              <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#faf6f3] dark:bg-[#201c27] border border-[#e4dcd5] dark:border-[#322939]">
                <button
                  type="button"
                  onClick={() => setAuthMode('login')}
                  className={`py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    authMode === 'login'
                      ? 'bg-white dark:bg-[#16131a] text-[#99462a] dark:text-[#ffab91] shadow-2xs'
                      : 'text-[#6e635c] dark:text-[#a89ea8]'
                  }`}
                >
                  Admin Credentials
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode('api_token')}
                  className={`py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    authMode === 'api_token'
                      ? 'bg-white dark:bg-[#16131a] text-[#99462a] dark:text-[#ffab91] shadow-2xs'
                      : 'text-[#6e635c] dark:text-[#a89ea8]'
                  }`}
                >
                  On-Prem Token
                </button>
              </div>

              {authMode === 'login' ? (
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-semibold text-[#5a504a] dark:text-[#b4a9b3]">Email Address</label>
                    <div className="relative mt-1">
                      <Mail className="w-4 h-4 text-[#8a7f78] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#e0d6cf] dark:border-[#322938] bg-[#faf6f3] dark:bg-[#201c27] text-xs text-[#1c1b1b] dark:text-white outline-hidden focus:border-[#99462a]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-[#5a504a] dark:text-[#b4a9b3]">Password</label>
                    <div className="relative mt-1">
                      <Lock className="w-4 h-4 text-[#8a7f78] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#e0d6cf] dark:border-[#322938] bg-[#faf6f3] dark:bg-[#201c27] text-xs text-[#1c1b1b] dark:text-white outline-hidden focus:border-[#99462a]"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-semibold text-[#5a504a] dark:text-[#b4a9b3]">API Gateway Token</label>
                    <div className="relative mt-1">
                      <KeyRound className="w-4 h-4 text-[#8a7f78] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={apiToken}
                        onChange={(e) => setApiToken(e.target.value)}
                        required
                        placeholder="sk-ant-api03-..."
                        className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#e0d6cf] dark:border-[#322938] bg-[#faf6f3] dark:bg-[#201c27] font-mono text-xs text-[#1c1b1b] dark:text-white outline-hidden focus:border-[#99462a]"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between text-xs text-[#736861] dark:text-[#9e939d]">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberSession}
                    onChange={(e) => setRememberSession(e.target.checked)}
                    className="rounded text-[#99462a] focus:ring-[#99462a]"
                  />
                  <span>Remember session securely</span>
                </label>
                <span className="font-mono text-[11px]">VPC: 10.0.4.1</span>
              </div>

              <div className="pt-2 space-y-2">
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-[#99462a] hover:bg-[#833a22] text-white text-xs font-semibold shadow-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>Authenticate & Enter Workspace</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onLoginSuccess("guest.developer@enterprise.local", "sk-demo-token");
                    onClose();
                  }}
                  className="w-full py-2 rounded-xl border border-[#e0d6cf] dark:border-[#322938] text-xs font-medium text-[#6b6059] dark:text-[#a89ea8] hover:bg-[#f6efe9] transition-colors"
                >
                  Quick Demo Access (No Password Required)
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
