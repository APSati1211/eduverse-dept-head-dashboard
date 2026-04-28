import React, { useState } from 'react';
import { User, Shield, Wallet, Key, Loader2 } from 'lucide-react';

const Profile = () => {
  const [fullName, setFullName] = useState("Ankur Sati");
  const [email, setEmail] = useState("ankur@eduverse.edu");
  const [isUpdating, setIsUpdating] = useState(false);

  const handleUpdateInfo = () => {
    setIsUpdating(true);
    // Simulate API call to Django backend (e.g., PATCH /api/users/me/)
    setTimeout(() => {
      setIsUpdating(false);
      alert("Personal details updated successfully!");
    }, 1000);
  };

  const handleWeb3Action = () => {
    alert("Opening Web3 Wallet interface on the Polygon Network...");
  };

  return (
    <div className="p-8 w-full max-w-5xl">
      <h1 className="text-2xl font-bold text-white mb-6">User Profile</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Avatar & Wallet */}
        <div className="space-y-6">
          <div className="bg-[#111827]/80 backdrop-blur-md p-6 rounded-xl border border-slate-800 text-center">
            <div className="w-24 h-24 mx-auto bg-gradient-to-tr from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg mb-4">
              <span className="text-3xl font-bold text-white">
                {fullName.split(' ').map(n => n[0]).join('').substring(0,2).toUpperCase()}
              </span>
            </div>
            <h2 className="text-xl font-bold text-white">{fullName}</h2>
            <p className="text-sm text-blue-400 font-medium">Head of Computer Science</p>
            <p className="text-xs text-slate-500 mt-1">Joined August 2024</p>
          </div>

          <div className="bg-gradient-to-b from-indigo-900/30 to-[#111827] backdrop-blur-md p-6 rounded-xl border border-indigo-800/50">
            <div className="flex items-center gap-3 mb-4">
              <Wallet className="text-indigo-400" size={24} />
              <h2 className="text-lg font-semibold text-white">Web3 Identity</h2>
            </div>
            <p className="text-xs text-slate-400 mb-4">Your custodial wallet for signing faculty credentials and course approvals on the Polygon network.</p>
            <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-700 break-all mb-4">
              <p className="text-xs font-mono text-slate-300">0x71C...9A23</p>
            </div>
            <button 
              onClick={handleWeb3Action}
              className="w-full py-2 text-sm font-medium text-indigo-400 border border-indigo-500/50 rounded-lg hover:bg-indigo-500/10 transition"
            >
              Manage Keys
            </button>
          </div>
        </div>

        {/* Right Column: Details & Security */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="bg-[#111827]/80 backdrop-blur-md p-6 rounded-xl border border-slate-800">
            <div className="flex items-center gap-3 mb-4">
              <User className="text-slate-300" size={24} />
              <h2 className="text-lg font-semibold text-white">Personal Details</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Full Name</label>
                <input 
                  type="text" 
                  value={fullName} 
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" 
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Email Address</label>
                <input 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500" 
                />
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <button 
                onClick={handleUpdateInfo}
                disabled={isUpdating}
                className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 disabled:bg-slate-900 text-white text-sm font-medium rounded-lg transition"
              >
                {isUpdating ? <Loader2 size={16} className="animate-spin" /> : null}
                {isUpdating ? "Updating..." : "Update Info"}
              </button>
            </div>
          </div>

          <div className="bg-[#111827]/80 backdrop-blur-md p-6 rounded-xl border border-slate-800">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="text-emerald-400" size={24} />
              <h2 className="text-lg font-semibold text-white">Security</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-slate-800/30 border border-slate-700/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Key className="text-slate-400" size={20} />
                  <div>
                    <p className="text-white font-medium text-sm">Change Password</p>
                    <p className="text-xs text-slate-500">Last updated 3 months ago</p>
                  </div>
                </div>
                <button onClick={() => alert("Redirecting to password reset flow...")} className="px-3 py-1.5 text-xs font-medium text-slate-300 border border-slate-600 rounded hover:bg-slate-700 transition">Update</button>
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-800/30 border border-slate-700/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Shield className="text-slate-400" size={20} />
                  <div>
                    <p className="text-white font-medium text-sm">Two-Factor Authentication (2FA)</p>
                    <p className="text-xs text-emerald-500">Currently Enabled</p>
                  </div>
                </div>
                <button onClick={() => alert("Opening 2FA settings...")} className="px-3 py-1.5 text-xs font-medium text-slate-300 border border-slate-600 rounded hover:bg-slate-700 transition">Manage</button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;