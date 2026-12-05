import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  ShieldCheck, 
  RotateCcw, 
  User, 
  Info,
  Lightbulb,
  AlertTriangle
} from 'lucide-react';
import { processCoachQuery } from '../utils/coachEngine.js';
import { SUGGESTION_PROMPTS } from '../data/coachKnowledge.js';

export function AICoach({
  profile,
  coachMessages = [],
  onUpdateCoachMessages,
  historyLogs = []
}) {
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [coachMessages, isTyping]);

  const handleSendMessage = (textToSend = null) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    const userMsg = {
      id: `msg_user_${Date.now()}`,
      sender: 'user',
      text: text.trim(),
      timestamp: Date.now()
    };

    const updatedWithUser = [...coachMessages, userMsg];
    onUpdateCoachMessages(updatedWithUser);
    setInputText('');
    setIsTyping(true);

    // Simulate realistic rule-engine thinking time
    setTimeout(() => {
      const { response, isSafetyAlert } = processCoachQuery(text, profile, historyLogs);
      
      const coachMsg = {
        id: `msg_coach_${Date.now()}`,
        sender: 'coach',
        text: response,
        isSafetyAlert: !!isSafetyAlert,
        timestamp: Date.now()
      };

      onUpdateCoachMessages([...updatedWithUser, coachMsg]);
      setIsTyping(false);
    }, 550);
  };

  const handleClearChat = () => {
    onUpdateCoachMessages([
      {
        id: `msg_init_${Date.now()}`,
        sender: 'coach',
        text: `Namaste ${profile.displayName || 'Friend'}! 🙏 Welcome to AI Coach Demo Mode. Ask me about hostel cooking hacks, Indian budget nutrition, sleep wind-downs, or how your plan adapts to busy days!`,
        timestamp: Date.now()
      }
    ]);
  };

  return (
    <div className="space-y-6 pb-20 md:pb-8 animate-fade-slide-up flex flex-col h-[calc(100vh-140px)] min-h-[580px]">
      {/* Top Banner: AI Coach Demo Mode & Transparency Label */}
      <div className="bg-white rounded-3xl p-5 border border-charcoal-100 shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-3 flex-shrink-0">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-forest-900 text-mint-300">
              AI Coach Demo Mode
            </span>
            <span className="text-xs font-semibold text-charcoal-500">
              Transparent Rule-Based Engine
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-black text-forest-950">
            Wellness Guidance for Indian Realities
          </h2>
          <p className="text-xs text-charcoal-600 mt-0.5">
            Personalized to your {profile.dietaryPreference} diet, {profile.foodBudgetTier} budget tier, and {profile.scheduleType === 'student_hostel' ? 'Student/Hostel' : 'daily'} schedule.
          </p>
        </div>

        <button
          onClick={handleClearChat}
          id="clear-chat-btn"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-charcoal-200 text-charcoal-600 hover:bg-cream-100 text-xs font-semibold self-start sm:self-auto transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Chat</span>
        </button>
      </div>

      {/* Chat Messages Container */}
      <div className="flex-1 bg-white rounded-3xl p-4 sm:p-6 border border-charcoal-100 shadow-soft overflow-y-auto space-y-4">
        {/* Persistent Safety Badge */}
        <div className="p-3 bg-forest-50/60 border border-forest-100 rounded-2xl flex items-start gap-2.5 text-xs text-charcoal-600">
          <ShieldCheck className="w-4 h-4 text-forest-700 flex-shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Honest Engine:</strong> PoshanPath AI operates in deterministic Demo Mode without external paid LLMs or hallucination risks. We never diagnose illnesses or prescribe medication.
          </p>
        </div>

        {/* Message Bubbles */}
        {coachMessages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Avatar */}
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-bold shadow-subtle ${
                isUser 
                  ? 'bg-charcoal-800 text-white' 
                  : 'bg-forest-900 text-mint-400'
              }`}>
                {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              {/* Bubble Content */}
              <div className={`max-w-[85%] sm:max-w-[75%] rounded-3xl p-4 text-xs sm:text-sm leading-relaxed ${
                isUser
                  ? 'bg-forest-900 text-white rounded-tr-none'
                  : msg.isSafetyAlert
                  ? 'bg-coral-50 border border-coral-200 text-coral-950 rounded-tl-none font-medium'
                  : 'bg-cream-100/80 border border-cream-300/60 text-charcoal-800 rounded-tl-none'
              }`}>
                {msg.isSafetyAlert && (
                  <div className="flex items-center gap-1.5 text-coral-600 font-bold mb-1.5 text-xs uppercase tracking-wider">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Clinical Safety Protocol</span>
                  </div>
                )}
                <div className="whitespace-pre-line">
                  {msg.text}
                </div>
              </div>
            </div>
          );
        })}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-forest-900 text-mint-400 flex items-center justify-center text-xs">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-cream-100 p-3 rounded-2xl border border-cream-200 flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-forest-700 animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-2 h-2 rounded-full bg-forest-700 animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-2 h-2 rounded-full bg-forest-700 animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion Prompt Chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none flex-shrink-0">
        <span className="text-[11px] font-bold text-charcoal-400 uppercase tracking-wider whitespace-nowrap pl-1">
          Suggestions:
        </span>
        {SUGGESTION_PROMPTS.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(prompt)}
            id={`coach-chip-${idx}`}
            className="px-3 py-1.5 rounded-full bg-white hover:bg-cream-200 border border-charcoal-200 text-charcoal-700 text-xs font-semibold whitespace-nowrap transition-all shadow-subtle hover:scale-105 active:scale-95"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <form 
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="flex items-center gap-2 bg-white rounded-2xl p-2 border border-charcoal-200 shadow-soft flex-shrink-0"
      >
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          id="coach-chat-input"
          placeholder="Ask about hostel cooking, affordable protein, sleep cues, or busy day adaptation..."
          className="flex-1 text-xs sm:text-sm px-3 py-2 bg-transparent focus:outline-none text-charcoal-900 placeholder:text-charcoal-400"
        />
        <button
          type="submit"
          id="coach-send-btn"
          disabled={!inputText.trim() || isTyping}
          className="p-2.5 rounded-xl bg-forest-900 hover:bg-forest-800 disabled:opacity-40 text-white transition-all shadow-subtle active:scale-95"
        >
          <Send className="w-4 h-4 text-mint-400" />
        </button>
      </form>
    </div>
  );
}
