
import React from 'react';
import { GoalItem, Status, ItemType } from '../types';

interface MonthlyGoalDetailsProps {
  month: number;
  year: number;
  goals: GoalItem[];
  onBack: () => void;
  onAdd: () => void;
  onEdit: (goal: GoalItem) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<GoalItem>) => void;
}

const MonthlyGoalDetails: React.FC<MonthlyGoalDetailsProps> = ({ 
  month, 
  year, 
  goals, 
  onBack, 
  onAdd, 
  onEdit, 
  onDelete,
  onUpdate
}) => {
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  return (
    <div className="min-h-full bg-slate-50 text-slate-900 flex flex-col p-8 space-y-8 animate-in fade-in duration-500">
      {/* Header Area */}
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Goals - {months[month]} {year}
        </h1>
        <button 
          onClick={onBack}
          className="flex items-center space-x-2 text-blue-600 font-bold hover:text-blue-700 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
          </svg>
          <span>Back</span>
        </button>
      </div>

      <div className="max-w-7xl mx-auto w-full bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm p-8">
        <div className="flex items-center space-x-2 mb-8 border-b border-slate-100 pb-4">
          <span className="text-sm font-bold text-slate-900">Smart Goals: Specific, Measurable, Achievable, Relevant, Time-bound</span>
          <div className="w-4 h-4 rounded-full bg-slate-200 flex items-center justify-center text-[10px] text-slate-500 font-bold cursor-help" title="Specific, Measurable, Achievable, Relevant, Time-bound">i</div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-slate-400 text-[11px] uppercase font-bold tracking-wider border-b border-slate-100">
                <th className="px-4 py-4 font-black w-16">Sr. No.</th>
                <th className="px-4 py-4 min-w-[300px]">Goal Name</th>
                <th className="px-4 py-4 text-center">Metric</th>
                <th className="px-4 py-4 text-center">Achieved*</th>
                <th className="px-4 py-4 text-center">Weightage</th>
                <th className="px-4 py-4 text-center">Status</th>
                <th className="px-4 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {goals.length === 0 ? (
                <tr>
                   <td colSpan={7} className="px-4 py-20 text-center text-slate-400 italic">No goals added for this month. Start by adding a goal below.</td>
                </tr>
              ) : (
                goals.map((goal, idx) => (
                  <tr key={goal.id} className={`${goal.isCritical ? 'bg-yellow-50/50' : 'hover:bg-slate-50/50'} transition-colors group border-b border-slate-100/50`}>
                    <td className="px-4 py-6 font-bold text-slate-900 text-[13px]">{idx + 1}</td>
                    <td className="px-4 py-6">
                      <div className="flex flex-col space-y-1">
                        <div className="flex items-center space-x-2">
                          <p className={`text-[13px] ${goal.status === Status.APPROVED ? 'text-slate-400 italic' : 'text-slate-700'} font-bold`}>{goal.title}</p>
                          {goal.isCritical && (
                            <span className="bg-[#fe3947] text-white text-[8px] font-black uppercase px-2 py-0.5 rounded-full shadow-sm">Critical Goals</span>
                          )}
                        </div>
                        {goal.description && <p className="text-[11px] text-slate-400 font-medium line-clamp-1 group-hover:line-clamp-none transition-all">{goal.description}</p>}
                      </div>
                    </td>
                    <td className="px-4 py-6 text-center text-slate-500 text-[13px] font-bold">{goal.metric || '= 100%'}</td>
                    <td className="px-4 py-6">
                      <div className="flex justify-center">
                        <div className="relative w-20 h-9 bg-white border border-slate-200 rounded flex items-center justify-center shadow-sm">
                           <input 
                              type="number" 
                              className="w-full h-full text-center text-[12px] font-bold focus:outline-none bg-transparent" 
                              value={goal.achieved || 0}
                              onChange={(e) => onUpdate(goal.id, { achieved: Number(e.target.value) })}
                              disabled={goal.status === Status.APPROVED}
                           />
                           <span className="absolute right-2 text-[10px] text-slate-400 font-bold">%</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-6 text-center text-slate-500 text-[13px] font-bold">{goal.weightage || 20}</td>
                    <td className="px-4 py-6 text-center">
                      <span className={`inline-flex items-center px-4 py-1 rounded-full text-[10px] font-bold border transition-colors ${
                        goal.status === Status.APPROVED 
                          ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                          : 'bg-[#ffebed] text-[#ff4c52] border-[#ffcfd1]'
                      }`}>
                        {goal.status === Status.APPROVED ? 'Completed' : 'Not Completed'}
                      </span>
                    </td>
                    <td className="px-4 py-6">
                      <div className="flex items-center justify-center space-x-2.5">
                         <button 
                            onClick={() => onDelete(goal.id)}
                            className="w-7 h-7 rounded-full border border-blue-100 text-blue-500 flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                            disabled={goal.status === Status.APPROVED}
                            title="Delete"
                          >
                           <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" /></svg>
                         </button>
                         <button 
                            className="w-7 h-7 rounded-full border border-blue-100 text-blue-500 flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                            disabled={goal.status === Status.APPROVED}
                            title="Quick Complete"
                          >
                           <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                         </button>
                         <button 
                            className="w-7 h-7 rounded-full border border-blue-100 text-blue-500 flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
                            title="Add Feedback"
                         >
                           <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
                         </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        <div className="mt-8 flex justify-end">
           <button 
            onClick={onAdd}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold text-sm shadow-xl shadow-blue-200 transition-all active:scale-95"
          >
            + Add New Goal
          </button>
        </div>
      </div>
    </div>
  );
};

export default MonthlyGoalDetails;
