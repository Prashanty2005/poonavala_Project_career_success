import { useState } from 'react';
import { User, Bell, Code, Shield, Upload, Save, Check } from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('Profile');
  
  // Toggles state
  const [alertsEnabled, setAlertsEnabled] = useState({
    highRisk: true,
    weeklyReport: false,
    instituteUpdates: true
  });

  const tabs = [
    { id: 'Profile', icon: User },
    { id: 'Notifications', icon: Bell },
    { id: 'API Integrations', icon: Code },
    { id: 'Security', icon: Shield },
  ];

  // A custom Tailwind Toggle component
  const ToggleSwitch = ({ checked, onChange }: { checked: boolean, onChange: () => void }) => (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-900 ${
        checked ? 'bg-indigo-500' : 'bg-slate-700'
      }`}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  );

  return (
    <div className="p-8 max-w-7xl mx-auto w-full z-10 relative space-y-6">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
          Platform Settings
        </h1>
        <p className="text-slate-400 text-sm mt-1">Configure your account preferences, team boundaries, and alert parameters.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 bg-slate-900/60 backdrop-blur-md rounded-2xl border border-slate-800 p-6 shadow-xl">
        
        {/* Left Vertical Menu */}
        <div className="w-full md:w-64 flex-shrink-0 space-y-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 text-sm font-medium ${
                  isActive
                    ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.1)]'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`} />
                {tab.id}
              </button>
            );
          })}
        </div>

        {/* Right Main Content */}
        <div className="flex-1 max-w-3xl">
          
          {/* PROFILE TAB */}
          {activeTab === 'Profile' && (
            <div className="space-y-8 animate-in fade-in duration-500">
              <div>
                <h3 className="text-lg font-semibold text-slate-100">Profile Information</h3>
                <p className="text-sm text-slate-500">Update your account details and public avatar.</p>
              </div>

              {/* Avatar Upload Mock */}
              <div className="flex items-center gap-6 pb-6 border-b border-slate-800">
                <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl shadow-lg border-2 border-slate-900">
                  AM
                </div>
                <div>
                  <button className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    <Upload className="w-4 h-4" />
                    Change Avatar
                  </button>
                  <p className="text-xs text-slate-500 mt-2">JPG, GIF or PNG. 1MB max.</p>
                </div>
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5 fade-in">
                  <label className="text-sm font-medium text-slate-300">Full Name</label>
                  <input 
                    type="text" 
                    defaultValue="Admin User"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl py-2.5 px-4 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors shadow-inner"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-300">Email Address</label>
                  <input 
                    type="email" 
                    defaultValue="admin@edriskpro.com"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl py-2.5 px-4 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors shadow-inner"
                  />
                </div>
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-sm font-medium text-slate-300">Role Title</label>
                  <input 
                    type="text" 
                    defaultValue="Credit Risk Manager"
                    readOnly
                    className="w-full bg-slate-950/50 border border-slate-800 rounded-xl py-2.5 px-4 text-sm text-slate-500 cursor-not-allowed shadow-inner"
                  />
                  <p className="text-xs text-slate-500 mt-1">Role assignments can only be changed by super admins.</p>
                </div>
              </div>
            </div>
          )}

          {/* NOTIFICATIONS TAB */}
          {activeTab === 'Notifications' && (
            <div className="space-y-8 animate-in fade-in duration-500">
              <div>
                <h3 className="text-lg font-semibold text-slate-100">Alert Preferences</h3>
                <p className="text-sm text-slate-500">Manage what events trigger an email or push notification to your device.</p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-slate-950/40 border border-slate-800/80 rounded-xl hover:border-slate-700 transition-colors">
                  <div>
                    <h4 className="text-sm font-medium text-slate-200">High Risk Triggers</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Email me immediately when a student's risk profile reaches High Risk.</p>
                  </div>
                  <ToggleSwitch 
                    checked={alertsEnabled.highRisk} 
                    onChange={() => setAlertsEnabled(p => ({ ...p, highRisk: !p.highRisk }))} 
                  />
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-950/40 border border-slate-800/80 rounded-xl hover:border-slate-700 transition-colors">
                  <div>
                    <h4 className="text-sm font-medium text-slate-200">Weekly Portfolio Report</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Receive a compiled Friday summary of overall placement shifts.</p>
                  </div>
                  <ToggleSwitch 
                    checked={alertsEnabled.weeklyReport} 
                    onChange={() => setAlertsEnabled(p => ({ ...p, weeklyReport: !p.weeklyReport }))} 
                  />
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-950/40 border border-slate-800/80 rounded-xl hover:border-slate-700 transition-colors">
                  <div>
                    <h4 className="text-sm font-medium text-slate-200">Institute Data Updates</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Alert me when external university placement stats are synchronized.</p>
                  </div>
                  <ToggleSwitch 
                    checked={alertsEnabled.instituteUpdates} 
                    onChange={() => setAlertsEnabled(p => ({ ...p, instituteUpdates: !p.instituteUpdates }))} 
                  />
                </div>
              </div>
            </div>
          )}

          {/* PLACEHOLDER TABS */}
          {['API Integrations', 'Security'].includes(activeTab) && (
            <div className="h-64 flex flex-col items-center justify-center text-slate-500 animate-in fade-in duration-500 rounded-2xl border border-dashed border-slate-800">
              <Shield className="w-10 h-10 mb-3 text-slate-600 opacity-50" />
              <p>Module locked for this demo environment.</p>
            </div>
          )}

          {/* Action Footer */}
          <div className="mt-10 pt-6 border-t border-slate-800 flex justify-end">
            <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 px-6 rounded-xl text-sm font-semibold transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_25px_rgba(79,70,229,0.5)]">
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Settings;
