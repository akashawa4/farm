import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card, CardHeader, CardContent } from '../ui/Card';

export function CalendarView() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'day'>('month');

  // Mock events data
  const events = [
    { id: 1, title: 'Water Green Gram', date: '2024-01-15', type: 'irrigation', time: '08:00' },
    { id: 2, title: 'Fertilizer Application', date: '2024-01-16', type: 'fertilizer', time: '10:00' },
    { id: 3, title: 'Pest Inspection', date: '2024-01-18', type: 'pest_control', time: '16:00' },
    { id: 4, title: 'Harvest Green Gram', date: '2024-01-20', type: 'harvest', time: '06:00' },
  ];

  const getMonthName = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDay; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }

    return days;
  };

  const getEventTypeColor = (type: string) => {
    const colors = {
      irrigation: 'bg-blue-100 text-blue-800',
      fertilizer: 'bg-green-100 text-green-800',
      pest_control: 'bg-red-100 text-red-800',
      harvest: 'bg-orange-100 text-orange-800',
      planting: 'bg-purple-100 text-purple-800',
      maintenance: 'bg-gray-100 text-gray-800'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getEventsForDay = (day: number) => {
    const dateStr = `2024-01-${day.toString().padStart(2, '0')}`;
    return events.filter(event => event.date === dateStr);
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const days = getDaysInMonth(currentDate);
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="p-4 sm:p-6">
      {/* Calendar Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-6 space-y-4 sm:space-y-0">
        <div className="flex items-center space-x-2 sm:space-x-4">
          <h2 className="text-lg sm:text-2xl font-bold text-gray-900 truncate">{getMonthName(currentDate)}</h2>
          <div className="flex items-center space-x-1 sm:space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateMonth('prev')}
              className="p-1 sm:p-2"
            >
              <ChevronLeft className="w-3 h-3 sm:w-4 sm:h-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateMonth('next')}
              className="p-1 sm:p-2"
            >
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
            </Button>
          </div>
        </div>

        <div className="flex items-center space-x-2 sm:space-x-4">
          <div className="hidden sm:flex bg-gray-100 rounded-lg p-1">
            {['month', 'week', 'day'].map((mode) => (
              <button
                key={mode}
                className={`px-2 sm:px-3 py-1 text-xs sm:text-sm font-medium rounded-md capitalize transition-colors ${
                  viewMode === mode
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
                onClick={() => setViewMode(mode as any)}
              >
                {mode}
              </button>
            ))}
          </div>
          <Button size="sm" className="text-xs sm:text-sm">
            <Plus className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
            <span className="hidden sm:inline">Add Event</span>
            <span className="sm:hidden">Add</span>
          </Button>
        </div>
      </div>

      {/* Calendar Grid */}
      <Card>
        <CardContent className="p-0">
          <div className="grid grid-cols-7 gap-0 border-b border-gray-200">
            {weekDays.map((day) => (
              <div key={day} className="p-2 sm:p-4 text-center text-xs sm:text-sm font-medium text-gray-500 bg-gray-50">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-0">
            {days.map((day, index) => (
              <div
                key={index}
                className={`min-h-[80px] sm:min-h-[120px] p-1 sm:p-2 border-b border-r border-gray-200 ${
                  day ? 'bg-white hover:bg-gray-50 cursor-pointer' : 'bg-gray-50'
                }`}
              >
                {day && (
                  <>
                    <div className="text-xs sm:text-sm font-medium text-gray-900 mb-1">{day}</div>
                    <div className="space-y-0.5 sm:space-y-1">
                      {getEventsForDay(day).map((event) => (
                        <div
                          key={event.id}
                          className={`text-xs p-1 rounded truncate ${getEventTypeColor(event.type)}`}
                          title={`${event.title} at ${event.time}`}
                        >
                          <span className="hidden sm:inline">{event.time} </span>{event.title}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Legend */}
      <div className="mt-4 sm:mt-6">
        <Card>
          <CardHeader>
            <h3 className="text-base sm:text-lg font-semibold text-gray-900">Event Types</h3>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-4">
              {[
                { type: 'irrigation', label: 'Irrigation' },
                { type: 'fertilizer', label: 'Fertilizer' },
                { type: 'pest_control', label: 'Pest Control' },
                { type: 'harvest', label: 'Harvest' },
                { type: 'planting', label: 'Planting' },
                { type: 'maintenance', label: 'Maintenance' }
              ].map((item) => (
                <div key={item.type} className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded flex-shrink-0 ${getEventTypeColor(item.type)}`}></div>
                  <span className="text-xs sm:text-sm text-gray-600 truncate">{item.label}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}