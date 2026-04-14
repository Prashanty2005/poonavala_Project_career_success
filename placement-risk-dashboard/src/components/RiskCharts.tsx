import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, ReferenceLine, Cell
} from 'recharts';
import type { Student } from '../data/mockData';

interface Props {
  student: Student;
}

const RiskCharts: React.FC<Props> = ({ student }) => {
  // Sort the SHAP variables primarily for visual hierarchy.
  const shapData = [...student.shapValues].sort((a, b) => a.impact - b.impact);

  return (
    <div className="lg:col-span-2 space-y-6 flex flex-col h-full">
      {/* Timeline Chart */}
      <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-slate-800 p-6 shadow-xl relative w-full flex-1">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-semibold text-slate-200 text-sm">Placement Probability Timeline</h3>
          <div className="bg-slate-950/50 px-3 py-1 rounded-full border border-slate-800">
            <span className="text-xs text-slate-500">Target Threshold: </span>
            <span className="text-xs font-bold text-emerald-400">80%</span>
          </div>
        </div>
        <div className="h-[220px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={student.probabilities} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorProb" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#818cf8" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#818cf8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="month" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} dy={10} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}%`} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)' }}
                itemStyle={{ color: '#f8fafc', fontSize: '13px' }}
                formatter={(value: any) => [`${value}%`, 'Probability']}
                labelStyle={{ color: '#94a3b8', fontSize: '12px', marginBottom: '4px' }}
              />
              <ReferenceLine y={80} stroke="#10b981" strokeDasharray="3 3" opacity={0.6} />
              <Line 
                type="monotone" 
                dataKey="probability" 
                stroke="#818cf8" 
                strokeWidth={3} 
                dot={{ fill: '#1e1b4b', stroke: '#818cf8', strokeWidth: 2, r: 4 }} 
                activeDot={{ r: 6, fill: '#6366f1', stroke: '#fff' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* SHAP Chart */}
      <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-slate-800 p-6 shadow-xl flex-1">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="font-semibold text-slate-200 text-sm">Risk Drivers (SHAP Values)</h3>
            <p className="text-slate-500 text-xs mt-1">Factors impacting the student's risk profile.</p>
          </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-sm bg-emerald-500/80"></div>
                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-medium">Positive</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-sm bg-rose-500/80"></div>
                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-medium">Negative</span>
              </div>
            </div>
        </div>
        
        <div className="h-[210px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart 
              data={shapData} 
              layout="vertical" 
              margin={{ top: 0, right: 30, left: 40, bottom: 0 }}
              barSize={16}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
              <XAxis type="number" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis dataKey="factor" type="category" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} width={120} />
              <Tooltip 
                cursor={{ fill: '#1e293b', opacity: 0.4 }}
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px' }}
                itemStyle={{ fontSize: '13px' }}
                formatter={(value: any) => [
                  <span style={{ color: value > 0 ? '#10b981' : '#f43f5e', fontWeight: 600 }}>
                    {value > 0 ? '+' : ''}{value}
                  </span>, 
                  'Impact'
                ]}
              />
              <ReferenceLine x={0} stroke="#334155" strokeWidth={2} />
              <Bar 
                dataKey="impact" 
                radius={[0, 4, 4, 0]}
              >
                {
                  shapData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.impact > 0 ? '#10b981' : '#f43f5e'} fillOpacity={0.8} />
                  ))
                }
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default RiskCharts;
