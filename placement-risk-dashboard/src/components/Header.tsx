import React from 'react';
import { Bell, ChevronDown } from 'lucide-react';
import type { Student } from '../data/mockData';

interface Props {
  students: Student[];
  activeStudent: Student;
  setActiveStudent: (student: Student) => void;
}

const Header: React.FC<Props> = ({ students, activeStudent, setActiveStudent }) => {
  const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = students.find(s => s.id === e.target.value);
    if (selected) {
      setActiveStudent(selected);
    }
  };

  return (
    <header className="h-20 px-8 flex items-center justify-between border-b border-slate-800/60 bg-slate-950/50 backdrop-blur-md sticky top-0 z-20">
      <div className="relative w-96 group">
        <select 
          value={activeStudent.id}
          onChange={handleSelect}
          className="appearance-none w-full bg-slate-900/80 border border-slate-700/50 rounded-xl py-2.5 pl-4 pr-10 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all shadow-inner cursor-pointer"
        >
          {students.map(student => (
            <option key={student.id} value={student.id} className="bg-slate-900">
              {student.name} ({student.id})
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none group-focus-within:text-indigo-400 transition-colors" />
      </div>
      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-full hover:bg-slate-800 transition-colors text-slate-400 hover:text-slate-200 border border-slate-800">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full box-content border-2 border-slate-950"></span>
        </button>
        {/* Basic user profile avatar */}
        <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 overflow-hidden cursor-pointer">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" alt="User Avatar" className="w-full h-full object-cover" />
        </div>
      </div>
    </header>
  );
};

export default Header;
