import React, { useState, useRef, useEffect } from 'react';
import { generateContent } from '../services/geminiService';
import { MarkdownView } from '../components/MarkdownView';
import { Send, User, Bot, Loader2 } from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export function GeneralChat() {
  const [selectedModel, setSelectedModel] = useState<string>('gemini-3.1-pro-preview');
  const [messages, setMessages] = useState<ChatMessage[]>([{
    id: 'intro',
    role: 'assistant',
    content: "Hello! I'm your Teacher Assistant Pro. Ask me pedagogical questions, ask for curriculum mapping ideas, or request anything else you need help with in your classroom!"
  }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input.trim();
    setInput('');
    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content: userText };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      // Build full conversation history for context
      const conversationHistory = messages.map(m => `${m.role === 'user' ? 'Teacher' : 'Assistant'}: ${m.content}`).join('\n\n');
      const prompt = `Conversation history:\n${conversationHistory}\n\nTeacher: ${userText}\nAssistant:`;
      
      const systemInst = "You are a highly knowledgeable and supportive AI Teaching Assistant. You help teachers with pedagogical theory, curriculum mapping, quick tips, and emotional support. Be concise, practical, and highly accurate.";
      
      const response = await generateContent(prompt, systemInst, selectedModel);
      
      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', content: response }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { id: 'error', role: 'assistant', content: "Sorry, I encountered an error while processing your request." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card flex flex-col h-[calc(100vh-8rem)] max-w-4xl mx-auto w-full overflow-hidden no-print">
      <div className="border-b px-6 py-4 flex justify-between items-start md:items-center flex-col md:flex-row gap-4" style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-sidebar)' }}>
        <div>
          <h2 className="serif text-2xl mb-1">General Teaching Assistant</h2>
          <p className="text-sm opacity-60">Chat freely about teaching strategies, subject knowledge, or get quick ideas.</p>
        </div>
        <select
          value={selectedModel}
          onChange={(e) => setSelectedModel(e.target.value)}
          className="rounded-md border px-3 py-1.5 text-sm focus:outline-none focus:ring-1 bg-white"
          style={{ borderColor: 'var(--color-border)', outlineColor: 'var(--color-accent-olive)' }}
        >
          <option value="gemini-3.1-pro-preview">Gemini 3.1 Pro (Complex/Reasoning)</option>
          <option value="gemini-3-flash-preview">Gemini 3 Flash (Fast/General)</option>
          <option value="gemini-3.1-flash-lite-preview">Gemini 3.1 Flash Lite (Fastest)</option>
        </select>
      </div>
      
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-transparent">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
            <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-1 border ${msg.role === 'user' ? 'text-black border-transparent' : ''}`}
                 style={{ 
                   backgroundColor: msg.role === 'user' ? 'var(--color-accent-olive)' : 'var(--color-sidebar)',
                   borderColor: msg.role !== 'user' ? 'var(--color-border)' : undefined,
                   color: msg.role !== 'user' ? 'var(--color-accent-olive)' : undefined
                 }}>
              {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
            </div>
            <div className={`p-4 rounded-xl border ${msg.role === 'user' ? 'text-black rounded-tr-none border-transparent' : 'rounded-tl-none'}`} 
                 style={{ 
                   backgroundColor: msg.role === 'user' ? 'var(--color-accent-olive)' : 'var(--color-sidebar)',
                   borderColor: msg.role !== 'user' ? 'var(--color-border)' : undefined
                 }}>
              {msg.role === 'user' ? (
                <p className="whitespace-pre-wrap">{msg.content}</p>
              ) : (
                <MarkdownView content={msg.content} />
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-4 max-w-[85%]">
            <div className="flex-shrink-0 w-8 h-8 rounded-full border flex items-center justify-center mt-1" style={{ backgroundColor: 'var(--color-sidebar)', borderColor: 'var(--color-border)', color: 'var(--color-accent-olive)' }}>
              <Bot size={16} />
            </div>
            <div className="p-4 rounded-xl border rounded-tl-none flex items-center gap-2 bg-transparent" style={{ borderColor: 'var(--color-border)' }}>
              <Loader2 className="w-4 h-4 animate-spin opacity-50" />
              <span className="text-sm opacity-60">Thinking...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t bg-transparent relative" style={{ borderColor: 'var(--color-border)' }}>
        <form onSubmit={handleSend} className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question or request an idea..."
            className="w-full pl-4 pr-12 py-3 rounded-full border focus:outline-none focus:ring-1"
            style={{ 
              borderColor: 'var(--color-border)',
              backgroundColor: 'var(--color-sidebar)',
              outlineColor: 'var(--color-accent-olive)',
              color: 'var(--color-text)'
            }}
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="absolute right-2 p-2 rounded-full text-black transition-opacity disabled:opacity-50 hover:opacity-90"
            style={{ backgroundColor: 'var(--color-accent-olive)' }}
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}
