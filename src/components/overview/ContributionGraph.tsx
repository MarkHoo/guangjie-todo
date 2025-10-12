// src/components/overview/ContributionGraph.tsx
import { useMemo } from 'react';

interface ContributionData {
  date: string;
  count: number;
}

const getColor = (count: number) => {
  if (count === 0) return 'bg-gray-100 dark:bg-gray-700';
  if (count < 2) return 'bg-green-200 dark:bg-green-800';
  if (count < 4) return 'bg-green-400 dark:bg-green-600';
  return 'bg-green-600 dark:bg-green-400';
};

export default function ContributionGraph({ data }: {  ContributionData[] }) {
  const weeks = useMemo(() => {
    const weeks: ContributionData[][] = [];
    for (let i = 0; i < 5; i++) {
      weeks.push(data.slice(i * 7, (i + 1) * 7));
    }
    return weeks;
  }, [data]);

  return (
    <div className="flex gap-1 justify-center">
      {weeks.map((week, weekIndex) => (
        <div key={weekIndex} className="flex flex-col gap-1">
          {week.map((day, dayIndex) => (
            <div
              key={`${weekIndex}-${dayIndex}`}
              className={`w-6 h-6 rounded ${getColor(day.count)}`}
              title={`${day.date}: ${day.count} 项完成`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}