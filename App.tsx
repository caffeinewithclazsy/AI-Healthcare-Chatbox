
import React, { useState, useRef, useEffect } from 'react';
import { Send, AlertCircle, Loader2 } from 'lucide-react';
import { Message } from './types';
import { getHealthcareAdvice } from './services/geminiService';

// Simple formatter to handle common markdown symbols like **bold**
const FormattedMessage: React.FC<{ text: string }> = ({ text }) => {
  // Split by bold markdown **...**
  const parts = text.split(/(\*\*.*?\*\*)/g);

  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          // Remove the ** and wrap in strong tag
          return (
            <strong key={index} className="font-bold">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return part;
      })}
    </>
  );
};

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm your healthcare assistant. Please describe your symptoms and I'll provide general advice.",
      sender: 'ai',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    const aiResponseText = await getHealthcareAdvice(inputValue);

    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      text: aiResponseText,
      sender: 'ai',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, aiMessage]);
    setIsLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center">
      {/* Blue Header Section */}
      <header className="w-full bg-[#2563EB] text-white py-8 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold tracking-tight mb-2">AI-Powered Healthcare Chatbox</h1>
          <p className="text-blue-100 flex items-center gap-2 text-sm md:text-base">
            Get safe, general advice about your symptoms. This is not a substitute for professional medical advice.
          </p>
        </div>
      </header>

      {/* Main Chat Container */}
      <main className="w-full flex-grow flex justify-center p-4 md:p-8 -mt-6">
        <div className="w-full max-w-4xl bg-white rounded-xl shadow-xl overflow-hidden flex flex-col border border-slate-200 min-h-[500px] max-h-[80vh]">
          
          {/* Messages Area */}
          <div 
            ref={scrollRef}
            className="flex-grow overflow-y-auto p-6 space-y-6 bg-white"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] p-4 rounded-2xl shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-br-none'
                      : 'bg-blue-50 text-slate-800 rounded-bl-none border border-blue-100'
                  }`}
                >
                  <p className="text-[15px] leading-relaxed whitespace-pre-wrap">
                    <FormattedMessage text={msg.text} />
                  </p>
                </div>
                <span className="text-[11px] text-slate-400 mt-1 px-1">
                  {msg.timestamp}
                </span>
              </div>
            ))}
            {isLoading && (
              <div className="flex flex-col items-start">
                <div className="bg-blue-50 p-4 rounded-2xl rounded-bl-none border border-blue-100 flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                  <span className="text-sm text-slate-500">Thinking...</span>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-4 md:p-6 border-t border-slate-100 bg-white">
            <div className="relative flex gap-4 items-end bg-white border border-slate-200 rounded-lg p-2 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all">
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Describe your symptoms..."
                className="flex-grow bg-transparent border-none focus:ring-0 resize-none py-2 px-3 min-h-[44px] max-h-32 text-slate-700 text-sm md:text-base"
                rows={1}
              />
              <button
                onClick={handleSend}
                disabled={isLoading || !inputValue.trim()}
                className={`px-4 py-2 rounded-lg flex items-center justify-center transition-colors shadow-sm ${
                  !inputValue.trim() || isLoading
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : 'bg-[#1E293B] hover:bg-slate-900 text-white'
                }`}
              >
                <span className="mr-2 font-medium hidden sm:inline">Send</span>
                <Send className="w-4 h-4" />
              </button>
            </div>
            
            {/* Fine Print Disclaimer */}
            <div className="mt-4 text-center">
              <p className="text-[10px] md:text-[11px] text-slate-500 leading-tight max-w-xl mx-auto">
                Disclaimer: This tool provides general advice only. Always consult a healthcare professional for medical concerns.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Sticky Bottom Alert (Mobile) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 p-2 bg-yellow-50 border-t border-yellow-200 flex items-center justify-center gap-2 text-[10px] text-yellow-800 z-50">
        <AlertCircle size={12} />
        Not a substitute for professional medical advice.
      </div>
    </div>
  );
};

export default App;
