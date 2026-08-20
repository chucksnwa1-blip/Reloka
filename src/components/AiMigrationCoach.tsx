import React, { useState } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  User, 
  ShieldAlert, 
  RefreshCw, 
  CheckCircle2, 
  HelpCircle,
  Tv,
  ChevronRight,
  Play
} from 'lucide-react';
import { ChatMessage, RelocationProfile } from '../types';

interface AiMigrationCoachProps {
  userProfile: RelocationProfile;
  onOpenTutorials?: () => void;
}

export const AiMigrationCoach: React.FC<AiMigrationCoachProps> = ({ userProfile, onOpenTutorials }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg_1',
      sender: 'assistant',
      text: `Hello ${userProfile.fullName}! I am your Reloka AI Migration Coach. I can analyze visa streams, help you prepare for embassy interviews (Germany, Canada, UK, EU), review proof of funds requirements, or break down point cutoffs. How can I assist your migration journey today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedActions: [
        "Simulate a Germany Opportunity Card embassy interview question",
        "What documents are needed for Canada WES ECA credential evaluation?",
        "How do I open a Blocked Account (Sperrkonto) for Germany?",
        "Compare UK Skilled Worker vs Germany EU Blue Card"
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

    setMessages(prev => [...prev, userMsg]);
    setInputPrompt('');
    setLoading(true);

    try {
      const res = await fetch('/api/coach/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: promptText })
      });
      const data = await res.json();

      const assistantMsg: ChatMessage = {
        id: `msg_${Date.now()}_assistant`,
        sender: 'assistant',
        text: data.reply || "I've analyzed your immigration question.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedActions: data.suggestedActions
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      console.error('Chat error:', err);
      const errorMsg: ChatMessage = {
        id: `msg_${Date.now()}_err`,
        sender: 'assistant',
        text: "I am temporarily offline. However, please ensure your educational credentials are submitted for WES/ZAB evaluation early.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 py-6">
      {/* Banner */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-sm shrink-0">
            <Bot className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Reloka AI Migration Coach & Interview Prep</h2>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                Gemini 3.6 Flash
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Conversational AI policy advisor & embassy interview simulator</p>
          </div>
        </div>

        {onOpenTutorials && (
          <button
            onClick={onOpenTutorials}
            className="px-4 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold uppercase tracking-wider transition-all flex items-center space-x-2 shadow-sm cursor-pointer shrink-0"
          >
            <Tv className="w-4 h-4" />
            <span>Open Video Tutorial Academy</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* 4 Interactive Tutorial Cards Section Next to Coach */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Tv className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Featured Step-by-Step Migration Video Tutorials (4 Active)
            </h3>
          </div>
          {onOpenTutorials && (
            <button
              onClick={onOpenTutorials}
              className="text-xs text-blue-600 dark:text-blue-400 font-bold hover:underline flex items-center space-x-1 cursor-pointer"
            >
              <span>View All Interactive Video Modules</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              id: 'express-entry-crs',
              title: 'Express Entry & CRS Score Blueprint',
              flag: '🇨🇦',
              category: 'Canada CRS Points',
              duration: '12 min'
            },
            {
              id: 'germany-chancenkarte',
              title: 'Chancenkarte & Blocked Account (€11,904)',
              flag: '🇩🇪',
              category: 'Germany 6-Point',
              duration: '10 min'
            },
            {
              id: 'embassy-interview-proof-of-funds',
              title: 'Embassy Consular Interview & Proof-of-Funds',
              flag: '🌐',
              category: 'Interview Prep',
              duration: '15 min'
            },
            {
              id: 'escrow-legal-sponsorship',
              title: 'Escrow Legal Counsel & Visa Sponsoring Jobs',
              flag: '🛡️',
              category: 'Escrow & EOR',
              duration: '8 min'
            }
          ].map((tut, i) => (
            <div
              key={tut.id}
              onClick={onOpenTutorials}
              className="bg-slate-50 dark:bg-slate-800/80 hover:bg-blue-50/80 dark:hover:bg-slate-800 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700/80 hover:border-blue-300 dark:hover:border-blue-600 transition-all cursor-pointer flex flex-col justify-between space-y-2 group"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[10px] font-bold text-slate-400">
                  <span className="text-blue-700 dark:text-blue-300 font-mono">Tutorial #{i + 1}</span>
                  <span>{tut.flag} {tut.duration}</span>
                </div>
                <p className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors line-clamp-2">
                  {tut.title}
                </p>
              </div>

              <div className="flex items-center space-x-1 text-[10px] font-extrabold text-blue-600 dark:text-blue-400 pt-1">
                <Play className="w-3 h-3 fill-current" />
                <span>Watch & Take Quiz</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl h-[520px] flex flex-col overflow-hidden shadow-sm">
        {/* Messages Container */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.map((msg) => {
            const isAssistant = msg.sender === 'assistant';
            return (
              <div
                key={msg.id}
                className={`flex items-start space-x-3 ${isAssistant ? '' : 'flex-row-reverse space-x-reverse'}`}
              >
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                  isAssistant
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-emerald-600 text-white'
                }`}>
                  {isAssistant ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </div>

                <div className={`max-w-2xl rounded-2xl p-4 text-xs sm:text-sm leading-relaxed space-y-2 ${
                  isAssistant
                    ? 'bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-medium'
                    : 'bg-blue-600 text-white font-medium'
                }`}>
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                  <div className={`text-[10px] font-mono text-right pt-1 ${
                    isAssistant ? 'text-slate-400 dark:text-slate-500' : 'text-blue-100'
                  }`}>
                    {msg.timestamp}
                  </div>

                  {/* Suggested Chips */}
                  {msg.suggestedActions && (
                    <div className="pt-2.5 border-t border-slate-200 dark:border-slate-700 space-y-1.5">
                      <p className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Suggested Questions:</p>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.suggestedActions.map((action, i) => (
                          <button
                            key={i}
                            onClick={() => sendMessage(action)}
                            className="text-[11px] bg-white dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700 text-blue-700 dark:text-blue-300 font-bold border border-slate-200 dark:border-slate-700 px-3 py-1 rounded-xl text-left transition-all shadow-2xs cursor-pointer"
                          >
                            • {action}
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
            <div className="flex items-center space-x-3 text-slate-500 dark:text-slate-400 text-xs italic font-medium">
              <RefreshCw className="w-4 h-4 animate-spin text-blue-600 dark:text-blue-400" />
              <span>Reloka AI Coach is formulating policy advice...</span>
            </div>
          )}
        </div>

        {/* Chat Input Bar */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(inputPrompt);
            }}
            className="flex items-center space-x-2"
          >
            <input
              type="text"
              value={inputPrompt}
              onChange={(e) => setInputPrompt(e.target.value)}
              placeholder="Ask about visa streams, embassy interview prep, ECA requirements..."
              className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 font-medium transition-colors shadow-2xs"
            />
            <button
              type="submit"
              disabled={loading || !inputPrompt.trim()}
              className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-extrabold text-xs uppercase tracking-wider transition-all flex items-center space-x-1.5 shadow-sm disabled:opacity-50 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>

          <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium text-center mt-2">
            Reloka is an informational platform, not a law firm. Final visa decisions rest solely with sovereign government authorities.
          </p>
        </div>
      </div>
    </div>
  );
};
