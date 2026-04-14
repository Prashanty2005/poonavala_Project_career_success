import { Users, Target, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';

const MetricsRow = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl border border-slate-800 shadow-xl overflow-hidden relative group hover:border-indigo-500/30 transition-all">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-slate-400 text-sm font-medium mb-1">Total Monitored</p>
            <h3 className="text-3xl font-bold text-slate-100">14,284</h3>
          </div>
          <div className="bg-indigo-500/10 p-3 rounded-xl border border-indigo-500/20 text-indigo-400">
            <Users className="w-6 h-6" />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2 text-sm">
          <span className="flex items-center text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded font-medium">
            <TrendingUp className="w-3 h-3 mr-1" /> +12%
          </span>
          <span className="text-slate-500">vs last cohort</span>
        </div>
      </div>

      <div className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl border border-slate-800 shadow-xl overflow-hidden relative group hover:border-purple-500/30 transition-all">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-slate-400 text-sm font-medium mb-1">Avg Predicted Time</p>
            <h3 className="text-3xl font-bold text-slate-100">5.2 <span className="text-lg text-slate-500 font-medium tracking-normal">mo</span></h3>
          </div>
          <div className="bg-purple-500/10 p-3 rounded-xl border border-purple-500/20 text-purple-400">
            <Target className="w-6 h-6" />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2 text-sm">
          <span className="flex items-center text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded font-medium">
            <TrendingDown className="w-3 h-3 mr-1" /> -0.8 mo
          </span>
          <span className="text-slate-500">vs historical avg</span>
        </div>
      </div>

      <div className="bg-gradient-to-br from-slate-900/60 to-slate-900/80 backdrop-blur-md p-6 rounded-2xl border border-slate-800 shadow-xl overflow-hidden relative group hover:border-rose-500/40 transition-all">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-slate-400 text-sm font-medium mb-1">High-Risk Students</p>
            <h3 className="text-3xl font-bold text-rose-500">842</h3>
          </div>
          <div className="bg-rose-500/10 p-3 rounded-xl border border-rose-500/20 text-rose-400 relative">
            <div className="absolute inset-0 bg-rose-500/20 blur-xl rounded-full"></div>
            <AlertTriangle className="w-6 h-6 relative z-10" />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2 text-sm">
          <span className="flex items-center text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded font-medium">
            <TrendingUp className="w-3 h-3 mr-1" /> +5.4%
          </span>
          <span className="text-slate-500">needs review</span>
        </div>
      </div>
    </div>
  );
};

export default MetricsRow;
