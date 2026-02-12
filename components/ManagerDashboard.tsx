
import React, { useState, useMemo } from 'react';
import { GoalItem, User, Status, ItemType } from '../types';
import StatusBadge from './StatusBadge';

interface ManagerDashboardProps {
  goals: GoalItem[];
  teamMembers: User[];
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onEdit: (goal: GoalItem) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
}

const ManagerDashboard: React.FC<ManagerDashboardProps> = ({ 
  goals, 
  teamMembers, 
  onApprove, 
  onReject, 
  onEdit, 
  onDelete,
  onAdd 
}) => {
  const [selectedUser, setSelectedUser] = useState<string>('all');
  const [selectedMonth, setSelectedMonth] = useState<number>(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June', 
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const years = [2023, 2024, 2025];

  const filteredGoals = useMemo(() => {
    return goals.filter(g => {
      const userMatch = selectedUser === 'all' || g.userId === selectedUser;
      const dateMatch = g.month === selectedMonth && g.year === selectedYear;
      return userMatch && dateMatch;
    });
  }, [goals, selectedUser, selectedMonth, selectedYear]);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black tracking-tighter">Team Oversight</h1>
          <p className="text-slate-400 mt-1">Audit team commitments, resolve pending items, and assign new tasks.</p>
        </div>
        <button 
          onClick={onAdd}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-2xl font-bold shadow-2xl shadow-indigo-900/30 transition-all flex items-center justify-center space-x-3 transform hover:-translate-y-0.5"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <span>Assign Task/Goal</span>
        </button>
      </div>

      <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 flex flex-wrap gap-6 items-end shadow-lg">
        <div className="flex-1 min-w-[240px]">
          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2.5">Team Resource</label>
          <div className="relative">
            <select 
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all appearance-none"
            >
              <option value="all">Every Member</option>
              {teamMembers.map(user => (
                <option key={user.id} value={user.id}>{user.name}</option>
              ))}
            </select>
            <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
          </div>
        </div>

        <div className="flex-[0.6] min-w-[160px]">
          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2.5">Audit Month</label>
          <div className="relative">
            <select 
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(Number(e.target.value))}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all appearance-none"
            >
              {months.map((m, idx) => (
                <option key={m} value={idx}>{m}</option>
              ))}
            </select>
            <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
          </div>
        </div>

        <div className="flex-[0.4] min-w-[120px]">
          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2.5">Audit Year</label>
          <div className="relative">
            <select 
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all appearance-none"
            >
              {years.map(y => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
            <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
          </div>
        </div>

        <button 
          onClick={() => {
            setSelectedUser('all');
            setSelectedMonth(new Date().getMonth());
            setSelectedYear(new Date().getFullYear());
          }}
          className="h-[46px] px-6 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all text-xs font-bold uppercase tracking-widest border border-transparent hover:border-slate-700"
        >
          Reset
        </button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
        <div className="px-6 py-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
          <h3 className="font-bold text-xl tracking-tight">Record Audit View</h3>
          <div className="flex items-center space-x-3">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Viewing:</span>
            <span className="bg-indigo-500/10 text-indigo-400 text-xs px-3 py-1 rounded-full font-black border border-indigo-500/20">
              {filteredGoals.length} Records found
            </span>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-950/40 text-slate-500 text-[10px] uppercase font-black tracking-widest">
                <th className="px-6 py-6">Responsible Party</th>
                <th className="px-6 py-6">Objective Details</th>
                <th className="px-6 py-6">Classification</th>
                <th className="px-6 py-6 text-center">Status</th>
                <th className="px-6 py-6 text-right">Approval Actions</th>
                <th className="px-6 py-6 text-right">Manage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredGoals.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-24 text-center">
                    <div className="flex flex-col items-center space-y-4">
                      <div className="w-16 h-16 rounded-full bg-slate-800/50 flex items-center justify-center text-slate-600">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      </div>
                      <p className="text-slate-500 font-medium text-lg">No records found for the selected period.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredGoals.map((goal) => (
                  <tr key={goal.id} className="hover:bg-slate-800/30 transition-all group">
                    <td className="px-6 py-6 whitespace-nowrap">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-700 flex items-center justify-center text-xs font-black text-white shadow-lg">
                          {goal.userName.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-bold text-slate-100 leading-none">{goal.userName}</p>
                          <p className="text-[10px] text-slate-500 mt-1 font-bold uppercase tracking-tighter">Contributor</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-6 max-w-sm">
                      <p className="font-bold text-slate-200 group-hover:text-indigo-400 transition-colors">{goal.title}</p>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-1">{goal.description}</p>
                    </td>
                    <td className="px-6 py-6">
                      <span className={`text-[10px] font-black px-2.5 py-1 rounded-lg uppercase border ${
                        goal.type === ItemType.GOAL 
                          ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' 
                          : 'bg-slate-800/50 text-slate-500 border-slate-700/50'
                      }`}>
                        {goal.type}
                      </span>
                    </td>
                    <td className="px-6 py-6 text-center">
                      <StatusBadge status={goal.status} />
                    </td>
                    <td className="px-6 py-6 whitespace-nowrap">
                      <div className="flex items-center justify-end space-x-2">
                        {goal.status !== Status.APPROVED && (
                          <button 
                            onClick={() => onApprove(goal.id)}
                            className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-black shadow-lg shadow-emerald-900/20 transition-all border border-emerald-500/20"
                          >
                            Approve
                          </button>
                        )}
                        {goal.status !== Status.REJECTED && (
                          <button 
                            onClick={() => onReject(goal.id)}
                            className="bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-white px-4 py-2 rounded-xl text-xs font-black border border-red-600/20 transition-all"
                          >
                            Reject
                          </button>
                        )}
                        {goal.status === Status.APPROVED && (
                          <div className="bg-emerald-500/10 text-emerald-500 text-[10px] px-3 py-1.5 rounded-lg font-black border border-emerald-500/20 flex items-center space-x-1.5">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" /></svg>
                            <span>Ready</span>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex items-center justify-end space-x-3 opacity-0 group-hover:opacity-100 transition-all">
                        <button 
                          onClick={() => onEdit(goal)}
                          className="p-2 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-blue-400 transition-all border border-transparent hover:border-slate-700"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                        </button>
                        <button 
                          onClick={() => onDelete(goal.id)}
                          className="p-2 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-red-500 transition-all border border-transparent hover:border-slate-700"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;
