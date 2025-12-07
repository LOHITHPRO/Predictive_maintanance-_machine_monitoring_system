import { Link } from 'react-router-dom'
import MachineHealthOverview from '../components/dashboard/MachineHealthOverview'
import LiveSensorData from '../components/dashboard/LiveSensorData'
import AnomalyAlerts from '../components/dashboard/AnomalyAlerts'
import SparePartsSuggestions from '../components/dashboard/SparePartsSuggestions'
import MachineList from '../components/dashboard/MachineList'

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-gray-400">IoT Predictive Maintenance Overview</p>
      </div>

      {/* Machine Health Overview */}
      <MachineHealthOverview />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Live Sensor Data */}
        <div className="lg:col-span-2">
          <LiveSensorData />
        </div>

        {/* Anomaly Alerts */}
        <div className="lg:col-span-1">
          <AnomalyAlerts />
        </div>
      </div>

      {/* Spare Parts Suggestions */}
      <SparePartsSuggestions />

      {/* Machine List */}
      <MachineList />
    </div>
  )
}





