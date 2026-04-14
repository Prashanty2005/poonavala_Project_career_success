import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import StudentProfiles from './pages/StudentProfiles';
import RiskAlerts from './pages/RiskAlerts';
import Settings from './pages/Settings';
import { mockStudents } from './data/mockData';

const App = () => {
  const [activeStudent, setActiveStudent] = useState(mockStudents[0]);

  return (
    <div className="flex h-screen w-full bg-slate-950 text-slate-200 font-sans overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-y-auto bg-slate-950/90 relative"> 
        {/* Subtle background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none"></div>
        
        {/* Header */}
        <Header 
          students={mockStudents}
          activeStudent={activeStudent}
          setActiveStudent={setActiveStudent}
        />

        {/* Dynamic Page Routing Content */}
        <Routes>
          <Route path="/" element={<Dashboard activeStudent={activeStudent} />} />
          <Route path="/profiles" element={<StudentProfiles />} />
          <Route path="/alerts" element={<RiskAlerts />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
