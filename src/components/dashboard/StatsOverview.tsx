import React from 'react';
import { Calendar, Clock, CheckCircle, AlertTriangle, Droplets, Sun } from 'lucide-react';
import { Card, CardHeader, CardContent } from '../ui/Card';
import { Progress } from '../ui/Progress';
import { Button } from '../ui/Button';

export function StatsOverview() {
  // Mock data - in a real app, this would come from your backend
  const stats = {
    activePlans: 2,
    completedTasks: 24,
    pendingTasks: 6,
    daysToHarvest: 45,
    farmHealth: 85
  };

  const todaysTasks = [
    { id: 1, title: 'Water the green gram plot', priority: 'high', due: '9:00 AM' },
    { id: 2, title: 'Check for pest damage', priority: 'medium', due: '11:00 AM' },
    { id: 3, title: 'Apply organic fertilizer to banana plants', priority: 'medium', due: '4:00 PM' }
  ];

  const upcomingEvents = [
    { id: 1, title: 'Green Gram Harvest', date: '2024-02-15', type: 'harvest' },
    { id: 2, title: 'Banana Plant Pruning', date: '2024-02-20', type: 'maintenance' },
    { id: 3, title: 'Soil Testing', date: '2024-02-25', type: 'maintenance' }
  ];

  const weatherInfo = {
    condition: 'Partly Cloudy',
    temperature: '28°C',
    humidity: '75%',
    recommendation: 'Good conditions for outdoor work. Consider watering in the evening.'
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-50';
      case 'medium': return 'text-yellow-600 bg-yellow-50';
      case 'low': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'harvest': return 'text-green-600 bg-green-50';
      case 'planting': return 'text-blue-600 bg-blue-50';
      case 'maintenance': return 'text-orange-600 bg-orange-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        <Card hoverable>
          <CardContent className="p-3 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs sm:text-sm font-medium text-gray-600 truncate">Active Crops</p>
                <p className="text-xl sm:text-3xl font-bold text-gray-900">{stats.activePlans}</p>
              </div>
              <div className="w-8 h-8 sm:w-12 sm:h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 ml-2">
                <Calendar className="w-4 h-4 sm:w-6 sm:h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card hoverable>
          <CardContent className="p-3 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs sm:text-sm font-medium text-gray-600 truncate">Tasks Done</p>
                <p className="text-xl sm:text-3xl font-bold text-gray-900">{stats.completedTasks}</p>
              </div>
              <div className="w-8 h-8 sm:w-12 sm:h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 ml-2">
                <CheckCircle className="w-4 h-4 sm:w-6 sm:h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card hoverable>
          <CardContent className="p-3 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs sm:text-sm font-medium text-gray-600 truncate">Pending Tasks</p>
                <p className="text-xl sm:text-3xl font-bold text-gray-900">{stats.pendingTasks}</p>
              </div>
              <div className="w-8 h-8 sm:w-12 sm:h-12 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0 ml-2">
                <Clock className="w-4 h-4 sm:w-6 sm:h-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card hoverable>
          <CardContent className="p-3 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs sm:text-sm font-medium text-gray-600 truncate">Next Harvest</p>
                <p className="text-xl sm:text-3xl font-bold text-gray-900">{stats.daysToHarvest}<span className="text-sm sm:text-lg text-gray-600">d</span></p>
              </div>
              <div className="w-8 h-8 sm:w-12 sm:h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 ml-2">
                <AlertTriangle className="w-4 h-4 sm:w-6 sm:h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Today's Tasks */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900">Today's Tasks</h3>
              <Button variant="ghost" size="sm" className="text-xs sm:text-sm">View All</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {todaysTasks.map((task) => (
                <div key={task.id} className="flex items-start justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-gray-900 text-sm sm:text-base truncate">{task.title}</h4>
                    <p className="text-xs sm:text-sm text-gray-600">Due: {task.due}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full flex-shrink-0 ml-2 ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Weather & Conditions */}
        <Card>
          <CardHeader>
            <h3 className="text-base sm:text-lg font-semibold text-gray-900">Today's Conditions</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <Sun className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-500 flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="font-medium text-gray-900 text-sm sm:text-base truncate">{weatherInfo.condition}</p>
                    <p className="text-xl sm:text-2xl font-bold text-gray-900">{weatherInfo.temperature}</p>
                  </div>
                </div>
                <div className="text-right flex-shrink-0 ml-2">
                  <div className="flex items-center text-xs sm:text-sm text-gray-600 mb-1">
                    <Droplets className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                    <span className="hidden sm:inline">Humidity: </span>{weatherInfo.humidity}
                  </div>
                </div>
              </div>
              <div className="bg-blue-50 p-3 rounded-lg">
                <p className="text-xs sm:text-sm text-blue-800">
                  <strong>Recommendation:</strong> {weatherInfo.recommendation}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Farm Health Score */}
        <Card>
          <CardHeader>
            <h3 className="text-base sm:text-lg font-semibold text-gray-900">Farm Health Score</h3>
          </CardHeader>
          <CardContent>
            <div className="text-center mb-4 sm:mb-6">
              <div className="text-3xl sm:text-4xl font-bold text-green-600 mb-2">{stats.farmHealth}%</div>
              <p className="text-sm sm:text-base text-gray-600">Overall farm performance</p>
            </div>
            <Progress value={stats.farmHealth} className="mb-4" />
            <div className="space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Crop Health</span>
                <span className="font-medium text-green-600">Good</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Task Completion</span>
                <span className="font-medium text-green-600">Excellent</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Soil Condition</span>
                <span className="font-medium text-yellow-600">Fair</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900">Upcoming Events</h3>
              <Button variant="ghost" size="sm" className="text-xs sm:text-sm">View Calendar</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="flex items-start justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-gray-900 text-sm sm:text-base truncate">{event.title}</h4>
                    <p className="text-xs sm:text-sm text-gray-600">{new Date(event.date).toLocaleDateString()}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full flex-shrink-0 ml-2 ${getEventTypeColor(event.type)}`}>
                    {event.type}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}