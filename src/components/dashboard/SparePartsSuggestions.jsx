import { Package, AlertCircle } from 'lucide-react'

const suggestions = [
  {
    id: 1,
    part: 'Bearing Assembly - Type A',
    machine: 'Machine #12',
    condition: 'Critical',
    reason: 'Vibration levels exceeding threshold',
    urgency: 'High',
    urgencyColor: 'text-red-400',
  },
  {
    id: 2,
    part: 'Oil Filter Cartridge',
    machine: 'Machine #08',
    condition: 'Warning',
    reason: 'Pressure drop detected',
    urgency: 'Medium',
    urgencyColor: 'text-yellow-400',
  },
  {
    id: 3,
    part: 'Thermal Sensor Probe',
    machine: 'Machine #15',
    condition: 'Warning',
    reason: 'Temperature reading anomalies',
    urgency: 'Medium',
    urgencyColor: 'text-yellow-400',
  },
]

export default function SparePartsSuggestions() {
  return (
    <div className="bg-industrial-dark rounded-lg p-6 border border-gray-800">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Package className="w-5 h-5 text-industrial-blue-light" />
          <h2 className="text-xl font-semibold text-white">Spare Parts Suggestions</h2>
        </div>
        <span className="text-sm text-gray-400">Based on machine condition</span>
      </div>

      <div className="space-y-4">
        {suggestions.map((suggestion) => (
          <div
            key={suggestion.id}
            className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 hover:border-industrial-blue/50 transition-all"
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-base font-semibold text-white mb-1">{suggestion.part}</h3>
                <p className="text-sm text-gray-400">{suggestion.machine}</p>
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded ${suggestion.urgencyColor} bg-opacity-10`}>
                {suggestion.urgency} Priority
              </span>
            </div>
            <div className="flex items-center gap-2 mt-3">
              <AlertCircle className="w-4 h-4 text-yellow-400" />
              <p className="text-sm text-gray-300">{suggestion.reason}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}





