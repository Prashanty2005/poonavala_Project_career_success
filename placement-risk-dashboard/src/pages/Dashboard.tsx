import MetricsRow from '../components/MetricsRow';
import StudentInfoCard from '../components/StudentInfoCard';
import RiskCharts from '../components/RiskCharts';
import AIInsights from '../components/AIInsights';
import type { Student } from '../data/mockData';

interface Props {
  activeStudent: Student;
}

const Dashboard = ({ activeStudent }: Props) => {
  return (
    <div className="p-8 max-w-7xl mx-auto w-full space-y-8 pb-20 relative z-10">
      <MetricsRow />

      <div className="flex items-center justify-between pt-4">
        <h2 className="text-xl font-semibold text-slate-100 flex items-center gap-2">
          <div className="w-1.5 h-5 bg-indigo-500 rounded-full"></div>
          Detailed Student Risk Profile
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="flex flex-col gap-6">
          <StudentInfoCard student={activeStudent} />
          <AIInsights student={activeStudent} />
        </div>
        <RiskCharts student={activeStudent} />
      </div>
    </div>
  );
};

export default Dashboard;
