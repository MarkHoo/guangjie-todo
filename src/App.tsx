// src/App.tsx
import './i18n/i18n';
import { useAppStore } from './store/useAppStore';
import { getThemeClass } from './utils/themeUtils';
import Sidebar from './components/layout/Sidebar';
import MainContent from './components/layout/MainContent';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

function App() {
  const { settings, user } = useAppStore();
  const { t } = useTranslation();
  const themeClass = getThemeClass(settings.theme);

  // 初始化提醒
  useEffect(() => {
    if (user) {
      const store = useAppStore.getState();
      store.scheduleDailyReminders();
    }
  }, [user]);

  return (
    <div className={`flex h-screen ${themeClass}`}>
      <Sidebar />
      <div className="flex flex-col flex-1">
        <header className="p-3 border-b border-gray-200 dark:border-gray-700 text-center text-sm text-gray-500 dark:text-gray-400">
          {t('slogan')}
        </header>
        <MainContent />
      </div>
    </div>
  );
}

export default App;