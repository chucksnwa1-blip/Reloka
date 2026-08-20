import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Bot, 
  Copy, 
  Check, 
  Share2, 
  Volume2, 
  VolumeX, 
  X, 
  ExternalLink, 
  ShieldAlert, 
  Lightbulb, 
  CheckCircle2, 
  ArrowRight, 
  RefreshCw, 
  Download,
  FileText,
  Clock,
  Layers,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { AiSummaryResult } from '../types';

interface AiSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  summaryData: AiSummaryResult | null;
  isLoading: boolean;
  onRegenerate?: () => void;
  targetContextBadge?: string;
}

export const AiSummaryModal: React.FC<AiSummaryModalProps> = ({
  isOpen,
  onClose,
  title = "AI Executive Summary",
  subtitle = "Generated with Gemini 3.7 Flash intelligence & policy grounding",
  summaryData,
  isLoading,
  onRegenerate,
  targetContextBadge
}) => {
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechSynthesisSupported, setSpeechSynthesisSupported] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setSpeechSynthesisSupported(true);
    }
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Stop speech when modal closes
  useEffect(() => {
    if (!isOpen && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopy = () => {
    if (!summaryData) return;
    const text = `[Reloka AI Executive Summary]
Title: ${summaryData.title}
Executive Summary: ${summaryData.executiveSummary}

Key Takeaways:
${summaryData.keyTakeaways.map(k => `• ${k}`).join('\n')}

Actionable Advice:
${summaryData.actionableInsights.map(a => `→ ${a}`).join('\n')}

${summaryData.riskAlerts && summaryData.riskAlerts.length > 0 ? `Risk Alerts:\n${summaryData.riskAlerts.map(r => `⚠️ ${r}`).join('\n')}` : ''}

Generated: ${new Date(summaryData.synthesizedAt).toLocaleString()}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSpeak = () => {
    if (!speechSynthesisSupported || !summaryData) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      window.speechSynthesis.cancel();
      const speakText = `${summaryData.title}. ${summaryData.executiveSummary}. Key Takeaways: ${summaryData.keyTakeaways.join('. ')}. Actionable Advice: ${summaryData.actionableInsights.join('. ')}`;
      const utterance = new SpeechSynthesisUtterance(speakText);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    }
  };

  const handleDownloadReport = () => {
    if (!summaryData) return;
    const reportText = `=====================================================
RELOKA GLOBAL MOBILITY INTELLIGENCE - AI EXECUTIVE SUMMARY
=====================================================
Title: ${summaryData.title}
Synthesized At: ${new Date(summaryData.synthesizedAt).toISOString()}
Model: ${summaryData.modelUsed || 'Gemini 3.7 Flash'}
${targetContextBadge ? `Context: ${targetContextBadge}` : ''}

1. EXECUTIVE SUMMARY
-----------------------------------------------------
${summaryData.executiveSummary}

2. KEY FINDINGS & STATUTORY METRICS
-----------------------------------------------------
${summaryData.keyTakeaways.map((t, idx) => `[${idx + 1}] ${t}`).join('\n')}

3. CANDIDATE ACTION PLAN
-----------------------------------------------------
${summaryData.actionableInsights.map((a, idx) => `[Step ${idx + 1}] ${a}`).join('\n')}

${summaryData.riskAlerts && summaryData.riskAlerts.length > 0 ? `4. STATUTORY RISK ALERTS & QUOTA RESTRICTIONS
-----------------------------------------------------
${summaryData.riskAlerts.map((r, idx) => `[Alert ${idx + 1}] ${r}`).join('\n')}
` : ''}
${summaryData.affectedCategoriesOrVisas && summaryData.affectedCategoriesOrVisas.length > 0 ? `5. AFFECTED VISA STREAMS
-----------------------------------------------------
${summaryData.affectedCategoriesOrVisas.join(', ')}
` : ''}
-----------------------------------------------------
Legal Disclaimer: Reloka is an AI-powered global mobility intelligence platform, not a law firm. Final visa decisions rest solely with sovereign government authorities.
`;

    const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Reloka-AI-Summary-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-3xl max-h-[90vh] shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-gradient-to-r from-blue-900/5 via-indigo-900/5 to-transparent">
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  {title}
                </h3>
                {targetContextBadge && (
                  <span className="px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 text-[10px] font-extrabold uppercase tracking-wider">
                    {targetContextBadge}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {subtitle}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1 text-slate-700 dark:text-slate-200">
          {isLoading ? (
            <div className="py-16 flex flex-col items-center justify-center space-y-4 text-center">
              <div className="relative">
                <div className="w-16 h-16 rounded-3xl bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <RefreshCw className="w-8 h-8 animate-spin" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                  <Bot className="w-3.5 h-3.5" />
                </div>
              </div>
              <div className="space-y-1 max-w-sm">
                <p className="text-base font-black text-slate-900 dark:text-white">
                  Synthesizing Search Intelligence...
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Running Gemini 3.7 Flash across official gazettes, salary indices, and policy quotas.
                </p>
              </div>
            </div>
          ) : summaryData ? (
            <div className="space-y-6">
              {/* Executive Summary Block */}
              <div className="bg-gradient-to-br from-blue-50/80 to-indigo-50/40 dark:from-blue-950/40 dark:to-indigo-950/20 border border-blue-200/80 dark:border-blue-800/60 rounded-2xl p-4 sm:p-5 relative overflow-hidden">
                <div className="flex items-center space-x-2 text-blue-700 dark:text-blue-400 text-xs font-black uppercase tracking-wider mb-2">
                  <Bot className="w-4 h-4" />
                  <span>Executive Briefing</span>
                </div>
                <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {summaryData.title}
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                  {summaryData.executiveSummary}
                </p>
              </div>

              {/* Key Takeaways & Statutory Figures */}
              {summaryData.keyTakeaways && summaryData.keyTakeaways.length > 0 && (
                <div className="space-y-3">
                  <h5 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center space-x-1.5">
                    <Layers className="w-3.5 h-3.5 text-indigo-500" />
                    <span>Key Findings & Policy Takeaways</span>
                  </h5>
                  <div className="grid grid-cols-1 gap-2.5">
                    {summaryData.keyTakeaways.map((takeaway, idx) => (
                      <div 
                        key={idx}
                        className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 rounded-xl p-3 sm:p-3.5 flex items-start space-x-3 text-xs leading-relaxed"
                      >
                        <span className="w-5 h-5 rounded-md bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 font-bold flex items-center justify-center shrink-0 mt-0.5 text-[10px]">
                          {idx + 1}
                        </span>
                        <span className="text-slate-800 dark:text-slate-200 font-medium">
                          {takeaway}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Actionable Candidate Roadmap */}
              {summaryData.actionableInsights && summaryData.actionableInsights.length > 0 && (
                <div className="space-y-3">
                  <h5 className="text-xs font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400 flex items-center space-x-1.5">
                    <Lightbulb className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Candidate Action Items & Next Steps</span>
                  </h5>
                  <div className="grid grid-cols-1 gap-2.5">
                    {summaryData.actionableInsights.map((action, idx) => (
                      <div 
                        key={idx}
                        className="bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/60 rounded-xl p-3 sm:p-3.5 flex items-start space-x-3 text-xs leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span className="text-emerald-950 dark:text-emerald-200 font-semibold">
                          {action}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Risk Alerts & Quotas */}
              {summaryData.riskAlerts && summaryData.riskAlerts.length > 0 && (
                <div className="space-y-3">
                  <h5 className="text-xs font-black uppercase tracking-wider text-rose-600 dark:text-rose-400 flex items-center space-x-1.5">
                    <ShieldAlert className="w-3.5 h-3.5 text-rose-500" />
                    <span>Statutory Risks & Compliance Watchlist</span>
                  </h5>
                  <div className="grid grid-cols-1 gap-2">
                    {summaryData.riskAlerts.map((risk, idx) => (
                      <div 
                        key={idx}
                        className="bg-rose-50/60 dark:bg-rose-950/30 border border-rose-200/80 dark:border-rose-800/60 rounded-xl p-3 flex items-start space-x-2.5 text-xs text-rose-900 dark:text-rose-200 font-medium"
                      >
                        <span className="text-rose-500 font-bold">⚠️</span>
                        <span>{risk}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Affected Visas Pills */}
              {summaryData.affectedCategoriesOrVisas && summaryData.affectedCategoriesOrVisas.length > 0 && (
                <div className="pt-2">
                  <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-2">
                    Directly Affected Visas & Streams:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {summaryData.affectedCategoriesOrVisas.map((v, idx) => (
                      <span 
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold border border-slate-200 dark:border-slate-700"
                      >
                        {v}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Metadata Footer */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 dark:text-slate-500 gap-2">
                <div className="flex items-center space-x-2">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Synthesized: {new Date(summaryData.synthesizedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  <span>•</span>
                  <span>Engine: {summaryData.modelUsed || 'Gemini 3.7 Flash'}</span>
                </div>
                <div className="text-center sm:text-right italic">
                  Informational summary • Official sovereign rules apply
                </div>
              </div>
            </div>
          ) : (
            <div className="py-12 text-center text-slate-400">
              No summary data available.
            </div>
          )}
        </div>

        {/* Modal Footer Controls */}
        <div className="p-4 sm:p-5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            {speechSynthesisSupported && (
              <button
                onClick={handleSpeak}
                disabled={isLoading || !summaryData}
                className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-colors cursor-pointer border ${
                  isSpeaking 
                    ? 'bg-rose-50 dark:bg-rose-950/80 text-rose-600 dark:text-rose-300 border-rose-300' 
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                } disabled:opacity-50`}
                title={isSpeaking ? "Stop voice narration" : "Read aloud with AI voice narration"}
              >
                {isSpeaking ? <VolumeX className="w-3.5 h-3.5 text-rose-500" /> : <Volume2 className="w-3.5 h-3.5 text-blue-500" />}
                <span>{isSpeaking ? 'Stop Voice' : 'Listen'}</span>
              </button>
            )}

            <button
              onClick={handleCopy}
              disabled={isLoading || !summaryData}
              className="px-3 py-2 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700/80 text-xs font-bold flex items-center space-x-1.5 transition-colors cursor-pointer disabled:opacity-50"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              onClick={handleDownloadReport}
              disabled={isLoading || !summaryData}
              className="px-3 py-2 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700/80 text-xs font-bold flex items-center space-x-1.5 transition-colors cursor-pointer disabled:opacity-50"
            >
              <Download className="w-3.5 h-3.5 text-indigo-500" />
              <span>Export Report</span>
            </button>
          </div>

          <div className="flex items-center space-x-2">
            {onRegenerate && (
              <button
                onClick={onRegenerate}
                disabled={isLoading}
                className="px-3.5 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center space-x-1.5 transition-colors cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                <span>Regenerate</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shadow-sm active:scale-95 transition-all cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
