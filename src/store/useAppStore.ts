// src/store/useAppStore.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { AppState } from './types';

// Tauri 存储适配器
const tauriStorage = {
  getItem: async (name: string) => {
    try {
      const { readTextFile } = await import('@tauri-apps/api/fs');
      const { join, appDataDir } = await import('@tauri-apps/api/path');
      const appData = await appDataDir();
      const dirPath = await join(appData, 'guangjie-todo');
      const filePath = await join(dirPath, `${name}.json`);
      return await readTextFile(filePath);
    } catch (e) {
      console.warn('Tauri storage read failed, using default');
      return null;
    }
  },
  setItem: async (name: string, value: string) => {
    try {
      const { writeTextFile, createDir } = await import('@tauri-apps/api/fs');
      const { join, appDataDir } = await import('@tauri-apps/api/path');
      const appData = await appDataDir();
      const dirPath = await join(appData, 'guangjie-todo');
      const filePath = await join(dirPath, `${name}.json`);
      
      // 创建目录（如果不存在）
      await createDir(dirPath, { recursive: true }).catch(() => {});
      await writeTextFile(filePath, value);
    } catch (e) {
      console.error('Tauri storage write failed', e);
    }
  }
};

const defaultSettings = {
  language: 'en' as const,
  theme: 'light1' as const,
  weekStartsOn: 1 as 0 | 1,
  autoSync: true,
  autoUpdate: true,
  pomodoroDuration: 25,
  reminderSound: 'bell' as const,
  reminderType: 'notification' as const
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      currentView: 'overview',
      boards: [],
      tasks: {},
      goals: [],
      settings: defaultSettings,
      isOnline: typeof navigator !== 'undefined' ? navigator.onLine : false,
      user: null,

      // View
      setCurrentView: (view) => set({ currentView: view }),

      // Settings
      updateSettings: (updates) => {
        const newSettings = { ...get().settings, ...updates };
        set({ settings: newSettings });
      },

      // Boards
      addBoard: (boardData) => {
        const newBoard = {
          id: `board-${Date.now()}`,
          name: boardData.name,
          columns: [
            { id: 'todo', title: 'To Do', taskIds: [] },
            { id: 'doing', title: 'Doing', taskIds: [] },
            { id: 'done', title: 'Done', taskIds: [] }
          ],
          isPinned: false
        };
        set((state) => ({ boards: [...state.boards, newBoard] }));
        get().syncData();
      },

      updateBoard: (boardId, updates) => {
        set((state) => ({
          boards: state.boards.map(b => b.id === boardId ? { ...b, ...updates } : b)
        }));
        get().syncData();
      },

      deleteBoard: (boardId) => {
        set((state) => {
          const filteredTasks = Object.fromEntries(
            Object.entries(state.tasks).filter(([, task]) => task.boardId !== boardId)
          );
          return {
            boards: state.boards.filter(b => b.id !== boardId),
            tasks: filteredTasks
          };
        });
        get().syncData();
      },

      // Tasks
      addTask: (taskData) => {
        const newTask = {
          id: `task-${Date.now()}`,
          title: taskData.title,
          description: taskData.description || '',
          boardId: taskData.boardId,
          columnId: taskData.columnId,
          dueDate: taskData.dueDate,
          pomodoros: 0,
          completed: false,
          subtasks: [],
          dailyReminder: taskData.dailyReminder,
          reminderTime: taskData.reminderTime
        };
        set((state) => {
          const newTasks = { ...state.tasks, [newTask.id]: newTask };
          const boardIndex = state.boards.findIndex(b => b.id === taskData.boardId);
          if (boardIndex === -1) return { tasks: newTasks };

          const newColumns = state.boards[boardIndex].columns.map(col =>
            col.id === taskData.columnId
              ? { ...col, taskIds: [...col.taskIds, newTask.id] }
              : col
          );
          const newBoards = [...state.boards];
          newBoards[boardIndex] = { ...newBoards[boardIndex], columns: newColumns };

          return { tasks: newTasks, boards: newBoards };
        });
        get().syncData();
      },

      updateTask: (taskId, updates) => {
        set((state) => ({
          tasks: {
            ...state.tasks,
            [taskId]: { ...state.tasks[taskId], ...updates }
          }
        }));
        get().syncData();
      },

      moveTask: (taskId, newColumnId, newIndex) => {
        set((state) => {
          const task = state.tasks[taskId];
          if (!task) return state;
          
          const boardIndex = state.boards.findIndex(b => b.id === task.boardId);
          if (boardIndex === -1) return state;
          
          const board = state.boards[boardIndex];
          const newColumns = board.columns.map(col => {
            let taskIds = [...col.taskIds];
            if (col.id === task.columnId) {
              taskIds = taskIds.filter(id => id !== taskId);
            }
            if (col.id === newColumnId) {
              taskIds = [
                ...taskIds.slice(0, newIndex),
                taskId,
                ...taskIds.slice(newIndex)
              ];
            }
            return { ...col, taskIds };
          });
          
          const newBoards = [...state.boards];
          newBoards[boardIndex] = { ...board, columns: newColumns };
          
          return { boards: newBoards };
        });
        get().syncData();
      },

      // Goals
      addGoal: (goalData) => {
        const newGoal = {
          id: `goal-${Date.now()}`,
          title: goalData.title,
          target: goalData.target,
          current: goalData.current || 0,
          dueDate: goalData.dueDate,
          subgoals: []
        };
        set((state) => ({ goals: [...state.goals, newGoal] }));
        get().syncData();
      },

      updateGoal: (goalId, updates) => {
        set((state) => ({
          goals: state.goals.map(g => g.id === goalId ? { ...g, ...updates } : g)
        }));
        get().syncData();
      },

      // Sync
      syncData: async () => {
        const { autoSync } = get().settings;
        if (!autoSync || !get().isOnline || !get().user) return;
        console.log('Syncing to server...');
        // 实际项目：调用 API
      },

      checkOnlineStatus: () => {
        const isOnline = typeof navigator !== 'undefined' ? navigator.onLine : false;
        set({ isOnline });
        if (isOnline) get().syncData();
      },

      // User
      login: (user) => {
        set({ user });
        get().checkOnlineStatus();
      },
      logout: () => {
        set({ user: null });
      },

      // Reminders
      scheduleDailyReminders: () => {
        const { tasks } = get();
        const now = new Date();
        
        Object.values(tasks).forEach(task => {
          if (task.dailyReminder && task.reminderTime) {
            const [hours, minutes] = task.reminderTime.split(':').map(Number);
            const reminderToday = new Date();
            reminderToday.setHours(hours, minutes, 0, 0);
            
            if (reminderToday > now) {
              const delay = reminderToday.getTime() - now.getTime();
              setTimeout(() => {
                import('@tauri-apps/api/notification').then(({ Notification }) => {
                  Notification.sendNotification({
                    title: '⏰ 任务提醒',
                    body: `别忘了: ${task.title}`
                  });
                });
              }, delay);
            }
          }
        });
      }
    }),
    {
      name: 'guangjie-todo',
      storage: createJSONStorage(() => tauriStorage),
      partialize: (state) => ({
        boards: state.boards,
        tasks: state.tasks,
        goals: state.goals,
        settings: state.settings
      })
    }
  )
);

// 网络状态监听
if (typeof window !== 'undefined') {
  window.addEventListener('online', () => useAppStore.getState().checkOnlineStatus());
  window.addEventListener('offline', () => useAppStore.getState().checkOnlineStatus());
}

// 首次加载时调度提醒
setTimeout(() => {
  useAppStore.getState().scheduleDailyReminders();
}, 3000);