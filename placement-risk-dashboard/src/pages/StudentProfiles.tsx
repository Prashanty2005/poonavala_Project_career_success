import { useState } from 'react';
import { Download, Eye, ChevronDown } from 'lucide-react';

interface TableStudent {
  id: string;
  name: string;
  institute: string;
  course: string;
  cgpa: number;
  riskScore: 'LOW' | 'MEDIUM' | 'HIGH';
  predictedPlacement: string;
}

const mockTableData: TableStudent[] = [
  { id: 'EDU-2024-88A9F', name: 'Rahul Sharma', institute: 'Tier-2 Management Inst', course: 'MBA (Finance)', cgpa: 8.2, riskScore: 'MEDIUM', predictedPlacement: '6 months' },
  { id: 'EDU-2024-11B2C', name: 'Priya Patel', institute: 'Tier-1 Engineering', course: 'B.Tech (CS)', cgpa: 9.1, riskScore: 'LOW', predictedPlacement: '3 months' },
  { id: 'EDU-2024-55C4D', name: 'Amit Singh', institute: 'Tier-3 Engineering', course: 'B.Tech (Mechanical)', cgpa: 6.8, riskScore: 'HIGH', predictedPlacement: '12+ months' },
  { id: 'EDU-2024-99D3E', name: 'Neha Gupta', institute: 'Tier-1 Management Inst', course: 'MBA (Marketing)', cgpa: 8.9, riskScore: 'LOW', predictedPlacement: '4 months' },
  { id: 'EDU-2024-22E5F', name: 'Vikram Desai', institute: 'Tier-2 Commerce', course: 'B.Com (Hons)', cgpa: 7.4, riskScore: 'MEDIUM', predictedPlacement: '8 months' },
  { id: 'EDU-2024-77F6A', name: 'Anjali Verma', institute: 'Tier-3 Arts', course: 'BA (Economics)', cgpa: 6.2, riskScore: 'HIGH', predictedPlacement: '10 months' }
];

const StudentProfiles = () => {
  const [courseFilter, setCourseFilter] = useState('All Courses');
  const [riskFilter, setRiskFilter] = useState('All Risk Levels');

  const riskBadgeColors = {
    HIGH: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    MEDIUM: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    LOW: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
  };

  const filteredStudents = mockTableData.filter(student => {
    const matchCourse = courseFilter === 'All Courses' || student.course.includes(courseFilter);
    const matchRisk = riskFilter === 'All Risk Levels' || student.riskScore === riskFilter;
    return matchCourse && matchRisk;
  });

  return (
    <div className="p-8 max-w-7xl mx-auto w-full z-10 relative space-y-6">
      
      {/* Header Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Student Profiles</h1>
          <p className="text-slate-400 text-sm mt-1">Manage and monitor the entire cohort's risk metrics.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative group">
            <select 
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
              className="appearance-none bg-slate-900 border border-slate-700 rounded-xl py-2 pl-4 pr-10 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 cursor-pointer w-40"
            >
              <option value="All Courses">All Courses</option>
              <option value="MBA">MBA</option>
              <option value="B.Tech">B.Tech</option>
              <option value="B.Com">B.Com</option>
              <option value="BA">BA</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
          </div>

          <div className="relative group">
            <select 
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              className="appearance-none bg-slate-900 border border-slate-700 rounded-xl py-2 pl-4 pr-10 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 cursor-pointer w-44"
            >
              <option value="All Risk Levels">All Risk Levels</option>
              <option value="HIGH">High Risk</option>
              <option value="MEDIUM">Medium Risk</option>
              <option value="LOW">Low Risk</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
          </div>

          <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white py-2 px-4 rounded-xl text-sm font-medium transition-colors border border-indigo-500 shadow-lg shadow-indigo-500/20">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-slate-900/80 backdrop-blur-md rounded-2xl border border-slate-800 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/40">
                <th className="py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider w-[25%]">Student</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider w-[25%]">Institute & Course</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider w-[15%]">CGPA</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider w-[15%]">Risk Score</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider w-[15%]">Predicted</th>
                <th className="py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider text-center w-[5%]">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-slate-800/50 transition-colors group">
                    <td className="py-4 px-6">
                      <div className="flex flex-col">
                        <span className="font-medium text-slate-200">{student.name}</span>
                        <span className="text-xs text-slate-500 mt-0.5">{student.id}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex flex-col">
                        <span className="text-sm text-slate-300">{student.institute}</span>
                        <span className="text-xs text-slate-500 mt-0.5">{student.course}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-sm font-medium text-indigo-400">{student.cgpa}</span>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-block border px-2.5 py-1 rounded-md text-[10px] font-bold tracking-widest ${riskBadgeColors[student.riskScore]}`}>
                        {student.riskScore}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-sm text-slate-300">{student.predictedPlacement}</span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <button className="p-2 text-slate-500 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-colors border border-transparent hover:border-indigo-500/20 outline-none">
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-500">
                    No students match the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StudentProfiles;
