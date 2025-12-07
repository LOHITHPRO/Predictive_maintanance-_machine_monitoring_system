import { Settings as SettingsIcon, Bell, Shield, Database, User, Mail } from 'lucide-react'

export default function Settings() {
  return (
    <div className="p-6 max-w-4xl">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <SettingsIcon className="w-8 h-8 text-industrial-blue-light" />
          <h1 className="text-3xl font-bold text-white">Settings</h1>
        </div>
        <p className="text-gray-400">Configure system preferences and preferences</p>
      </div>

      <div className="space-y-6">
        {/* Notification Settings */}
        <div className="bg-industrial-dark rounded-lg p-6 border border-gray-800">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5 text-industrial-blue-light" />
            <h2 className="text-xl font-semibold text-white">Notification Settings</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-white font-medium">Email Notifications</div>
                <div className="text-sm text-gray-400">Receive email alerts for critical issues</div>
              </div>
              <input type="checkbox" className="w-5 h-5 text-industrial-blue rounded" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-white font-medium">Push Notifications</div>
                <div className="text-sm text-gray-400">Browser push notifications for alerts</div>
              </div>
              <input type="checkbox" className="w-5 h-5 text-industrial-blue rounded" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-white font-medium">SMS Alerts</div>
                <div className="text-sm text-gray-400">SMS for critical machine failures</div>
              </div>
              <input type="checkbox" className="w-5 h-5 text-industrial-blue rounded" />
            </div>
          </div>
        </div>

        {/* Profile Settings */}
        <div className="bg-industrial-dark rounded-lg p-6 border border-gray-800">
          <div className="flex items-center gap-2 mb-4">
            <User className="w-5 h-5 text-industrial-blue-light" />
            <h2 className="text-xl font-semibold text-white">Profile Settings</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
              <input
                type="text"
                defaultValue="Admin User"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-industrial-blue"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
              <input
                type="email"
                defaultValue="admin@company.com"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-industrial-blue"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Role</label>
              <select className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-industrial-blue">
                <option>System Administrator</option>
                <option>Technician</option>
                <option>Manager</option>
              </select>
            </div>
            <button className="px-6 py-2 bg-industrial-blue hover:bg-industrial-blue-dark rounded-lg text-white transition-colors">
              Save Changes
            </button>
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-industrial-dark rounded-lg p-6 border border-gray-800">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-industrial-blue-light" />
            <h2 className="text-xl font-semibold text-white">Security Settings</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Current Password</label>
              <input
                type="password"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-industrial-blue"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">New Password</label>
              <input
                type="password"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-industrial-blue"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Confirm New Password</label>
              <input
                type="password"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-industrial-blue"
              />
            </div>
            <button className="px-6 py-2 bg-industrial-blue hover:bg-industrial-blue-dark rounded-lg text-white transition-colors">
              Update Password
            </button>
          </div>
        </div>

        {/* System Settings */}
        <div className="bg-industrial-dark rounded-lg p-6 border border-gray-800">
          <div className="flex items-center gap-2 mb-4">
            <Database className="w-5 h-5 text-industrial-blue-light" />
            <h2 className="text-xl font-semibold text-white">System Settings</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Data Refresh Interval</label>
              <select className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-industrial-blue">
                <option>Real-time (3 seconds)</option>
                <option>5 seconds</option>
                <option>10 seconds</option>
                <option>30 seconds</option>
                <option>1 minute</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Alert Threshold - Temperature</label>
              <input
                type="number"
                defaultValue="75"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-industrial-blue"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Alert Threshold - Vibration</label>
              <input
                type="number"
                defaultValue="4.0"
                step="0.1"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-industrial-blue"
              />
            </div>
            <button className="px-6 py-2 bg-industrial-blue hover:bg-industrial-blue-dark rounded-lg text-white transition-colors">
              Save System Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}





