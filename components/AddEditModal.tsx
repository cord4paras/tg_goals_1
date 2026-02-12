
import React, { useState, useEffect } from 'react';
import { ItemType, GoalItem, User, Role } from '../types';

interface AddEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Partial<GoalItem>) => void;
  editingGoal?: GoalItem;
  role: Role;
  teamMembers: User[];
}

const AddEditModal: React.FC<AddEditModalProps> = ({ isOpen, onClose, onSubmit, editingGoal, role, teamMembers }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<ItemType>(ItemType.GOAL);
  const [userId, setUserId] = useState('');
  const [targetValue, setTargetValue] = useState<number>(100);
  const [unit, setUnit] = useState('%');
  const [weightage, setWeightage] = useState(20);
  const [isCritical, setIsCritical] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    if (editingGoal) {
      setTitle(editingGoal.title);
      setDescription(editingGoal.description);
      setType(editingGoal.type);
      setUserId(editingGoal.userId);
      setTargetValue(editingGoal.targetValue || 100);
      setUnit(editingGoal.unit || '%');
      setWeightage(editingGoal.weightage || 20);
      setIsCritical(editingGoal.isCritical || false);
      setStartDate(editingGoal.startDate || '');
      setEndDate(editingGoal.endDate || '');
    } else {
      setTitle('');
      setDescription('');
      setType(ItemType.GOAL);
      setUserId(teamMembers[0]?.id || '');
      setTargetValue(100);
      setUnit('%');
      setWeightage(20);
      setIsCritical(false);
      setStartDate('');
      setEndDate('');
    }
  }, [editingGoal, isOpen, teamMembers]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ 
      title, 
      description, 
      type, 
      userId, 
      targetValue, 
      unit,
      metric: `${unit === '%' ? '=' : '>='} ${targetValue}${unit}`,
      weightage, 
      isCritical,
      startDate,
      endDate
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative w-full max-w-2xl bg-[#111] border border-slate-800 rounded-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 text-slate-100">
        <div className="px-8 py-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
             <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
             </button>
             <div>
               <h2 className="text-lg font-bold">Add New Goal</h2>
               <p className="text-xs text-slate-500">Set a goal to track performance and progress</p>
             </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-200 mb-2">Goal Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter goal title"
              className="w-full bg-transparent border border-slate-800 rounded-md px-4 py-2.5 text-slate-100 focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-700"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-200 mb-2">Description *</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter goal description"
              rows={3}
              className="w-full bg-transparent border border-slate-800 rounded-md px-4 py-2.5 text-slate-100 focus:outline-none focus:border-blue-500 transition-colors resize-none placeholder:text-slate-700"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-200 mb-2">Goal Type *</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as ItemType)}
              className="w-full bg-[#1a1a1a] border border-slate-800 rounded-md px-4 py-2.5 text-slate-100 focus:outline-none focus:border-blue-500 transition-colors appearance-none"
            >
              <option value={ItemType.GOAL}>Goal</option>
              <option value={ItemType.TASK}>Task</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-200 mb-2">Target Value *</label>
              <input
                type="number"
                value={targetValue}
                onChange={(e) => setTargetValue(Number(e.target.value))}
                className="w-full bg-transparent border border-slate-800 rounded-md px-4 py-2.5 text-slate-100 focus:outline-none focus:border-blue-500 transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-200 mb-2">Unit *</label>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full bg-[#1a1a1a] border border-slate-800 rounded-md px-4 py-2.5 text-slate-100 focus:outline-none focus:border-blue-500 transition-colors appearance-none"
              >
                <option value="%">%</option>
                <option value="hrs">Hours</option>
                <option value="qty">Quantity</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-200 mb-2">Date Range *</label>
            <div className="flex items-center bg-transparent border border-slate-800 rounded-md overflow-hidden">
               <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="flex-1 bg-transparent px-4 py-2.5 text-slate-100 focus:outline-none text-xs"
                required
              />
              <span className="px-2 text-slate-600">→</span>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="flex-1 bg-transparent px-4 py-2.5 text-slate-100 focus:outline-none text-xs"
                required
              />
            </div>
          </div>

          <div className="flex items-center space-x-3 pt-2">
             <input 
              type="checkbox" 
              id="critical" 
              checked={isCritical}
              onChange={(e) => setIsCritical(e.target.checked)}
              className="w-4 h-4 rounded border-slate-700 bg-transparent text-blue-600 focus:ring-blue-500"
             />
             <label htmlFor="critical" className="text-xs font-bold text-slate-300">Mark as Critical Goal</label>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-2.5 border border-slate-800 rounded-md text-sm font-bold text-slate-300 hover:bg-slate-900 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-md text-sm font-bold shadow-lg transition-all"
            >
              Add Goal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEditModal;
