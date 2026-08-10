import React, { useState, useRef, useEffect } from 'react';
import { speechEngine } from '../services/speechSynthesis';
import tutorAvatar from '../assets/images/clinical_ai_tutor_avatar_1786390547696.jpg';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export const AiClinicalTutor: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `Hello! I'm Dr. Clara Vance, your AI Clinical English Tutor. 🩺\nHow can I assist your medical English practice today? You can ask me to explain medical terms (like SOB or Laceration), practice a doctor-patient dialogue, or check your clinical handoff notes.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [speakingIdx, setSpeakingIdx] = useState<number | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const unsubscribe = speechEngine.subscribe((speaking) => {
      if (!speaking) {
        setSpeakingIdx(null);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const newMessages: Message[] = [...messages, { role: 'user', content: query }];
    setMessages(newMessages);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      });

      if (!res.ok) {
        throw new Error('Failed to get response from AI Tutor.');
      }

      const data = await res.json();
      setMessages([...newMessages, { role: 'assistant', content: data.reply }]);
    } catch (err: any) {
      setMessages([
        ...newMessages,
        {
          role: 'assistant',
          content: '⚠️ I encountered an error connecting to the clinical tutor server. Please ensure GEMINI_API_KEY is configured or try again.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSpeakMessage = (index: number, text: string) => {
    if (speakingIdx === index) {
      speechEngine.stop();
      setSpeakingIdx(null);
      return;
    }

    setSpeakingIdx(index);
    speechEngine.speakText(text, 'female', () => setSpeakingIdx(null));
  };

  const presetPrompts = [
    'Practice Doctor-Patient Consultation (Rash & Dermatology)',
    'Explain the difference between Laceration and Contusion',
    'How do I perform a Nurse SBAR handoff in English?',
    'Quiz me on Medical Abbreviations (BP, HR, HTN, SOB)',
  ];

  return (
    <section className="py-8 px-4 md:px-8 bg-[#264653] text-white min-h-[80vh] rounded-3xl shadow-xl my-6">
      <div className="max-w-4xl mx-auto flex flex-col h-[75vh]">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/20">
          <div className="flex items-center space-x-3">
            <img
              src={tutorAvatar}
              alt="Dr. Clara Vance"
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-full object-cover border-2 border-[#e76f51] shadow-md shrink-0"
            />
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-[#f4f1de] font-serif">
                AI Clinical English Tutor
              </h2>
              <p className="text-xs text-gray-300">
                Dr. Clara Vance • Powered by Gemini 2.5 Flash • Medical Roleplay & Feedback
              </p>
            </div>
          </div>

          <button
            onClick={() =>
              setMessages([
                {
                  role: 'assistant',
                  content: "Conversation cleared. What medical English topic would you like to practice?",
                },
              ])
            }
            className="text-xs bg-white/10 hover:bg-white/20 text-gray-300 px-3 py-1.5 rounded-lg transition"
          >
            Clear Chat
          </button>
        </div>

        {/* Preset Chips */}
        <div className="flex flex-wrap gap-2 my-3">
          {presetPrompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => handleSend(prompt)}
              className="text-xs bg-white/10 hover:bg-[#e76f51] hover:text-white text-gray-200 px-3 py-1.5 rounded-full transition text-left truncate max-w-xs border border-white/10"
            >
              ✨ {prompt}
            </button>
          ))}
        </div>

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto space-y-4 p-4 bg-white/5 rounded-2xl border border-white/10 my-2">
          {messages.map((m, idx) => {
            const isUser = m.role === 'user';
            return (
              <div
                key={idx}
                className={`flex items-start space-x-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <img
                    src={tutorAvatar}
                    alt="Dr. Clara Vance"
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-full object-cover border border-[#e76f51] shrink-0 mt-1 shadow-xs"
                  />
                )}

                <div
                  className={`max-w-[82%] p-4 rounded-2xl text-sm leading-relaxed ${
                    isUser
                      ? 'bg-[#e76f51] text-white rounded-tr-none shadow-sm'
                      : 'bg-white text-gray-900 rounded-tl-none shadow-sm'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{m.content}</p>

                  {!isUser && (
                    <div className="mt-2 pt-2 border-t border-gray-100 flex justify-end">
                      <button
                        onClick={() => handleSpeakMessage(idx, m.content)}
                        className={`text-xs px-2.5 py-1 rounded-md transition flex items-center space-x-1 ${
                          speakingIdx === idx
                            ? 'bg-[#e76f51] text-white animate-pulse'
                            : 'bg-gray-100 text-[#264653] hover:bg-gray-200'
                        }`}
                      >
                        <span>🔊</span>
                        <span>{speakingIdx === idx ? 'Stop Voice' : 'Listen'}</span>
                      </button>
                    </div>
                  )}
                </div>

                {isUser && (
                  <div className="w-8 h-8 rounded-full bg-[#e9c46a] flex items-center justify-center text-xs font-bold text-[#264653] shrink-0 mt-1">
                    You
                  </div>
                )}
              </div>
            );
          })}

          {loading && (
            <div className="flex items-center space-x-2 text-gray-300 text-xs py-2">
              <div className="w-2 h-2 rounded-full bg-[#e76f51] animate-ping" />
              <span>Dr. Vance is analyzing clinical response...</span>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex space-x-2 pt-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your medical question or clinical dialogue response..."
            className="flex-1 px-4 py-3 bg-white text-gray-900 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-[#e76f51] text-sm font-medium"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="bg-[#e76f51] text-white px-5 py-3 rounded-xl font-bold text-sm hover:bg-[#d65a3e] disabled:opacity-50 transition shadow-sm"
          >
            Send
          </button>
        </form>
      </div>
    </section>
  );
};
