import React, { useState, useEffect } from 'react';
import { AlertCircle, Users } from 'lucide-react';

const StudentProgress = () => {
  const [cohortData, setCohortData] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8003/api/cohorts/')
      .then(res => res.json())
      .then(data => setCohortData(data))
      .catch(err => console.error('Error fetching cohorts:', err));
  }, []);

  return (
    <div className="p-8 w-full">
      <h1 className="text-2xl font-bold text-white mb-6">Student Progress & Cohort Health</h1>
      
      {/* Alert Banner for At-Risk Cohorts */}
      <div className="mb-8 p-4 bg-red-900/20 border border-red-500/50 rounded-xl flex items-start gap-4">
        <AlertCircle className="text-red-400 mt-1" size={24} />
        <div>
          <h3 className="text-red-400 font-semibold">Intervention Required: Watch At-Risk Students</h3>
          <p className="text-sm text-slate-300 mt-1">Review cohorts with flagged students dropping below BKT mastery thresholds.</p>
        </div>
      </div>

      <div className="bg-[#111827]/80 backdrop-blur-md rounded-xl border border-slate-800 overflow-hidden">
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <Users size={20} className="text-blue-400" /> Active Cohorts
          </h2>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-800/30 text-slate-400 text-xs uppercase tracking-wider">
            <tr>
              <th className="p-4 font-medium">Cohort / Group</th>
              <th className="p-4 font-medium">Primary Course</th>
              <th className="p-4 font-medium">Avg Mastery</th>
              <th className="p-4 font-medium">At-Risk Students</th>
              <th className="p-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-slate-300 text-sm">
            {cohortData.map((row) => (
              <tr key={row.id} className="hover:bg-slate-800/20 transition">
                <td className="p-4 font-medium text-white">{row.cohort_name}</td>
                <td className="p-4">{row.primary_course}</td>
                <td className="p-4 flex items-center gap-3">
                  <span className="w-8">{row.avg_mastery}%</span>
                  <div className="w-24 bg-slate-800 rounded-full h-1.5">
                    <div 
                      className={`h-1.5 rounded-full ${row.avg_mastery > 80 ? 'bg-emerald-500' : row.avg_mastery > 70 ? 'bg-blue-500' : 'bg-orange-500'}`} 
                      style={{ width: `${row.avg_mastery}%` }}>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-md text-xs font-bold ${row.at_risk_students > 5 ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-slate-800 text-slate-400'}`}>
                    {row.at_risk_students} Flagged
                  </span>
                </td>
                <td className="p-4">{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentProgress;