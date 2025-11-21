
import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  Cell,
  Line
} from 'recharts';
import { DailyLog } from '../types';
import { format, subDays } from 'date-fns';

interface Props {
  logs: DailyLog[];
}

export const ConsistencyChart: React.FC<Props> = ({ logs }) => {
  
  const chartData = useMemo(() => {
    const today = new Date();
    const data = [];
    
    // Last 21 days for a broader executive view
    for (let i = 20; i >= 0; i--) {
      const d = subDays(today, i);
      const dateStr = format(d, 'yyyy-MM-dd');
      const log = logs.find(l => l.date === dateStr);
      
      let score = 0;
      if (log && log.results) {
        score = (Object.values(log.results) as number[]).reduce((acc: number, val: number) => acc + val, 0);
      }

      data.push({
        date: dateStr,
        score: score,
        // Format like "Nov 21"
        axisLabel: format(d, 'MMM dd'), 
        tooltipDate: format(d, 'EEEE, MMMM do, yyyy')
      });
    }
    return data;
  }, [logs]);

  return (
    <div className="w-full bg-white border border-slate-200 p-8 shadow-sm">
      <div className="mb-8 border-b border-slate-100 pb-4 flex justify-between items-end">
        <div>
          <h3 className="font-serif text-2xl text-slate-900">Performance Metric</h3>
          <p className="text-[10px] font-bold font-sans text-slate-400 uppercase tracking-[0.15em] mt-1">Net Consistency Index (Rolling 21 Days)</p>
        </div>
      </div>

      <div className="h-[350px] w-full font-sans">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 20, right: 20, left: -20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e5e5" />
            
            <XAxis 
              dataKey="axisLabel" 
              tick={{ fontSize: 10, fill: '#525252', fontFamily: 'Inter', fontWeight: 500 }} 
              axisLine={{ stroke: '#171717', strokeWidth: 1 }}
              tickLine={false}
              dy={10}
              interval={1}
            />
            
            <YAxis 
              tick={{ fontSize: 10, fill: '#525252', fontFamily: 'Inter' }} 
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
            />
            
            <Tooltip 
              cursor={{ fill: '#f5f5f4', opacity: 0.5 }}
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="bg-brand-navy text-white p-4 shadow-2xl border border-slate-800 min-w-[150px]">
                      <p className="font-serif text-lg italic mb-2 border-b border-slate-600 pb-2">{data.tooltipDate}</p>
                      <p className="flex justify-between items-center text-sm font-sans">
                        <span className="text-slate-300 uppercase tracking-wider text-[10px]">Net Score</span>
                        <span className={`font-bold text-lg ${data.score >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {data.score > 0 ? '+' : ''}{data.score}
                        </span>
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            
            <ReferenceLine y={0} stroke="#171717" strokeWidth={1} />
            
            <Bar dataKey="score" barSize={8} radius={[1, 1, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.score >= 0 ? '#0b1e3b' : '#9F1239'} 
                />
              ))}
            </Bar>

            {/* Trend Line */}
            <Line 
              type="monotone" 
              dataKey="score" 
              stroke="#C6A87C" 
              strokeWidth={2} 
              dot={false}
              activeDot={{ r: 5, fill: '#C6A87C', stroke: '#fff', strokeWidth: 2 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
