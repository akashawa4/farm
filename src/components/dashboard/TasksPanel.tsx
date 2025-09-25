import React, { useState } from 'react';
import { Check, Clock, AlertCircle, Filter, Plus } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card, CardHeader, CardContent } from '../ui/Card';

export function TasksPanel() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'pending' | 'completed' | 'overdue'>('all');

  // Mock tasks data
  const tasks = [
    {
      id: 1,
      title: 'Water the green gram plot',
      details: 'Apply 20L water per square meter, early morning preferred',
      priority: 5,
      due_date: '2024-01-15T08:00:00',
      completed: false,
      estimated_duration: 30,
      plan_crop: 'Green Gram'
    },
    {
      id: 2,
      title: 'Apply organic fertilizer to banana plants',
      details: 'Use compost around base, 2kg per plant',
      priority: 3,
      due_date: '2024-01-15T16:00:00',
      completed: false,
      estimated_duration: 45,
      plan_crop: 'Banana'
    },
    {
      id: 3,
      title: 'Check for pest damage on leaves',
      details: 'Inspect both sides of leaves for holes, eggs, or discoloration',
      priority: 4,
      due_date: '2024-01-16T11:00:00',
      completed: true,
      estimated_duration: 20,
      plan_crop: 'Green Gram'
    },
    {
      id: 4,
      title: 'Prepare soil for next planting cycle',
      details: 'Till soil, add compost, and level the planting beds',
      priority: 2,
      due_date: '2024-01-18T09:00:00',
      completed: false,
      estimated_duration: 120,
      plan_crop: 'Mixed'
    },
    {
      id: 5,
      title: 'Harvest mature green gram pods',
      details: 'Pick pods when they are firm and green, early morning harvest',
      priority: 5,
      due_date: '2024-01-14T06:00:00',
      completed: false,
      estimated_duration: 60,
      plan_crop: 'Green Gram'
    }
  ];

  const getPriorityLabel = (priority: number) => {
    if (priority >= 4) return { label: 'High', color: 'text-red-600 bg-red-50' };
    if (priority === 3) return { label: 'Medium', color: 'text-yellow-600 bg-yellow-50' };
    return { label: 'Low', color: 'text-green-600 bg-green-50' };
  };

  const getTaskStatus = (task: typeof tasks[0]) => {
    if (task.completed) return { status: 'completed', color: 'text-green-600' };
    
    const dueDate = new Date(task.due_date);
    const now = new Date();
    
    if (dueDate < now) return { status: 'overdue', color: 'text-red-600' };
    return { status: 'pending', color: 'text-blue-600' };
  };

  const filteredTasks = tasks.filter(task => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'completed') return task.completed;
    if (activeFilter === 'pending') return !task.completed && new Date(task.due_date) >= new Date();
    if (activeFilter === 'overdue') return !task.completed && new Date(task.due_date) < new Date();
    return true;
  });

  const filters = [
    { key: 'all', label: 'All Tasks', count: tasks.length },
    { key: 'pending', label: 'Pending', count: tasks.filter(t => !t.completed && new Date(t.due_date) >= new Date()).length },
    { key: 'overdue', label: 'Overdue', count: tasks.filter(t => !t.completed && new Date(t.due_date) < new Date()).length },
    { key: 'completed', label: 'Completed', count: tasks.filter(t => t.completed).length }
  ];

  const formatDueDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return `Today, ${date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}`;
    } else if (date.toDateString() === yesterday.toDateString()) {
      return `Yesterday, ${date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}`;
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return `Tomorrow, ${date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}`;
    } else {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        hour: 'numeric', 
        minute: '2-digit', 
        hour12: true 
      });
    }
  };

  return (
    <div className="p-4 sm:p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <h2 className="text-lg sm:text-2xl font-bold text-gray-900">Farm Tasks</h2>
        <Button size="sm" className="text-xs sm:text-sm">
          <Plus className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
          <span className="hidden sm:inline">Add Task</span>
          <span className="sm:hidden">Add</span>
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-1 sm:gap-2 mb-4 sm:mb-6">
        {filters.map((filter) => (
          <button
            key={filter.key}
            className={`px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors ${
              activeFilter === filter.key
                ? 'bg-green-500 text-white border-green-500'
                : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
            }`}
            onClick={() => setActiveFilter(filter.key as any)}
          >
            <span className="hidden sm:inline">{filter.label} ({filter.count})</span>
            <span className="sm:hidden">{filter.label}</span>
          </button>
        ))}
      </div>

      {/* Tasks List */}
      <div className="space-y-3 sm:space-y-4">
        {filteredTasks.map((task) => {
          const priority = getPriorityLabel(task.priority);
          const status = getTaskStatus(task);
          
          return (
            <Card key={task.id} hoverable>
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 sm:space-x-4 flex-1 min-w-0">
                    <button
                      className={`mt-1 w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 flex items-center justify-center transition-colors flex-shrink-0 ${
                        task.completed
                          ? 'bg-green-500 border-green-500'
                          : 'border-gray-300 hover:border-green-500'
                      }`}
                    >
                      {task.completed && <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" />}
                    </button>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-3 mb-2">
                        <h3 className={`font-semibold text-sm sm:text-base ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'} truncate`}>
                          {task.title}
                        </h3>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${priority.color} self-start sm:self-auto`}>
                          {priority.label}
                        </span>
                      </div>
                      
                      <p className="text-gray-600 text-xs sm:text-sm mb-3 line-clamp-2">{task.details}</p>
                      
                      <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-4 text-xs sm:text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                          <span className="truncate">{formatDueDate(task.due_date)}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <span>⏱️ {task.estimated_duration} min</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <span>🌱 {task.plan_crop}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 ml-2 sm:ml-4 flex-shrink-0">
                    <div className={`flex items-center space-x-1 ${status.color}`}>
                      {status.status === 'completed' && <Check className="w-3 h-3 sm:w-4 sm:h-4" />}
                      {status.status === 'overdue' && <AlertCircle className="w-3 h-3 sm:w-4 sm:h-4" />}
                      {status.status === 'pending' && <Clock className="w-3 h-3 sm:w-4 sm:h-4" />}
                      <span className="text-xs sm:text-sm font-medium capitalize hidden sm:inline">{status.status}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredTasks.length === 0 && (
        <Card>
          <CardContent className="p-8 sm:p-12 text-center">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400" />
            </div>
            <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2">No tasks found</h3>
            <p className="text-sm sm:text-base text-gray-600 mb-4">
              {activeFilter === 'completed' ? 'No completed tasks yet.' : 
               activeFilter === 'overdue' ? 'Great! No overdue tasks.' :
               'No pending tasks. Great work!'}
            </p>
            <Button variant="outline" size="sm">
              Add New Task
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}