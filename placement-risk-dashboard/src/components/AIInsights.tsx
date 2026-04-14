import React from 'react';
import { BrainCircuit, TrendingUp, ArrowRight } from 'lucide-react';
import type { Student } from '../data/mockData';

interface Props {
  student: Student;
}

const AIInsights: React.FC<Props> = ({ student }) => {
  return (
    <div className="bg-gradient-to-br from-indigo-900/30 to-slate-900/60 backdrop-blur-xl rounded-2xl border border-indigo-500/30 p-6 shadow-[0_8px_30px_rgb(0,0,0,0.2)] relative overflow-hidden flex-1">
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/10 blur-3xl pointer-events-none rounded-full"></div>
      <div className="flex items-center gap-2 mb-4">
        <div className="p-1.5 bg-indigo-500/20 rounded-lg border border-indigo-500/30">
          <BrainCircuit className="text-indigo-400 w-4 h-4" />
        </div>
        <h3 className="font-semibold text-indigo-100 text-sm">AI Risk Assessment</h3>
      </div>
      
      <p className="text-indigo-100/80 text-sm leading-relaxed mb-6 font-medium bg-indigo-950/30 p-4 rounded-xl border border-indigo-500/10 transition-all">
        {student.aiSummary}
      </p>

      <div>
        <h4 className="text-[10px] font-bold text-indigo-300/70 uppercase tracking-widest mb-3">Next-Best Actions</h4>
        <ul className="space-y-2">
          {student.actions.map((action, idx) => (
            <li key={idx} className="flex items-start gap-3 bg-slate-900/50 p-3 rounded-xl border border-slate-800 hover:bg-slate-800 transition-colors cursor-pointer group">
              <div className="w-6 h-6 rounded bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 shrink-0 mt-0.5">
                <TrendingUp className="w-3 h-3 text-emerald-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-slate-200 font-medium group-hover:text-emerald-300 transition-colors">Recommendation</p>
                <p className="text-xs text-slate-400 mt-0.5">{action}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-emerald-400 transition-colors mt-1" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AIInsights;
