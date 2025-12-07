import { TrendingDown, TrendingUp, Clock, AlertTriangle } from 'lucide-react'
import { Link } from 'react-router-dom'

const predictions = [
  {
    id: 1,
    machine: 'Machine #12',
    rul: '48 hours',
    confidence: 92,
    trend: 'down',
    issue: 'Bearing failure likely',
    recommendation: 'Schedule immediate maintenance',
  },
  {
    id: 2,
    machine: 'Machine #08',
    rul: '15 days',
    confidence: 78,
    trend: 'down',
    issue: 'Potential misalignment',
    recommendation: 'Monitor closely for 48 hours',
  },
  {
    id: 3,
    machine: 'Machine #15',
    rul: '28 days',
    confidence: 85,
    trend: 'stable',
    issue: 'Normal wear pattern',
    recommendation: 'Schedule preventive maintenance',
  },
  {
    id: 4,
    machine: 'Machine #03',
    rul: '22 days',
    confidence: 81,
    trend: 'down',
    issue: 'Oil degradation detected',
    recommendation: 'Oil change recommended',
  },
]

export default function Predictions() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white mb-2">Failure Predictions</h1>
        <p className="text-gray-400">AI-powered Remaining Useful Life (RUL) predictions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {predictions.map((prediction) => (
          <Link
            key={prediction.id}
            to={`/machines/${prediction.id}`}
            className="bg-industrial-dark rounded-lg p-6 border border-gray-800 hover:border-industrial-blue/50 transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-white mb-1">{prediction.machine}</h3>
                <div className="flex items-center gap-2 mt-2">
                  <Clock className="w-4 h-4 text-yellow-400" />
                  <span className="text-2xl font-bold text-yellow-400">{prediction.rul}</span>
                  <span className="text-sm text-gray-400">remaining</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-400 mb-1">Confidence</div>
                <div className="text-2xl font-bold text-industrial-blue-light">{prediction.confidence}%</div>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                {prediction.trend === 'down' ? (
                  <TrendingDown className="w-4 h-4 text-red-400" />
                ) : prediction.trend === 'up' ? (
                  <TrendingUp className="w-4 h-4 text-green-400" />
                ) : (
                  <Clock className="w-4 h-4 text-yellow-400" />
                )}
                <span className="text-sm font-medium text-gray-300">Issue: {prediction.issue}</span>
              </div>
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-blue-400" />
                <span className="text-sm text-gray-400">{prediction.recommendation}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-700">
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${
                    prediction.confidence > 85 ? 'bg-red-400' :
                    prediction.confidence > 75 ? 'bg-yellow-400' :
                    'bg-blue-400'
                  }`}
                  style={{ width: `${prediction.confidence}%` }}
                />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}





