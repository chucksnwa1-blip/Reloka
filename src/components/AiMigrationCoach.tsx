import React, { useState } from 'react';
import {
  MessageSquare,
  Send,
  User,
  RefreshCw,
  BookOpen,
  ChevronRight,
  AlertTriangle
} from 'lucide-react';
import { ChatMessage, RelocationProfile } from '../types';
import { STANDARD_DISCLAIMER } from '../utils/immigrationRulesEngine';

interface AiMigrationCoachProps {
  userProfile: RelocationProfile;
  onOpenTutorials?: () => void;
}

export const AiMigrationCoach: React.FC<AiMigrationCoachProps> = ({ userProfile, onOpenTutorials }) => {
  const firstName = userProfile.fullName ? userProfile.fullName.split(' ')[0] : 'there';

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg_1',
      sender: 'assistant',
      text: `Hello ${firstName}! Ask me a plain-language question about visa rules, how much money you need to show, document checklists, or common visa interview questions.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedActions: [
        'Practice a Germany Opportunity Card visa interview question',
        'What documents do I need for Canada education checks (WES)?',
        'How does a German blocked account (€13,092 EUR) work?',
        'Compare UK Skilled Worker vs Germany Opportunity Card'
      ]
    }
  ]);

  const [inputPrompt, setInputPrompt] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async (promptText: string) => {
    if (!promptText.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      sender: 'user',
      text: promptText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputPrompt('');
    setLoading(true);

    try {
      const res = await fetch('/api/coach/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: promptText })
      });
      if (!res.ok) throw new Error('Request failed');
      const data = await res.json();

      const assistantMsg: ChatMessage = {
        id: `msg_${Date.now()}_assistant`,
        sender: 'assistant',
        text: data.reply || 'Here is a simple overview based on official government websites.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedActions: data.suggestedActions
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      const errorMsg: ChatMessage = {
        id: `msg_${Date.now()}_err`,
        sender: 'assistant',
        text: 'We could not connect right now. Please check your internet and try again, or open the Step-by-Step Guides section for common answers.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 py-4">
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Ask a Question & Interview Practice
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Get simple answers about visa routes, savings requirements, and embassy interviews.
            </p>
          </div>
        </div>

        {onOpenTutorials && (
          <button
            type="button"
            onClick={onOpenTutorials}
            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer shrink-0"
          >
            <BookOpen className="w-4 h-4" />
            <span>Open Step-by-Step Guides</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Quick Guide Cards */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Popular Step-by-Step Guides
            </h3>
          </div>
          {onOpenTutorials && (
            <button
              type="button"
              onClick={onOpenTutorials}
              className="min-h-[44px] text-sm text-blue-600 dark:text-blue-400 font-bold hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>See All Guides</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              id: 'express-entry-crs',
              title: 'Canada Express Entry: 67 Points & CRS Explained',
              flag: '🇨🇦',
              duration: '12 min read'
            },
            {
              id: 'germany-chancenkarte',
              title: 'Germany Opportunity Card & Blocked Account (€13,092 EUR)',
              flag: '🇩🇪',
              duration: '10 min read'
            },
            {
              id: 'embassy-interview-proof-of-funds',
              title: 'Visa Interview Tips & Bank Savings Rules',
              flag: '🌐',
              duration: '15 min read'
            },
            {
              id: 'work-sponsorship-basics',
              title: 'How Employer Visa Sponsorship Works',
              flag: '💼',
              duration: '8 min read'
            }
          ].map((guide, i) => (
            <button
              type="button"
              key={guide.id}
              onClick={onOpenTutorials}
              className="text-left bg-slate-50 dark:bg-slate-800/80 hover:bg-blue-50 dark:hover:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 transition-colors cursor-pointer flex flex-col justify-between gap-2 min-h-[110px]"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                  <span className="text-blue-700 dark:text-blue-300">Guide {i + 1}</span>
                  <span>
                    {guide.flag} {guide.duration}
                  </span>
                </div>
                <p className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2">
                  {guide.title}
                </p>
              </div>

              <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                Open Guide →
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl h-[520px] flex flex-col overflow-hidden shadow-sm">
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
          {messages.map((msg) => {
            const isAssistant = msg.sender === 'assistant';
            return (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${isAssistant ? '' : 'flex-row-reverse'}`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    isAssistant ? 'bg-blue-600 text-white' : 'bg-emerald-600 text-white'
                  }`}
                >
                  {isAssistant ? <MessageSquare className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </div>

                <div
                  className={`max-w-2xl rounded-2xl p-4 text-base leading-relaxed space-y-2 ${
                    isAssistant
                      ? 'bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                      : 'bg-blue-600 text-white'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                  <div
                    className={`text-xs text-right pt-1 ${
                      isAssistant ? 'text-slate-500 dark:text-slate-400' : 'text-blue-100'
                    }`}
                  >
                    {msg.timestamp}
                  </div>

                  {msg.suggestedActions && (
                    <div className="pt-2.5 border-t border-slate-200 dark:border-slate-700 space-y-2">
                      <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">
                        Try asking:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {msg.suggestedActions.map((action, i) => (
                          <button
                            type="button"
                            key={i}
                            onClick={() => sendMessage(action)}
                            className="min-h-[44px] text-sm bg-white dark:bg-slate-800 hover:bg-blue-50 text-blue-700 dark:text-blue-300 font-semibold border border-slate-200 dark:border-slate-700 px-3.5 py-2 rounded-xl text-left transition-colors cursor-pointer"
                          >
                            {action}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300 text-sm">
              <RefreshCw className="w-4 h-4 animate-spin text-blue-600" />
              <span>Finding the answer for you...</span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800 space-y-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(inputPrompt);
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputPrompt}
              onChange={(e) => setInputPrompt(e.target.value)}
              placeholder="Ask about visa routes, savings, or documents..."
              className="flex-1 min-h-[44px] bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-4 py-2.5 text-base text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <button
              type="submit"
              disabled={loading || !inputPrompt.trim()}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition-colors flex items-center gap-1.5 disabled:opacity-50 cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
              <span>Send</span>
            </button>
          </form>

          <p className="text-xs text-slate-600 dark:text-slate-400 flex items-start gap-2 leading-relaxed">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>{STANDARD_DISCLAIMER}</span>
          </p>
        </div>
      </div>
    </div>
  );
};
