import React, { useState, useEffect } from 'react';
import { AlertTriangle, Info, CheckCircle, Activity, Cpu, Database } from 'lucide-react';

const DeptHeadDashboard = () => {
  const [approvalQueue, setApprovalQueue] = useState([]);
  const [facultyPerformance, setFacultyPerformance] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    // Fetch pending approvals for the dashboard
    fetch('http://localhost:8003/api/approvals/')
      .then(res => res.json())
      .then(data => setApprovalQueue(data.slice(0, 5))) // Show max 5 on dashboard
      .catch(err => console.error('Error fetching approvals:', err));

    // Fetch faculty for the performance table
    fetch('http://localhost:8003/api/faculty/')
      .then(res => res.json())
      .then(data => setFacultyPerformance(data))
      .catch(err => console.error('Error fetching faculty:', err));
  }, []);

  // --- Button Handlers ---
  const handleApprove = async (id, title) => {
    if (window.confirm(`Are you sure you want to approve "${title}"?`)) {
      setIsProcessing(true);
      try {
        // In a real scenario, you would make a PATCH request here:
        // await fetch(`http://localhost:8003/api/approvals/${id}/`, { 
        //   method: 'PATCH', 
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify({ status: 'Approved' }) 
        // });
        
        // Optimistically update the UI by removing the approved item
        setApprovalQueue(prev => prev.filter(item => item.id !== id));
        
        // Optional: Show a success toast (using alert for simplicity here)
        alert(`Successfully approved: ${title}`);
      } catch (error) {
        console.error("Failed to approve:", error);
        alert("Failed to approve course. Please try again.");
      } finally {
        setIsProcessing(false);
      }
    }
  };

  const handleReview = (id, title) => {
    // Simulating opening a review modal or navigating to a detailed review page
    alert(`Opening detailed Knowledge Graph & AI Quiz Review module for: ${title} (ID: ${id})`);
  };

  // --- Dynamic Metrics ---
  const totalActiveCourses = facultyPerformance.reduce((sum, f) => sum + f.active_courses, 0);
  
  const topMetrics = [
    { title: 'Total Faculty', value: facultyPerformance.length.toString(), color: 'border-blue-500/50 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.15)]' },
    { title: 'Active Courses', value: totalActiveCourses.toString(), color: 'border-indigo-500/50 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.15)]' },
    { title: 'Avg Mastery', value: '78%', color: 'border-purple-500/50 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.15)]' },
    { title: 'Pending Approvals', value: approvalQueue.length.toString(), color: 'border-orange-500/50 text-orange-400 shadow-[0_0_15px_rgba(249,115,22,0.15)]' },
  ];

  // --- Static Data for New Sections ---
  const systemAlerts = [
    { type: 'warning', msg: 'CS-2024-B cohort falling behind in Machine Learning.', time: '2h ago', icon: AlertTriangle, color: 'text-orange-400' },
    { type: 'success', msg: 'Automated QA Audit completed. No major anomalies found.', time: '5h ago', icon: CheckCircle, color: 'text-emerald-400' },
    { type: 'info', msg: 'New Web3 curriculum standards published by university board.', time: '1d ago', icon: Info, color: 'text-blue-400' },
  ];

  return (
    <div className="min-h-screen bg-[#0b1121] text-slate-200 p-8 font-sans">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white tracking-wide">Department Head Dashboard</h1>
      </div>

      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {topMetrics.map((metric, index) => (
          <div key={index} className={`bg-[#111827]/80 backdrop-blur-md rounded-xl p-6 border ${metric.color} flex flex-col items-center justify-center transition-transform hover:scale-105 duration-300`}>
            <h3 className="text-sm font-medium text-slate-400 mb-2">{metric.title}</h3>
            <p className={`text-4xl font-bold ${metric.color.split(' ')[1]}`}>
              {metric.title === 'Pending Approvals' ? metric.value : `(${metric.value})`}
            </p>
          </div>
        ))}
      </div>

      {/* Main Grid: Approvals & Skill Gap */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        
        {/* Course Approval Queue */}
        <div className="bg-[#111827]/80 backdrop-blur-md rounded-xl p-6 border border-slate-800 flex flex-col h-full">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-white">Action Required: Approvals</h2>
            <span className="bg-orange-500/10 text-orange-400 border border-orange-500/20 text-xs px-2 py-1 rounded-full">
              {approvalQueue.length} Pending
            </span>
          </div>
          <div className="space-y-4 overflow-y-auto flex-1 pr-2">
            {approvalQueue.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-32 text-slate-500">
                <CheckCircle size={32} className="mb-2 text-emerald-500/50" />
                <p className="text-sm">Queue is empty. Great job!</p>
              </div>
            ) : null}
            {approvalQueue.map((item) => (
              <div key={item.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 rounded-lg bg-slate-800/30 border border-slate-700/50 hover:bg-slate-800/50 transition">
                <div className="mb-3 sm:mb-0">
                  <p className="text-sm font-medium text-white">{item.title}</p>
                  <p className="text-xs text-slate-400 mt-1">By {item.author_name} • <span className="text-orange-400">{item.status}</span></p>
                </div>
                <div className="flex space-x-2 w-full sm:w-auto">
                  <button 
                    onClick={() => handleReview(item.id, item.title)}
                    className="flex-1 sm:flex-none px-3 py-1.5 text-xs font-medium text-indigo-400 border border-indigo-500/50 rounded-md hover:bg-indigo-500/10 transition"
                  >
                    Review
                  </button>
                  <button 
                    onClick={() => handleApprove(item.id, item.title)}
                    disabled={isProcessing}
                    className="flex-1 sm:flex-none px-3 py-1.5 text-xs font-medium text-blue-400 bg-blue-600/20 border border-blue-500/50 rounded-md hover:bg-blue-600/30 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Approve
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skill Gap Heatmap */}
        <div className="bg-[#111827]/80 backdrop-blur-md rounded-xl p-6 border border-slate-800">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-white">Skill Gap Heatmap</h2>
            <button className="text-xs text-blue-400 hover:text-blue-300">View Full Report</button>
          </div>
          <div className="grid grid-cols-4 gap-2 text-center text-xs">
            <div className="col-span-1 text-slate-500 flex items-center justify-end pr-2">Concept Gap</div>
            <div className="bg-red-900/40 text-red-400 border border-red-800/50 rounded p-3 flex flex-col justify-center transition hover:bg-red-900/60 cursor-pointer"><span>Recursion</span><span className="text-[10px] opacity-70">(Fail)</span></div>
            <div className="bg-emerald-900/40 text-emerald-400 border border-emerald-800/50 rounded p-3 flex flex-col justify-center transition hover:bg-emerald-900/60 cursor-pointer"><span>Data Struct</span><span className="text-[10px] opacity-70">(Mastered)</span></div>
            <div className="bg-emerald-900/40 text-emerald-400 border border-emerald-800/50 rounded p-3 flex flex-col justify-center transition hover:bg-emerald-900/60 cursor-pointer"><span>API Integr.</span><span className="text-[10px] opacity-70">(Mastered)</span></div>

            <div className="col-span-1 text-slate-500 flex items-center justify-end pr-2 mt-2">Environment</div>
            <div className="bg-emerald-900/40 text-emerald-400 border border-emerald-800/50 rounded p-3 mt-2 flex flex-col justify-center transition hover:bg-emerald-900/60 cursor-pointer"><span>Charts</span><span className="text-[10px] opacity-70">(Mastered)</span></div>
            <div className="bg-emerald-900/40 text-emerald-400 border border-emerald-800/50 rounded p-3 mt-2 flex flex-col justify-center transition hover:bg-emerald-900/60 cursor-pointer"><span>State Mgmt</span><span className="text-[10px] opacity-70">(Mastered)</span></div>
            <div className="bg-red-900/40 text-red-400 border border-red-800/50 rounded p-3 mt-2 flex flex-col justify-center transition hover:bg-red-900/60 cursor-pointer"><span>Deployment</span><span className="text-[10px] opacity-70">(Fail)</span></div>
          </div>
        </div>
      </div>

      {/* NEW SECTIONS: Alerts and Resources */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        
        {/* System Alerts & Insights */}
        <div className="bg-[#111827]/80 backdrop-blur-md rounded-xl p-6 border border-slate-800 lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="text-purple-400" size={20} />
            <h2 className="text-lg font-semibold text-white">System Alerts & Insights</h2>
          </div>
          <div className="space-y-3">
            {systemAlerts.map((alert, idx) => (
              <div key={idx} className="flex items-start gap-4 p-3 bg-slate-800/30 rounded-lg border border-slate-700/30">
                <div className={`mt-0.5 ${alert.color}`}>
                  <alert.icon size={18} />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-slate-200">{alert.msg}</p>
                </div>
                <span className="text-xs text-slate-500 whitespace-nowrap">{alert.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Resource Utilization */}
        <div className="bg-[#111827]/80 backdrop-blur-md rounded-xl p-6 border border-slate-800">
          <h2 className="text-lg font-semibold text-white mb-4">Resource Utilization</h2>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-400 flex items-center gap-2"><Cpu size={14}/> AI Token Usage</span>
                <span className="text-slate-200">82%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2">
                <div className="bg-orange-500 h-2 rounded-full" style={{ width: '82%' }}></div>
              </div>
              <p className="text-[10px] text-slate-500 mt-1 text-right">Reset in 4 days</p>
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-400 flex items-center gap-2"><Database size={14}/> Storage Allocation</span>
                <span className="text-slate-200">45%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '45%' }}></div>
              </div>
              <p className="text-[10px] text-slate-500 mt-1 text-right">1.2 TB available</p>
            </div>
          </div>
        </div>
      </div>

      {/* Faculty Performance Table */}
      <div className="bg-[#111827]/80 backdrop-blur-md rounded-xl border border-slate-800 overflow-hidden">
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-white">Faculty Performance</h2>
          <button className="text-xs px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded transition border border-slate-700">Export CSV</button>
        </div>
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-800/30 text-slate-400 text-xs uppercase tracking-wider">
                <th className="p-4 font-medium">Name</th>
                <th className="p-4 font-medium">Course Count</th>
                <th className="p-4 font-medium w-1/4">Engagement</th>
                <th className="p-4 font-medium w-1/4">Automation Usage</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-slate-800 text-slate-300">
              {facultyPerformance.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-6 text-center text-slate-500">Loading faculty data...</td>
                </tr>
              ) : null}
              {facultyPerformance.map((faculty) => (
                <tr key={faculty.id} className="hover:bg-slate-800/20 transition">
                  <td className="p-4 flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-300">
                      {faculty.name ? faculty.name.charAt(0) : '?'}
                    </div>
                    <span className="font-medium text-slate-200">{faculty.name}</span>
                  </td>
                  <td className="p-4">{faculty.active_courses}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <span className="w-8 text-xs">{faculty.engagement_percent}%</span>
                      <div className="w-full bg-slate-800 rounded-full h-1.5 max-w-[120px]">
                        <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: `${faculty.engagement_percent}%` }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <span className="w-8 text-xs">{faculty.ai_usage_percent}%</span>
                      <div className="w-full bg-slate-800 rounded-full h-1.5 max-w-[120px]">
                        <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${faculty.ai_usage_percent}%` }}></div>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
    </div>
  );
};

export default DeptHeadDashboard;