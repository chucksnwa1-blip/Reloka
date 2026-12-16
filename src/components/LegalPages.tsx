import React from 'react';
import { Shield, FileText, AlertTriangle, Mail, ArrowLeft } from 'lucide-react';
import { LEGAL_CONTACT_SETTINGS } from '../config/roadmapSettings';

interface LegalPageProps {
  onBack?: () => void;
  onOpenOther?: () => void;
}

const DraftBanner: React.FC = () => (
  <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border-2 border-amber-300 dark:border-amber-700 flex items-start gap-3">
    <AlertTriangle className="w-5 h-5 text-amber-700 dark:text-amber-300 shrink-0 mt-0.5" />
    <div>
      <p className="text-base font-extrabold text-amber-950 dark:text-amber-100">
        {LEGAL_CONTACT_SETTINGS.draftBannerText}
      </p>
      <p className="text-sm text-amber-900 dark:text-amber-200 mt-0.5">
        Last updated: {LEGAL_CONTACT_SETTINGS.lastUpdated}. Contact: {LEGAL_CONTACT_SETTINGS.contactEmail}
      </p>
    </div>
  </div>
);

export const PrivacyPolicyPage: React.FC<LegalPageProps> = ({ onBack, onOpenOther }) => {
  return (
    <div className="max-w-3xl mx-auto py-6 space-y-6">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
      )}

      <DraftBanner />

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 flex items-center justify-center shrink-0">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Privacy Policy (Draft)
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Plain-English summary of what {LEGAL_CONTACT_SETTINGS.operatorName} collects and how you stay in control.
            </p>
          </div>
        </div>

        <section className="space-y-2 text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">1. What information we collect</h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Your account details:</strong> Your name and email address when you sign up or sign in.
            </li>
            <li>
              <strong>Your relocation details:</strong> Information you choose to enter, such as your age, education, work experience, language test scores, savings amount, and countries you are interested in.
            </li>
            <li>
              <strong>Your document checklists and file records:</strong> File names, document types, and checklist notes you add under My Documents.
            </li>
            <li>
              <strong>Your progress and roadmap requests:</strong> Steps you mark done, settlement checklists, and (if you order a personal roadmap PDF) your contact info and bank transfer reference.
            </li>
          </ul>
        </section>

        <section className="space-y-2 text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">2. Where your information is saved</h2>
          <p>
            If you use {LEGAL_CONTACT_SETTINGS.operatorName} without signing in, your details stay only in your own browser on your device. If you create an account and sign in, your profile, documents, and checklists are saved in your private account database so only you can view or edit them.
          </p>
        </section>

        <section className="space-y-2 text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">3. Who can see your personal documents</h2>
          <p>
            <strong>Only you.</strong> We do not sell your personal details, and we do not show your uploaded documents or profile details to other users, schools, employers, or third parties.
          </p>
          <p className="text-sm bg-slate-50 dark:bg-slate-800/80 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700">
            Note: If you use the Question Helper or summary buttons, your question text (avoid typing passport numbers or bank account numbers) is sent to our server to prepare an answer.
          </p>
        </section>

        <section className="space-y-2 text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">4. Your control, download, and delete rights</h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>You can delete any document you added at any time using the Delete button on that item.</li>
            <li>You can download a copy of your account data as a file at any time from your Account &amp; Data menu.</li>
            <li>You can delete your account and all saved data at any time from your Account &amp; Data menu.</li>
          </ul>
        </section>

        <section className="space-y-2 text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">5. How to contact us</h2>
          <p className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-blue-600 shrink-0" />
            <span>
              Email{' '}
              <a
                href={`mailto:${LEGAL_CONTACT_SETTINGS.contactEmail}`}
                className="font-bold text-blue-700 dark:text-blue-400 underline"
              >
                {LEGAL_CONTACT_SETTINGS.contactEmail}
              </a>{' '}
              if you have questions or need help deleting your information.
            </span>
          </p>
        </section>

        {onOpenOther && (
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={onOpenOther}
              className="min-h-[44px] text-sm font-bold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
            >
              Read Terms of Use (Draft)
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export const TermsOfUsePage: React.FC<LegalPageProps> = ({ onBack, onOpenOther }) => {
  return (
    <div className="max-w-3xl mx-auto py-6 space-y-6">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
      )}

      <DraftBanner />

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Terms of Use (Draft)
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Plain-English rules for using {LEGAL_CONTACT_SETTINGS.operatorName}.
            </p>
          </div>
        </div>

        <section className="space-y-2 text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">1. Information only — not legal advice</h2>
          <p>
            {LEGAL_CONTACT_SETTINGS.operatorName} provides general relocation checklists, points estimates, and guides based on public government websites. {LEGAL_CONTACT_SETTINGS.operatorName} is not a law firm, does not give legal advice, and does not decide or guarantee any visa outcome.
          </p>
        </section>

        <section className="space-y-2 text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">2. Always check official government sites</h2>
          <p>
            Visa rules, pass marks, fees, and savings amounts can change without warning. Before you pay any fee or submit any visa form, always confirm the latest rules directly on the official government website linked on each page.
          </p>
        </section>

        <section className="space-y-2 text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">3. Listings, schools, employers, and lawyers</h2>
          <p>
            {LEGAL_CONTACT_SETTINGS.operatorName} does not recommend or vouch for any school, employer, or legal adviser unless clearly marked as verified with an official register link and check date. Any listing marked as an example is for demonstration only.
          </p>
        </section>

        <section className="space-y-2 text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">4. Partner applications</h2>
          <p>
            Schools, employers, and licensed immigration lawyers who submit an application understand that applications are reviewed by {LEGAL_CONTACT_SETTINGS.operatorName} before anything is shown publicly, and false license details will be rejected.
          </p>
        </section>

        <section className="space-y-2 text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">5. Your documents and acceptable use</h2>
          <p>
            Do not upload anything you are not comfortable storing, and only upload genuine records belonging to you. You can delete your files or your entire account at any time.
          </p>
        </section>

        <section className="space-y-2 text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">6. Contact</h2>
          <p>
            Questions about these terms can be sent to{' '}
            <a
              href={`mailto:${LEGAL_CONTACT_SETTINGS.contactEmail}`}
              className="font-bold text-blue-700 dark:text-blue-400 underline"
            >
              {LEGAL_CONTACT_SETTINGS.contactEmail}
            </a>
            .
          </p>
        </section>

        {onOpenOther && (
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={onOpenOther}
              className="min-h-[44px] text-sm font-bold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
            >
              Read Privacy Policy (Draft)
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
