# IoT Predictive Maintenance Dashboard

A professional React.js dashboard for an IoT-based Predictive Maintenance System with a clean industrial theme (dark + blue accents).

## Features

- **Machine Health Overview**: Real-time monitoring of total machines, running, warning, critical, and offline status
- **Live IoT Sensor Data**: Real-time charts for temperature, vibration, pressure, and energy consumption
- **Anomaly Alerts Panel**: List of detected anomalies with severity levels and timestamps
- **Spare Parts Suggestions**: AI-powered recommendations based on machine condition
- **Machine List**: Browse all machines with quick access to detailed views
- **Machine Detail Pages**: Comprehensive information including:
  - Machine name/ID
  - Live sensor data with real-time charts
  - Health score
  - Predicted failure time (RUL - Remaining Useful Life)
  - Maintenance history
  - AI insights on potential issues
- **Maintenance Schedule View**: Calendar UI showing upcoming repairs with assigned technicians
- **Technician Alerts**: Issues with recommended actions
- **Full Navigation**: Dashboard, Machines, Anomalies, Predictions, Scheduler, Inventory, Alerts, Settings

## Tech Stack

- React.js 18
- React Router DOM 6
- TailwindCSS 3
- Recharts (for data visualization)
- Lucide React (for icons)
- Vite (build tool)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/
│   ├── Layout.jsx                 # Main layout with sidebar navigation
│   └── dashboard/
│       ├── MachineHealthOverview.jsx
│       ├── LiveSensorData.jsx
│       ├── AnomalyAlerts.jsx
│       ├── SparePartsSuggestions.jsx
│       └── MachineList.jsx
├── pages/
│   ├── Dashboard.jsx              # Main dashboard page
│   ├── Machines.jsx               # All machines list
│   ├── MachineDetail.jsx          # Individual machine detail page
│   ├── Anomalies.jsx              # Anomaly detection page
│   ├── Predictions.jsx            # Failure predictions page
│   ├── Scheduler.jsx              # Maintenance scheduler with calendar
│   ├── Inventory.jsx              # Spare parts inventory
│   ├── Alerts.jsx                 # Technician alerts
│   └── Settings.jsx               # System settings
├── App.jsx                         # Main app component with routing
├── main.jsx                        # Entry point
└── index.css                       # Global styles with TailwindCSS
```

## Design Features

- **Dark Industrial Theme**: Professional dark background (#050811, #0a0e27) with blue accents (#0066ff)
- **Responsive Layout**: Works on desktop, tablet, and mobile devices
- **Smooth Animations**: Hover effects and transitions for better UX
- **Real-time Data**: Live updating sensor data with animated charts
- **Modern Cards**: Clean card-based UI with proper spacing and shadows

## Usage

1. **Dashboard**: View overall system health and live sensor data
2. **Machines**: Browse all machines or click on any machine to see detailed information
3. **Anomalies**: View all detected anomalies with severity levels
4. **Predictions**: See AI-powered failure predictions with RUL estimates
5. **Scheduler**: View and manage maintenance schedule with calendar interface
6. **Inventory**: Manage spare parts inventory and stock levels
7. **Alerts**: View technician alerts with recommended actions
8. **Settings**: Configure notifications, profile, security, and system settings

## Customization

The dashboard uses TailwindCSS for styling. You can customize colors in `tailwind.config.js`:

```javascript
colors: {
  industrial: {
    dark: '#0a0e27',
    darker: '#050811',
    blue: '#0066ff',
    'blue-light': '#3399ff',
    'blue-dark': '#0052cc',
  }
}
```

## License

MIT





