
export enum Role {
  EMPLOYEE = 'EMPLOYEE',
  MANAGER = 'MANAGER'
}

export enum ItemType {
  TASK = 'TASK',
  GOAL = 'GOAL'
}

export enum Status {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  position: string;
  avatar: string;
}

export interface GoalItem {
  id: string;
  userId: string;
  userName: string;
  title: string;
  description: string;
  type: ItemType;
  status: Status;
  createdAt: string; // ISO string
  month: number; // 0-11
  year: number;
  metric?: string;
  targetValue?: number;
  unit?: string;
  achieved?: number;
  weightage?: number;
  isCritical?: boolean;
  startDate?: string;
  endDate?: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}
