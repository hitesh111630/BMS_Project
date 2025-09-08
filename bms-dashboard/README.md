# BMS Dashboard - Battery Management System

A modern, real-time Battery Management System dashboard built with React, Vite, and AI/ML capabilities. This dashboard provides comprehensive monitoring and analytics for battery systems using simulated data based on real BMS datasets.

## 🚀 Features

### Real-time Monitoring
- **Battery Status**: Live SOC, voltage, temperature, and health monitoring
- **Individual Cell Monitoring**: Real-time voltage tracking for each battery cell
- **Charging/Discharging Charts**: Interactive line charts showing power flow trends
- **Alerts & Diagnostics**: AI-powered anomaly detection and system diagnostics
- **Power Flow Visualization**: Real-time energy flow monitoring
- **Energy Usage Analytics**: 24-hour usage patterns and efficiency metrics

### AI/ML Capabilities
- **Battery Health Prediction**: ML-based health scoring algorithm
- **Anomaly Detection**: Real-time anomaly scoring and alerting
- **Predictive Analytics**: AI recommendations for system optimization
- **Smart Diagnostics**: Automated system health assessment

### Modern UI/UX
- **Dark Theme**: Professional dark interface optimized for monitoring
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Real-time Updates**: Live data streaming with 1-second refresh rate
- **Interactive Charts**: Powered by Recharts with custom tooltips
- **Status Indicators**: Color-coded status indicators for quick assessment

## 🛠️ Technology Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **Data**: Simulated BMS data service (based on Excel dataset structure)

## 📊 Dashboard Components

### 1. Battery Status Panel
- Large SOC percentage display
- Voltage, temperature, and health metrics
- Health score progress bar
- Real-time status indicators

### 2. Individual Cells Panel
- Individual cell voltage monitoring
- Cell status indicators (Good/Warning/Critical)
- Cell statistics (Min/Max/Average voltage)
- Voltage spread analysis

### 3. Charging/Discharging Chart
- Real-time power flow visualization
- Current and power trend lines
- Interactive tooltips
- Charging/discharging status

### 4. Alerts & Diagnostics
- Real-time alert monitoring
- AI-powered recommendations
- System diagnostics modal
- Severity-based alert categorization

### 5. Power Flow Panel
- Visual energy flow diagram
- Battery → Converter → Load flow
- Efficiency metrics
- Flow direction indicators

### 6. Energy Usage Panel
- 24-hour usage bar chart
- Efficiency tracking
- Peak usage analysis
- Usage statistics

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd bms-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 📈 Data Structure

The dashboard uses simulated data based on the following BMS dataset structure:

```javascript
{
  timestamp: Date,
  module_id: "Module_A",
  cell_voltage_v: 3.6,
  cell_temperature_c: 25,
  module_current_a: -50,
  module_power_kw: -10,
  converter_command_pct: 75,
  soc_pct: 60,
  soh_pct: 85,
  anomaly_score_pct: 2.35,
  diagnostic_flag: false,
  latency_ms: 125.3,
  health_prediction: {
    score: 85,
    status: "Good",
    recommendations: [...]
  }
}
```

## 🤖 AI/ML Features

### Battery Health Prediction
- **Algorithm**: Multi-factor scoring system
- **Factors**: SOC, SOH, temperature, anomaly scores
- **Output**: 0-100 health score with status classification

### Anomaly Detection
- **Real-time Monitoring**: Continuous anomaly scoring
- **Threshold-based Alerts**: Configurable alert levels
- **Risk Assessment**: Low/Medium/High risk categorization

### Smart Recommendations
- **Predictive Maintenance**: AI-generated maintenance recommendations
- **Performance Optimization**: Efficiency improvement suggestions
- **Risk Mitigation**: Proactive risk management advice

## 🎨 Customization

### Colors
The dashboard uses a custom color palette defined in `tailwind.config.js`:

```javascript
colors: {
  bg: '#0f1419',        // Background
  panel: '#121920',     // Panel background
  card: '#18222b',      // Card background
  text: '#d8e1e8',      // Primary text
  muted: '#94a3b8',     // Muted text
  accent: '#55e7f0',    // Accent color
  good: '#3de5a4',      // Success/Good
  warn: '#ffd166',      // Warning
  bad: '#ef476f',       // Error/Bad
}
```

### Components
All components are modular and can be easily customized:
- `BatteryStatus.jsx` - Main battery status display
- `IndividualCells.jsx` - Cell monitoring
- `ChargingChart.jsx` - Power flow charts
- `AlertsDiagnostics.jsx` - Alert system
- `PowerFlow.jsx` - Energy flow visualization
- `EnergyUsage.jsx` - Usage analytics

## 🔧 Configuration

### Data Service
The data service (`bmsDataService.js`) can be configured to:
- Connect to real BMS hardware
- Integrate with external APIs
- Modify update frequency
- Customize AI/ML algorithms

### Charts
Chart configurations can be modified in individual components:
- Chart types and styles
- Data transformation
- Tooltip customization
- Color schemes

## 📱 Responsive Design

The dashboard is fully responsive with breakpoints:
- **Desktop**: 3-column grid layout
- **Tablet**: 2-column grid layout
- **Mobile**: Single-column layout

## 🔒 Security Considerations

- Data validation and sanitization
- Secure API communication (when connected to real systems)
- Input validation for user interactions
- Error boundary implementation

## 🚀 Future Enhancements

- **Real Hardware Integration**: Connect to actual BMS hardware
- **Advanced ML Models**: Implement more sophisticated AI algorithms
- **Data Export**: Export functionality for reports
- **User Authentication**: Multi-user support with roles
- **Historical Data**: Long-term data storage and analysis
- **Mobile App**: Native mobile application
- **API Integration**: RESTful API for external systems

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For support and questions, please open an issue in the repository.

---

**Built with ❤️ using React, Vite, and modern web technologies**
