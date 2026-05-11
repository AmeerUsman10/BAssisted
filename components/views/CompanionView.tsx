import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { startCompanionChat } from '@/src/services/geminiService';
import { ChatMessage } from '@/src/types';
import { Send, User, Bot, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Chat } from '@google/genai';

export const CompanionView = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([{
    role: 'model',
    content: "Dia duit! I am Aisling, your personal companion. Would you like me to read out the headlines from the Irish Independent, help you write a message, or just have a chat?"
  }]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatRef = useRef<Chat | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      chatRef.current = startCompanionChat();
    } catch(err) {
      console.error(err);
      setMessages([{ role: 'model', content: "An error occurred. Please ensure your Gemini API key is configured correctly in the settings."}]);
    }
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || !chatRef.current || isTyping) return;
    
    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    try {
      const result = await chatRef.current.sendMessage({ message: userMsg });
      if (result && result.text) {
        setMessages(prev => [...prev, { role: 'model', content: result.text || "" }]);
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'model', content: "I'm having a little trouble connecting right now. Please try again in a moment." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-[75vh] md:h-[calc(100vh-180px)] bg-white rounded-[2.5rem] shadow-sm border border-slate-200 overflow-hidden">
      <div className="bg-emerald-900 px-8 py-6 flex items-center justify-between border-b border-emerald-800">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center text-emerald-100">
            <Bot className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-serif">Aisling</h2>
            <p className="text-lg font-medium text-emerald-200/80">Your Personal Companion</p>
          </div>
        </div>
      </div>
      
      <ScrollArea className="flex-1 p-6 md:p-8 bg-slate-50 relative">
        <div className="space-y-8 pb-6 max-w-4xl mx-auto">
          {messages.map((message, i) => (
            <div 
              key={i} 
              className={`flex gap-6 p-6 md:p-8 rounded-[2.5rem] shadow-sm ${
                message.role === 'user' 
                  ? 'bg-emerald-700 text-white ml-auto max-w-[85%] rounded-br-none' 
                  : 'bg-white border border-slate-200 text-slate-800 mr-auto max-w-[85%] rounded-bl-none shadow-md'
              }`}
            >
              <div className="mt-1 flex-shrink-0">
                {message.role === 'user' ? (
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <User className="w-7 h-7 text-white" />
                  </div>
                ) : (
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Bot className="w-7 h-7 text-emerald-700" />
                  </div>
                )}
              </div>
              <div className="text-2xl md:text-3xl leading-relaxed prose-xl max-w-none prose-p:leading-relaxed prose-strong:text-inherit prose-a:text-inherit">
                <ReactMarkdown>{message.content}</ReactMarkdown>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex gap-6 p-6 md:p-8 rounded-[2.5rem] bg-white border border-slate-200 text-slate-900 mr-auto max-w-[85%] rounded-bl-none shadow-sm">
               <div className="mt-1 flex-shrink-0">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                  <Bot className="w-7 h-7 text-emerald-700" />
                </div>
              </div>
              <div className="text-2xl flex items-center gap-4 text-slate-500 font-medium tracking-wide">
                <span>Aisling is typing</span>
                <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
              </div>
            </div>
          )}
          <div ref={scrollRef} />
        </div>
      </ScrollArea>

      <div className="p-6 md:p-8 bg-white border-t border-slate-200 flex gap-6 items-center">
        <Input 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSend();
          }}
          placeholder="Ask a question or just say hello..."
          className="text-2xl md:text-3xl py-10 px-10 rounded-[3rem] bg-slate-50 border-2 border-slate-200 hover:border-emerald-300 outline-none focus-visible:ring-emerald-500 shadow-inner block flex-1 h-auto"
        />
        <Button 
          onClick={handleSend} 
          disabled={!input.trim() || isTyping}
          className="h-20 w-20 md:h-24 md:w-24 rounded-[3rem] bg-emerald-600 hover:bg-emerald-700 text-white shadow-xl flex-shrink-0 flex items-center justify-center p-0 transition-transform active:scale-95 disabled:opacity-50"
        >
          <Send className="w-10 h-10 md:w-12 md:h-12 ml-2" />
        </Button>
      </div>
    </div>
  );
}
