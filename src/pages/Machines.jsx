import { Link } from 'react-router-dom'
import { Activity, AlertTriangle, AlertCircle, PowerOff, ChevronRight } from 'lucide-react'

const allMachines = [
  { id: 1, name: 'Machine #12', status: 'critical', health: 42 },
  { id: 2, name: 'Machine #08', status: 'warning', health: 68 },
  { id: 3, name: 'Machine #15', status: 'warning', health: 75 },
  { id: 4, name: 'Machine #03', status: 'warning', health: 72 },
  { id: 5, name: 'Machine #20', status: 'running', health: 92 },
  { id: 6, name: 'Machine #05', status: 'running', health: 88 },
  { id: 7, name: 'Machine #11', status: 'running', health: 85 },
  { id: 8, name: 'Machine #18', status: 'running', health: 90 },
  { id: 9, name: 'Machine #22', status: 'running', health: 87 },
  { id: 10, name: 'Machine #01', status: 'offline', health: 0 },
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

export default function Machines() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white mb-2">All Machines</h1>
        <p className="text-gray-400">Monitor and manage all connected IoT machines</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {allMachines.map((machine) => {
          const statusConfig = getStatusConfig(machine.status)
          const Icon = statusConfig.icon
          return (
            <Link
              key={machine.id}
              to={`/machines/${machine.id}`}
              className={`${statusConfig.bg} ${statusConfig.border} border rounded-lg p-6 hover:shadow-lg transition-all cursor-pointer group`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">{machine.name}</h3>
                  <p className="text-xs text-gray-400">ID: {machine.id.toString().padStart(6, '0')}</p>
                </div>
                <Icon className={`${statusConfig.color} w-6 h-6`} />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs text-gray-400">Health Score</span>
                  <div className="text-2xl font-bold text-white">{machine.health}%</div>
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





