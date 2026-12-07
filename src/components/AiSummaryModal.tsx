import React, { useState, useEffect } from 'react';
import {
  FileText,
  Copy,
  Check,
  Volume2,
  VolumeX,
  X,
  ExternalLink,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  RefreshCw,
  Download,
  Clock,
  Layers
} from 'lucide-react';
import { AiSummaryResult } from '../types';
import { STANDARD_DISCLAIMER } from '../utils/immigrationRulesEngine';

interface AiSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  summaryData: AiSummaryResult | null;
  isLoading: boolean;
  onRegenerate?: () => void;
  targetContextBadge?: string;
  sourceLabel?: string;
  sourceUrl?: string;
}

export const AiSummaryModal: React.FC<AiSummaryModalProps> = ({
  isOpen,
  onClose,
  title = 'Simple Summary',
  subtitle = 'Plain-language breakdown from official government pages',
  summaryData,
  isLoading,
  onRegenerate,
  targetContextBadge,
  sourceLabel,
  sourceUrl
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

  useEffect(() => {
    if (!isOpen && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const badgeText = targetContextBadge || sourceLabel;

  const handleCopy = () => {
    if (!summaryData) return;
    const text = `[Reloka Summary]
Title: ${summaryData.title}
Overview: ${summaryData.executiveSummary}

Key Points:
${summaryData.keyTakeaways.map((k) => `• ${k}`).join('\n')}

Next Steps:
${summaryData.actionableInsights.map((a) => `→ ${a}`).join('\n')}

${summaryData.riskAlerts && summaryData.riskAlerts.length > 0 ? `Things to Watch Out For:\n${summaryData.riskAlerts.map((r) => `! ${r}`).join('\n')}\n` : ''}
${sourceUrl ? `Official website: ${sourceUrl}\n` : ''}
${STANDARD_DISCLAIMER}`;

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
      const speakText = `${summaryData.title}. ${summaryData.executiveSummary}. Key points: ${summaryData.keyTakeaways.join('. ')}. Next steps: ${summaryData.actionableInsights.join('. ')}`;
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
RELOKA SIMPLE IMMIGRATION SUMMARY
=====================================================
Title: ${summaryData.title}
Last checked: ${new Date(summaryData.synthesizedAt).toISOString().split('T')[0]}
${badgeText ? `Topic: ${badgeText}` : ''}
${sourceUrl ? `Official Website: ${sourceUrl}` : ''}

1. OVERVIEW
-----------------------------------------------------
${summaryData.executiveSummary}

2. KEY POINTS
-----------------------------------------------------
${summaryData.keyTakeaways.map((t, idx) => `[${idx + 1}] ${t}`).join('\n')}

3. NEXT STEPS
-----------------------------------------------------
${summaryData.actionableInsights.map((a, idx) => `[Step ${idx + 1}] ${a}`).join('\n')}

${summaryData.riskAlerts && summaryData.riskAlerts.length > 0 ? `4. THINGS TO WATCH OUT FOR
-----------------------------------------------------
${summaryData.riskAlerts.map((r, idx) => `[Note ${idx + 1}] ${r}`).join('\n')}
` : ''}
${summaryData.affectedCategoriesOrVisas && summaryData.affectedCategoriesOrVisas.length > 0 ? `5. ROUTES INCLUDED
-----------------------------------------------------
${summaryData.affectedCategoriesOrVisas.join(', ')}
` : ''}
-----------------------------------------------------
Disclaimer: ${STANDARD_DISCLAIMER}
`;

    const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Reloka-Summary-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-sm">
      <div
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-3xl max-h-[90vh] shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-slate-800 flex items-start justify-between gap-3 bg-slate-50 dark:bg-slate-900">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">{subtitle}</p>
              {badgeText && (
                <span className="inline-block mt-1.5 px-2.5 py-0.5 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-200 text-xs font-bold">
                  {badgeText}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center transition-colors cursor-pointer shrink-0"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1 text-slate-700 dark:text-slate-200">
          {isLoading ? (
            <div className="py-12 flex flex-col items-center justify-center space-y-4 text-center">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <RefreshCw className="w-7 h-7 animate-spin" />
              </div>
              <div className="space-y-1 max-w-sm">
                <p className="text-base font-bold text-slate-900 dark:text-white">
                  Preparing simple summary...
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Putting the main points and next steps into plain words.
                </p>
              </div>
            </div>
          ) : summaryData ? (
            <div className="space-y-5">
              {/* Overview */}
              <div className="bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-2xl p-4 sm:p-5 space-y-2">
                <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  {summaryData.title}
                </h4>
                <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                  {summaryData.executiveSummary}
                </p>
              </div>

              {/* Key Points */}
              {summaryData.keyTakeaways && summaryData.keyTakeaways.length > 0 && (
                <div className="space-y-2.5">
                  <h5 className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-blue-600" />
                    <span>Key Points</span>
                  </h5>
                  <div className="grid grid-cols-1 gap-2.5">
                    {summaryData.keyTakeaways.map((takeaway, idx) => (
                      <div
                        key={idx}
                        className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl p-3.5 flex items-start gap-3 text-base leading-relaxed"
                      >
                        <span className="w-6 h-6 rounded-md bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 font-bold flex items-center justify-center shrink-0 mt-0.5 text-xs">
                          {idx + 1}
                        </span>
                        <span className="text-slate-800 dark:text-slate-200">{takeaway}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Next Steps */}
              {summaryData.actionableInsights && summaryData.actionableInsights.length > 0 && (
                <div className="space-y-2.5">
                  <h5 className="text-sm font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4 text-emerald-600" />
                    <span>What You Can Do Next</span>
                  </h5>
                  <div className="grid grid-cols-1 gap-2.5">
                    {summaryData.actionableInsights.map((action, idx) => (
                      <div
                        key={idx}
                        className="bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-xl p-3.5 flex items-start gap-3 text-base leading-relaxed"
                      >
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span className="text-emerald-950 dark:text-emerald-100 font-medium">
                          {action}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Watch out for */}
              {summaryData.riskAlerts && summaryData.riskAlerts.length > 0 && (
                <div className="space-y-2.5">
                  <h5 className="text-sm font-bold text-rose-700 dark:text-rose-400 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-rose-600" />
                    <span>Things to Watch Out For</span>
                  </h5>
                  <div className="grid grid-cols-1 gap-2">
                    {summaryData.riskAlerts.map((risk, idx) => (
                      <div
                        key={idx}
                        className="bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 rounded-xl p-3.5 flex items-start gap-2.5 text-base text-rose-900 dark:text-rose-100"
                      >
                        <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-1" />
                        <span>{risk}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Routes included */}
              {summaryData.affectedCategoriesOrVisas && summaryData.affectedCategoriesOrVisas.length > 0 && (
                <div>
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase block mb-2">
                    Routes Included:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {summaryData.affectedCategoriesOrVisas.map((v, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-semibold border border-slate-200 dark:border-slate-700"
                      >
                        {v}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Official link if provided */}
              {sourceUrl && (
                <div>
                  <a
                    href={sourceUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold transition-colors"
                  >
                    <span>Open Official Website</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}

              {/* Disclaimer + Timestamp */}
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 space-y-2">
                <p className="text-sm text-amber-950 dark:text-amber-100 leading-relaxed">
                  {STANDARD_DISCLAIMER}
                </p>
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Last checked: {new Date(summaryData.synthesizedAt).toISOString().split('T')[0]}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-12 text-center text-base text-slate-500">
              No summary available right now.
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <div className="p-4 sm:p-5 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {speechSynthesisSupported && (
              <button
                type="button"
                onClick={handleSpeak}
                disabled={isLoading || !summaryData}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl text-sm font-bold flex items-center gap-1.5 transition-colors cursor-pointer border ${
                  isSpeaking
                    ? 'bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-rose-200 border-rose-300'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                } disabled:opacity-50`}
              >
                {isSpeaking ? <VolumeX className="w-4 h-4 text-rose-500" /> : <Volume2 className="w-4 h-4 text-blue-600" />}
                <span>{isSpeaking ? 'Stop Reading' : 'Listen'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleCopy}
              disabled={isLoading || !summaryData}
              className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 text-sm font-bold flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadReport}
              disabled={isLoading || !summaryData}
              className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 text-sm font-bold flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
            >
              <Download className="w-4 h-4 text-blue-600" />
              <span>Save Text</span>
            </button>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {onRegenerate && (
              <button
                type="button"
                onClick={onRegenerate}
                disabled={isLoading}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 text-slate-800 dark:text-slate-200 text-sm font-bold flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
