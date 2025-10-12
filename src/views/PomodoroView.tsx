// src/views/PomodoroView.tsx
import { useEffect } from 'react';
import usePomodoro, { PomodoroMode } from '../hooks/usePomodoro';
import { useAppStore } from '../store/useAppStore';

const modeLabels: Record<PomodoroMode, string> = {
  work: '专注时间',
  shortBreak: '短休息',
  longBreak: '长休息'
};

const modeColors: Record<PomodoroMode, string> = {
  work: 'text-red-500',
  shortBreak: 'text-green-500',
  longBreak: 'text-blue-500'
};

export default function PomodoroView() {
  const { settings } = useAppStore();
  const {
    timeLeft,
    isRunning,
    mode,
    completedPomodoros,
    start,
    pause,
    reset
  } = usePomodoro();

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-md mx-auto text-center">
      <h1 className="text-3xl font-bold mb-2">🍅 番茄钟</h1>
      <p className="mb-4 text-gray-600 dark:text-gray-300">
        {completedPomodoros} 个番茄已完成
      </p>

      <div className={`text-6xl font-mono mb-2 ${modeColors[mode]}`}>
        {formatTime(timeLeft)}
      </div>
      <div className="mb-6">
        <span className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-full text-sm">
          {modeLabels[mode]}
        </span>
      </div>

      <div className="space-x-4 mb-6">
        <button
          onClick={start}
          disabled={isRunning}
          className={`px-6 py-2 rounded-lg ${
            isRunning
              ? 'bg-gray-300 cursor-not-allowed'
              : 'bg-green-500 hover:bg-green-600 text-white'
          }`}
        >
          开始
        </button>
        <button
          onClick={pause}
          disabled={!isRunning}
          className={`px-6 py-2 rounded-lg ${
            !isRunning
              ? 'bg-gray-300 cursor-not-allowed'
              : 'bg-yellow-500 hover:bg-yellow-600 text-white'
          }`}
        >
          暂停
        </button>
        <button
          onClick={reset}
          className="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg"
        >
          重置
        </button>
      </div>

      <div className="text-sm text-gray-500">
        当前设置: {settings.pomodoroDuration} 分钟专注
      </div>
    </div>
  );
}