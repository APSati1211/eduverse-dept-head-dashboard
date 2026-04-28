import React from 'react';
import { LogOut, AlertTriangle } from 'lucide-react';

// Note we added setIsAuthenticated to the props
const Logout = ({ setActivePage, setIsAuthenticated }) => {
  
  const handleLogout = () => {
    // 1. Clear any local storage/tokens if you implement JWT later
    localStorage.removeItem('token');
    
    // 2. Set authenticated state back to false, instantly throwing the user to the Login page
    setIsAuthenticated(false);
    
    // 3. Reset the internal router back to Dashboard for their next login
    setActivePage('Dashboard');
  };

  return (
    <div className="p-8 w-full h-full flex flex-col items-center justify-center">
      <div className="bg-[#111827]/90 backdrop-blur-xl p-8 rounded-2xl border border-slate-800 shadow-2xl max-w-md w-full text-center">
        
        <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-red-500/20">
          <LogOut className="text-red-400" size={32} />
        </div>
        
        <h2 className="text-2xl font-bold text-white mb-2">End Session?</h2>
        <p className="text-slate-400 text-sm mb-6">
          Are you sure you want to log out of the EduVerse Department Head Console? Unsaved curriculum approvals will be preserved.
        </p>

        <div className="flex items-center gap-4 bg-orange-900/20 border border-orange-500/30 p-3 rounded-lg mb-8 text-left">
          <AlertTriangle className="text-orange-400 shrink-0" size={20} />
          <p className="text-xs text-orange-200">Ensure your Web3 wallet transactions have fully synced before logging out.</p>
        </div>

        <div className="flex flex-col gap-3">
          <button 
            onClick={handleLogout}
            className="w-full py-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/50 font-semibold rounded-lg transition"
          >
            Yes, Log Me Out
          </button>
          <button 
            onClick={() => setActivePage('Dashboard')}
            className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-lg transition"
          >
            Cancel, Return to Dashboard
          </button>
        </div>

      </div>
    </div>
  );
};

export default Logout;