import React, { useState, useEffect, useRef } from 'react';
import { LayoutGrid, BookOpen, Target, Newspaper, Database, Upload, Download, Trash2 } from 'lucide-react';
import { HabitTracker } from './components/HabitTracker';
import { ConsistencyChart } from './components/ConsistencyChart';
import { StudyTracker } from './components/StudyTracker';
import { QuoteWidget } from './components/QuoteWidget';
import { NewsReader } from './components/NewsReader';
import { DailyLog, ResultType, StudyWeek, Habit, DailyBriefing } from './types';
import { INITIAL_CFA_SCHEDULE, DEFAULT_HABITS } from './constants';
import { format } from 'date-fns';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'study' | 'news' | 'settings'>('dashboard');
  
  // State
  const [logs, setLogs] = useState<DailyLog[]>([]);
  const [studySchedule, setStudySchedule] = useState<StudyWeek[]>(INITIAL_CFA_SCHEDULE);
  const [habits, setHabits] = useState<Habit[]>(DEFAULT_HABITS);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load Data
  useEffect(() => {
    const savedData = localStorage.getItem('consistencyOS_v3'); // Version bump
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        if (parsed.logs) setLogs(parsed.logs);
        if (parsed.studyPlan) {
           const mergedPlan = INITIAL_CFA_SCHEDULE.map(week => {
             const savedWeek = parsed.studyPlan.find((sw: StudyWeek) => sw.id === week.id);
             if (!savedWeek) return week;
             return {
               ...week,
               modules: week.modules.map(mod => {
                 const savedMod = savedWeek.modules.find((sm: any) => sm.id === mod.id);
                 return savedMod ? { ...mod, completed: savedMod.completed } : mod;
               })
             };
           });
           setStudySchedule(mergedPlan);
        }
        if (parsed.habits) setHabits(parsed.habits);
      } catch (e) { console.error(e); }
    }
  }, []);

  // Save Data
  useEffect(() => {
    const dataToSave = { logs, studyPlan: studySchedule, habits };
    localStorage.setItem('consistencyOS_v3', JSON.stringify(dataToSave));
  }, [logs, studySchedule, habits]);

  const handleUpdateLog = (date: string, habitId: string, result: ResultType) => {
    setLogs(prev => {
      const existingLogIndex = prev.findIndex(l => l.date === date);
      const newLogs = [...prev];
      if (existingLogIndex >= 0) {
        newLogs[existingLogIndex] = {
          ...newLogs[existingLogIndex],
          results: { ...newLogs[existingLogIndex].results, [habitId]: result }
        };
      } else {
        newLogs.push({ date, results: { [habitId]: result } });
      }
      return newLogs;
    });
  };

  const handleUpdateBriefing = (date: string, field: keyof DailyBriefing, value: any) => {
    setLogs(prev => {
      const existingLogIndex = prev.findIndex(l => l.date === date);
      const newLogs = [...prev];
      if (existingLogIndex >= 0) {
        const oldBriefing = newLogs[existingLogIndex].briefing || { priorities: [], notes: '' };
        newLogs[existingLogIndex] = {
          ...newLogs[existingLogIndex],
          briefing: { ...oldBriefing, [field]: value }
        };
      } else {
        const newBriefing = { priorities: [], notes: '' };
        // @ts-ignore
        newBriefing[field] = value;
        newLogs.push({ date, results: {}, briefing: newBriefing as DailyBriefing });
      }
      return newLogs;
    });
  };

  const handleToggleModule = (weekId: string, moduleId: string) => {
    setStudySchedule(prev => prev.map(week => {
      if (week.id !== weekId) return week;
      return {
        ...week,
        modules: week.modules.map(m => {
          if (m.id !== moduleId) return m;
          return { ...m, completed: !m.completed };
        })
      };
    }));
  };

  // --- DATA MANAGEMENT ---
  const exportData = () => {
    const data = {
      logs,
      studyPlan: studySchedule,
      habits,
      exportDate: new Date().toISOString(),
      version: 'v3'
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `consistency_os_backup_${format(new Date(), 'yyyy-MM-dd')}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const importData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const parsed = JSON.parse(content);
        
        if (confirm('This will overwrite your current data. Are you sure?')) {
          if (parsed.logs) setLogs(parsed.logs);
          if (parsed.studyPlan) setStudySchedule(parsed.studyPlan);
          if (parsed.habits) setHabits(parsed.habits);
          alert('Data restored successfully.');
        }
      } catch (err) {
        alert('Failed to load file. Invalid JSON.');
      }
    };
    reader.readAsText(file);
    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const clearData = () => {
    if (confirm('DANGER: This will wipe all your data permanently. Are you sure?')) {
      localStorage.removeItem('consistencyOS_v3');
      setLogs([]);
      setStudySchedule(INITIAL_CFA_SCHEDULE);
      setHabits(DEFAULT_HABITS);
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row font-sans text-brand-black bg-[#F5F5F4]">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-72 bg-[#111111] text-[#E5E5E5] flex flex-col sticky top-0 h-auto md:h-screen z-50 border-r border-gray-800 shadow-2xl">
        <div className="p-10 border-b border-gray-800">
          <h1 className="font-serif text-2xl tracking-wide italic">Consistency OS</h1>
          <p className="text-[9px] uppercase tracking-[0.3em] text-brand-gold mt-3">Executive Dashboard</p>
        </div>

        <nav className="flex-1 py-8 space-y-1">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-4 px-10 py-5 text-[11px] font-bold uppercase tracking-widest transition-all
              ${activeTab === 'dashboard' 
                ? 'bg-[#F5F5F4] text-black border-l-4 border-brand-gold' 
                : 'text-gray-500 hover:text-white hover:bg-gray-900'}`}
          >
            <LayoutGrid size={16} /> Overview
          </button>

          <button 
            onClick={() => setActiveTab('study')}
            className={`w-full flex items-center gap-4 px-10 py-5 text-[11px] font-bold uppercase tracking-widest transition-all
              ${activeTab === 'study' 
                ? 'bg-[#F5F5F4] text-black border-l-4 border-brand-gold' 
                : 'text-gray-500 hover:text-white hover:bg-gray-900'}`}
          >
            <BookOpen size={16} /> CFA Roadmap
          </button>

          <button 
            onClick={() => setActiveTab('news')}
            className={`w-full flex items-center gap-4 px-10 py-5 text-[11px] font-bold uppercase tracking-widest transition-all
              ${activeTab === 'news' 
                ? 'bg-[#F5F5F4] text-black border-l-4 border-brand-gold' 
                : 'text-gray-500 hover:text-white hover:bg-gray-900'}`}
          >
            <Newspaper size={16} /> Market News
          </button>

          <button 
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center gap-4 px-10 py-5 text-[11px] font-bold uppercase tracking-widest transition-all
              ${activeTab === 'settings' 
                ? 'bg-[#F5F5F4] text-black border-l-4 border-brand-gold' 
                : 'text-gray-500 hover:text-white hover:bg-gray-900'}`}
          >
            <Database size={16} /> Data & Backup
          </button>
        </nav>

        <div className="p-10 border-t border-gray-800">
          <div className="flex items-center gap-3 text-gray-500 mb-2">
             <Target size={14} />
             <span className="text-[10px] uppercase tracking-widest">System Date</span>
          </div>
          <div className="font-serif text-2xl italic text-white">
            {format(new Date(), 'MMM dd, yyyy')}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto bg-[#F5F5F4]">
        <div className="max-w-6xl mx-auto p-6 md:p-16 space-y-16">
          
          {/* Top Bar */}
          <div className="flex flex-col md:flex-row justify-between items-end border-b border-black pb-8">
            <div>
              <h2 className="font-serif text-5xl md:text-6xl text-black mb-4">
                {activeTab === 'dashboard' ? 'Executive Summary' : 
                 activeTab === 'study' ? 'Study Syllabus' : 
                 activeTab === 'news' ? 'Market News' : 'Data Management'}
              </h2>
              <p className="font-sans text-sm text-gray-600 max-w-lg leading-relaxed">
                {activeTab === 'dashboard' 
                  ? 'Review daily KPIs and consistency metrics. Optimization of routine is key to long-term compounding.' 
                  : activeTab === 'study'
                  ? 'Track curriculum progress. Ensure all modules are completed prior to the final review phase.'
                  : activeTab === 'news'
                  ? 'Live feed from Business Standard and global markets via PressReader integration.'
                  : 'Manage your local data. Regularly export backups to ensure data persistence across browser clears.'}
              </p>
            </div>
          </div>

          {activeTab === 'dashboard' && (
            <div className="space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <QuoteWidget />
              
              {/* Moved Daily Protocols (Habit Tracker) UP */}
              <HabitTracker 
                logs={logs} 
                habits={habits} 
                onUpdateLog={handleUpdateLog} 
                onUpdateBriefing={handleUpdateBriefing}
                onUpdateHabits={setHabits} 
              />

              {/* Moved Consistency Chart DOWN */}
              <ConsistencyChart logs={logs} />
            </div>
          )}

          {activeTab === 'study' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <StudyTracker schedule={studySchedule} onToggleModule={handleToggleModule} />
            </div>
          )}

          {activeTab === 'news' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <NewsReader />
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Export Card */}
                <div className="bg-white p-10 border border-slate-200 shadow-sm">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-brand-navy text-white flex items-center justify-center rounded-sm">
                      <Download size={24} />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl text-slate-900">Export Backup</h3>
                      <p className="text-xs text-slate-500 uppercase tracking-wider">Save to Disk</p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 mb-8 leading-relaxed">
                    Download a complete copy of your logs, study progress, and habit configurations. 
                    Store this file safely. Do this weekly.
                  </p>
                  <button 
                    onClick={exportData}
                    className="w-full bg-brand-navy text-white py-4 text-xs font-bold uppercase tracking-widest hover:bg-slate-800 transition-colors"
                  >
                    Download JSON Backup
                  </button>
                </div>

                {/* Import Card */}
                <div className="bg-white p-10 border border-slate-200 shadow-sm">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-slate-100 text-brand-navy flex items-center justify-center rounded-sm border border-slate-200">
                      <Upload size={24} />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl text-slate-900">Restore Data</h3>
                      <p className="text-xs text-slate-500 uppercase tracking-wider">Load from Disk</p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 mb-8 leading-relaxed">
                    Restore a previously saved backup. 
                    <span className="text-rose-600 font-bold ml-1">Warning: This will overwrite current data.</span>
                  </p>
                  
                  <input 
                    type="file" 
                    ref={fileInputRef}
                    onChange={importData}
                    accept=".json"
                    className="hidden"
                  />
                  
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full bg-white border border-slate-300 text-slate-900 py-4 text-xs font-bold uppercase tracking-widest hover:bg-slate-50 transition-colors"
                  >
                    Select Backup File
                  </button>
                </div>

                {/* Danger Zone */}
                <div className="md:col-span-2 mt-8 border-t border-slate-200 pt-8">
                  <div className="flex items-center justify-between bg-rose-50 p-6 border border-rose-100">
                    <div className="flex items-center gap-4">
                       <Trash2 className="text-rose-600" />
                       <div>
                         <h4 className="font-bold text-rose-900 text-sm uppercase tracking-wide">Reset System</h4>
                         <p className="text-xs text-rose-700 mt-1">Irreversible action. Wipes all local storage.</p>
                       </div>
                    </div>
                    <button 
                      onClick={clearData}
                      className="px-6 py-2 bg-rose-600 text-white text-[10px] font-bold uppercase tracking-widest hover:bg-rose-700"
                    >
                      Wipe All
                    </button>
                  </div>
                </div>

              </div>
            </div>
          )}
          
          <footer className="pt-16 pb-8 text-center border-t border-gray-300 mt-12">
            <p className="font-serif italic text-gray-400 text-sm">Consistency OS • Designed for High Performance</p>
          </footer>
        </div>
      </main>
    </div>
  );
};