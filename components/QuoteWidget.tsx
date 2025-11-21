
import React, { useState, useEffect } from 'react';
import { QUOTES } from '../constants';
import { Quote } from 'lucide-react';

export const QuoteWidget: React.FC = () => {
  const [quote, setQuote] = useState(QUOTES[0]);

  useEffect(() => {
    // Pick a random quote on mount
    const randomIndex = Math.floor(Math.random() * QUOTES.length);
    setQuote(QUOTES[randomIndex]);
  }, []);

  return (
    <div className="bg-white border border-slate-200 p-8 shadow-sm relative overflow-hidden group hover:border-brand-gold transition-colors duration-500">
      <div className="absolute top-4 left-6 text-brand-cream opacity-30 group-hover:opacity-40 transition-opacity">
        <Quote size={100} />
      </div>
      <div className="relative z-10 text-center max-w-3xl mx-auto">
        <p className="font-serif text-2xl md:text-3xl italic text-slate-900 leading-relaxed mb-6">
          {quote.text}
        </p>
        <div className="flex items-center justify-center gap-3">
          <div className="h-px w-12 bg-brand-gold opacity-50"></div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">{quote.author}</span>
          <div className="h-px w-12 bg-brand-gold opacity-50"></div>
        </div>
      </div>
    </div>
  );
};
