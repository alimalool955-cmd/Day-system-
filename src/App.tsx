import { useState } from 'react';
import { DashboardView } from './components/DashboardView';
import { EducationView } from './components/EducationView';
import { FitnessView } from './components/FitnessView';
import {
  AnalyticsView,
  DevelopmentView,
  DiscoverView,
  HabitsQuotesView,
  NotesView,
} from './components/GrowthModules';
import { LibraryView } from './components/LibraryView';
import { PlannerView } from './components/PlannerView';
import { PinLockGate, ShellLayout } from './components/ShellLayout';
import {
  AssistantView,
  CustomizationView,
  LanguagesView,
  NotificationsView,
  SystemPrivacyView,
} from './components/SystemModules';
import { DaySystemProvider } from './store/useDaySystemStore';
import { ActiveView } from './types/system';

function DaySystemAppContent() {
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView onNavigate={setActiveView} />;
      case 'education':
        return <EducationView key="edu-all" initialTrack="all" />;
      case 'heavy-diesel':
        return <EducationView key="edu-hd" initialTrack="heavy-diesel" />;
      case 'math':
        return <EducationView key="edu-math" initialTrack="math" />;
      case 'science':
        return <EducationView key="edu-sci" initialTrack="science" />;
      case 'english':
        return <EducationView key="edu-eng" initialTrack="english" />;
      case 'history':
        return <EducationView key="edu-his" initialTrack="history" />;
      case 'planner':
        return <PlannerView />;
      case 'fitness':
        return <FitnessView />;
      case 'library':
        return <LibraryView />;
      case 'discover':
        return <DiscoverView />;
      case 'development':
        return <DevelopmentView />;
      case 'habits':
        return <HabitsQuotesView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'notes':
        return <NotesView />;
      case 'customization':
        return <CustomizationView />;
      case 'languages':
        return <LanguagesView />;
      case 'notifications':
        return <NotificationsView />;
      case 'system':
        return <SystemPrivacyView />;
      case 'assistant':
        return <AssistantView />;
      default:
        return <DashboardView onNavigate={setActiveView} />;
    }
  };

  return (
    <PinLockGate>
      <ShellLayout activeView={activeView} onNavigate={setActiveView}>
        {renderView()}
      </ShellLayout>
    </PinLockGate>
  );
}

export default function App() {
  return (
    <DaySystemProvider>
      <DaySystemAppContent />
    </DaySystemProvider>
  );
}
