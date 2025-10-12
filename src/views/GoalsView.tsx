// src/views/GoalsView.tsx
import { useState } from 'react';
import { useAppStore } from '../store/useAppStore';

export default function GoalsView() {
  const { goals, addGoal } = useAppStore(); // 假设 addGoal 已在 store 中实现
  const [newGoal, setNewGoal] = useState({ title: '', target: 10 });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newGoal.title.trim()) {
      // 实际应调用 store 的 addGoal
      console.log('Add goal:', newGoal);
      setNewGoal({ title: '', target: 10 });
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">🎯 我的目标</h1>

      <form onSubmit={handleSubmit} className="mb-8 p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
        <input
          type="text"
          value={newGoal.title}
          onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
          placeholder="输入目标名称"
          className="w-full p-2 mb-2 border rounded"
          required
        />
        <div className="flex items-center gap-2 mb-2">
          <label>目标值:</label>
          <input
            type="number"
            min="1"
            value={newGoal.target}
            onChange={(e) => setNewGoal({ ...newGoal, target: Number(e.target.value) })}
            className="w-20 p-1 border rounded"
          />
        </div>
        <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">
          添加目标
        </button>
      </form>

      <div className="space-y-4">
        {goals.map((goal) => {
          const progress = goal.target > 0 ? (goal.current / goal.target) * 100 : 0;
          return (
            <div key={goal.id} className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
              <h3 className="text-xl font-semibold">{goal.title}</h3>
              <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                <div
                  className="bg-blue-600 h-2.5 rounded-full"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <p className="mt-1 text-sm">
                {goal.current} / {goal.target} ({Math.round(progress)}%)
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}