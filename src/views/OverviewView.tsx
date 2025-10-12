// src/views/OverviewView.tsx
import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useAppStore } from '../store/useAppStore';
import ContributionGraph from '../components/overview/ContributionGraph';

const quotes = [
  "Every day is a new beginning.",
  "Progress, not perfection.",
  "Small steps every day lead to big results.",
  "You are capable of amazing things.",
  "拾光而上，有序人生。"
];

export default function OverviewView() {
  const { tasks, goals } = useAppStore();
  const [quote, setQuote] = useState('');

  useEffect(() => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  }, []);

  // 模拟数据：过去30天完成任务数
  const contributionData = Array.from({ length: 30 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (29 - i));
    return {
      date: date.toISOString().split('T')[0],
      count: Math.floor(Math.random() * 5)
    };
  });

  // 目标进度
  const goalProgress = goals.map(g => ({
    name: g.title,
    progress: Math.round((g.current / g.target) * 100)
  }));

  // 任务完成率
  const allTasks = Object.values(tasks);
  const completedTasks = allTasks.filter(t => t.completed).length;
  const taskCompletionRate = allTasks.length > 0 ? Math.round((completedTasks / allTasks.length) * 100) : 0;

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-2">✨ {quote}</h1>
        <p className="text-gray-500">—— 光阶Todo</p>
      </div>

      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">📅 近30天打卡贡献图</h2>
        <ContributionGraph data={contributionData} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">🎯 目标进度</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={goalProgress}>
              <XAxis dataKey="name" />
              <YAxis domain={[0, 100]} />
              <Tooltip formatter={(value) => [`${value}%`, '进度']} />
              <Bar dataKey="progress" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">✅ 任务完成度</h2>
          <div className="flex items-center justify-center h-full">
            <div className="relative w-32 h-32">
              <svg viewBox="0 0 36 36" className="w-full h-full">
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#e6e6e6"
                  strokeWidth="3"
                />
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#4f46e5"
                  strokeWidth="3"
                  strokeDasharray={`${taskCompletionRate}, 100`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-2xl font-bold">
                {taskCompletionRate}%
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}