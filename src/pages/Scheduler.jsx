import { Calendar, Clock, User, AlertCircle, CheckCircle2 } from 'lucide-react'

const schedule = [
  {
    id: 1,
    date: '2024-01-20',
    time: '09:00 AM',
    machine: 'Machine #12',
    type: 'Emergency Repair',
    technician: 'John Smith',
    status: 'scheduled',
    priority: 'high',
  },
  {
    id: 2,
    date: '2024-01-21',
    time: '02:00 PM',
    machine: 'Machine #08',
    type: 'Preventive Maintenance',
    technician: 'Sarah Johnson',
    status: 'scheduled',
    priority: 'medium',
  },
  {
    id: 3,
    date: '2024-01-22',
    time: '10:00 AM',
    machine: 'Machine #15',
    type: 'Inspection',
    technician: 'Mike Davis',
    status: 'scheduled',
    priority: 'medium',
  },
  {
    id: 4,
    date: '2024-01-18',
    time: '03:30 PM',
    machine: 'Machine #20',
    type: 'Routine Check',
    technician: 'Sarah Johnson',
    status: 'completed',
    priority: 'low',
  },
]

const getDaysInMonth = () => {
  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth()
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  
  const days = []
  // Empty cells for days before month starts
  for (let i = 0; i < firstDay; i++) {
    days.push(null)
  }
  // Days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(day)
  }
  return days
}

export default function Scheduler() {
  const days = getDaysInMonth()
  const today = new Date().getDate()

  return (
    <div className="p-6 space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white mb-2">Maintenance Schedule</h1>
        <p className="text-gray-400">Upcoming repairs and maintenance tasks</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar View */}
        <div className="lg:col-span-2">
          <div className="bg-industrial-dark rounded-lg p-6 border border-gray-800">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-white">January 2024</h2>
              <button className="text-sm text-industrial-blue-light hover:text-industrial-blue transition-colors">
                View All Months
              </button>
            </div>
            
            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-2 mb-4">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="text-center text-sm font-medium text-gray-400 py-2">
                  {day}
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-7 gap-2">
              {days.map((day, index) => {
                const hasSchedule = schedule.some(
                  (s) => new Date(s.date).getDate() === day && s.status === 'scheduled'
                )
                const isToday = day === today
                
                return day ? (
                  <div
                    key={index}
                    className={`min-h-[60px] p-2 rounded-lg border ${
                      isToday
                        ? 'bg-industrial-blue/20 border-industrial-blue'
                        : hasSchedule
                        ? 'bg-yellow-500/10 border-yellow-500/30'
                        : 'bg-gray-800/30 border-gray-700'
                    }`}
                  >
                    <div className={`text-sm font-medium ${isToday ? 'text-industrial-blue-light' : 'text-gray-300'}`}>
                      {day}
                    </div>
                    {hasSchedule && (
                      <div className="w-2 h-2 bg-yellow-400 rounded-full mt-1"></div>
                    )}
                  </div>
                ) : (
                  <div key={index}></div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Upcoming Tasks */}
        <div className="lg:col-span-1">
          <div className="bg-industrial-dark rounded-lg p-6 border border-gray-800">
            <h2 className="text-xl font-semibold text-white mb-4">Upcoming Tasks</h2>
            <div className="space-y-4">
              {schedule
                .filter((s) => s.status === 'scheduled')
                .map((task) => (
                  <div
                    key={task.id}
                    className="bg-gray-800/50 rounded-lg p-4 border border-gray-700"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="font-semibold text-white text-sm">{task.machine}</div>
                        <div className="text-xs text-gray-400">{task.type}</div>
                      </div>
                      {task.status === 'completed' ? (
                        <CheckCircle2 className="w-5 h-5 text-green-400" />
                      ) : (
                        <AlertCircle
                          className={`w-5 h-5 ${
                            task.priority === 'high' ? 'text-red-400' : 'text-yellow-400'
                          }`}
                        />
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-400 mt-3">
                      <Calendar size={14} />
                      {task.date}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                      <Clock size={14} />
                      {task.time}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                      <User size={14} />
                      {task.technician}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>

      {/* All Scheduled Tasks */}
      <div className="bg-industrial-dark rounded-lg p-6 border border-gray-800">
        <h2 className="text-xl font-semibold text-white mb-4">All Scheduled Tasks</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Date & Time</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Machine</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Type</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Technician</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Priority</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Status</th>
              </tr>
            </thead>
            <tbody>
              {schedule.map((task) => (
                <tr key={task.id} className="border-b border-gray-800 hover:bg-gray-800/30 transition-colors">
                  <td className="py-3 px-4">
                    <div className="text-sm text-white">{task.date}</div>
                    <div className="text-xs text-gray-400">{task.time}</div>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-300">{task.machine}</td>
                  <td className="py-3 px-4 text-sm text-gray-300">{task.type}</td>
                  <td className="py-3 px-4 text-sm text-gray-300">{task.technician}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        task.priority === 'high'
                          ? 'bg-red-500/20 text-red-400'
                          : task.priority === 'medium'
                          ? 'bg-yellow-500/20 text-yellow-400'
                          : 'bg-blue-500/20 text-blue-400'
                      }`}
                    >
                      {task.priority.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        task.status === 'completed'
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-yellow-500/20 text-yellow-400'
                      }`}
                    >
                      {task.status.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}





