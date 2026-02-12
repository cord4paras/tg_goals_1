
import React from 'react';

const OrgTree: React.FC = () => {
  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold flex items-center space-x-2">
          <span>Reports</span>
          <span className="text-amber-400 text-sm">💡</span>
        </h1>
        <p className="text-slate-400 mt-2">View analytics and generate reports. Analyze team performance, organizational structure, and productivity insights.</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl min-h-[600px] flex flex-col">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <h2 className="text-xl font-bold">Organizational Tree</h2>
          <div className="flex items-center space-x-6 text-xs font-bold text-slate-500 uppercase tracking-widest">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 bg-blue-500 rounded-sm"></span>
              <span>Direct Team Reporting</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 bg-indigo-500 rounded-sm"></span>
              <span>Indirect Team Reporting</span>
            </div>
            <div className="flex items-center space-x-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              <span>37 Total Members</span>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="relative mb-12">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <input 
              type="text" 
              placeholder="Search members by name, email, or position..." 
              className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-12 pr-4 text-slate-300 focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-700"
            />
          </div>

          <div className="flex flex-col items-center space-y-12">
            {/* Tree Mockup */}
            <div className="relative">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-blue-900/30 flex items-center justify-center text-[10px] font-bold text-blue-400 border border-blue-500/30">1</div>
              <div className="w-48 bg-slate-800 border border-slate-700 rounded-xl p-6 text-center shadow-lg">
                <h4 className="font-bold text-slate-300">CEO</h4>
                <p className="text-xs text-slate-500 mt-2 italic bg-slate-900 rounded py-1">No members</p>
              </div>
              <div className="w-px h-12 bg-slate-800 mx-auto mt-0"></div>
            </div>

            <div className="relative">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-blue-900/30 flex items-center justify-center text-[10px] font-bold text-blue-400 border border-blue-500/30">2</div>
              <div className="w-64 bg-slate-800 border border-slate-700 rounded-xl p-6 text-center shadow-xl">
                <h4 className="font-bold text-slate-100 mb-4">Program Manager</h4>
                <div className="flex items-center justify-center space-x-2">
                   <div className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 flex items-center space-x-3">
                     <span className="text-xs font-medium">Anirudh Kuma...</span>
                     <span className="text-[10px] font-bold bg-blue-500/20 text-blue-400 px-1.5 rounded">3</span>
                     <span className="text-[10px] font-bold bg-indigo-500/20 text-indigo-400 px-1.5 rounded">19</span>
                   </div>
                </div>
              </div>
              <div className="w-px h-12 bg-slate-800 mx-auto mt-0"></div>
            </div>

            <div className="flex space-x-8 relative">
               <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-blue-900/30 flex items-center justify-center text-[10px] font-bold text-blue-400 border border-blue-500/30">3</div>
               {[ 'Project Manager', 'Technical Lead', 'Admin & HR', 'Project Specialist' ].map(title => (
                 <div key={title} className="w-40 bg-slate-800/50 border border-slate-700/50 rounded-xl py-4 text-center text-xs font-bold text-slate-400">
                   {title}
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrgTree;
