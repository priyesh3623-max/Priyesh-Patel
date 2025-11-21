
import React, { useState, useEffect } from 'react';
import { Check, X, Settings, ChevronLeft, ChevronRight, Plus, Trash2 } from 'lucide-react';
import { DailyLog, Habit, ResultType, DailyBriefing } from '../types';
import { format, addDays, subDays, isSameDay, startOfDay } from 'date-fns';
import { DailyBriefingSection } from './DailyBriefing';

interface Props {
  logs: DailyLog[];
  habits: Habit[];
  onUpdateLog: (date: string, habitId: string, result: ResultType) => void;
  onUpdateBriefing: (date: string, field: keyof DailyBriefing, value: any) => void;
  onUpdateHabits: (habits: Habit[]) => void;
}

export const HabitTracker: React.FC<Props> = ({ logs, habits, onUpdateLog, onUpdateBriefing, onUpdateHabits }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isManageMode, setIsManageMode] = useState(false);
  
  // For managing habits
  const [newHabitName, setNewHabitName] = useState('');
  const [newHabitDesc, setNewHabitDesc] = useState('');
  const [newHabitIsNegative, setNewHabitIsNegative] = useState(false);

  const dateKey = format(selectedDate, 'yyyy-MM-dd');
  const currentLog = logs.find(l => l.date === dateKey) || { 
    date: dateKey, 
    results: {} as Record<string, ResultType>,
    briefing: { priorities: ['', '', ''], notes: '' } 
  };
  
  const dailyScore = (Object.values(currentLog.results || {}) as number[]).reduce((acc: number, val: number) => acc + val, 0);
  const briefingData = currentLog.briefing || { priorities: ['', '', ''], notes: '' };

  const getResult = (habitId: string) => {
    return currentLog.results?.[habitId] || ResultType.PENDING;
  };

  // Handlers for Habit Management
  const addHabit = () => {
    if (!newHabitName.trim()) return;
    const newHabit: Habit = {
      id: `h-${Date.now()}`,
      name: newHabitName,
      description: newHabitDesc || 'Protocol',
      isNegativeHabit: newHabitIsNegative
    };
    onUpdateHabits([...habits, newHabit]);
    setNewHabitName('');
    setNewHabitDesc('');
    setNewHabitIsNegative(false);
  };

  const deleteHabit = (id: string) => {
    onUpdateHabits(habits.filter(h => h.id !== id));
  };

  // Generate date strip (Last 3 days, Today, Next 3 days)
  const dateStrip = [];
  for (let i = -3; i <= 3; i++) {
    dateStrip.push(addDays(selectedDate, i));
  }

  return (
    <div className="space-y-8">
      
      {/* Date Navigation Strip */}
      <div className="flex items-center justify-between bg-white border border-slate-200 p-1 overflow-x-auto">
        {dateStrip.map((date, idx) => {
          const isSelected = isSameDay(date, selectedDate);
          const isToday = isSameDay(date, new Date());
          const dKey = format(date, 'yyyy-MM-dd');
          const logForDate = logs.find(l => l.date === dKey);
          const hasData = logForDate && Object.keys(logForDate.results).length > 0;

          return (
             <button
               key={idx}
               onClick={() => setSelectedDate(date)}
               className={`flex-1 min-w-[100px] py-4 flex flex-col items-center justify-center transition-all border-r last:border-r-0 border-slate-100
                 ${isSelected ? 'bg-brand-navy text-white shadow-inner' : 'hover:bg-slate-50 text-slate-400'}
               `}
             >
               <span className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${isSelected ? 'text-brand-gold' : 'text-slate-400'}`}>
                 {isToday ? 'Today' : format(date, 'EEE')}
               </span>
               <span className={`font-serif text-xl ${isSelected ? 'text-white' : 'text-slate-700'}`}>
                 {format(date, 'MMM dd')}
               </span>
               {/* Dot indicator for existing data */}
               <div className={`w-1 h-1 rounded-full mt-2 ${hasData ? (isSelected ? 'bg-white' : 'bg-brand-navy') : 'opacity-0'}`}></div>
             </button>
          );
        })}
      </div>

      {/* New Briefing Section */}
      <DailyBriefingSection 
        briefing={briefingData} 
        onUpdate={(field, value) => onUpdateBriefing(dateKey, field, value)} 
      />

      {/* Habits Grid */}
      <div className="bg-white border border-slate-200 p-8 shadow-sm">
        {/* Header */}
        <div className="flex justify-between items-end mb-8 border-b border-slate-100 pb-6">
          <div>
            <div className="flex items-center gap-4 mb-2">
              <h2 className="font-serif text-3xl text-slate-900">Daily Protocols</h2>
              <button 
                onClick={() => setIsManageMode(!isManageMode)}
                className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-brand-navy transition-colors flex items-center gap-1 border border-slate-200 px-3 py-1"
              >
                <Settings className="w-3 h-3" /> {isManageMode ? 'Done' : 'Manage'}
              </button>
            </div>
            <p className="font-sans text-sm text-slate-500">
              Execution record for <span className="font-semibold text-slate-900">{format(selectedDate, 'EEEE, MMMM do')}</span>
            </p>
          </div>
          
          <div className="text-right">
              <span className="block text-[10px] font-bold uppercase text-slate-400 tracking-widest">Net Efficiency</span>
              <span className={`font-serif text-4xl ${dailyScore > 0 ? 'text-emerald-800' : dailyScore < 0 ? 'text-rose-800' : 'text-slate-300'}`}>
                {dailyScore > 0 ? '+' : ''}{dailyScore}
              </span>
          </div>
        </div>

        {/* MANAGE MODE */}
        {isManageMode ? (
          <div className="animate-in fade-in duration-300">
             <div className="bg-slate-50 p-6 border border-slate-200 mb-6">
               <h4 className="font-bold text-xs uppercase tracking-widest mb-4 text-slate-500">Add New Protocol</h4>
               <div className="flex flex-col md:flex-row gap-4">
                 <input 
                   type="text" 
                   placeholder="Protocol Name" 
                   value={newHabitName}
                   onChange={e => setNewHabitName(e.target.value)}
                   className="flex-1 bg-white border border-slate-300 p-3 text-sm focus:outline-none focus:border-brand-navy transition-colors rounded-none"
                 />
                 <input 
                   type="text" 
                   placeholder="KPI Description" 
                   value={newHabitDesc}
                   onChange={e => setNewHabitDesc(e.target.value)}
                   className="flex-1 bg-white border border-slate-300 p-3 text-sm focus:outline-none focus:border-brand-navy transition-colors rounded-none"
                 />
                 <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer bg-white border border-slate-300 px-4 select-none">
                   <input 
                      type="checkbox" 
                      checked={newHabitIsNegative} 
                      onChange={e => setNewHabitIsNegative(e.target.checked)}
                      className="accent-brand-navy"
                   />
                   Avoidance?
                 </label>
                 <button 
                   onClick={addHabit}
                   className="bg-brand-navy text-white px-6 py-3 text-xs font-bold uppercase tracking-wider hover:bg-slate-800 transition-colors flex items-center gap-2"
                 >
                   <Plus className="w-3 h-3" /> Add
                 </button>
               </div>
             </div>

             <div className="grid grid-cols-1 gap-2">
                {habits.map(habit => (
                  <div key={habit.id} className="flex items-center justify-between p-4 bg-white border border-slate-100 group hover:border-slate-300 transition-all">
                    <div>
                      <div className="font-serif text-lg text-slate-900">
                        {habit.name}
                        {habit.isNegativeHabit && <span className="ml-3 text-[9px] bg-rose-50 text-rose-800 border border-rose-100 px-2 py-1 tracking-widest uppercase">Negative KPI</span>}
                      </div>
                      <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">{habit.description}</div>
                    </div>
                    <button 
                      onClick={() => deleteHabit(habit.id)}
                      className="text-slate-300 hover:text-rose-600 transition-colors p-2"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
             </div>
          </div>
        ) : (
          /* TRACKER GRID - Clean, Sharp Cards */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200 border border-slate-200">
            {habits.map((habit) => {
              const status = getResult(habit.id);
              
              return (
                <div key={habit.id} className="bg-white p-6 hover:bg-slate-50 transition-colors relative group flex flex-col justify-between min-h-[140px]">
                  {/* Status Indicator Bar */}
                  <div className={`absolute left-0 top-0 bottom-0 w-1 transition-all duration-300
                    ${status === ResultType.SUCCESS ? 'bg-brand-navy' : status === ResultType.FAILURE ? 'bg-rose-700' : 'bg-transparent'}
                  `}></div>

                  <div className="mb-4 pl-3">
                    <h4 className="font-serif text-xl text-slate-900 leading-none mb-2">{habit.name}</h4>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{habit.description}</p>
                  </div>

                  <div className="flex gap-3 pl-3">
                    <button
                      onClick={() => onUpdateLog(dateKey, habit.id, ResultType.SUCCESS)}
                      className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-widest border transition-all
                        ${status === ResultType.SUCCESS 
                          ? 'bg-brand-navy text-white border-brand-navy shadow-md' 
                          : 'bg-transparent text-slate-400 border-slate-200 hover:border-slate-800 hover:text-slate-900'}`}
                    >
                      {habit.isNegativeHabit ? 'Avoided' : 'Done'}
                    </button>

                    <button
                      onClick={() => onUpdateLog(dateKey, habit.id, ResultType.FAILURE)}
                      className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-widest border transition-all
                        ${status === ResultType.FAILURE 
                          ? 'bg-rose-800 text-white border-rose-800 shadow-md' 
                          : 'bg-transparent text-slate-400 border-slate-200 hover:border-rose-400 hover:text-rose-600'}`}
                    >
                      {habit.isNegativeHabit ? 'Failed' : 'Missed'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
