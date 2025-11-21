
import React from 'react';
import { DailyBriefing } from '../types';
import { PenLine, ListTodo, BrainCircuit } from 'lucide-react';

interface Props {
  briefing: DailyBriefing;
  onUpdate: (field: keyof DailyBriefing, value: any) => void;
}

export const DailyBriefingSection: React.FC<Props> = ({ briefing, onUpdate }) => {
  
  const handlePriorityChange = (index: number, value: string) => {
    const newPriorities = [...(briefing.priorities || ['', '', ''])];
    newPriorities[index] = value;
    onUpdate('priorities', newPriorities);
  };

  const priorities = briefing.priorities && briefing.priorities.length === 3 
    ? briefing.priorities 
    : ['', '', ''];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* The Critical 3 - Priorities */}
      <div className="lg:col-span-2 bg-white border border-slate-200 p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
          <ListTodo className="w-5 h-5 text-brand-navy" />
          <div>
            <h3 className="font-serif text-xl text-slate-900">Daily Strategy</h3>
            <p className="text-[10px] uppercase tracking-widest text-slate-400">The Critical Three</p>
          </div>
        </div>
        
        <div className="space-y-4">
          {priorities.map((p, idx) => (
            <div key={idx} className="flex items-start gap-4 group">
              <div className="font-serif text-2xl text-slate-200 font-bold group-focus-within:text-brand-gold transition-colors">
                0{idx + 1}
              </div>
              <input 
                type="text" 
                value={p}
                onChange={(e) => handlePriorityChange(idx, e.target.value)}
                placeholder={`Strategic Priority #${idx + 1}...`}
                className="w-full bg-transparent border-b border-slate-200 py-2 font-sans text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-brand-navy transition-all"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Brain Dump / Notes */}
      <div className="bg-white border border-slate-200 p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
          <BrainCircuit className="w-5 h-5 text-brand-navy" />
          <div>
            <h3 className="font-serif text-xl text-slate-900">Executive Notes</h3>
            <p className="text-[10px] uppercase tracking-widest text-slate-400">Brain Dump & Logs</p>
          </div>
        </div>
        
        <textarea
          value={briefing.notes || ''}
          onChange={(e) => onUpdate('notes', e.target.value)}
          placeholder="Capture thoughts, blockers, or meeting notes here..."
          className="w-full h-48 resize-none bg-slate-50 p-4 font-mono text-sm text-slate-700 border border-slate-100 focus:outline-none focus:border-brand-navy focus:bg-white transition-all"
        />
      </div>
    </div>
  );
};
