
import React, { useState, useRef, useEffect } from 'react';
import { askClubhouseAttendant } from '../services/geminiService';
import { Message } from '../types';

const ChatAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Welcome to the clubhouse, son. Got a question about the history of the mud or how to prep your baseballs?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const response = await askClubhouseAttendant(input);
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-brand-navy text-brand-cream p-4 rounded-full shadow-2xl hover:bg-brand-leather transition-all flex items-center gap-3 border border-brand-cream/20"
        >
          <span className="uppercase tracking-widest text-[10px] font-bold ml-2">Ask the Ritual Assistant</span>
          <div className="w-10 h-10 bg-brand-mud rounded-full flex items-center justify-center">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
             </svg>
          </div>
        </button>
      )}

      {isOpen && (
        <div className="bg-brand-cream w-80 md:w-96 rounded-lg shadow-2xl border border-brand-mud/20 flex flex-col h-[500px] overflow-hidden">
          <div className="bg-brand-navy p-4 flex justify-between items-center">
            <div>
              <h4 className="text-brand-cream text-lg">Clubhouse Attendant</h4>
              <p className="text-brand-leather text-[10px] uppercase tracking-widest">Est. 1938 Lore Expert</p>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-brand-cream/60 hover:text-brand-cream">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div ref={scrollRef} className="flex-grow p-4 overflow-y-auto space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 text-sm ${
                  m.role === 'user' 
                  ? 'bg-brand-leather text-brand-navy rounded-l-lg rounded-tr-lg' 
                  : 'bg-white text-brand-navy border border-brand-mud/10 rounded-r-lg rounded-tl-lg'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-lg border border-brand-mud/10">
                  <div className="flex space-x-1">
                    <div className="w-1.5 h-1.5 bg-brand-mud rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-brand-mud rounded-full animate-bounce [animation-delay:-.3s]"></div>
                    <div className="w-1.5 h-1.5 bg-brand-mud rounded-full animate-bounce [animation-delay:-.5s]"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-white border-t border-brand-mud/10 flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about the secret recipe..."
              className="flex-grow bg-brand-cream border border-brand-mud/20 px-4 py-2 text-sm focus:outline-none focus:border-brand-leather"
            />
            <button 
              onClick={handleSend}
              className="bg-brand-navy text-brand-cream px-4 py-2 hover:bg-brand-leather transition-colors"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatAssistant;
