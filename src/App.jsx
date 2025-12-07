import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Machines from './pages/Machines'
import MachineDetail from './pages/MachineDetail'
import Anomalies from './pages/Anomalies'
import Predictions from './pages/Predictions'
import Scheduler from './pages/Scheduler'
import Inventory from './pages/Inventory'
import Alerts from './pages/Alerts'
import Settings from './pages/Settings'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/machines" element={<Machines />} />
          <Route path="/machines/:id" element={<MachineDetail />} />
          <Route path="/anomalies" element={<Anomalies />} />
          <Route path="/predictions" element={<Predictions />} />
          <Route path="/scheduler" element={<Scheduler />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App





