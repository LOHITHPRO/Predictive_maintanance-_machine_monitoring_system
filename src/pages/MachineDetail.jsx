import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Activity, Clock, AlertTriangle, Brain } from 'lucide-react'
import { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const generateMachineData = (id) => {
  const baseData = {
    1: {
      id: 1,
      name: 'Machine #12',
      status: 'critical',
      healthScore: 42,
      rul: '48 hours',
      issue: 'Elevated bearing temperature detected. Thermal analysis suggests bearing wear or insufficient lubrication. Immediate inspection recommended.',
      sensorData: { temperature: 78, vibration: 3.8, pressure: 165, energy: 88 },
      maintenanceHistory: [
        { date: '2024-01-15', type: 'Preventive', technician: 'John Smith', note: 'Bearing replacement' },
        { date: '2024-01-01', type: 'Inspection', technician: 'Sarah Johnson', note: 'Routine check' },
        { date: '2023-12-20', type: 'Repair', technician: 'Mike Davis', note: 'Oil filter change' },
      ],
    },
    2: {
      id: 2,
      name: 'Machine #08',
      status: 'warning',
      healthScore: 68,
      rul: '15 days',
      issue: 'Vibration patterns indicate potential misalignment or bearing degradation. Monitor closely over next 48 hours.',
      sensorData: { temperature: 68, vibration: 4.2, pressure: 145, energy: 72 },
      maintenanceHistory: [
        { date: '2024-01-10', type: 'Preventive', technician: 'Sarah Johnson', note: 'Alignment check' },
        { date: '2023-12-28', type: 'Inspection', technician: 'John Smith', note: 'Routine maintenance' },
      ],
    },
  }

  if (baseData[id]) return baseData[id]

  // Generate default data for other machines
  const healthScore = id % 2 === 0 ? 75 + Math.floor(Math.random() * 20) : 60 + Math.floor(Math.random() * 15)
  return {
    id: parseInt(id),
    name: `Machine #${id.toString().padStart(2, '0')}`,
    status: healthScore > 80 ? 'running' : healthScore > 60 ? 'warning' : 'critical',
    healthScore,
    rul: healthScore > 80 ? '30+ days' : healthScore > 60 ? '15 days' : '5 days',
    issue: healthScore > 80 
      ? 'All systems operating within normal parameters. No immediate concerns detected.' 
      : healthScore > 60
      ? 'Minor anomalies detected in sensor readings. Continue monitoring for changes.'
      : 'Significant sensor anomalies detected. Immediate inspection and maintenance recommended.',
    sensorData: {
      temperature: 65 + Math.floor(Math.random() * 10),
      vibration: 2.5 + Math.random() * 2,
      pressure: 150 + Math.floor(Math.random() * 30),
      energy: 75 + Math.floor(Math.random() * 20),
    },
    maintenanceHistory: [
      { date: '2024-01-05', type: 'Inspection', technician: 'John Smith', note: 'Routine check' },
      { date: '2023-12-15', type: 'Preventive', technician: 'Sarah Johnson', note: 'Standard maintenance' },
    ],
  }
}

const machineData = {
  1: generateMachineData(1),
  2: generateMachineData(2),
}

export default function MachineDetail() {
  const { id } = useParams()
  const machine = machineData[id] || generateMachineData(parseInt(id) || 1)
  const [liveData, setLiveData] = useState([])

  useEffect(() => {
    const generateData = () => {
      const now = new Date()
      return Array.from({ length: 30 }, (_, i) => {
        const time = new Date(now - (29 - i) * 60000)
        return {
          time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          temperature: machine.sensorData.temperature + (Math.random() - 0.5) * 10,
          vibration: machine.sensorData.vibration + (Math.random() - 0.5) * 1.5,
          pressure: machine.sensorData.pressure + (Math.random() - 0.5) * 20,
          energy: machine.sensorData.energy + (Math.random() - 0.5) * 15,
        }
      })
    }
    setLiveData(generateData())

    const interval = setInterval(() => {
      setLiveData((prev) => {
        const newData = [...prev.slice(1)]
        const now = new Date()
        newData.push({
          time: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          temperature: machine.sensorData.temperature + (Math.random() - 0.5) * 10,
          vibration: machine.sensorData.vibration + (Math.random() - 0.5) * 1.5,
          pressure: machine.sensorData.pressure + (Math.random() - 0.5) * 20,
          energy: machine.sensorData.energy + (Math.random() - 0.5) * 15,
        })
        return newData
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [machine])

  const getHealthColor = (score) => {
    if (score < 50) return 'text-red-400'
    if (score < 70) return 'text-yellow-400'
    return 'text-green-400'
  }

  return (
    <div className="p-6 space-y-6">
      <Link
        to="/machines"
        className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4"
      >
        <ArrowLeft size={20} />
        Back to Machines
      </Link>

      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">{machine.name}</h1>
          <p className="text-gray-400">Machine ID: {machine.id.toString().padStart(6, '0')}</p>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-400 mb-1">Health Score</div>
          <div className={`text-4xl font-bold ${getHealthColor(machine.healthScore)}`}>
            {machine.healthScore}%
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-industrial-dark rounded-lg p-4 border border-gray-800">
          <div className="text-sm text-gray-400 mb-1">Temperature</div>
          <div className="text-2xl font-bold text-white">{machine.sensorData.temperature}°C</div>
        </div>
        <div className="bg-industrial-dark rounded-lg p-4 border border-gray-800">
          <div className="text-sm text-gray-400 mb-1">Vibration</div>
          <div className="text-2xl font-bold text-white">{machine.sensorData.vibration} mm/s</div>
        </div>
        <div className="bg-industrial-dark rounded-lg p-4 border border-gray-800">
          <div className="text-sm text-gray-400 mb-1">Pressure</div>
          <div className="text-2xl font-bold text-white">{machine.sensorData.pressure} PSI</div>
        </div>
        <div className="bg-industrial-dark rounded-lg p-4 border border-gray-800">
          <div className="text-sm text-gray-400 mb-1">Energy</div>
          <div className="text-2xl font-bold text-white">{machine.sensorData.energy} kWh</div>
        </div>
      </div>

      {/* Predicted Failure Time */}
      <div className="bg-industrial-dark rounded-lg p-6 border border-gray-800">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-5 h-5 text-industrial-blue-light" />
          <h2 className="text-xl font-semibold text-white">Predicted Failure Time (RUL)</h2>
        </div>
        <div className="text-3xl font-bold text-yellow-400 mb-2">{machine.rul}</div>
        <p className="text-gray-400">Remaining Useful Life based on current sensor data trends</p>
      </div>

      {/* Live Sensor Data Chart */}
      <div className="bg-industrial-dark rounded-lg p-6 border border-gray-800">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="w-5 h-5 text-industrial-blue-light" />
          <h2 className="text-xl font-semibold text-white">Live Sensor Data</h2>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={liveData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="time" stroke="#9ca3af" style={{ fontSize: '12px' }} />
            <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1a1f35',
                border: '1px solid #374151',
                borderRadius: '8px',
              }}
              labelStyle={{ color: '#e5e7eb' }}
            />
            <Line type="monotone" dataKey="temperature" stroke="#ef4444" strokeWidth={2} dot={false} name="Temperature" />
            <Line type="monotone" dataKey="vibration" stroke="#eab308" strokeWidth={2} dot={false} name="Vibration" />
            <Line type="monotone" dataKey="pressure" stroke="#3b82f6" strokeWidth={2} dot={false} name="Pressure" />
            <Line type="monotone" dataKey="energy" stroke="#f59e0b" strokeWidth={2} dot={false} name="Energy" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* AI Insight */}
      <div className="bg-industrial-dark rounded-lg p-6 border border-gray-800">
        <div className="flex items-center gap-2 mb-4">
          <Brain className="w-5 h-5 text-industrial-blue-light" />
          <h2 className="text-xl font-semibold text-white">AI Insight - What's Likely Wrong</h2>
        </div>
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
          <p className="text-gray-200 leading-relaxed">{machine.issue}</p>
        </div>
      </div>

      {/* Maintenance History */}
      <div className="bg-industrial-dark rounded-lg p-6 border border-gray-800">
        <h2 className="text-xl font-semibold text-white mb-4">Maintenance History</h2>
        <div className="space-y-4">
          {machine.maintenanceHistory.map((record, index) => (
            <div key={index} className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="font-semibold text-white">{record.type} Maintenance</div>
                  <div className="text-sm text-gray-400">{record.date}</div>
                </div>
                <span className="text-sm text-gray-300">{record.technician}</span>
              </div>
              <p className="text-sm text-gray-300 mt-2">{record.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

