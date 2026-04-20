import React, { useState } from 'react';
import { generateContent } from '../services/geminiService';
import { MarkdownView } from './MarkdownView';
import { Printer, Loader2, Wand2 } from 'lucide-react';

interface FormField {
  id: string;
  label: string;
  type: 'text' | 'textarea' | 'select';
  placeholder?: string;
  options?: { value: string; label: string }[];
  defaultValue?: string;
}

interface ToolLayoutProps {
  title: string;
  description: string;
  systemInstruction?: string;
  fields: FormField[];
  generatePrompt: (data: Record<string, string>) => string;
}

export function ToolLayout({ title, description, systemInstruction, fields, generatePrompt }: ToolLayoutProps) {
  const [formData, setFormData] = useState<Record<string, string>>(() => {
    const defaultData: Record<string, string> = {};
    fields.forEach(f => {
      if (f.defaultValue) defaultData[f.id] = f.defaultValue;
      else if (f.type === 'select' && f.options?.[0]) defaultData[f.id] = f.options[0].value;
      else defaultData[f.id] = '';
    });
    return defaultData;
  });
  
  const [selectedModel, setSelectedModel] = useState<string>('gemini-3.1-pro-preview');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleChange = (id: string, value: string) => {
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const prompt = generatePrompt(formData);
      const output = await generateContent(prompt, systemInstruction, selectedModel);
      setResult(output);
    } catch (err: any) {
      setError(err.message || "An error occurred during generation");
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 max-w-7xl mx-auto w-full">
      {/* Input Section - Hidden when printing */}
      <div className="w-full md:w-1/3 flex flex-col gap-6 no-print">
        <div className="max-w-xl">
          <h2 className="serif text-3xl md:text-4xl mb-2">{title}</h2>
          <p className="opacity-60 text-sm leading-relaxed">{description}</p>
        </div>
        
        <form onSubmit={handleGenerate} className="flex flex-col gap-4 card p-6 bg-transparent">
          <div className="flex flex-col gap-1.5 pb-4 border-b" style={{ borderColor: 'var(--color-border)' }}>
            <label htmlFor="model-select" className="text-[10px] uppercase font-bold tracking-widest opacity-60">
              AI Provider Model
            </label>
            <select
              id="model-select"
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-1 bg-zinc-900 text-[var(--color-text)]"
              style={{ borderColor: 'var(--color-border)', outlineColor: 'var(--color-accent-olive)' }}
            >
              <option value="gemini-3.1-pro-preview">Gemini 3.1 Pro (Complex/Reasoning)</option>
              <option value="gemini-3-flash-preview">Gemini 3 Flash (Fast/General)</option>
              <option value="gemini-3.1-flash-lite-preview">Gemini 3.1 Flash Lite (Fastest)</option>
            </select>
          </div>

          {fields.map((field) => (
            <div key={field.id} className="flex flex-col gap-1.5">
              <label htmlFor={field.id} className="text-[10px] uppercase font-bold tracking-widest opacity-60">
                {field.label}
              </label>
              
              {field.type === 'textarea' ? (
                <textarea
                  id={field.id}
                  value={formData[field.id]}
                  onChange={(e) => handleChange(field.id, e.target.value)}
                  placeholder={field.placeholder}
                  className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-1 bg-zinc-900 text-[var(--color-text)]"
                  style={{ borderColor: 'var(--color-border)', outlineColor: 'var(--color-accent-olive)' }}
                  required
                />
              ) : field.type === 'select' ? (
                <select
                  id={field.id}
                  value={formData[field.id]}
                  onChange={(e) => handleChange(field.id, e.target.value)}
                  className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-1 bg-zinc-900 text-[var(--color-text)]"
                  style={{ borderColor: 'var(--color-border)', outlineColor: 'var(--color-accent-olive)' }}
                  required
                >
                  {field.options?.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  id={field.id}
                  value={formData[field.id]}
                  onChange={(e) => handleChange(field.id, e.target.value)}
                  placeholder={field.placeholder}
                  className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-1 bg-zinc-900 text-[var(--color-text)]"
                  style={{ borderColor: 'var(--color-border)', outlineColor: 'var(--color-accent-olive)' }}
                  required
                />
              )}
            </div>
          ))}
          
          <button
            type="submit"
            disabled={loading}
            className="mt-4 flex items-center justify-center gap-2 w-full rounded-md px-5 py-2.5 text-sm font-bold shadow-sm disabled:opacity-70 transition-opacity hover:opacity-90 text-[var(--color-bg)]"
            style={{ backgroundColor: 'var(--color-accent-olive)' }}
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
            {loading ? 'Generating...' : 'Generate Content'}
          </button>
          
          {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
        </form>
      </div>

      {/* Output Section - Full width when printing */}
      <div className="w-full md:w-2/3 print-container flex flex-col">
        {result ? (
          <div className="card flex flex-col h-full min-h-[500px] overflow-hidden">
            <div className="border-b px-6 py-3 flex justify-between items-center no-print" style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-sidebar)' }}>
              <h3 className="text-[10px] font-bold uppercase tracking-widest opacity-60">Generated Content</h3>
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider transition-opacity hover:opacity-100 opacity-60"
                style={{ color: 'var(--color-accent-olive)' }}
              >
                <Printer className="w-4 h-4" />
                Print / PDF
              </button>
            </div>
            <div className="p-8 overflow-auto print:p-0 print:overflow-visible">
              <MarkdownView content={result} />
            </div>
          </div>
        ) : (
          <div className="card h-full min-h-[500px] flex flex-col items-center justify-center p-8 text-center no-print border-dashed border-2 bg-transparent" style={{ borderColor: 'var(--color-border)' }}>
            <Wand2 className="w-12 h-12 mb-4 opacity-20" />
            <p className="text-lg font-bold opacity-80">Ready to create</p>
            <p className="mt-1 max-w-sm opacity-60 text-sm">Fill out the form and hit generate to create your teaching materials instantly.</p>
          </div>
        )}
      </div>
    </div>
  );
}
