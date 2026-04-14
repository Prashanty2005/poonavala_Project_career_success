import React from 'react';
import { AlertTriangle, Briefcase, CheckCircle } from 'lucide-react';
import type { Student } from '../data/mockData';

interface Props {
  student: Student;
}

const colorMap: Record<string, { bg: string, text: string, border: string, blur: string, shadow: string, glow: string }> = {
  HIGH: { bg: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/20', blur: 'bg-rose-500/5', shadow: 'shadow-[0_0_15px_rgba(244,63,94,0.1)]', glow: 'bg-rose-500/20' },
  MEDIUM: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20', blur: 'bg-amber-500/5', shadow: 'shadow-[0_0_15px_rgba(245,158,11,0.1)]', glow: 'bg-amber-500/20' },
  LOW: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20', blur: 'bg-emerald-500/5', shadow: 'shadow-[0_0_15px_rgba(16,185,129,0.1)]', glow: 'bg-emerald-500/20' },
};

const StudentInfoCard: React.FC<Props> = ({ student }) => {
  const colors = colorMap[student.riskScore];
  const RiskIcon = student.riskScore === 'LOW' ? CheckCircle : AlertTriangle;

  return (
    <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-slate-800 p-6 shadow-xl relative overflow-hidden flex-1 transition-all">
      <div className={`absolute top-0 right-0 w-32 h-32 ${colors.blur} rounded-full blur-3xl pointer-events-none`}></div>
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-2xl font-bold text-slate-100">{student.name}</h3>
          <p className="text-slate-400 text-sm mt-1">ID: {student.id}</p>
        </div>
        <div className="flex flex-col items-center">
          <div className={`w-12 h-12 rounded-full ${colors.bg} flex items-center justify-center border ${colors.border} ${colors.shadow} relative`}>
            <div className={`absolute inset-0 ${colors.glow} blur-md rounded-full`}></div>
            <RiskIcon className={`${colors.text} w-5 h-5 relative z-10`} />
          </div>
          <span className={`${colors.text} text-[10px] font-bold mt-2 tracking-widest px-2 py-0.5 ${colors.bg} rounded border ${colors.border}`}>
            {student.riskScore}
          </span>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <span className="text-slate-400 text-sm">Institute</span>
          <span className="text-slate-200 font-medium text-sm text-right">{student.institute}</span>
        </div>
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <span className="text-slate-400 text-sm">Course</span>
          <span className="text-slate-200 font-medium text-sm">{student.course}</span>
        </div>
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <span className="text-slate-400 text-sm">Academic Perf.</span>
          <span className="text-emerald-400 font-medium text-sm">{student.cgpa} CGPA</span>
        </div>
        <div className="flex items-center justify-between pt-1">
          <span className="text-slate-400 text-sm">Internship</span>
          <span className="text-slate-200 font-medium text-sm flex items-center gap-1">
            <Briefcase className="w-3.5 h-3.5 text-slate-500" />
            {student.internship}
          </span>
        </div>
      </div>
    </div>
  );
};

export default StudentInfoCard;
