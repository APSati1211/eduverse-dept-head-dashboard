import React from 'react';
import { LayoutDashboard, Users, CheckSquare, ShieldCheck, TrendingUp, Briefcase, Calendar, FileText, Settings, User, LogOut, GraduationCap } from 'lucide-react';

const Sidebar = ({ activeItem, setActiveItem }) => {
  const mainNavigation = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'My Faculty', icon: Users },
    { name: 'Course Approval', icon: CheckSquare, badge: '3' },
    { name: 'QA Audit', icon: ShieldCheck },
    { name: 'Student Progress', icon: TrendingUp },
    { name: 'Industry Connect', icon: Briefcase },
    { name: 'Schedule', icon: Calendar },
    { name: 'Reports', icon: FileText },
  ];

  const bottomNavigation = [
    { name: 'Settings', icon: Settings },
    { name: 'Profile', icon: User },
    { name: 'Logout', icon: LogOut },
  ];

  return (
    <div className="w-64 h-screen bg-[#0b1121] text-slate-300 flex flex-col border-r border-slate-800 font-sans shrink-0">
      <div className="p-6 flex items-center space-x-3">
        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(37,99,235,0.5)]">
          <GraduationCap className="text-white" size={24} />
        </div>
        <div>
          <h1 className="text-white font-bold text-lg tracking-wide">EduVerse</h1>
          <p className="text-xs text-blue-400 font-medium">Dept. Head</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        {mainNavigation.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.name;
          return (
            <button
              key={item.name}
              onClick={() => setActiveItem(item.name)}
              className={`w-full flex items-center justify-between px-3 py-3 rounded-lg transition-all duration-200 group ${
                isActive ? 'bg-blue-900/30 text-blue-400 border border-blue-500/30 shadow-[inset_4px_0_0_0_rgba(59,130,246,1)]' : 'hover:bg-slate-800/50 hover:text-white'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon size={20} className={isActive ? 'text-blue-400' : 'text-slate-500 group-hover:text-slate-300'} />
                <span className="text-sm font-medium">{item.name}</span>
              </div>
              {item.badge && (
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isActive ? 'bg-orange-500/20 text-orange-400' : 'bg-orange-500/10 text-orange-500'}`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800 space-y-1">
        {bottomNavigation.map((item) => (
          <button key={item.name} className="w-full flex items-center space-x-3 px-3 py-3 rounded-lg hover:bg-slate-800/50 hover:text-white text-slate-400 transition-colors">
            <item.icon size={20} className="text-slate-500" />
            <span className="text-sm font-medium">{item.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;