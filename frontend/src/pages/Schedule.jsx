import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Video } from 'lucide-react';

const Schedule = () => {
  const [scheduleItems, setScheduleItems] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8003/api/schedule/')
      .then(res => res.json())
      .then(data => setScheduleItems(data))
      .catch(err => console.error('Error fetching schedule:', err));
  }, []);

  return (
    <div className="p-8 w-full">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Department Schedule</h1>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition">
          + Schedule Event
        </button>
      </div>

      <div className="flex gap-6">
        <div className="w-1/3 bg-[#111827]/80 backdrop-blur-md p-6 rounded-xl border border-slate-800 h-fit">
          <div className="flex items-center gap-2 mb-4 text-white font-semibold">
            <Calendar size={20} className="text-blue-400" /> October 2025
          </div>
          <div className="text-sm text-slate-400 space-y-2">
            <p className="p-2 bg-blue-900/20 text-blue-400 border border-blue-500/20 rounded cursor-pointer">Today ({scheduleItems.length} Events)</p>
            <p className="p-2 hover:bg-slate-800/50 rounded cursor-pointer transition">Tomorrow (1 Event)</p>
            <p className="p-2 hover:bg-slate-800/50 rounded cursor-pointer transition">Next Week</p>
          </div>
        </div>

        <div className="w-2/3 space-y-4">
          {scheduleItems.map((item) => (
            <div key={item.id} className="bg-[#111827]/80 backdrop-blur-md p-5 rounded-xl border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex flex-col items-center justify-center p-3 bg-slate-800/50 rounded-lg border border-slate-700 min-w-[80px]">
                  <Clock size={16} className="text-slate-400 mb-1" />
                  <span className="text-xs font-bold text-slate-200">{item.event_time}</span>
                </div>
                <div>
                  <h3 className="text-white font-medium text-lg">{item.title}</h3>
                  <p className="text-sm text-slate-400">{item.event_type} • Host: {item.host}</p>
                </div>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-indigo-400 bg-indigo-500/10 border border-indigo-500/30 rounded-lg hover:bg-indigo-500/20 transition">
                <Video size={16} /> Join
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Schedule;