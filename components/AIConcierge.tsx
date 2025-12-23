import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles } from 'lucide-react';
import { ChatMessage } from '../types';
import { sendMessageToGemini } from '../services/geminiService';

export const AIConcierge: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Welcome to Lumière. I am your dedicated client advisor. How may I assist you with your selection today?",
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputText.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: inputText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      const responseText = await sendMessageToGemini(userMessage.text);
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error("Chat Error", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Trigger Button - Deep Rose */}
      <button 
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-8 right-8 z-40 bg-[#881337] text-[#FFF0F5] p-4 shadow-lg hover:bg-[#9F1239] transition-all duration-300 transform rounded-none ${isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      >
        <Sparkles className="h-5 w-5" strokeWidth={1} />
      </button>

      {/* Chat Window */}
      <div className={`fixed bottom-8 right-4 md:right-8 w-[90vw] md:w-[380px] h-[550px] bg-[#FFF0F5] border border-[#FECDD3] shadow-2xl z-50 flex flex-col transition-all duration-500 ease-elegant transform origin-bottom-right ${isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'}`}>
        
        {/* Header */}
        <div className="bg-[#FFF5F7] p-5 flex justify-between items-center border-b border-[#FECDD3]">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 flex items-center justify-center text-[#881337] border border-[#881337]/20 rounded-full bg-white">
              <Sparkles className="h-3 w-3" />
            </div>
            <div>
              <h3 className="font-serif font-medium text-lg text-[#881337]">Concierge</h3>
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#9F1239]">Lumière Advisor</p>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-[#9F1239] hover:text-[#881337] transition-colors">
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] px-5 py-4 text-xs leading-relaxed tracking-wide ${
                msg.role === 'user' 
                  ? 'bg-[#881337] text-[#FFF0F5]' 
                  : 'bg-[#FFF0F5] text-[#881337]'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-[#FFF0F5] px-5 py-4">
                <div className="flex space-x-1">
                  <div className="w-1 h-1 bg-[#881337] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-1 h-1 bg-[#881337] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-1 h-1 bg-[#881337] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="p-4 bg-white border-t border-[#FECDD3]">
          <div className="flex items-center space-x-2 bg-[#FFF0F5] px-4 py-3 transition-all border border-transparent focus-within:border-[#881337]">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 bg-transparent border-none focus:ring-0 text-xs text-[#881337] placeholder-[#9F1239]/50 font-medium tracking-wide"
            />
            <button 
              type="submit" 
              disabled={!inputText.trim() || isLoading}
              className="text-[#881337] hover:text-[#BE123C] disabled:opacity-50 transition-colors"
            >
              <Send className="h-3 w-3" />
            </button>
          </div>
        </form>
      </div>
    </>
  );
};