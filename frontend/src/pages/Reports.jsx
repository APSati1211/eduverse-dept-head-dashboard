import React from 'react';
import { BarChart2, Download, FileText } from 'lucide-react';

const Reports = () => {
  const reportsList = [
    { name: 'End of Semester Mastery Report', type: 'CSV / PDF', date: 'Oct 20, 2025', size: '2.4 MB' },
    { name: 'Faculty AI Utilization Metrics', type: 'CSV', date: 'Oct 15, 2025', size: '1.1 MB' },
    { name: 'Student Drop-off & Remediation Logs', type: 'JSON', date: 'Oct 01, 2025', size: '4.8 MB' },
  ];

  return (
    <div className="p-8 w-full">
      <h1 className="text-2xl font-bold text-white mb-6">Department Reports & Analytics</h1>

      {/* Quick Stats Banner */}
      <div className="bg-[#111827]/80 backdrop-blur-md p-6 rounded-xl border border-slate-800 mb-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-900/30 rounded-lg">
            <BarChart2 className="text-blue-400" size={24} />
          </div>
          <div>
            <h3 className="text-white font-semibold">Generate Custom Report</h3>
            <p className="text-sm text-slate-400">Export BKT data, Blockchain minting logs, or faculty stats.</p>
          </div>
        </div>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition flex items-center gap-2">
          Configure Export
        </button>
      </div>

      {/* Generated Reports Table */}
      <div className="bg-[#111827]/80 backdrop-blur-md rounded-xl border border-slate-800">
        <div className="p-6 border-b border-slate-800 flex items-center gap-2">
          <FileText size={20} className="text-slate-400" />
          <h2 className="text-lg font-semibold text-white">Recent Automated Reports</h2>
        </div>
        <div className="p-0">
          <table className="w-full text-left">
            <thead className="bg-slate-800/30 text-slate-400 text-xs uppercase tracking-wider">
              <tr>
                <th className="p-4 font-medium">Report Name</th>
                <th className="p-4 font-medium">Format</th>
                <th className="p-4 font-medium">Generated On</th>
                <th className="p-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300 text-sm">
              {reportsList.map((report, idx) => (
                <tr key={idx} className="hover:bg-slate-800/20 transition group">
                  <td className="p-4 font-medium text-white">{report.name}</td>
                  <td className="p-4"><span className="px-2 py-1 bg-slate-800 text-xs rounded border border-slate-700">{report.type}</span></td>
                  <td className="p-4 text-slate-400">{report.date} ({report.size})</td>
                  <td className="p-4 text-right">
                    <button className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-slate-300 bg-slate-800 border border-slate-700 rounded hover:bg-slate-700 hover:text-white transition">
                      <Download size={14} /> Download
                    </button>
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

export default Reports;