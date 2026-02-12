
import React, { useState, useCallback } from 'react';
import { Role, GoalItem, User, ItemType, Status, ToastMessage } from './types';
import { CURRENT_USER, TEAM_MEMBERS, INITIAL_GOALS } from './constants';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import EmployeeDashboard from './components/EmployeeDashboard';
import MonthlyGoalDetails from './components/MonthlyGoalDetails';
import ManagerDashboard from './components/ManagerDashboard';
import AddEditModal from './components/AddEditModal';
import NotificationToast from './components/NotificationToast';
import OrgTree from './components/OrgTree';
import TaskIntegrationDashboard from './components/TaskIntegrationDashboard';

const App: React.FC = () => {
  const [role, setRole] = useState<Role>(Role.EMPLOYEE);
  const [activeView, setActiveView] = useState<'goals' | 'tasks' | 'org' | 'dashboard'>('goals');
  const [selectedMonthView, setSelectedMonthView] = useState<{month: number, year: number} | null>(null);
  const [goals, setGoals] = useState<GoalItem[]>(INITIAL_GOALS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<GoalItem | undefined>(undefined);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const handleAddGoal = (goalData: Partial<GoalItem>) => {
    const defaultType = activeView === 'tasks' ? ItemType.TASK : ItemType.GOAL;
    const newGoal: GoalItem = {
      id: Math.random().toString(36).substr(2, 9),
      userId: role === Role.EMPLOYEE ? CURRENT_USER.id : (goalData.userId || CURRENT_USER.id),
      userName: role === Role.EMPLOYEE ? CURRENT_USER.name : (TEAM_MEMBERS.find(u => u.id === goalData.userId)?.name || CURRENT_USER.name),
      title: goalData.title || '',
      description: goalData.description || '',
      type: goalData.type || defaultType,
      status: Status.PENDING,
      createdAt: new Date().toISOString(),
      month: selectedMonthView ? selectedMonthView.month : new Date().getMonth(),
      year: selectedMonthView ? selectedMonthView.year : new Date().getFullYear(),
      metric: goalData.metric || '= 100%',
      achieved: goalData.achieved || 0,
      weightage: goalData.weightage || 20,
      isCritical: goalData.isCritical || false,
      startDate: goalData.startDate,
      endDate: goalData.endDate,
      ...goalData
    };
    setGoals((prev) => [newGoal, ...prev]);
    addToast(`${newGoal.type === ItemType.GOAL ? 'Goal' : 'Task'} added successfully!`);
    setIsModalOpen(false);
  };

  const handleUpdateGoal = (id: string, updates: Partial<GoalItem>) => {
    setGoals((prev) => prev.map((g) => (g.id === id ? { ...g, ...updates } : g)));
    addToast('Changes saved successfully!', 'success');
    setEditingGoal(undefined);
    setIsModalOpen(false);
  };

  const handleDeleteGoal = (id: string) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      setGoals((prev) => prev.filter((g) => g.id !== id));
      addToast('Item removed successfully.', 'info');
    }
  };

  const handleStatusChange = (id: string, status: Status) => {
    setGoals((prev) => prev.map((g) => (g.id === id ? { ...g, status } : g)));
    const actionLabel = status === Status.APPROVED ? 'approved' : status === Status.REJECTED ? 'rejected' : 'updated';
    addToast(`Goal has been ${actionLabel}.`, status === Status.REJECTED ? 'error' : 'success');
  };

  const openEditModal = (goal: GoalItem) => {
    setEditingGoal(goal);
    setIsModalOpen(true);
  };

  const handleMonthSelect = (month: number, year: number) => {
    setSelectedMonthView({ month, year });
  };

  const renderContent = () => {
    if (activeView === 'org') {
      return (
        <div className="bg-slate-950 min-h-full">
          <OrgTree />
        </div>
      );
    }

    if (activeView === 'tasks' && role === Role.EMPLOYEE) {
      return <TaskIntegrationDashboard onTaskAdded={() => addToast('Task Imported', 'success')} />;
    }

    return (
      <div className={`min-h-full ${role === Role.MANAGER ? 'bg-slate-950 p-4 md:p-8' : 'bg-slate-50'}`}>
        {role === Role.EMPLOYEE ? (
          selectedMonthView ? (
            <MonthlyGoalDetails 
              month={selectedMonthView.month}
              year={selectedMonthView.year}
              goals={goals.filter(g => 
                g.userId === CURRENT_USER.id && 
                g.month === selectedMonthView.month && 
                g.year === selectedMonthView.year &&
                (activeView === 'goals' ? g.type === ItemType.GOAL : activeView === 'tasks' ? g.type === ItemType.TASK : true)
              )}
              onBack={() => setSelectedMonthView(null)}
              onAdd={() => setIsModalOpen(true)}
              onEdit={openEditModal}
              onDelete={handleDeleteGoal}
              onUpdate={handleUpdateGoal}
            />
          ) : (
            <div className="p-4 md:p-8">
              <EmployeeDashboard 
                goals={goals.filter(g => 
                  g.userId === CURRENT_USER.id &&
                  (activeView === 'goals' ? g.type === ItemType.GOAL : activeView === 'tasks' ? g.type === ItemType.TASK : true)
                )}
                onMonthSelect={handleMonthSelect}
                onAdd={() => setSelectedMonthView({ month: new Date().getMonth(), year: new Date().getFullYear() })}
              />
            </div>
          )
        ) : (
          <ManagerDashboard 
            goals={goals}
            teamMembers={TEAM_MEMBERS}
            onApprove={(id) => handleStatusChange(id, Status.APPROVED)}
            onReject={(id) => handleStatusChange(id, Status.REJECTED)}
            onEdit={openEditModal}
            onDelete={handleDeleteGoal}
            onAdd={() => setIsModalOpen(true)}
          />
        )}
      </div>
    );
  };

  return (
    <div className="flex h-screen overflow-hidden bg-white font-sans selection:bg-blue-500/30">
      <Sidebar 
        role={role} 
        activeView={activeView} 
        onViewChange={(view) => {
          setActiveView(view as any);
          setSelectedMonthView(null);
        }} 
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          user={CURRENT_USER} 
          role={role} 
          onRoleToggle={() => {
            setRole(role === Role.MANAGER ? Role.EMPLOYEE : Role.MANAGER);
            setSelectedMonthView(null);
          }} 
        />
        
        <main className="flex-1 overflow-y-auto custom-scrollbar">
          {renderContent()}
        </main>
      </div>

      <AddEditModal 
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingGoal(undefined);
        }}
        onSubmit={editingGoal ? (data) => handleUpdateGoal(editingGoal.id, data) : handleAddGoal}
        editingGoal={editingGoal}
        role={role}
        teamMembers={TEAM_MEMBERS}
      />

      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
        {toasts.map((toast) => (
          <NotificationToast key={toast.id} toast={toast} />
        ))}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        body { font-family: 'Inter', sans-serif; margin: 0; padding: 0; }
        .custom-scrollbar::-webkit-scrollbar { width: 5px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
      `}</style>
    </div>
  );
};

export default App;
