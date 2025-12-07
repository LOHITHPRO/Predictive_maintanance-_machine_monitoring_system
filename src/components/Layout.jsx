import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Cpu, 
  AlertTriangle, 
  TrendingUp, 
  Calendar,
  Package,
  Bell,
  Settings,
  Menu,
  X
} from 'lucide-react'

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Cpu, label: 'Machines', path: '/machines' },
  { icon: AlertTriangle, label: 'Anomalies', path: '/anomalies' },
  { icon: TrendingUp, label: 'Predictions', path: '/predictions' },
  { icon: Calendar, label: 'Scheduler', path: '/scheduler' },
  { icon: Package, label: 'Inventory', path: '/inventory' },
  { icon: Bell, label: 'Alerts', path: '/alerts' },
  { icon: Settings, label: 'Settings', path: '/settings' },
]

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const location = useLocation()

  return (
    <div className="flex h-screen bg-industrial-darker text-gray-100 overflow-hidden">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-0'} bg-industrial-dark border-r border-gray-800 transition-all duration-300 overflow-hidden flex-shrink-0`}>
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="h-16 flex items-center justify-between px-6 border-b border-gray-800">
            <h1 className="text-xl font-bold text-industrial-blue-light">
              IoT Maintenance
            </h1>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-gray-400 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4 scrollbar-hide">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-6 py-3 mx-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-industrial-blue text-white shadow-lg shadow-industrial-blue/20'
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </Link>
              )
            })}
          </nav>
        </div>
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Mobile menu button */}
      {!sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-industrial-dark rounded-lg text-white"
        >
          <Menu size={24} />
        </button>
      )}

      {/* Main content */}
      <main className="flex-1 overflow-y-auto scrollbar-hide">
        {children}
      </main>
    </div>
  )
}





