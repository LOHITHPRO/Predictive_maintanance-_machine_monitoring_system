import { Package, AlertTriangle, CheckCircle2, Search } from 'lucide-react'

const parts = [
  {
    id: 1,
    name: 'Bearing Assembly - Type A',
    quantity: 12,
    status: 'in-stock',
    category: 'Mechanical',
    lastOrdered: '2024-01-10',
    recommendedFor: ['Machine #12', 'Machine #08'],
  },
  {
    id: 2,
    name: 'Oil Filter Cartridge',
    quantity: 45,
    status: 'in-stock',
    category: 'Hydraulic',
    lastOrdered: '2024-01-05',
    recommendedFor: ['Machine #08', 'Machine #15'],
  },
  {
    id: 3,
    name: 'Thermal Sensor Probe',
    quantity: 3,
    status: 'low-stock',
    category: 'Electronics',
    lastOrdered: '2023-12-20',
    recommendedFor: ['Machine #15'],
  },
  {
    id: 4,
    name: 'Pressure Gauge',
    quantity: 8,
    status: 'in-stock',
    category: 'Hydraulic',
    lastOrdered: '2024-01-12',
    recommendedFor: ['Machine #03'],
  },
  {
    id: 5,
    name: 'Motor Belt',
    quantity: 0,
    status: 'out-of-stock',
    category: 'Mechanical',
    lastOrdered: '2023-11-15',
    recommendedFor: ['Machine #20'],
  },
]

export default function Inventory() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Spare Parts Inventory</h1>
          <p className="text-gray-400">Manage spare parts and inventory levels</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-industrial-blue hover:bg-industrial-blue-dark rounded-lg text-white transition-colors">
          <Search size={18} />
          Search Parts
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-industrial-dark rounded-lg p-4 border border-gray-800">
          <div className="text-sm text-gray-400 mb-1">Total Parts</div>
          <div className="text-2xl font-bold text-white">{parts.length}</div>
        </div>
        <div className="bg-industrial-dark rounded-lg p-4 border border-gray-800">
          <div className="text-sm text-gray-400 mb-1">In Stock</div>
          <div className="text-2xl font-bold text-green-400">
            {parts.filter((p) => p.status === 'in-stock').length}
          </div>
        </div>
        <div className="bg-industrial-dark rounded-lg p-4 border border-gray-800">
          <div className="text-sm text-gray-400 mb-1">Low Stock</div>
          <div className="text-2xl font-bold text-yellow-400">
            {parts.filter((p) => p.status === 'low-stock').length}
          </div>
        </div>
        <div className="bg-industrial-dark rounded-lg p-4 border border-gray-800">
          <div className="text-sm text-gray-400 mb-1">Out of Stock</div>
          <div className="text-2xl font-bold text-red-400">
            {parts.filter((p) => p.status === 'out-of-stock').length}
          </div>
        </div>
      </div>

      {/* Parts List */}
      <div className="bg-industrial-dark rounded-lg border border-gray-800 overflow-hidden">
        <div className="p-6 border-b border-gray-800">
          <h2 className="text-xl font-semibold text-white">All Parts</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-400">Part Name</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-400">Category</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-400">Quantity</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-400">Status</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-400">Recommended For</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-400">Last Ordered</th>
              </tr>
            </thead>
            <tbody>
              {parts.map((part) => (
                <tr key={part.id} className="border-b border-gray-800 hover:bg-gray-800/30 transition-colors">
                  <td className="py-4 px-6">
                    <div className="font-semibold text-white">{part.name}</div>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-300">{part.category}</td>
                  <td className="py-4 px-6">
                    <div className="text-sm font-medium text-white">{part.quantity}</div>
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full ${
                        part.status === 'in-stock'
                          ? 'bg-green-500/20 text-green-400'
                          : part.status === 'low-stock'
                          ? 'bg-yellow-500/20 text-yellow-400'
                          : 'bg-red-500/20 text-red-400'
                      }`}
                    >
                      {part.status === 'in-stock' && <CheckCircle2 size={14} />}
                      {part.status === 'low-stock' && <AlertTriangle size={14} />}
                      {part.status === 'out-of-stock' && <AlertTriangle size={14} />}
                      {part.status.replace('-', ' ').toUpperCase()}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex flex-wrap gap-1">
                      {part.recommendedFor.map((machine, idx) => (
                        <span
                          key={idx}
                          className="text-xs px-2 py-1 bg-blue-500/20 text-blue-400 rounded"
                        >
                          {machine}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-400">{part.lastOrdered}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}





