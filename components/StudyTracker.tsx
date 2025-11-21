import React from 'react';
import { Check, Circle, Clock, Calendar, AlertTriangle } from 'lucide-react';
import { StudyWeek } from '../types';
import { isWithinInterval, parse, isValid, isPast, isSameDay } from 'date-fns';

interface Props {
  schedule: StudyWeek[];
  onToggleModule: (weekId: string, moduleId: string) => void;
}

export const StudyTracker: React.FC<Props> = ({ schedule, onToggleModule }) => {
  // Calculate progress
  const totalModules = schedule.reduce((acc, week) => acc + week.modules.length, 0);
  const completedModules = schedule.reduce((acc, week) => acc + week.modules.filter(m => m.completed).length, 0);
  const progressPercentage = totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;

  const today = new Date();

  const checkIsCurrentWeek = (rangeStr: string): boolean => {
    try {
      const [startStr, endStr] = rangeStr.split(' to ');
      const start = parse(startStr, 'dd-MMM-yyyy', new Date());
      const end = parse(endStr, 'dd-MMM-yyyy', new Date());
      end.setHours(23, 59, 59);
      if (isValid(start) && isValid(end)) {
         return isWithinInterval(today, { start, end });
      }
      return false;
    } catch (e) { return false; }
  };

  const checkIsPastDue = (dateStr: string): boolean => {
    try {
       const date = parse(dateStr, 'MMM dd, yyyy', new Date());
       return isValid(date) && isPast(date) && !isSameDay(date, today);
    } catch(e) { return false; }
  };

  return (
    <div className="space-y-8">
      {/* Header Summary */}
      <div className="bg-brand-navy text-white p-10 border-t-4 border-brand-gold flex flex-col md:flex-row justify-between items-end shadow-lg">
         <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gold mb-3">Education Roadmap</div>
            <h2 className="font-serif text-5xl italic">CFA Level II Syllabus</h2>
            <p className="text-slate-400 mt-4 max-w-xl font-sans font-light text-sm leading-relaxed">
              Strategic execution of the 18-week curriculum. Completion of all modules is mandatory for final review eligibility.
            </p>
         </div>
         <div className="text-right mt-8 md:mt-0">
            <div className="text-6xl font-serif tracking-tighter">{progressPercentage}<span className="text-2xl text-brand-gold">%</span></div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-2">Completion Rate</div>
         </div>
      </div>

      {/* Syllabus List */}
      <div className="border-t border-slate-300 bg-white shadow-sm">
        {schedule.map((week) => {
          const isCurrent = checkIsCurrentWeek(week.dateRange);
          const isUnavailable = week.isUnavailable;
          
          return (
            <div 
              key={week.id} 
              className={`border-b border-slate-200 transition-all
                ${isCurrent ? 'bg-white' : 'bg-[#FDFDFD]'}
                ${isUnavailable ? 'opacity-50 grayscale bg-slate-100' : ''}
              `}
            >
              <div className={`p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 ${isCurrent ? 'border-l-[6px] border-brand-navy pl-5' : 'pl-6'}`}>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`text-[10px] font-bold uppercase tracking-widest ${isCurrent ? 'text-brand-navy' : 'text-slate-500'}`}>
                      {week.weekLabel}
                    </span>
                    {isCurrent && <span className="bg-brand-navy text-white text-[9px] px-2 py-1 uppercase tracking-widest font-bold">Current Week</span>}
                  </div>
                  <div className="text-sm font-mono text-slate-600 flex items-center gap-2">
                     <Calendar className="w-3 h-3 text-brand-gold" /> {week.dateRange}
                  </div>
                </div>

                <div className="flex-1 md:text-right">
                   <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Module Status</span>
                   <div className="font-serif text-xl italic text-slate-800">
                     {week.modules.filter(m => m.completed).length} <span className="text-slate-400 text-base not-italic">/</span> {week.modules.length}
                   </div>
                </div>
              </div>

              {/* Modules Table */}
              {!isUnavailable && (
                <div className="bg-white">
                  {week.modules.map((module, idx) => {
                    const isOverdue = !module.completed && checkIsPastDue(module.dueDate);

                    return (
                      <div 
                        key={module.id}
                        onClick={() => onToggleModule(week.id, module.id)}
                        className={`flex items-center gap-6 p-5 pl-8 border-t border-slate-100 hover:bg-slate-50 cursor-pointer group transition-colors ${idx === 0 ? 'border-t-0' : ''}`}
                      >
                        <div className={`w-6 h-6 flex-shrink-0 flex items-center justify-center border transition-all duration-300
                           ${module.completed ? 'bg-brand-navy border-brand-navy' : 'bg-transparent border-slate-300 group-hover:border-brand-navy'}
                        `}>
                           {module.completed && <Check className="w-3 h-3 text-white" />}
                        </div>

                        <div className="flex-grow">
                           <div className="flex items-center gap-3 mb-1">
                              <span className="text-[10px] font-mono text-slate-400 bg-slate-100 px-2 py-0.5">{module.code}</span>
                              {isOverdue && <span className="text-[9px] font-bold text-rose-600 flex items-center gap-1 uppercase tracking-wider border border-rose-200 px-2 py-0.5"><AlertTriangle className="w-3 h-3"/> Overdue</span>}
                           </div>
                           {/* FONT CHANGE HERE: Switched from font-serif to font-sans and added font-medium */}
                           <div className={`font-sans font-medium text-base leading-relaxed transition-colors ${module.completed ? 'text-slate-400 line-through' : 'text-slate-900 group-hover:text-brand-navy'}`}>
                             {module.title}
                           </div>
                        </div>

                        <div className="text-right min-w-[140px] hidden md:block">
                           <div className={`text-xs font-bold ${isOverdue ? 'text-rose-600' : 'text-slate-500'}`}>{module.dueDate}</div>
                           <div className="text-[10px] text-slate-400 flex items-center justify-end gap-1 mt-1">
                             <Clock className="w-3 h-3" /> {module.timeEstimateMinutes} min
                           </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};