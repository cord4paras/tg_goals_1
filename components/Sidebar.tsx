
import React, { useState } from 'react';
import { Role } from '../types';

interface SidebarProps {
  role: Role;
  activeView: 'goals' | 'tasks' | 'org' | 'dashboard';
  onViewChange: (view: 'goals' | 'tasks' | 'org' | 'dashboard') => void;
}

const Sidebar: React.FC<SidebarProps> = ({ role, activeView, onViewChange }) => {
  const [isGoalsExpanded, setIsGoalsExpanded] = useState(true);

  const navItems = [
    {
      id: 'dashboard', label: 'Dashboard', icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
      )
    },
    {
      id: 'goals-group', label: 'Goals & Tasks', isGroup: true, icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
      ), subItems: [
        { id: 'goals', label: 'My Goals' },
        { id: 'tasks', label: 'My Tasks' }
      ]
    },
    {
      id: 'org', label: 'Org Intelligence', icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
      )
    },
    {
      id: 'summary', label: 'Work Summary', icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
      )
    },
    {
      id: 'projects', label: 'Manage Projects', icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2z" /></svg>
      )
    },
    {
      id: 'management', label: 'Team Management', icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
      )
    },
    {
      id: 'ask', label: 'Ask TeamGrid', icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
      ), beta: true
    },
    {
      id: 'settings', label: 'Settings', icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
      )
    },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-[260px] bg-[#000000] border-r border-slate-900 p-4 space-y-4">
      {/* Logo Area */}
      <div className="flex items-center space-x-2 px-2 py-4 mb-2">
        <div className="relative w-8 h-8 flex items-center justify-center">
          <div className="absolute w-2 h-4 bg-blue-500 rounded-full rotate-[30deg] translate-x-[-4px] translate-y-[-2px]"></div>
          <div className="absolute w-2 h-4 bg-emerald-500 rounded-full rotate-[90deg] translate-x-[2px] translate-y-[-6px]"></div>
          <div className="absolute w-2 h-4 bg-pink-500 rounded-full rotate-[-30deg] translate-x-[6px] translate-y-[-2px]"></div>
          <div className="absolute w-2 h-4 bg-purple-500 rounded-full rotate-[150deg] translate-x-[4px] translate-y-[6px]"></div>
          <div className="absolute w-2 h-4 bg-indigo-500 rounded-full rotate-[-90deg] translate-x-[-2px] translate-y-[8px]"></div>
        </div>
        <span className="text-[22px] font-bold tracking-tight text-white">TeamGrid</span>
      </div>

      {/* Main Nav */}
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          if (item.isGroup) {
            return (
              <div key={item.id} className="space-y-1">
                <button
                  onClick={() => setIsGoalsExpanded(!isGoalsExpanded)}
                  className={`w-full flex items-center space-x-3.5 px-4 py-2.5 rounded-lg transition-all duration-200 group text-slate-400 hover:text-white`}
                >
                  <span className={`transition-colors text-slate-500 group-hover:text-white`}>
                    {item.icon}
                  </span>
                  <span className="font-bold text-[14px] flex-1 text-left">{item.label}</span>
                  <svg 
                    className={`w-4 h-4 transition-transform duration-200 ${isGoalsExpanded ? 'rotate-180' : ''}`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {isGoalsExpanded && (
                  <div className="pl-12 space-y-1">
                    {item.subItems?.map((sub) => (
                      <button
                        key={sub.id}
                        onClick={() => onViewChange(sub.id as any)}
                        className={`w-full flex items-center space-x-3.5 py-2 rounded-lg transition-all duration-200 group ${
                          activeView === sub.id 
                            ? 'text-white' 
                            : 'text-slate-500 hover:text-slate-300'
                        }`}
                      >
                        <span className={`font-bold text-[13px] text-left ${activeView === sub.id ? 'underline underline-offset-4 decoration-blue-500 decoration-2' : ''}`}>
                          {sub.label}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          const isDashboardActive = item.id === 'dashboard' && activeView === 'dashboard';

          return (
            <button
              key={item.id}
              onClick={() => {
                if (item.id === 'org') onViewChange('org');
                if (item.id === 'dashboard') onViewChange('dashboard');
              }}
              className={`w-full flex items-center space-x-3.5 px-4 py-2.5 rounded-lg transition-all duration-200 group ${
                isDashboardActive
                  ? 'bg-[#1a1a1a] text-white border border-slate-800 shadow-sm' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span className={`transition-colors ${isDashboardActive ? 'text-white' : 'text-slate-500 group-hover:text-white'}`}>
                {item.icon}
              </span>
              <span className="font-bold text-[14px] flex-1 text-left">{item.label}</span>
              {item.beta && (
                <span className="bg-gradient-to-r from-purple-500 to-blue-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                  Beta
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="pt-4 border-t border-slate-900 space-y-4">
        <button className="w-full flex items-center space-x-3.5 px-4 py-2 text-slate-400 hover:text-white transition-all group">
          <svg className="w-5 h-5 text-slate-500 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
          <span className="text-[14px] font-bold">Download Desktop App</span>
        </button>
        
        <div className="bg-[#000] pt-4 px-2 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[14px] font-bold text-white">hello@teamgrid.ai</span>
            <span className="text-[12px] text-slate-500 font-medium">org_admin</span>
          </div>
          <div className="flex items-center space-x-3">
             <button className="p-2 bg-[#1a1a1a] rounded-lg text-slate-400 hover:text-white border border-slate-800">
               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
             </button>
             <button className="text-slate-400 hover:text-white">
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
             </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
