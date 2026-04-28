import React, { useState, useEffect } from 'react';
import { Briefcase, ExternalLink, Calendar as CalendarIcon } from 'lucide-react';

const IndustryConnect = () => {
  const [partners, setPartners] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8003/api/partners/')
      .then(res => res.json())
      .then(data => setPartners(data))
      .catch(err => console.error('Error fetching partners:', err));
  }, []);

  return (
    <div className="p-8 w-full">
      <h1 className="text-2xl font-bold text-white mb-6">Industry & Alumni Connect</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-900/40 to-[#111827] p-6 rounded-xl border border-blue-800/50">
          <h3 className="text-blue-400 text-sm font-medium mb-1">Active Industry Partners</h3>
          <p className="text-3xl font-bold text-white">{partners.length}</p>
        </div>
        <div className="bg-gradient-to-br from-purple-900/40 to-[#111827] p-6 rounded-xl border border-purple-800/50">
          <h3 className="text-purple-400 text-sm font-medium mb-1">Upcoming Events</h3>
          <p className="text-3xl font-bold text-white">{partners.filter(p => p.status === 'Scheduled').length}</p>
        </div>
        <div className="bg-gradient-to-br from-emerald-900/40 to-[#111827] p-6 rounded-xl border border-emerald-800/50">
          <h3 className="text-emerald-400 text-sm font-medium mb-1">Students Placed (YTD)</h3>
          <p className="text-3xl font-bold text-white">85</p>
        </div>
      </div>

      <div className="bg-[#111827]/80 backdrop-blur-md rounded-xl border border-slate-800">
        <div className="p-6 border-b border-slate-800">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <Briefcase size={20} className="text-slate-400" /> Corporate Engagements
          </h2>
        </div>
        <div className="p-6 grid gap-4">
          {partners.map((partner) => (
            <div key={partner.id} className="flex flex-col md:flex-row justify-between items-start md:items-center p-4 bg-slate-800/30 border border-slate-700/50 rounded-lg hover:bg-slate-800/50 transition">
              <div>
                <h3 className="text-white font-medium text-lg">{partner.company}</h3>
                <p className="text-sm text-indigo-400">{partner.engagement_type}</p>
              </div>
              <div className="mt-4 md:mt-0 flex items-center gap-4">
                <div className="text-right flex flex-col items-end">
                  <span className="text-xs text-slate-400 flex items-center gap-1"><CalendarIcon size={12}/> Next Event</span>
                  <span className="text-sm text-slate-200">{partner.next_event}</span>
                </div>
                <button className="p-2 text-slate-400 hover:text-white bg-slate-800 rounded border border-slate-700">
                  <ExternalLink size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default IndustryConnect;