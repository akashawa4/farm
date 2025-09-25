import React, { useState } from 'react';
import { Bell, Globe, Ruler, Moon, Sun, Smartphone } from 'lucide-react';
import { Button } from '../ui/Button';
import { Select } from '../ui/Select';
import { Card, CardHeader, CardContent } from '../ui/Card';

export function SettingsPanel() {
  const [settings, setSettings] = useState({
    language: 'en',
    units: 'metric',
    timezone: 'Asia/Kolkata',
    theme: 'light',
    notifications: {
      email: true,
      push: true,
      sms: false,
      reminders: {
        tasks: true,
        weather: true,
        harvest: true
      }
    }
  });

  const languageOptions = [
    { value: 'en', label: 'English' },
    { value: 'ml', label: 'Malayalam (Coming Soon)' }
  ];

  const unitsOptions = [
    { value: 'metric', label: 'Metric (kg, meters, Celsius)' },
    { value: 'imperial', label: 'Imperial (pounds, feet, Fahrenheit)' }
  ];

  const timezoneOptions = [
    { value: 'Asia/Kolkata', label: 'India Standard Time (IST)' },
    { value: 'UTC', label: 'UTC' }
  ];

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleNotificationChange = (key: string, value: boolean) => {
    setSettings(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [key]: value
      }
    }));
  };

  const handleReminderChange = (key: string, value: boolean) => {
    setSettings(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        reminders: {
          ...prev.notifications.reminders,
          [key]: value
        }
      }
    }));
  };

  return (
    <div className="p-4 sm:p-6 max-w-4xl">
      <h2 className="text-lg sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Settings</h2>

      <div className="space-y-4 sm:space-y-6">
        {/* General Settings */}
        <Card>
          <CardHeader>
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 flex items-center">
              <Globe className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-blue-600" />
              General Settings
            </h3>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <Select
                label="Language"
                options={languageOptions}
                value={settings.language}
                onChange={(e) => handleSettingChange('language', e.target.value)}
              />

              <Select
                label="Units"
                options={unitsOptions}
                value={settings.units}
                onChange={(e) => handleSettingChange('units', e.target.value)}
              />

              <Select
                label="Timezone"
                options={timezoneOptions}
                value={settings.timezone}
                onChange={(e) => handleSettingChange('timezone', e.target.value)}
              />

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Theme
                </label>
                <div className="flex space-x-2 sm:space-x-4">
                  <button
                    className={`flex items-center space-x-1 sm:space-x-2 px-3 sm:px-4 py-2 rounded-lg border transition-colors text-sm ${
                      settings.theme === 'light'
                        ? 'bg-blue-50 border-blue-500 text-blue-700'
                        : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                    }`}
                    onClick={() => handleSettingChange('theme', 'light')}
                  >
                    <Sun className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span>Light</span>
                  </button>
                  <button
                    className={`flex items-center space-x-1 sm:space-x-2 px-3 sm:px-4 py-2 rounded-lg border transition-colors text-sm ${
                      settings.theme === 'dark'
                        ? 'bg-blue-50 border-blue-500 text-blue-700'
                        : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                    }`}
                    onClick={() => handleSettingChange('theme', 'dark')}
                  >
                    <Moon className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span>Dark</span>
                  </button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 flex items-center">
              <Bell className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-green-600" />
              Notification Preferences
            </h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 sm:space-y-6">
              {/* Notification Channels */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3 sm:mb-4 text-sm sm:text-base">Notification Channels</h4>
                <div className="space-y-3">
                  <label className="flex items-start justify-between">
                    <div className="flex items-start space-x-2 sm:space-x-3 flex-1 min-w-0">
                      <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-medium text-gray-900">Browser Push Notifications</p>
                        <p className="text-xs sm:text-sm text-gray-500">Get instant alerts in your browser</p>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.notifications.push}
                      onChange={(e) => handleNotificationChange('push', e.target.checked)}
                      className="w-4 h-4 text-green-600 focus:ring-green-500 border-gray-300 rounded flex-shrink-0 ml-2"
                    />
                  </label>

                  <label className="flex items-start justify-between">
                    <div className="flex items-start space-x-2 sm:space-x-3 flex-1 min-w-0">
                      <Smartphone className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-medium text-gray-900">SMS Notifications</p>
                        <p className="text-xs sm:text-sm text-gray-500">Receive text messages for critical alerts</p>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.notifications.sms}
                      onChange={(e) => handleNotificationChange('sms', e.target.checked)}
                      className="w-4 h-4 text-green-600 focus:ring-green-500 border-gray-300 rounded flex-shrink-0 ml-2"
                    />
                  </label>
                </div>
              </div>

              {/* Reminder Types */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3 sm:mb-4 text-sm sm:text-base">Reminder Types</h4>
                <div className="space-y-3">
                  <label className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-xs sm:text-sm font-medium text-gray-900">Daily Tasks</p>
                      <p className="text-xs sm:text-sm text-gray-500">Reminders for watering, fertilizing, etc.</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.notifications.reminders.tasks}
                      onChange={(e) => handleReminderChange('tasks', e.target.checked)}
                      className="w-4 h-4 text-green-600 focus:ring-green-500 border-gray-300 rounded flex-shrink-0 ml-2"
                    />
                  </label>

                  <label className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-xs sm:text-sm font-medium text-gray-900">Weather Alerts</p>
                      <p className="text-xs sm:text-sm text-gray-500">Important weather updates for your crops</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.notifications.reminders.weather}
                      onChange={(e) => handleReminderChange('weather', e.target.checked)}
                      className="w-4 h-4 text-green-600 focus:ring-green-500 border-gray-300 rounded flex-shrink-0 ml-2"
                    />
                  </label>

                  <label className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-xs sm:text-sm font-medium text-gray-900">Harvest Reminders</p>
                      <p className="text-xs sm:text-sm text-gray-500">Alerts when crops are ready to harvest</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.notifications.reminders.harvest}
                      onChange={(e) => handleReminderChange('harvest', e.target.checked)}
                      className="w-4 h-4 text-green-600 focus:ring-green-500 border-gray-300 rounded flex-shrink-0 ml-2"
                    />
                  </label>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Farm Profile */}
        <Card>
          <CardHeader>
            <h3 className="text-base sm:text-lg font-semibold text-gray-900">Farm Profile</h3>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 rounded-lg p-3 sm:p-4 mb-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
                <div>
                  <p className="text-gray-600">Location</p>
                  <p className="font-medium">Malayaaram, Idukki</p>
                </div>
                <div>
                  <p className="text-gray-600">Farm Size</p>
                  <p className="font-medium">2.5 acres</p>
                </div>
                <div>
                  <p className="text-gray-600">Soil Type</p>
                  <p className="font-medium">Loamy soil</p>
                </div>
                <div>
                  <p className="text-gray-600">Active Crops</p>
                  <p className="font-medium">Green Gram, Banana</p>
                </div>
              </div>
            </div>
            <Button variant="outline" size="sm" className="w-full sm:w-auto">
              Edit Farm Details
            </Button>
          </CardContent>
        </Card>

        {/* Account & Privacy */}
        <Card>
          <CardHeader>
            <h3 className="text-base sm:text-lg font-semibold text-gray-900">Account & Privacy</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-2 sm:space-y-0">
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-medium text-gray-900">Data Export</p>
                  <p className="text-xs sm:text-sm text-gray-500">Download your farm data and task history</p>
                </div>
                <Button variant="outline" size="sm" className="w-full sm:w-auto">
                  Export Data
                </Button>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-2 sm:space-y-0">
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-medium text-gray-900">Privacy Policy</p>
                  <p className="text-xs sm:text-sm text-gray-500">Review how we handle your data</p>
                </div>
                <Button variant="ghost" size="sm" className="w-full sm:w-auto">
                  View Policy
                </Button>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-4 border-t border-gray-200 space-y-2 sm:space-y-0">
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-medium text-red-600">Delete Account</p>
                  <p className="text-xs sm:text-sm text-gray-500">Permanently delete your account and data</p>
                </div>
                <Button variant="outline" size="sm" className="w-full sm:w-auto text-red-600 border-red-300 hover:bg-red-50">
                  Delete
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Save Settings */}
        <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-4">
          <Button variant="outline" size="sm" className="w-full sm:w-auto">
            Reset to Defaults
          </Button>
          <Button size="sm" className="w-full sm:w-auto">
            Save Settings
          </Button>
        </div>
      </div>
    </div>
  );
}