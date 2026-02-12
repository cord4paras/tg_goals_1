
import React, { useState } from 'react';

interface TaskIntegrationDashboardProps {
  onTaskAdded: () => void;
}

const TaskIntegrationDashboard: React.FC<TaskIntegrationDashboardProps> = ({ onTaskAdded }) => {
  const [integration, setIntegration] = useState<'none' | 'jira' | 'asana'>('none');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [authPlatform, setAuthPlatform] = useState<'Jira' | 'Asana' | null>(null);

  const handleConnect = (platform: 'Jira' | 'Asana') => {
    setAuthPlatform(platform);
    setIsAuthenticating(true);
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsAuthenticating(false);
      setIntegration(authPlatform?.toLowerCase() as any);
      setAuthPlatform(null);
    }, 1500);
  };

  const renderAuthModal = () => {
    if (!isAuthenticating) return null;
    return (
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsAuthenticating(false)}></div>
        <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 p-8 border border-slate-200">
          <div className="flex flex-col items-center text-center space-y-4 mb-8">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${authPlatform === 'Jira' ? 'bg-blue-600' : 'bg-rose-500'}`}>
              <span className="text-white font-black text-2xl">{authPlatform?.charAt(0)}</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">Authenticate with {authPlatform}</h3>
              <p className="text-sm text-slate-500 mt-1">Please enter your workspace details below.</p>
            </div>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Domain / Workspace ID</label>
              <input 
                type="text" 
                placeholder={authPlatform === 'Jira' ? 'your-company.atlassian.net' : 'workspace-name'} 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/5 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Email / Username</label>
              <input 
                type="email" 
                placeholder="hello@company.com" 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/5 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">API Token / Password</label>
              <input 
                type="password" 
                placeholder="••••••••••••" 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/5 transition-all"
                required
              />
            </div>
            <div className="pt-4">
              <button 
                type="submit"
                className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all active:scale-95 ${authPlatform === 'Jira' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-rose-500 hover:bg-rose-600'}`}
              >
                Sign In & Authorize
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-full bg-slate-50 p-8 flex flex-col space-y-8 animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto w-full">
        {integration === 'none' ? (
          <div className="flex flex-col items-center justify-center space-y-12 py-12">
            <div className="text-center space-y-4 max-w-2xl">
              <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Integrate Your Workflow</h1>
              <p className="text-lg text-slate-500 font-medium">Connect with your Jira / Asana account to automatically import and sync your tasks into TeamGrid.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
              {/* Jira Card */}
              <div className="bg-white rounded-[2.5rem] p-10 border border-slate-200 shadow-sm hover:shadow-xl transition-all group flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-10 h-10 text-blue-600" fill="currentColor" viewBox="0 0 24 24"><path d="M1.385 1.458h4.512v11.964l1.373 1.341 1.373-1.341V1.458h4.511v11.964l4.133 4.08 4.133-4.08V1.458H24v11.964L13.141 24.322l-1.373-1.341-1.373 1.341L0 13.422z"/></svg>
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">Jira Software</h3>
                <p className="text-slate-500 font-medium text-sm mb-8">Project management for agile teams.</p>
                <button 
                  onClick={() => handleConnect('Jira')}
                  className="w-full bg-slate-900 hover:bg-blue-600 text-white py-4 rounded-2xl font-bold text-sm uppercase tracking-widest transition-all shadow-lg shadow-slate-200"
                >
                  Connect Jira
                </button>
              </div>

              {/* Asana Card */}
              <div className="bg-white rounded-[2.5rem] p-10 border border-slate-200 shadow-sm hover:shadow-xl transition-all group flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-rose-50 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-10 h-10 text-rose-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z"/></svg>
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">Asana</h3>
                <p className="text-slate-500 font-medium text-sm mb-8">Work anytime, anywhere with Asana.</p>
                <button 
                  onClick={() => handleConnect('Asana')}
                  className="w-full bg-slate-900 hover:bg-rose-500 text-white py-4 rounded-2xl font-bold text-sm uppercase tracking-widest transition-all shadow-lg shadow-slate-200"
                >
                  Connect Asana
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-2 text-slate-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              <span className="text-xs font-bold uppercase tracking-widest">Enterprise Grade Security & OAuth 2.0</span>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${integration === 'jira' ? 'bg-blue-600' : 'bg-rose-500'}`}>
                   <span className="text-white font-black">{integration === 'jira' ? 'J' : 'A'}</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 capitalize">{integration} Workspace</h2>
                  <p className="text-sm text-slate-500 font-medium">Successfully connected as paras@company.com</p>
                </div>
              </div>
              <button 
                onClick={() => setIntegration('none')}
                className="text-slate-400 hover:text-red-500 font-bold text-sm transition-colors"
              >
                Disconnect
              </button>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="px-8 py-6 border-b border-slate-100 bg-slate-50/30 flex items-center justify-between">
                 <h3 className="font-bold text-slate-900">Imported Tasks</h3>
                 <div className="flex space-x-2">
                    <button className="bg-slate-900 text-white text-xs px-4 py-2 rounded-lg font-bold">Sync Now</button>
                 </div>
              </div>
              <div className="divide-y divide-slate-100">
                 {[1, 2, 3, 4].map(i => (
                   <div key={i} className="px-8 py-6 flex items-center justify-between hover:bg-slate-50 transition-colors group">
                      <div className="flex items-center space-x-6">
                        <span className="text-xs font-black text-slate-300">#TG-{100 + i}</span>
                        <div>
                           <p className="text-sm font-bold text-slate-700">Refactor landing page hero section {i}</p>
                           <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Due in {i * 2} days • Priority: High</p>
                        </div>
                      </div>
                      <button 
                        onClick={onTaskAdded}
                        className="bg-slate-100 group-hover:bg-blue-600 group-hover:text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all"
                      >
                        Import
                      </button>
                   </div>
                 ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {renderAuthModal()}
    </div>
  );
};

export default TaskIntegrationDashboard;
