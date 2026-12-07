import React, { useState } from 'react';
import { Mail, MessageSquare, CheckCircle2, AlertTriangle, Send, Flag } from 'lucide-react';
import { STANDARD_DISCLAIMER } from '../utils/immigrationRulesEngine';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<'GENERAL' | 'OUTDATED_RULE' | 'FEEDBACK'>('GENERAL');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'IDLE' | 'SENDING' | 'SENT' | 'ERROR'>('IDLE');
  const [errorText, setErrorText] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !message.trim()) {
      setStatus('ERROR');
      setErrorText('Please enter your email address and a short message.');
      return;
    }

    setStatus('SENDING');
    setErrorText('');

    try {
      if (topic === 'OUTDATED_RULE') {
        await fetch('/api/visa/report-outdated', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            countryCode: 'GENERAL',
            pathwayName: 'User Contact Report',
            note: `${name ? `From ${name} (${email}): ` : `From ${email}: `}${message}`
          })
        });
      }
      setStatus('SENT');
      setMessage('');
    } catch {
      setStatus('ERROR');
      setErrorText('We could not send your message right now. Please email us directly at chucksnwa1@gmail.com.');
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 sm:py-10 space-y-6">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-sm font-bold">
          <MessageSquare className="w-4 h-4" />
          <span>Contact Reloka</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Get in touch or report a changed rule
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Have a question about Reloka or spotted a government fee or rule that changed? Reach out directly and we will check it.
        </p>

        <div className="pt-2">
          <a
            href="mailto:chucksnwa1@gmail.com"
            className="min-h-[44px] inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold text-base transition-colors"
          >
            <Mail className="w-5 h-5 text-emerald-600" />
            <span>chucksnwa1@gmail.com</span>
          </a>
        </div>
      </div>

      {/* Contact / Report Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5"
      >
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Send a message</h2>

        {status === 'SENT' && (
          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-start gap-3 text-emerald-900 dark:text-emerald-100">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="text-base">
              <p className="font-bold">Thank you. We received your message.</p>
              <p className="text-sm mt-1">
                If you need a quick reply, you can also email us at{' '}
                <a href="mailto:chucksnwa1@gmail.com" className="underline font-semibold">
                  chucksnwa1@gmail.com
                </a>.
              </p>
            </div>
          </div>
        )}

        {status === 'ERROR' && (
          <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 flex items-start gap-3 text-rose-900 dark:text-rose-100 text-base">
            <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <span>{errorText}</span>
          </div>
        )}

        <div className="space-y-2">
          <label htmlFor="contact-topic" className="block text-base font-bold text-slate-800 dark:text-slate-200">
            What is this about?
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value as 'GENERAL' | 'OUTDATED_RULE' | 'FEEDBACK')}
            className="w-full min-h-[44px] px-4 py-3 text-base rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="GENERAL">General question about Reloka</option>
            <option value="OUTDATED_RULE">Report an outdated fee or visa rule</option>
            <option value="FEEDBACK">Suggestion or website bug</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="contact-name" className="block text-base font-bold text-slate-800 dark:text-slate-200">
              Your name
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Chidi Okafor"
              className="w-full min-h-[44px] px-4 py-3 text-base rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="contact-email" className="block text-base font-bold text-slate-800 dark:text-slate-200">
              Your email <span className="text-rose-600">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              required
              inputMode="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full min-h-[44px] px-4 py-3 text-base rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-message" className="block text-base font-bold text-slate-800 dark:text-slate-200">
            Message <span className="text-rose-600">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your question or tell us which country rule changed and include the official government link if you have it."
            className="w-full px-4 py-3 text-base rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <button
          type="submit"
          disabled={status === 'SENDING'}
          className="min-h-[48px] w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
        >
          {topic === 'OUTDATED_RULE' ? <Flag className="w-4 h-4" /> : <Send className="w-4 h-4" />}
          <span>{status === 'SENDING' ? 'Sending...' : 'Send Message'}</span>
        </button>
      </form>

      <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-2xl p-5 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <p className="text-base text-amber-950 dark:text-amber-100 leading-relaxed font-medium">
          {STANDARD_DISCLAIMER}
        </p>
      </div>
    </div>
  );
};
