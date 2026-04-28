import React from 'react';
import { AlertTriangle, Clock } from 'lucide-react';

const QAAudit = () => {
  return (
    <div className="p-8 w-full">
      <h1 className="text-2xl font-bold text-white mb-6">Quality Assurance (QA) Audit</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#111827]/80 backdrop-blur-md p-6 rounded-xl border border-red-900/50">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="text-red-400" size={24} />
            <h2 className="text-lg font-semibold text-white">Assessment Integrity Flags</h2>
          </div>
          <p className="text-sm text-slate-400 mb-4">Courses flagged for high BKT "Guess Probability" P(G).</p>
          <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700 flex justify-between items-center">
            <div>
              <p className="text-slate-200 font-medium">CS101: Basic Syntax Quiz</p>
              <p className="text-xs text-red-400 mt-1">Guess Rate: 42% (Abnormal)</p>
            </div>
            <button className="px-3 py-1 text-xs text-slate-300 border border-slate-600 rounded hover:bg-slate-700 transition">Audit Quiz</button>
          </div>
        </div>

        <div className="bg-[#111827]/80 backdrop-blur-md p-6 rounded-xl border border-orange-900/50">
          <div className="flex items-center gap-3 mb-4">
            <Clock className="text-orange-400" size={24} />
            <h2 className="text-lg font-semibold text-white">Content Freshness</h2>
          </div>
          <p className="text-sm text-slate-400 mb-4">Nodes not updated in > 1 year.</p>
          <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700 flex justify-between items-center">
            <div>
              <p className="text-slate-200 font-medium">Web3 Foundations: Ethereum</p>
              <p className="text-xs text-orange-400 mt-1">Last Updated: Jan 2024</p>
            </div>
            <button className="px-3 py-1 text-xs text-slate-300 border border-slate-600 rounded hover:bg-slate-700 transition">Ping Faculty</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QAAudit;