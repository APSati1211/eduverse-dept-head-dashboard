import React from 'react';

const PlaceholderPage = ({ title, description }) => (
  <div className="p-8 w-full flex items-center justify-center h-full">
    <div className="text-center bg-[#111827]/80 backdrop-blur-md p-10 rounded-2xl border border-slate-800 shadow-xl max-w-md">
      <h2 className="text-2xl font-bold text-blue-400 mb-4">{title} Module</h2>
      <p className="text-slate-400 mb-6">{description}</p>
      <div className="inline-block px-4 py-2 bg-slate-800/50 border border-slate-700 text-slate-300 rounded-lg text-sm">
        Coming soon in EduVerse v2.0
      </div>
    </div>
  </div>
);

export default PlaceholderPage;