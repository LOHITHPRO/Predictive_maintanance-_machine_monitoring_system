import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { useState, useEffect } from 'react'
import { Thermometer, Gauge, Zap, Activity } from 'lucide-react'

const generateData = () => {
  const now = new Date()
  return Array.from({ length: 20 }, (_, i) => {
    const time = new Date(now - (19 - i) * 30000) // Last 20 points, 30s apart
    return {
      time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      temperature: 65 + Math.random() * 10,
      vibration: 2.5 + Math.random() * 1.5,
      pressure: 150 + Math.random() * 30,
      energy: 75 + Math.random() * 20,
    }
  })
}

export default function LiveSensorData() {
  const [data, setData] = useState(generateData())

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => {
        const newData = [...prev.slice(1)]
        const now = new Date()
        newData.push({
          time: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          temperature: 65 + Math.random() * 10,
          vibration: 2.5 + Math.random() * 1.5,
          pressure: 150 + Math.random() * 30,
          energy: 75 + Math.random() * 20,
        })
        return newData
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const currentValues = data[data.length - 1] || {}

  return (
    <div className="bg-industrial-dark rounded-lg p-6 border border-gray-800">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white">Live IoT Sensor Data</h2>
        <div className="flex items-center gap-2 text-sm text-green-400">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          Live
        </div>
      </div>

      {/* Current Values */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gray-800/50 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Thermometer className="w-4 h-4 text-red-400" />
            <span className="text-xs text-gray-400">Temperature</span>
          </div>
          <div className="text-2xl font-bold text-white">{currentValues.temperature?.toFixed(1)}°C</div>
        </div>
        <div className="bg-gray-800/50 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-4 h-4 text-yellow-400" />
            <span className="text-xs text-gray-400">Vibration</span>
          </div>
          <div className="text-2xl font-bold text-white">{currentValues.vibration?.toFixed(2)} mm/s</div>
        </div>
        <div className="bg-gray-800/50 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Gauge className="w-4 h-4 text-blue-400" />
            <span className="text-xs text-gray-400">Pressure</span>
          </div>
          <div className="text-2xl font-bold text-white">{currentValues.pressure?.toFixed(0)} PSI</div>
        </div>
        <div className="bg-gray-800/50 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-amber-400" />
            <span className="text-xs text-gray-400">Energy</span>
          </div>
          <div className="text-2xl font-bold text-white">{currentValues.energy?.toFixed(0)} kWh</div>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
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
          <Legend wrapperStyle={{ color: '#e5e7eb' }} />
          <Line
            type="monotone"
            dataKey="temperature"
            stroke="#ef4444"
            strokeWidth={2}
            dot={false}
            name="Temperature (°C)"
          />
          <Line
            type="monotone"
            dataKey="vibration"
            stroke="#eab308"
            strokeWidth={2}
            dot={false}
            name="Vibration (mm/s)"
          />
          <Line
            type="monotone"
            dataKey="pressure"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={false}
            name="Pressure (PSI)"
          />
          <Line
            type="monotone"
            dataKey="energy"
            stroke="#f59e0b"
            strokeWidth={2}
            dot={false}
            name="Energy (kWh)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}





