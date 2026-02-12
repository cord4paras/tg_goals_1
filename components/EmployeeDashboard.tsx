
import React, { useMemo } from 'react';
import { GoalItem, Status, ItemType } from '../types';

interface EmployeeDashboardProps {
  goals: GoalItem[];
  onAdd: () => void;
  onMonthSelect: (month: number, year: number) => void;
}

const EmployeeDashboard: React.FC<EmployeeDashboardProps> = ({ goals, onAdd, onMonthSelect }) => {
  // Generate summaries based on actual goal data and a fixed list of recent months
  const monthlySummaries = useMemo(() => {
    const months = [
      { name: 'February 2026', val: 1, year: 2026 },
      { name: 'January 2026', val: 0, year: 2026 },
      { name: 'December 2025', val: 11, year: 2025 },
      { name: 'November 2025', val: 10, year: 2025 },
      { name: 'October 2025', val: 9, year: 2025 },
      { name: 'September 2025', val: 8, year: 2025 },
    ];

    return months.map(m => {
      const monthGoals = goals.filter(g => g.month === m.val && g.year === m.year);
      const submittedCount = monthGoals.length;
      const approvedCount = monthGoals.filter(g => g.status === Status.APPROVED).length;
      
      // Basic simulation of completed vs not completed for UI purposes
      const completedCount = monthGoals.filter(g => (g.achieved || 0) >= (g.targetValue || 100)).length;
      const notCompletedCount = submittedCount - completedCount;

      let status = 'Not Submitted';
      if (submittedCount > 0) {
        status = approvedCount === submittedCount ? 'Completed' : 'Pending Review';
      }

      // Mock rating for January 2026
      let rating = '0.00';
      if (m.val === 0 && m.year === 2026 && submittedCount > 0) {
        rating = '8.50';
      } else if (submittedCount > 0 && approvedCount === submittedCount) {
        rating = '7.00'; // Generic rating for other completed months
      }

      return {
        month: m.name,
        monthVal: m.val,
        yearVal: m.year,
        submitted: submittedCount > 0 ? submittedCount : '--',
        approved: submittedCount > 0 ? approvedCount : '--',
        completed: submittedCount > 0 ? completedCount : '--',
        notCompleted: submittedCount > 0 ? notCompletedCount : '--',
        status: status,
        rating: rating
      };
    });
  }, [goals]);

  return (
    <div className="min-h-full flex flex-col animate-in fade-in duration-500">
      {/* Sub Header / Tabs Area */}
      <div className="bg-white border-b border-slate-200 px-8 py-3 shadow-sm -mx-4 md:-mx-8 -mt-4 md:-mt-8 mb-8">
        <div className="max-w-7xl mx-auto flex items-center">
          <nav className="flex space-x-8">
            <button className="text-slate-900 font-bold text-sm border-b-2 border-slate-900 pb-3 -mb-[13px] relative z-10 transition-colors">
              My Goals
            </button>
            <button className="text-slate-400 font-bold text-sm hover:text-slate-600 transition-colors pb-3 -mb-[13px]">
              Summary
            </button>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full space-y-6">
        {/* Redesigned Call to Action Banner: Grey & White Theme */}
        <div className="bg-white rounded-[2rem] p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between border border-slate-200 shadow-sm transition-all hover:shadow-md">
          <div className="space-y-3">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Add Your Goals For February!</h2>
            <p className="text-slate-500 font-medium text-lg">Start tracking your progress and stay on the align to your goals.</p>
            <div className="flex flex-wrap gap-y-2 gap-x-8 pt-6">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Start Date</span>
                <span className="text-sm font-bold text-slate-700">25/01/26</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">End Date</span>
                <span className="text-sm font-bold text-slate-700">30/01/26</span>
              </div>
            </div>
          </div>
          <button 
            onClick={onAdd}
            className="mt-8 md:mt-0 bg-slate-900 hover:bg-slate-800 text-white px-10 py-4 rounded-2xl font-bold text-sm uppercase tracking-widest shadow-xl shadow-slate-200 transition-all active:scale-95 whitespace-nowrap"
          >
            Add Goals
          </button>
        </div>

        {/* Monthly Performance Table */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 text-slate-400 text-[11px] uppercase font-bold tracking-wider">
                  <th className="px-8 py-6 font-black">Month</th>
                  <th className="px-8 py-6">Submitted Goals</th>
                  <th className="px-8 py-6">Approved</th>
                  <th className="px-8 py-6">Completed</th>
                  <th className="px-8 py-6">Not Completed</th>
                  <th className="px-8 py-6">Status</th>
                  <th className="px-8 py-6">Rating</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {monthlySummaries.map((item, idx) => (
                  <tr 
                    key={idx} 
                    className="hover:bg-slate-50/80 transition-colors cursor-pointer group" 
                    onClick={() => onMonthSelect(item.monthVal, item.yearVal)}
                  >
                    <td className="px-8 py-5 font-bold text-slate-900 text-[13px]">{item.month}</td>
                    <td className="px-8 py-5 text-slate-400 font-medium text-[13px]">{item.submitted}</td>
                    <td className="px-8 py-5 text-slate-400 font-medium text-[13px]">{item.approved}</td>
                    <td className="px-8 py-5 text-slate-400 font-medium text-[13px]">{item.completed}</td>
                    <td className="px-8 py-5 text-slate-400 font-medium text-[13px]">{item.notCompleted}</td>
                    <td className="px-8 py-5">
                      {item.submitted === '--' ? (
                        <div className="flex items-center justify-between min-w-[180px] pr-4">
                           <span className="text-slate-400 font-medium text-[13px]">No Goals added</span>
                           <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                onMonthSelect(item.monthVal, item.yearVal);
                                onAdd();
                              }}
                              className="bg-slate-900 hover:bg-slate-800 text-white px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all shadow-sm opacity-0 group-hover:opacity-100"
                           >
                             ADD GOALS
                           </button>
                        </div>
                      ) : (
                        <button className={`${item.status === 'Completed' ? 'text-emerald-600' : 'text-blue-600'} font-bold text-[13px] hover:underline transition-all`}>
                          {item.status}
                        </button>
                      )}
                    </td>
                    <td className="px-8 py-5 font-bold text-slate-900 text-[13px]">
                      {item.rating}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        {/* Empty State message */}
        {goals.length === 0 && (
          <div className="py-20 flex flex-col items-center justify-center text-center space-y-4 animate-in fade-in slide-in-from-bottom-2">
             <div className="w-20 h-20 rounded-3xl bg-slate-50 flex items-center justify-center text-slate-200 border border-slate-100 shadow-inner">
               <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
               </svg>
             </div>
             <div className="space-y-1">
               <p className="text-slate-900 font-bold text-lg">Your workspace is empty</p>
               <p className="text-slate-400 font-medium max-w-sm mx-auto">You haven't added any goals yet. Start tracking your professional journey by adding your first goal.</p>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmployeeDashboard;
