import React, { useState } from 'react';
import {
  FileText,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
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
  searchLabel = 'Results',
  countLabel
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!summaryData) return;
    const text = `[Reloka Summary: ${summaryData.title}]
Overview: ${summaryData.executiveSummary}
Key Points:
${summaryData.keyTakeaways.map((k) => `• ${k}`).join('\n')}
Next Steps:
${summaryData.actionableInsights.map((a) => `→ ${a}`).join('\n')}`;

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
      const speakText = `${summaryData.title}. ${summaryData.executiveSummary}. Key points: ${summaryData.keyTakeaways.join('. ')}. Next steps: ${summaryData.actionableInsights.join('. ')}`;
      const utterance = new SpeechSynthesisUtterance(speakText);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    }
  };

  if (!summaryData && !isLoading) {
    return (
      <div className="bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="text-base font-bold text-slate-900 dark:text-white">
                Quick Plain-Language Summary
              </h4>
              {countLabel && (
                <span className="px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs font-bold">
                  {countLabel}
                </span>
              )}
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
              Turn these {searchLabel.toLowerCase()} into short bullet points and simple next steps.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onGenerate}
          disabled={isLoading}
          className="min-h-[44px] w-full sm:w-auto px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer shrink-0"
        >
          <FileText className="w-4 h-4" />
          <span>Summarize Results</span>
        </button>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-blue-200 dark:border-blue-800 rounded-3xl p-6 shadow-sm flex flex-col items-center justify-center text-center space-y-3">
        <div className="w-11 h-11 rounded-2xl bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-600 dark:text-blue-400">
          <RefreshCw className="w-5 h-5 animate-spin" />
        </div>
        <div>
          <h4 className="text-base font-bold text-slate-900 dark:text-white">
            Summarizing {searchLabel}...
          </h4>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            Pulling out the main rules, amounts, and next steps.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-sm overflow-hidden">
      {/* Header Bar */}
      <div
        onClick={() => setIsExpanded(!isExpanded)}
        className="p-4 sm:p-5 flex items-center justify-between gap-2 cursor-pointer bg-slate-50 dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 select-none"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
            <FileText className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <span className="text-base font-bold text-slate-900 dark:text-white block truncate">
              {summaryData?.title || `Simple Summary (${searchLabel})`}
            </span>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Summary of {countLabel || 'shown updates'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0" onClick={(e) => e.stopPropagation()}>
          {typeof window !== 'undefined' && 'speechSynthesis' in window && (
            <button
              type="button"
              onClick={handleSpeak}
              className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl transition-colors cursor-pointer ${
                isSpeaking
                  ? 'bg-rose-100 text-rose-700'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100'
              }`}
              title={isSpeaking ? 'Stop reading' : 'Listen to summary'}
              aria-label={isSpeaking ? 'Stop reading' : 'Listen to summary'}
            >
              {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
            title="Copy summary"
            aria-label="Copy summary"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
          </button>

          {onOpenModal && (
            <button
              type="button"
              onClick={onOpenModal}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
              title="Open full window"
              aria-label="Open full window"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
            aria-label={isExpanded ? 'Collapse summary' : 'Expand summary'}
          >
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && summaryData && (
        <div className="p-5 sm:p-6 space-y-4 text-sm sm:text-base leading-relaxed">
          <div className="bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-4 border border-slate-100 dark:border-slate-800">
            <p className="text-slate-800 dark:text-slate-200">{summaryData.executiveSummary}</p>
          </div>

          {summaryData.keyTakeaways && summaryData.keyTakeaways.length > 0 && (
            <div className="space-y-2">
              <h5 className="font-bold uppercase tracking-wider text-slate-500 text-xs flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-blue-600" />
                <span>Key Points</span>
              </h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {summaryData.keyTakeaways.map((takeaway, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 flex items-start gap-2.5 text-sm"
                  >
                    <span className="w-5 h-5 rounded-md bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 font-bold flex items-center justify-center shrink-0 mt-0.5 text-xs">
                      {idx + 1}
                    </span>
                    <span className="text-slate-700 dark:text-slate-300">{takeaway}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {summaryData.actionableInsights && summaryData.actionableInsights.length > 0 && (
            <div className="space-y-2">
              <h5 className="font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 text-xs flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-emerald-600" />
                <span>Next Steps</span>
              </h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {summaryData.actionableInsights.map((action, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 flex items-start gap-2 text-sm text-emerald-950 dark:text-emerald-200"
                  >
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span>{action}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 dark:border-slate-800">
            <span className="text-xs text-slate-500">
              Last checked: {new Date(summaryData.synthesizedAt).toISOString().split('T')[0]}
            </span>
            <button
              type="button"
              onClick={onGenerate}
              className="min-h-[44px] px-3 text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Update Summary</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
