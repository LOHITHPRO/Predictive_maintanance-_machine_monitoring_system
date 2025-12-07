import { Activity, AlertCircle, AlertTriangle, PowerOff, Server } from 'lucide-react'

const stats = [
  { label: 'Total Machines', value: 24, icon: Server, color: 'text-blue-400' },
  { label: 'Running', value: 18, icon: Activity, color: 'text-green-400' },
  { label: 'Warning', value: 4, icon: AlertTriangle, color: 'text-yellow-400' },
  { label: 'Critical', value: 1, icon: AlertCircle, color: 'text-red-400' },
  { label: 'Offline', value: 1, icon: PowerOff, color: 'text-gray-400' },
]

export default function MachineHealthOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <div
            key={stat.label}
            className="bg-industrial-dark rounded-lg p-6 border border-gray-800 hover:border-industrial-blue/50 transition-all hover:shadow-lg hover:shadow-industrial-blue/10"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 rounded-lg bg-gray-800/50`}>
                <Icon className={`${stat.color} w-5 h-5`} />
              </div>
            </div>
            <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
            <div className="text-sm text-gray-400">{stat.label}</div>
          </div>
        )
      })}
    </div>
  )
}





