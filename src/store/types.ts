// src/store/types.ts

export type ViewType = 'overview' | 'kanban' | 'goals' | 'calendar' | 'pomodoro' | 'profile';

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  boardId: string;
  columnId: string;
  dueDate?: string; // ISO string
  pomodoros: number;
  completed: boolean;
  subtasks: Subtask[];
  dailyReminder?: boolean;
  reminderTime?: string; // "HH:mm"
}

export interface Column {
  id: string;
  title: string;
  taskIds: string[];
}

export interface Board {
  id: string;
  name: string;
  columns: Column[];
  isPinned: boolean;
}

export interface Goal {
  id: string;
  title: string;
  target: number;
  current: number;
  dueDate?: string;
  subgoals: Goal[];
}

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Settings {
  language: 'en' | 'zh-CN' | 'zh-TW';
  theme: 'light1' | 'light2' | 'dark1' | 'dark2';
  weekStartsOn: 0 | 1; // 0=Sunday, 1=Monday
  autoSync: boolean;
  autoUpdate: boolean;
  pomodoroDuration: number; // minutes
  reminderSound: 'bell' | 'chime';
  reminderType: 'notification' | 'popup';
}

export interface AppState {
  currentView: ViewType;
  boards: Board[];
  tasks: Record<string, Task>;
  goals: Goal[];
  settings: Settings;
  isOnline: boolean;
  user: User | null;

  // Actions
  setCurrentView: (view: ViewType) => void;
  updateSettings: (updates: Partial<Settings>) => void;

  // Boards
  addBoard: (boardData: { name: string }) => void;
  updateBoard: (boardId: string, updates: Partial<Board>) => void;
  deleteBoard: (boardId: string) => void;

  // Tasks
  addTask: (taskData: {
    title: string;
    description?: string;
    boardId: string;
    columnId: string;
    dueDate?: string;
    dailyReminder?: boolean;
    reminderTime?: string;
  }) => void;
  updateTask: (taskId: string, updates: Partial<Task>) => void;
  moveTask: (taskId: string, newColumnId: string, newIndex: number) => void;

  // Goals
  addGoal: (goalData: { title: string; target: number; current?: number; dueDate?: string }) => void;
  updateGoal: (goalId: string, updates: Partial<Goal>) => void;

  // Sync
  syncData: () => Promise<void>;
  checkOnlineStatus: () => void;

  // User
  login: (user: User) => void;
  logout: () => void;

  // Reminders
  scheduleDailyReminders: () => void;
}