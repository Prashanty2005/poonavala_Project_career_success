import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  AlertTriangle,
  Settings,
  GraduationCap
} from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/profiles', icon: Users, label: 'Student Profiles' },
    { to: '/alerts', icon: AlertTriangle, label: 'Risk Alerts', badge: '12' },
    { to: '/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex-col hidden md:flex z-10">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-indigo-500/20 p-2 rounded-lg border border-indigo-500/30">
          <GraduationCap className="text-indigo-400 w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          EdRisk Pro
        </h1>
      </div>
      
      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item, idx) => (
          <NavLink
            key={idx}
            to={item.to}
            className={({ isActive }) => 
              `w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 ${
                isActive 
                  ? 'bg-slate-800 shadow-[0_0_15px_rgba(99,102,241,0.15)] text-indigo-400 border border-slate-700/50' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent'
              }`
            }
          >
            <div className="flex items-center gap-3">
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </div>
            {item.badge && (
              <span className="bg-rose-500/20 text-rose-400 text-xs py-1 px-2.5 rounded-full border border-rose-500/20">
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-6 border-t border-slate-800">
        <div className="flex items-center gap-3 w-full text-left p-2 hover:bg-slate-800 rounded-xl transition-colors cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-500/20">
            AM
          </div>
          <div>
            <p className="text-sm font-medium text-slate-200">Admin User</p>
            <p className="text-xs text-slate-500">Credit Risk Team</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
