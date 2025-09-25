import React from 'react';
import { Calendar, CheckSquare, BookOpen, Settings, BarChart3 } from 'lucide-react';

type DashboardView = 'overview' | 'calendar' | 'tasks' | 'tools' | 'settings';

interface MobileBottomNavProps {
  activeView: DashboardView;
  onViewChange: (view: DashboardView) => void;
}

export function MobileBottomNav({ activeView, onViewChange }: MobileBottomNavProps) {
  const navigationItems = [
    { id: 'overview' as DashboardView, label: 'Overview', icon: BarChart3 },
    { id: 'calendar' as DashboardView, label: 'Calendar', icon: Calendar },
    { id: 'tasks' as DashboardView, label: 'Tasks', icon: CheckSquare },
    { id: 'tools' as DashboardView, label: 'Tools', icon: BookOpen },
    { id: 'settings' as DashboardView, label: 'Settings', icon: Settings }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-lg lg:hidden safe-area-pb">
      <div className="flex items-center justify-around py-1">
        {navigationItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`mobile-nav-item relative flex flex-col items-center justify-center py-2 px-2 min-w-0 flex-1 transition-all duration-200 ${
              activeView === item.id
                ? 'text-green-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <div className={`p-2 rounded-lg transition-colors duration-200 ${
              activeView === item.id ? 'bg-green-50' : 'hover:bg-gray-50'
            }`}>
              <item.icon className={`w-5 h-5 ${
                activeView === item.id ? 'text-green-600' : 'text-gray-500'
              }`} />
            </div>
            <span className={`text-xs font-medium truncate mt-1 ${
              activeView === item.id ? 'text-green-600' : 'text-gray-500'
            }`}>
              {item.label}
            </span>
            {activeView === item.id && (
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-green-600 rounded-full" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
