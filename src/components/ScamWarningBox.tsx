import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ScamShieldIllustration } from './RelokaIllustrations';

interface ScamWarningBoxProps {
  compact?: boolean;
  onOpenAvoidScams?: () => void;
}

export const ScamWarningBox: React.FC<ScamWarningBoxProps> = ({
  compact = false,
  onOpenAvoidScams
}) => {
  return (
    <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800 p-4 sm:p-5 space-y-3">
      <div className="flex items-start gap-3.5">
        <ScamShieldIllustration compact={compact} />
        <div className="space-y-1">
          <h4 className="text-base font-extrabold text-amber-950 dark:text-amber-100">
            How to spot a fake agent or fake job offer
          </h4>
          <p className="text-sm text-amber-900 dark:text-amber-200 leading-relaxed">
            Scammers take advantage of people hoping to move abroad. Keep these simple rules in mind before paying anyone:
          </p>
        </div>
      </div>

      <ul className={`grid grid-cols-1 ${compact ? '' : 'sm:grid-cols-2'} gap-2 text-sm text-amber-950 dark:text-amber-100`}>
        <li className="flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
          <span><strong>No one can guarantee a visa.</strong> Only the government decides.</span>
        </li>
        <li className="flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
          <span><strong>Never pay for a job offer.</strong> Real employers do not sell sponsorship letters.</span>
        </li>
        <li className="flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
          <span><strong>Check official lists yourself.</strong> Look up every employer or lawyer on the government register.</span>
        </li>
        <li className="flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
          <span><strong>Never use fake bank statements.</strong> Forged papers can cause a 5 to 10 year visa ban.</span>
        </li>
      </ul>

      {onOpenAvoidScams && (
        <div>
          <button
            type="button"
            onClick={onOpenAvoidScams}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-amber-900 hover:bg-amber-950 text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer transition-colors"
          >
            <span>Read Full Avoid Scams Guide</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
