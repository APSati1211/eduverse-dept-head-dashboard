import React, { useState, useEffect } from 'react';

const CourseApproval = () => {
  const [queue, setQueue] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8003/api/approvals/')
      .then(res => res.json())
      .then(data => setQueue(data))
      .catch(err => console.error('Error fetching approvals:', err));
  }, []);

  return (
    <div className="p-8 w-full">
      <h1 className="text-2xl font-bold text-white mb-6">Course Approval Queue</h1>
      <p className="text-slate-400 mb-8">Review AI-generated content, quiz validity, and Knowledge Graph dependencies before publishing.</p>
      <div className="space-y-4">
        {queue.length === 0 ? (
          <p className="text-slate-400">No pending approvals.</p>
        ) : (
          queue.map(course => (
            <div key={course.id} className="bg-[#111827]/80 backdrop-blur-md p-6 rounded-xl border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-white">{course.title}</h3>
                  <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded">
                    {course.submission_type}
                  </span>
                </div>
                <p className="text-sm text-slate-400">Submitted by {course.author_name} • {course.submitted_date}</p>
              </div>
              <div className="flex space-x-3 w-full md:w-auto">
                <button className="flex-1 md:flex-none px-4 py-2 text-sm font-medium text-red-400 border border-red-500/50 rounded-md hover:bg-red-500/10 transition">Request Changes</button>
                <button className="flex-1 md:flex-none px-4 py-2 text-sm font-medium text-blue-400 bg-blue-600/20 border border-blue-500/50 rounded-md hover:bg-blue-600/30 transition">Review & Approve</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CourseApproval;