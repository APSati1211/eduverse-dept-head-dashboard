import React, { useState, useEffect } from 'react';
import { Bell } from 'lucide-react';

const MyFaculty = () => {
  const [facultyList, setFacultyList] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8003/api/faculty/')
      .then(res => res.json())
      .then(data => setFacultyList(data))
      .catch(err => console.error('Error fetching faculty:', err));
  }, []);

  return (
    <div className="p-8 w-full">
      <h1 className="text-2xl font-bold text-white mb-6">Department Faculty</h1>
      <div className="bg-[#111827]/80 backdrop-blur-md rounded-xl border border-slate-800 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-800/50 text-slate-400 text-sm">
            <tr>
              <th className="p-4 font-medium">Instructor</th>
              <th className="p-4 font-medium">Active Courses</th>
              <th className="p-4 font-medium">AI Tool Usage</th>
              <th className="p-4 font-medium">Avg Response</th>
              <th className="p-4 font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-slate-300 text-sm">
            {facultyList.map((faculty) => (
              <tr key={faculty.id} className="hover:bg-slate-800/20">
                <td className="p-4 font-medium">{faculty.name}</td>
                <td className="p-4">{faculty.active_courses}</td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <span className="w-8">{faculty.ai_usage_percent}%</span>
                    <div className="w-24 bg-slate-800 rounded-full h-1.5">
                      <div className={`h-1.5 rounded-full ${faculty.ai_usage_percent > 50 ? 'bg-emerald-500' : 'bg-orange-500'}`} style={{ width: `${faculty.ai_usage_percent}%` }}></div>
                    </div>
                  </div>
                </td>
                <td className="p-4">{faculty.avg_response_time}</td>
                <td className="p-4">
                  <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-blue-400 bg-blue-500/10 border border-blue-500/30 rounded hover:bg-blue-500/20 transition">
                    <Bell size={14} /> Poke
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyFaculty;