import { AlertTriangle, AlertCircle, Info, Clock, Filter } from 'lucide-react'

const anomalies = [
  {
    id: 1,
    machine: 'Machine #12',
    type: 'Critical',
    message: 'High temperature detected: 78°C exceeds threshold',
    timestamp: '2 minutes ago',
    severity: 'high',
    icon: AlertCircle,
    color: 'text-red-400',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/30',
  },
  {
    id: 2,
    machine: 'Machine #08',
    type: 'Warning',
    message: 'Unusual vibration pattern: 4.2 mm/s detected',
    timestamp: '15 minutes ago',
    severity: 'medium',
    icon: AlertTriangle,
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-500/10',
    borderColor: 'border-yellow-500/30',
  },
  {
    id: 3,
    machine: 'Machine #15',
    type: 'Info',
    message: 'Pressure fluctuation: 185 PSI detected',
    timestamp: '32 minutes ago',
    severity: 'low',
    icon: Info,
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/30',
  },
  {
    id: 4,
    machine: 'Machine #03',
    type: 'Warning',
    message: 'Energy consumption spike: 95 kWh detected',
    timestamp: '1 hour ago',
    severity: 'medium',
    icon: AlertTriangle,
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-500/10',
    borderColor: 'border-yellow-500/30',
  },
  {
    id: 5,
    machine: 'Machine #20',
    type: 'Info',
    message: 'Minor temperature variation detected',
    timestamp: '2 hours ago',
    severity: 'low',
    icon: Info,
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/30',
  },
]

export default function Anomalies() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Anomaly Detection</h1>
          <p className="text-gray-400">All detected anomalies from IoT sensors</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-industrial-dark border border-gray-800 rounded-lg text-gray-300 hover:bg-gray-800 transition-colors">
          <Filter size={18} />
          Filter
        </button>
      </div>

      <div className="space-y-4">
        {anomalies.map((anomaly) => {
          const Icon = anomaly.icon
          return (
            <div
              key={anomaly.id}
              className={`${anomaly.bgColor} ${anomaly.borderColor} border rounded-lg p-6 hover:shadow-lg transition-all`}
            >
              <div className="flex items-start gap-4">
                <div className={`${anomaly.color} mt-1`}>
                  <Icon size={24} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <span className="text-lg font-semibold text-white">{anomaly.machine}</span>
                      <span className={`ml-3 text-sm font-medium px-2 py-1 rounded ${anomaly.color} bg-opacity-10`}>
                        {anomaly.type}
                      </span>
                    </div>
                    <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                      anomaly.severity === 'high' ? 'bg-red-500/20 text-red-400' :
                      anomaly.severity === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-blue-500/20 text-blue-400'
                    }`}>
                      {anomaly.severity.toUpperCase()} SEVERITY
                    </span>
                  </div>
                  <p className="text-gray-300 mb-3">{anomaly.message}</p>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Clock size={16} />
                    Detected {anomaly.timestamp}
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





