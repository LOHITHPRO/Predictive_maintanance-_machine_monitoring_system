import { AlertTriangle, AlertCircle, Info, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'

const anomalies = [
  {
    id: 1,
    machine: 'Machine #12',
    type: 'Critical',
    message: 'High temperature detected',
    timestamp: '2 minutes ago',
    icon: AlertCircle,
    color: 'text-red-400',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/30',
  },
  {
    id: 2,
    machine: 'Machine #08',
    type: 'Warning',
    message: 'Unusual vibration pattern',
    timestamp: '15 minutes ago',
    icon: AlertTriangle,
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-500/10',
    borderColor: 'border-yellow-500/30',
  },
  {
    id: 3,
    machine: 'Machine #15',
    type: 'Info',
    message: 'Pressure fluctuation detected',
    timestamp: '32 minutes ago',
    icon: Info,
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/30',
  },
  {
    id: 4,
    machine: 'Machine #03',
    type: 'Warning',
    message: 'Energy consumption spike',
    timestamp: '1 hour ago',
    icon: AlertTriangle,
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-500/10',
    borderColor: 'border-yellow-500/30',
  },
]

export default function AnomalyAlerts() {
  return (
    <div className="bg-industrial-dark rounded-lg p-6 border border-gray-800 h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white">Anomaly Alerts</h2>
        <Link
          to="/anomalies"
          className="text-sm text-industrial-blue-light hover:text-industrial-blue transition-colors"
        >
          View All
        </Link>
      </div>

      <div className="space-y-3 max-h-[500px] overflow-y-auto scrollbar-hide">
        {anomalies.map((anomaly) => {
          const Icon = anomaly.icon
          return (
            <div
              key={anomaly.id}
              className={`${anomaly.bgColor} ${anomaly.borderColor} border rounded-lg p-4 hover:shadow-lg transition-all cursor-pointer`}
            >
              <div className="flex items-start gap-3">
                <div className={`${anomaly.color} mt-0.5`}>
                  <Icon size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold text-white">{anomaly.machine}</span>
                    <span className={`text-xs font-medium ${anomaly.color}`}>{anomaly.type}</span>
                  </div>
                  <p className="text-sm text-gray-300 mb-2">{anomaly.message}</p>
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <Clock size={12} />
                    {anomaly.timestamp}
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





