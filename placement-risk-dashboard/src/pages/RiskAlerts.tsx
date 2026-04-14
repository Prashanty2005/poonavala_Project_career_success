import { AlertTriangle, CalendarPlus, Mail, Activity, CheckCircle, Clock } from 'lucide-react';

const mockAlerts = [
  {
    id: "EDU-2024-55C4D",
    name: "Amit Singh",
    course: "B.Tech (Mechanical)",
    primaryDriver: "Macro labor market shift - Core manufacturing hiring freeze",
    daysInSystem: 45,
    lastContact: "12 days ago",
  },
  {
    id: "EDU-2024-77F6A",
    name: "Anjali Verma",
    course: "BA (Economics)",
    primaryDriver: "Multiple failed final-round interviews (Communication)",
    daysInSystem: 62,
    lastContact: "5 days ago",
  },
  {
    id: "EDU-2024-34K9L",
    name: "Rohan Das",
    course: "MBA (HR)",
    primaryDriver: "Zero internship experience & low domain scores",
    daysInSystem: 38,
    lastContact: "20 days ago",
  },
  {
    id: "EDU-2024-19M2N",
    name: "Sneha Reddy",
    course: "B.Tech (CS)",
    primaryDriver: "Tech Sector Slowdown & missed assessment deadlines",
    daysInSystem: 28,
    lastContact: "2 days ago",
  }
];

const RiskAlerts = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto w-full z-10 relative space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
          <AlertTriangle className="text-rose-500 w-6 h-6" />
          Critical Risk Triage
        </h1>
        <p className="text-slate-400 text-sm mt-1">Review and manage students flagged with a high probability of placement failure.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Main Alert Grid */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mockAlerts.map((alert) => (
              <div 
                key={alert.id} 
                className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-rose-500/20 p-6 shadow-xl relative overflow-hidden group hover:border-rose-500/40 transition-colors"
              >
                {/* Top Accent Line */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-rose-500 to-orange-500"></div>
                {/* BG Glow */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-rose-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-rose-500/10 transition-colors"></div>
                
                <div className="flex justify-between items-start mb-4 relative z-10">
                  <div>
                    <h3 className="text-lg font-bold text-slate-100">{alert.name}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">{alert.course} • ID: {alert.id}</p>
                  </div>
                  <div className="flex bg-rose-500/10 border border-rose-500/20 px-2.5 py-1 rounded-md items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></div>
                    <span className="text-[10px] font-bold text-rose-400 tracking-widest uppercase">High Risk</span>
                  </div>
                </div>

                <div className="bg-rose-500/5 border border-rose-500/10 rounded-xl p-4 mb-5">
                  <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider block mb-1">Primary Risk Driver</span>
                  <p className="text-sm font-medium text-slate-200 leading-snug">{alert.primaryDriver}</p>
                </div>

                <div className="flex items-center justify-between border-t border-slate-800/80 pt-4 mb-5">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-slate-500" />
                    <span className="text-xs text-slate-400">Searching for: <strong className="text-slate-200">{alert.daysInSystem} days</strong></span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 relative z-10 mt-auto">
                  <button className="flex-1 bg-rose-600 hover:bg-rose-500 text-white py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-[0_0_15px_rgba(225,29,72,0.2)]">
                    <CalendarPlus className="w-4 h-4" />
                    Intervention
                  </button>
                  <button className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-slate-600 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors">
                    <Mail className="w-4 h-4" />
                    Resource Email
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar: Summary Widget */}
        <div className="lg:col-span-1">
          <div className="bg-gradient-to-b from-slate-900/90 to-slate-900/60 backdrop-blur-md rounded-2xl border border-slate-800 shadow-xl p-6 sticky top-28">
            <h2 className="text-sm font-semibold text-slate-100 flex items-center gap-2 mb-6">
              <Activity className="w-4 h-4 text-indigo-400" />
              Risk Overview
            </h2>

            <div className="space-y-6">
              {/* Stat block */}
              <div>
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">Total Critical</p>
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-bold text-rose-400">12</span>
                  <span className="text-xs text-rose-500/70 font-medium mb-1">+2 this week</span>
                </div>
              </div>

              {/* Stat block */}
              <div className="border-t border-slate-800/60 pt-4">
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">Resolved Weekly</p>
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-bold text-emerald-400">8</span>
                  <CheckCircle className="w-4 h-4 text-emerald-500/70 mb-1.5" />
                </div>
              </div>

              {/* Top Factor block */}
              <div className="border-t border-slate-800/60 pt-4">
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-2">Top Risk Factor</p>
                <div className="bg-indigo-500/10 border border-indigo-500/20 p-3 rounded-xl border-l-2 border-l-indigo-500">
                  <p className="text-sm font-medium text-indigo-100">Tech Sector Slowdown</p>
                  <p className="text-xs text-indigo-300 mt-1">Impacting 45% of high-risk pool.</p>
                </div>
              </div>
              
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default RiskAlerts;
