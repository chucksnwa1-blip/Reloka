import React, { useState } from 'react';
import { 
  Sparkles, 
  Bot, 
  ChevronDown, 
  ChevronUp, 
  Copy, 
  Check, 
  ExternalLink, 
  ShieldAlert, 
  Lightbulb, 
  Layers, 
  Volume2, 
  VolumeX, 
  Maximize2,
  RefreshCw
} from 'lucide-react';
import { AiSummaryResult } from '../types';

interface AiSummaryCardProps {
  summaryData: AiSummaryResult | null;
  isLoading: boolean;
  onGenerate: () => void;
  onOpenModal?: () => void;
  searchLabel?: string;
  countLabel?: string;
  compact?: boolean;
}

export const AiSummaryCard: React.FC<AiSummaryCardProps> = ({
  summaryData,
  isLoading,
  onGenerate,
  onOpenModal,
  searchLabel = "Search Results",
  countLabel,
  compact = false
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!summaryData) return;
    const text = `[Reloka AI Summary: ${summaryData.title}]
Executive Brief: ${summaryData.executiveSummary}
Key Findings:
${summaryData.keyTakeaways.map(k => `• ${k}`).join('\n')}
Candidate Actions:
${summaryData.actionableInsights.map(a => `→ ${a}`).join('\n')}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!summaryData || typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      window.speechSynthesis.cancel();
      const speakText = `${summaryData.title}. ${summaryData.executiveSummary}. Key Takeaways: ${summaryData.keyTakeaways.join('. ')}. Actionable Advice: ${summaryData.actionableInsights.join('. ')}`;
      const utterance = new SpeechSynthesisUtterance(speakText);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    }
  };

  // If no summary generated yet, show the trigger banner
  if (!summaryData && !isLoading) {
    return (
      <div className="bg-gradient-to-r from-blue-900/10 via-indigo-900/10 to-slate-900/5 dark:from-blue-950/40 dark:via-indigo-950/30 dark:to-slate-900/40 border border-blue-200/80 dark:border-blue-800/60 rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 transition-all hover:border-blue-400 dark:hover:border-blue-700 shadow-sm">
        <div className="flex items-center space-x-3.5">
          <div className="w-10 h-10 rounded-2xl bg-blue-600 dark:bg-blue-500 text-white flex items-center justify-center shadow-md shadow-blue-500/20 shrink-0">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h4 className="text-sm font-black text-slate-900 dark:text-white">
                AI Search Digest & Synthesis
              </h4>
              {countLabel && (
                <span className="px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 text-[10px] font-bold">
                  {countLabel}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Instantly synthesize all {searchLabel} with Gemini 3.7 Flash into key findings and strategic actions.
            </p>
          </div>
        </div>

        <button
          onClick={onGenerate}
          disabled={isLoading}
          className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-black flex items-center justify-center space-x-2 shadow-md shadow-blue-600/20 active:scale-95 transition-all cursor-pointer shrink-0"
        >
          <Sparkles className="w-4 h-4" />
          <span>✨ Synthesize All Results</span>
        </button>
      </div>
    );
  }

  // If loading
  if (isLoading) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-blue-200 dark:border-blue-800 rounded-3xl p-6 shadow-sm animate-pulse flex flex-col items-center justify-center text-center space-y-3">
        <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-600 dark:text-blue-400">
          <RefreshCw className="w-5 h-5 animate-spin" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
            Synthesizing {searchLabel}...
          </h4>
          <p className="text-xs text-slate-400 mt-0.5">
            Extracting policy baselines, salary indexes, and actionable insights.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-sm overflow-hidden transition-all">
      {/* Card Header Bar */}
      <div 
        onClick={() => setIsExpanded(!isExpanded)}
        className="p-4 sm:p-5 flex items-center justify-between cursor-pointer bg-gradient-to-r from-blue-50/60 via-indigo-50/40 to-transparent dark:from-blue-950/30 dark:via-indigo-950/20 dark:to-transparent border-b border-slate-100 dark:border-slate-800/80 select-none"
      >
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-black text-slate-900 dark:text-white">
                {summaryData?.title || `AI Search Synthesis (${searchLabel})`}
              </span>
              <span className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-black uppercase tracking-wider">
                Gemini 3.7
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              AI Digest of {countLabel || 'active search results'}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-1.5" onClick={(e) => e.stopPropagation()}>
          {typeof window !== 'undefined' && 'speechSynthesis' in window && (
            <button
              onClick={handleSpeak}
              className={`p-2 rounded-xl text-xs transition-colors cursor-pointer ${
                isSpeaking ? 'bg-rose-100 text-rose-600' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
              title={isSpeaking ? "Stop Voice" : "Listen to Summary"}
            >
              {isSpeaking ? <VolumeX className="w-3.5 h-3.5 text-rose-500" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
          )}

          <button
            onClick={handleCopy}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
            title="Copy summary"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
          </button>

          {onOpenModal && (
            <button
              onClick={onOpenModal}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
              title="Expand Full Modal"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
          >
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && summaryData && (
        <div className="p-5 sm:p-6 space-y-4 text-xs leading-relaxed animate-in fade-in duration-200">
          {/* Executive Summary */}
          <div className="bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-4 border border-slate-100 dark:border-slate-800">
            <p className="text-slate-800 dark:text-slate-200 font-medium">
              {summaryData.executiveSummary}
            </p>
          </div>

          {/* Key Findings Grid */}
          {summaryData.keyTakeaways && summaryData.keyTakeaways.length > 0 && (
            <div className="space-y-2">
              <h5 className="font-extrabold uppercase tracking-wider text-slate-500 text-[10px] flex items-center space-x-1.5">
                <Layers className="w-3 h-3 text-indigo-500" />
                <span>Key Findings & Policy Takeaways</span>
              </h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {summaryData.keyTakeaways.map((takeaway, idx) => (
                  <div 
                    key={idx}
                    className="p-2.5 rounded-xl bg-slate-50/80 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex items-start space-x-2"
                  >
                    <span className="w-4 h-4 rounded-md bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 font-bold flex items-center justify-center shrink-0 mt-0.5 text-[9px]">
                      {idx + 1}
                    </span>
                    <span className="text-slate-700 dark:text-slate-300 font-medium">
                      {takeaway}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Candidate Actions */}
          {summaryData.actionableInsights && summaryData.actionableInsights.length > 0 && (
            <div className="space-y-2">
              <h5 className="font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 text-[10px] flex items-center space-x-1.5">
                <Lightbulb className="w-3 h-3 text-emerald-500" />
                <span>Candidate Action Items</span>
              </h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {summaryData.actionableInsights.map((action, idx) => (
                  <div 
                    key={idx}
                    className="p-2.5 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 flex items-start space-x-2 text-emerald-950 dark:text-emerald-200"
                  >
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span>{action}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Re-synthesize button */}
          <div className="pt-2 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
            <span className="text-[10px] text-slate-400">
              Updated {new Date(summaryData.synthesizedAt).toLocaleTimeString()}
            </span>
            <button
              onClick={onGenerate}
              className="text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center space-x-1 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Re-run AI Synthesis</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
