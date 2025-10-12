import { useAppStore } from '../../store/useAppStore';
import { useTranslation } from 'react-i18next';
import clsx from 'clsx';

const menuItems = [
  { id: 'overview', icon: '📊' },
  { id: 'kanban', icon: '📋' },
  { id: 'goals', icon: '🎯' },
  { id: 'calendar', icon: '📅' },
  { id: 'pomodoro', icon: '🍅' },
  { id: 'profile', icon: '👤' }
] as const;

export default function Sidebar() {
  const { currentView, setCurrentView } = useAppStore();
  const { t } = useTranslation();

  return (
    <div className="w-64 bg-gray-100 dark:bg-gray-800 flex flex-col h-full p-4">
      <div className="text-2xl font-bold mb-8 text-center">光阶Todo</div>
      <nav className="flex-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id)}
            className={clsx(
              'w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 text-left',
              currentView === item.id
                ? 'bg-blue-500 text-white'
                : 'hover:bg-gray-200 dark:hover:bg-gray-700'
            )}
          >
            <span>{item.icon}</span>
            <span>{t(`sidebar.${item.id}`)}</span>
          </button>
        ))}
      </nav>
      <div className="mt-auto text-center">
        <div className="w-12 h-12 rounded-full bg-gray-300 mx-auto flex items-center justify-center cursor-pointer">
          👤
        </div>
      </div>
    </div>
  );
}