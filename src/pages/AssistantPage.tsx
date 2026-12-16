import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Send,
  Trash2,
  Languages,
  AlertTriangle,
  CalendarCheck,
  Sparkles,
} from 'lucide-react';
import {
  localSakhiAdapter,
  SakhiLanguage,
  SUGGESTED_QUESTIONS,
} from '../data/sakhiKnowledge';
import { ChatMessage } from '../types';

export const AssistantPage: React.FC = () => {
  const [language, setLanguage] = useState<SakhiLanguage>('en');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'sakhi',
      text: 'Namaste! I am **Hervana Sakhi**, your bilingual women’s health education assistant. Ask me about menstrual hygiene, PCOS awareness, pregnancy care, cramps, anaemia, or sustainable products.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(async () => {
      const res = await localSakhiAdapter.generateResponse(trimmed, language);
      const botMsg: ChatMessage = {
        id: `b-${Date.now()}`,
        sender: 'sakhi',
        text: res.text,
        isEmergency: res.isEmergency,
        showBookingCta: res.showBookingCta,
        sources: res.sources,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 450);
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome-reset',
        sender: 'sakhi',
        text:
          language === 'hi'
            ? 'नमस्ते! मैं **हरवाना सखी** हूँ। आप मुझसे मासिक धर्म स्वच्छता, PCOS, गर्भावस्था देखभाल या एनीमिया के बारे में पूछ सकती हैं।'
            : 'Namaste! I am **Hervana Sakhi**. How can I help with your women’s health education questions today?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCE8D8] px-3 py-1 text-xs font-semibold text-[#285C40]">
            <Sparkles className="h-3.5 w-3.5" /> Local Rule-Based Health Education Engine
          </span>
          <h1 className="font-serif text-3xl font-bold text-[#24352B] mt-2">
            Hervana Sakhi — Women’s Health Assistant
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setLanguage((l) => (l === 'en' ? 'hi' : 'en'))}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#285C40]/30 bg-white px-4 py-2 text-xs font-semibold text-[#285C40] hover:bg-[#DCE8D8]/40"
          >
            <Languages className="h-4 w-4" />
            {language === 'en' ? 'Switch to हिंदी' : 'Switch to English'}
          </button>
          <button
            onClick={clearChat}
            className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-white px-3.5 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50"
          >
            <Trash2 className="h-3.5 w-3.5" /> Clear
          </button>
        </div>
      </div>

      {/* Medical Disclaimer */}
      <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-900 flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
        <p>
          <strong>Medical Disclaimer:</strong> Hervana Sakhi provides general educational
          information only. It does <strong>not</strong> diagnose conditions, prescribe medication,
          or replace qualified medical professionals. For severe bleeding, fainting, severe
          abdominal pain, or emergency pregnancy symptoms, seek urgent hospital care immediately.
        </p>
      </div>

      {/* Chat Container */}
      <div className="rounded-3xl border border-[#A8C3A0]/50 bg-white shadow-sm overflow-hidden flex flex-col h-[520px]">
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#FAF8F2]/50">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm whitespace-pre-line leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#285C40] text-white'
                    : msg.isEmergency
                    ? 'bg-rose-50 border border-rose-300 text-rose-900'
                    : 'bg-white border border-[#A8C3A0]/40 text-[#24352B]'
                }`}
              >
                <p>{msg.text}</p>
                {msg.sources && msg.sources.length > 0 && (
                  <p className="mt-2 text-[11px] text-[#4E6356] border-t border-[#A8C3A0]/20 pt-1.5">
                    <strong>Sources:</strong> {msg.sources.join(' • ')} (Requires clinical review before production use)
                  </p>
                )}
                {msg.showBookingCta && (
                  <Link
                    to="/book-appointment"
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#285C40] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1E4731]"
                  >
                    <CalendarCheck className="h-3.5 w-3.5" /> Book Hospital Consultation
                  </Link>
                )}
                <span className="block mt-1.5 text-[10px] opacity-60">{msg.timestamp}</span>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="text-xs text-[#4E6356] italic px-2">Hervana Sakhi is typing...</div>
          )}
        </div>

        {/* Suggested Questions */}
        <div className="border-t border-[#A8C3A0]/30 bg-white px-4 py-2.5 flex gap-2 overflow-x-auto">
          {SUGGESTED_QUESTIONS[language].map((q) => (
            <button
              key={q}
              onClick={() => sendMessage(q)}
              className="shrink-0 rounded-full border border-[#A8C3A0]/60 bg-[#FAF8F2] px-3 py-1 text-xs text-[#285C40] hover:bg-[#DCE8D8]/60 transition"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="border-t border-[#A8C3A0]/40 bg-white p-3 flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              language === 'hi'
                ? 'अपना स्वास्थ्य प्रश्न लिखें...'
                : 'Ask a women’s health question...'
            }
            className="flex-1 rounded-full border border-[#A8C3A0]/60 bg-[#FAF8F2] px-4 py-2.5 text-sm focus:outline-none focus:border-[#285C40]"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="rounded-full bg-[#285C40] p-3 text-white hover:bg-[#1E4731] transition"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
