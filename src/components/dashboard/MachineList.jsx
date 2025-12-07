import { Link } from 'react-router-dom'
import { Activity, AlertTriangle, AlertCircle, PowerOff, ChevronRight } from 'lucide-react'

const machines = [
  { id: 1, name: 'Machine #12', status: 'critical', health: 42, sensor: 'Temperature: 78°C' },
  { id: 2, name: 'Machine #08', status: 'warning', health: 68, sensor: 'Vibration: 4.2 mm/s' },
  { id: 3, name: 'Machine #15', status: 'warning', health: 75, sensor: 'Pressure: 185 PSI' },
  { id: 4, name: 'Machine #03', status: 'warning', health: 72, sensor: 'Energy: 95 kWh' },
  { id: 5, name: 'Machine #20', status: 'running', health: 92, sensor: 'All sensors normal' },
  { id: 6, name: 'Machine #05', status: 'running', health: 88, sensor: 'All sensors normal' },
]

const getStatusConfig = (status) => {
  switch (status) {
    case 'critical':
      return { icon: AlertCircle, color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/30' }
    case 'warning':
      return { icon: AlertTriangle, color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30' }
    case 'running':
      return { icon: Activity, color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/30' }
    default:
      return { icon: PowerOff, color: 'text-gray-400', bg: 'bg-gray-500/10', border: 'border-gray-500/30' }
  }
}

export default function MachineList() {
  return (
    <div className="bg-industrial-dark rounded-lg p-6 border border-gray-800">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white">Machines</h2>
        <Link
          to="/machines"
          className="text-sm text-industrial-blue-light hover:text-industrial-blue transition-colors"
        >
          View All
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {machines.map((machine) => {
          const statusConfig = getStatusConfig(machine.status)
          const Icon = statusConfig.icon
          return (
            <Link
              key={machine.id}
              to={`/machines/${machine.id}`}
              className={`${statusConfig.bg} ${statusConfig.border} border rounded-lg p-4 hover:shadow-lg transition-all cursor-pointer group`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-base font-semibold text-white mb-1">{machine.name}</h3>
                  <p className="text-xs text-gray-400">{machine.sensor}</p>
                </div>
                <Icon className={`${statusConfig.color} w-5 h-5`} />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs text-gray-400">Health Score</span>
                  <div className="text-lg font-bold text-white">{machine.health}%</div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-industrial-blue-light transition-colors" />
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}





