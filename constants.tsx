
import { User, Role, GoalItem, ItemType, Status } from './types';

export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Paras Bhujwala',
  email: 'paras@company.com',
  role: Role.MANAGER, 
  position: 'Project Manager',
  avatar: 'https://picsum.photos/seed/paras/200'
};

export const TEAM_MEMBERS: User[] = [
  {
    id: 'u2',
    name: 'New DesktopUser',
    email: 'desktop@company.com',
    role: Role.EMPLOYEE,
    position: 'Interns - Data Entry',
    avatar: 'https://picsum.photos/seed/user2/200'
  },
  {
    id: 'u3',
    name: 'Test userone',
    email: 'userone@company.com',
    role: Role.EMPLOYEE,
    position: 'Intern',
    avatar: 'https://picsum.photos/seed/user3/200'
  }
];

export const INITIAL_GOALS: GoalItem[] = [
  // January 2026 - Completed Goals
  {
    id: 'jan-1',
    userId: 'u1',
    userName: 'Paras Bhujwala',
    title: 'Customer Satisfaction Survey',
    description: 'Achieve > 90% positive feedback from Q4 clients',
    type: ItemType.GOAL,
    status: Status.APPROVED,
    createdAt: '2026-01-05T10:00:00Z',
    month: 0, // January
    year: 2026,
    targetValue: 100,
    unit: '%',
    metric: '= 100%',
    achieved: 100,
    weightage: 50,
    isCritical: false,
    startDate: '2026-01-01',
    endDate: '2026-01-31'
  },
  {
    id: 'jan-2',
    userId: 'u1',
    userName: 'Paras Bhujwala',
    title: 'Process Documentation',
    description: 'Document all standard operating procedures for the engineering team',
    type: ItemType.GOAL,
    status: Status.APPROVED,
    createdAt: '2026-01-10T10:00:00Z',
    month: 0, // January
    year: 2026,
    targetValue: 100,
    unit: '%',
    metric: '= 100%',
    achieved: 100,
    weightage: 50,
    isCritical: true,
    startDate: '2026-01-01',
    endDate: '2026-01-31'
  },
  // February 2026
  {
    id: 'sample-1',
    userId: 'u1', 
    userName: 'Paras Bhujwala',
    title: 'This is a demo goal added',
    description: 'This is a demo goal added',
    type: ItemType.GOAL,
    status: Status.PENDING,
    createdAt: '2026-02-01T10:00:00Z',
    month: 1, // February
    year: 2026,
    targetValue: 100,
    unit: '%',
    metric: '= 100%',
    achieved: 0,
    weightage: 20,
    isCritical: true,
    startDate: '2026-02-12',
    endDate: '2026-02-12'
  },
  {
    id: 'sample-2',
    userId: 'u1',
    userName: 'Paras Bhujwala',
    title: 'Q1 Revenue Targets',
    description: 'Focus on enterprise clients and expansion',
    type: ItemType.GOAL,
    status: Status.APPROVED,
    createdAt: '2026-02-05T09:00:00Z',
    month: 1, // February
    year: 2026,
    targetValue: 100,
    unit: '%',
    metric: '= 100%',
    achieved: 100,
    weightage: 40,
    isCritical: false,
    startDate: '2026-01-01',
    endDate: '2026-03-31'
  },
  {
    id: 'sample-dec',
    userId: 'u1',
    userName: 'Paras Bhujwala',
    title: 'This is a demo goal added',
    description: 'This is a demo goal added',
    type: ItemType.GOAL,
    status: Status.PENDING,
    createdAt: '2026-12-12T10:00:00Z',
    month: 11, // December
    year: 2026,
    targetValue: 100,
    unit: '%',
    metric: '= 100%',
    achieved: 0,
    weightage: 20,
    startDate: '2026-12-12',
    endDate: '2026-12-12'
  }
];
