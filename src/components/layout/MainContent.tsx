import { useAppStore } from '../../store/useAppStore';
import OverviewView from '../../views/OverviewView';
import KanbanView from '../../views/KanbanView';
import GoalsView from '../../views/GoalsView';
import CalendarView from '../../views/CalendarView';
import PomodoroView from '../../views/PomodoroView';
import ProfileView from '../../views/ProfileView';

export default function MainContent() {
  const { currentView } = useAppStore();

  const renderView = () => {
    switch (currentView) {
      case 'overview': return <OverviewView />;
      case 'kanban': return <KanbanView />;
      case 'goals': return <GoalsView />;
      case 'calendar': return <CalendarView />;
      case 'pomodoro': return <PomodoroView />;
      case 'profile': return <ProfileView />;
      default: return <OverviewView />;
    }
  };

  return (
    <div className="flex-1 p-6 overflow-auto">
      {renderView()}
    </div>
  );
}