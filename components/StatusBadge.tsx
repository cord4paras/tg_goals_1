
import React from 'react';
import { Status } from '../types';

interface StatusBadgeProps {
  status: Status;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const configs = {
    [Status.PENDING]: {
      label: 'Pending',
      classes: 'bg-amber-500/10 text-amber-500 border-amber-500/20'
    },
    [Status.APPROVED]: {
      label: 'Approved',
      classes: 'bg-green-500/10 text-green-500 border-green-500/20'
    },
    [Status.REJECTED]: {
      label: 'Rejected',
      classes: 'bg-red-500/10 text-red-500 border-red-500/20'
    }
  };

  const config = configs[status];

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase border ${config.classes}`}>
      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${status === Status.PENDING ? 'bg-amber-500' : status === Status.APPROVED ? 'bg-green-500' : 'bg-red-500'}`}></span>
      {config.label}
    </span>
  );
};

export default StatusBadge;
