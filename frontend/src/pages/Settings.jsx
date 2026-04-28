import React, { useState } from 'react';
import { Sliders, CheckCircle, BrainCircuit, Building, Loader2 } from 'lucide-react';

const Settings = () => {
  // State for all setting values
  const [departmentName, setDepartmentName] = useState("Computer Science");
  const [passingScore, setPassingScore] = useState(85);
  const [autoRemediation, setAutoRemediation] = useState(true);
  const [requireApproval, setRequireApproval] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    // Simulate API call to Django backend (e.g., PUT /api/settings/)
    setTimeout(() => {
      setIsSaving(false);
      alert(`Settings Saved Successfully!\nDepartment: ${departmentName}\nBKT Mastery Target: ${passingScore}%`);
    }, 1200);
  };

  return (
    <div className="p-8 w-full max-w-5xl">
      <h1 className="text-2xl font-bold text-white mb-6">Department Settings</h1>
      
      <div className="space-y-6">
        {/* Department Info */}
        <div className="bg-[#111827]/80 backdrop-blur-md p-6 rounded-xl border border-slate-800">
          <div className="flex items-center gap-3 mb-4">
            <Building className="text-blue-400" size={24} />
            <h2 className="text-lg font-semibold text-white">Department Information</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-slate-400 uppercase tracking-wide mb-1">Department Name</label>
              <input 
                type="text" 
                value={departmentName} 
                onChange={(e) => setDepartmentName(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 transition" 
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 uppercase tracking-wide mb-1">Department Code</label>
              <input type="text" value="CS-ENG" disabled className="w-full bg-slate-900/50 border border-slate-800 rounded-lg px-4 py-2 text-slate-500 cursor-not-allowed" />
            </div>
          </div>
        </div>

        {/* Academic Rules / Passing Standards */}
        <div className="bg-[#111827]/80 backdrop-blur-md p-6 rounded-xl border border-slate-800">
          <div className="flex items-center gap-3 mb-4">
            <Sliders className="text-indigo-400" size={24} />
            <h2 className="text-lg font-semibold text-white">Academic Thresholds</h2>
          </div>
          <p className="text-sm text-slate-400 mb-6">Configure the Bayesian Knowledge Tracing (BKT) probability required to mark a concept as "Mastered".</p>
          
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-slate-300 font-medium">BKT Mastery Target</span>
              <span className="text-indigo-400 font-bold">{passingScore}%</span>
            </div>
            <input 
              type="range" 
              min="50" max="99" 
              value={passingScore}
              onChange={(e) => setPassingScore(e.target.value)}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500" 
            />
            <div className="flex justify-between text-xs text-slate-500 mt-2">
              <span>Lenient (50%)</span>
              <span>Strict (99%)</span>
            </div>
          </div>
        </div>

        {/* AI Assistant Rules */}
        <div className="bg-[#111827]/80 backdrop-blur-md p-6 rounded-xl border border-slate-800">
          <div className="flex items-center gap-3 mb-4">
            <BrainCircuit className="text-purple-400" size={24} />
            <h2 className="text-lg font-semibold text-white">AI Automation Rules</h2>
          </div>
          
          <div className="space-y-4">
            <label className="flex items-center justify-between p-4 bg-slate-800/30 border border-slate-700/50 rounded-lg cursor-pointer hover:bg-slate-800/50 transition">
              <div>
                <p className="text-white font-medium">Auto-Remediation</p>
                <p className="text-xs text-slate-400 mt-1">Allow AI to automatically assign remedial labs if student drops below threshold.</p>
              </div>
              <input 
                type="checkbox" 
                checked={autoRemediation}
                onChange={() => setAutoRemediation(!autoRemediation)}
                className="w-5 h-5 accent-purple-500 rounded bg-slate-700 border-slate-600 cursor-pointer" 
              />
            </label>

            <label className="flex items-center justify-between p-4 bg-slate-800/30 border border-slate-700/50 rounded-lg cursor-pointer hover:bg-slate-800/50 transition">
              <div>
                <p className="text-white font-medium">Require Faculty Approval for AI Quizzes</p>
                <p className="text-xs text-slate-400 mt-1">Route all AI-generated assessments to the Course Approval queue.</p>
              </div>
              <input 
                type="checkbox" 
                checked={requireApproval}
                onChange={() => setRequireApproval(!requireApproval)}
                className="w-5 h-5 accent-purple-500 rounded bg-slate-700 border-slate-600 cursor-pointer" 
              />
            </label>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white font-medium rounded-lg shadow-lg transition"
          >
            {isSaving ? <Loader2 size={18} className="animate-spin" /> : <CheckCircle size={18} />}
            {isSaving ? "Saving..." : "Save Configuration"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;