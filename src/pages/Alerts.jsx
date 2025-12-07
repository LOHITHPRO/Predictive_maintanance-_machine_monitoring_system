import { Bell, AlertCircle, AlertTriangle, Info, User, Clock, CheckCircle2 } from 'lucide-react'

const alerts = [
  {
    id: 1,
    type: 'critical',
    title: 'Machine #12 requires immediate attention',
    message: 'High temperature detected. Bearing failure likely within 48 hours.',
    technician: 'John Smith',
    action: 'Schedule emergency maintenance',
    timestamp: '2 minutes ago',
    status: 'pending',
    icon: AlertCircle,
    color: 'text-red-400',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/30',
  },
  {
    id: 2,
    type: 'warning',
    title: 'Machine #08 vibration anomaly',
    message: 'Unusual vibration pattern detected. Monitor closely for misalignment.',
    technician: 'Sarah Johnson',
    action: 'Schedule inspection within 24 hours',
    timestamp: '15 minutes ago',
    status: 'acknowledged',
    icon: AlertTriangle,
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-500/10',
    borderColor: 'border-yellow-500/30',
  },
  {
    id: 3,
    type: 'info',
    title: 'Preventive maintenance due',
    message: 'Machine #15 is due for routine maintenance in 3 days.',
    technician: 'Mike Davis',
    action: 'Schedule preventive maintenance',
    timestamp: '1 hour ago',
    status: 'completed',
    icon: Info,
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/30',
  },
  {
    id: 4,
    type: 'warning',
    title: 'Low stock alert: Thermal Sensor Probe',
    message: 'Only 3 units remaining. Reorder recommended.',
    technician: 'Inventory Team',
    action: 'Place order for 20 units',
    timestamp: '2 hours ago',
    status: 'pending',
    icon: AlertTriangle,
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-500/10',
    borderColor: 'border-yellow-500/30',
  },
]

export default function Alerts() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Bell className="w-8 h-8 text-industrial-blue-light" />
          <h1 className="text-3xl font-bold text-white">Technician Alerts</h1>
        </div>
        <p className="text-gray-400">Issues and recommended actions for technicians</p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-industrial-dark rounded-lg p-4 border border-gray-800">
          <div className="text-sm text-gray-400 mb-1">Total Alerts</div>
          <div className="text-2xl font-bold text-white">{alerts.length}</div>
        </div>
        <div className="bg-industrial-dark rounded-lg p-4 border border-gray-800">
          <div className="text-sm text-gray-400 mb-1">Pending</div>
          <div className="text-2xl font-bold text-red-400">
            {alerts.filter((a) => a.status === 'pending').length}
          </div>
        </div>
        <div className="bg-industrial-dark rounded-lg p-4 border border-gray-800">
          <div className="text-sm text-gray-400 mb-1">Acknowledged</div>
          <div className="text-2xl font-bold text-yellow-400">
            {alerts.filter((a) => a.status === 'acknowledged').length}
          </div>
        </div>
        <div className="bg-industrial-dark rounded-lg p-4 border border-gray-800">
          <div className="text-sm text-gray-400 mb-1">Completed</div>
          <div className="text-2xl font-bold text-green-400">
            {alerts.filter((a) => a.status === 'completed').length}
          </div>
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {alerts.map((alert) => {
          const Icon = alert.icon
          return (
            <div
              key={alert.id}
              className={`${alert.bgColor} ${alert.borderColor} border rounded-lg p-6 hover:shadow-lg transition-all`}
            >
              <div className="flex items-start gap-4">
                <div className={`${alert.color} mt-1`}>
                  <Icon size={24} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">{alert.title}</h3>
                      <p className="text-gray-300 mb-3">{alert.message}</p>
                    </div>
                    <span
                      className={`text-xs font-medium px-3 py-1 rounded-full ${
                        alert.status === 'pending'
                          ? 'bg-red-500/20 text-red-400'
                          : alert.status === 'acknowledged'
                          ? 'bg-yellow-500/20 text-yellow-400'
                          : 'bg-green-500/20 text-green-400'
                      }`}
                    >
                      {alert.status.toUpperCase()}
                    </span>
                  </div>

                  <div className="bg-gray-800/50 rounded-lg p-4 mb-3">
                    <div className="text-sm font-medium text-white mb-2">Recommended Action:</div>
                    <p className="text-sm text-gray-300">{alert.action}</p>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <div className="flex items-center gap-1">
                      <User size={16} />
                      {alert.technician}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={16} />
                      {alert.timestamp}
                    </div>
                    <button className="ml-auto px-4 py-2 bg-industrial-blue hover:bg-industrial-blue-dark rounded-lg text-white text-sm transition-colors">
                      {alert.status === 'pending' ? 'Acknowledge' : alert.status === 'acknowledged' ? 'Mark Complete' : 'View Details'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}





