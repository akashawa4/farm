import React, { useState } from 'react';
import { Calendar, CheckSquare, BookOpen, Settings, Menu, X, BarChart3 } from 'lucide-react';
import { Button } from '../ui/Button';
import { MobileBottomNav } from '../ui/MobileBottomNav';
import { CalendarView } from './CalendarView';
import { TasksPanel } from './TasksPanel';
import { ToolsGallery } from './ToolsGallery';
import { SettingsPanel } from './SettingsPanel';
import { StatsOverview } from './StatsOverview';

type DashboardView = 'overview' | 'calendar' | 'tasks' | 'tools' | 'settings';

export function Dashboard() {
  const [activeView, setActiveView] = useState<DashboardView>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigationItems = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
    { id: 'tools', label: 'Tools & Guides', icon: BookOpen },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const renderActiveView = () => {
    switch (activeView) {
      case 'overview':
        return <StatsOverview />;
      case 'calendar':
        return <CalendarView />;
      case 'tasks':
        return <TasksPanel />;
      case 'tools':
        return <ToolsGallery />;
      case 'settings':
        return <SettingsPanel />;
      default:
        return <StatsOverview />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-20 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-30 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
          <h1 className="text-xl font-bold text-green-700">
            Farmer's Companion
          </h1>
          <button
            className="lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="mt-8">
          {navigationItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveView(item.id as DashboardView);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center px-6 py-3 text-left transition-colors duration-200 ${
                activeView === item.id
                  ? 'bg-green-50 text-green-700 border-r-4 border-green-500'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <item.icon className="w-5 h-5 mr-3" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-6 left-6 right-6">
          <div className="bg-green-50 rounded-lg p-4 text-center">
            <p className="text-sm text-green-700 font-medium mb-2">
              Need Help?
            </p>
            <Button size="sm" variant="outline" className="w-full">
              Contact Support
            </Button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="flex items-center justify-between h-16 px-6">
            <button
              className="lg:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>

            <div className="flex-1 flex justify-center lg:justify-start">
              <h2 className="text-2xl font-bold text-gray-900 capitalize">
                {activeView === 'overview' ? 'Farm Overview' : navigationItems.find(item => item.id === activeView)?.label}
              </h2>
            </div>

            <div className="flex items-center space-x-4">
              <div className="hidden md:block text-right">
                <p className="text-sm font-medium text-gray-900">Welcome back!</p>
                <p className="text-xs text-gray-500">Malayaaram Farm</p>
              </div>
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-green-600">U</span>
              </div>
            </div>
          </div>
        </header>

        {/* Main content area */}
        <main className="flex-1 overflow-auto pb-20 lg:pb-0 mobile-content">
          {renderActiveView()}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav 
        activeView={activeView} 
        onViewChange={setActiveView} 
      />
    </div>
  );
}