
import React from 'react';
import { ToastMessage } from '../types';

interface NotificationToastProps {
  toast: ToastMessage;
}

const NotificationToast: React.FC<NotificationToastProps> = ({ toast }) => {
  const icons = {
    success: (
      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    error: (
      <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    info: (
      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  };

  return (
    <div className="flex items-center p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl animate-in slide-in-from-right-full fade-in duration-300">
      <div className="mr-3">{icons[toast.type]}</div>
      <p className="text-sm font-bold text-slate-100">{toast.message}</p>
    </div>
  );
};

export default NotificationToast;
