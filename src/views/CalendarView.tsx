// src/views/CalendarView.tsx
import { useState } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday } from 'date-fns';
import { useAppStore } from '../store/useAppStore';
import { zhCN, enUS } from 'date-fns/locale';

export default function CalendarView() {
  const { settings } = useAppStore();
  const [currentDate, setCurrentDate] = useState(new Date());

  const locale = settings.language === 'zh-CN' ? zhCN : enUS;
  const weekStartsOn = settings.weekStartsOn as 0 | 1;

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const prevMonth = () => setCurrentDate((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1));
  const nextMonth = () => setCurrentDate((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1));

  const weekdays = [];
  const startDate = new Date(currentDate);
  startDate.setDate(startDate.getDate() - startDate.getDay() + weekStartsOn);
  for (let i = 0; i < 7; i++) {
    const day = new Date(startDate);
    day.setDate(startDate.getDate() + i);
    weekdays.push(format(day, 'EEE', { locale }));
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <button onClick={prevMonth} className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded">
          <
        </button>
        <h2 className="text-xl font-bold">
          {format(currentDate, 'MMMM yyyy', { locale })}
        </h2>
        <button onClick={nextMonth} className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded">
          >
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekdays.map((day, i) => (
          <div key={i} className="text-center font-medium py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((day) => (
          <div
            key={day.toString()}
            className={`min-h-20 p-2 border rounded-lg ${
              !isSameMonth(day, currentDate) ? 'bg-gray-100 dark:bg-gray-800 text-gray-400' :
              isToday(day) ? 'bg-blue-100 dark:bg-blue-900 border-blue-500' :
              'bg-white dark:bg-gray-800'
            }`}
          >
            <div className="font-medium">{format(day, 'd')}</div>
            {/* 这里可以渲染当天的任务 */}
            <div className="text-xs text-gray-500 mt-1">+2 tasks</div>
          </div>
        ))}
      </div>
    </div>
  );
}