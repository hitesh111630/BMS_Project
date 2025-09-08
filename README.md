# BMS Dashboard - Battery Management System

A complete Battery Management System dashboard with **React frontend** and **FastAPI backend**, featuring real-time monitoring, AI/ML insights, and data visualization using your Excel dataset.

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
- **Anomaly Detection**: Real-time anomaly scoring with risk assessment
- **Smart Recommendations**: AI-generated maintenance suggestions
- **Predictive Analytics**: Health score predictions and trend analysis

### Backend API
- **FastAPI Backend**: High-performance Python API
- **Excel Data Integration**: Reads from your `bms_dataset.xlsx`
- **Real-time Endpoints**: `/status`, `/history`, `/alerts`
- **CORS Enabled**: Cross-origin requests for frontend
- **Auto-reload**: Development server with hot reload

## 🛠️ Technology Stack

### Frontend
- **React 18** + **Vite** - Modern, fast development environment
- **Tailwind CSS** - Custom dark theme with BMS-specific colors
- **Recharts** - Interactive charts for data visualization
- **Lucide React** - Professional icons

### Backend
- **FastAPI** - High-performance Python web framework
- **Pandas** - Data processing and Excel file reading
- **Uvicorn** - ASGI server for FastAPI
- **OpenPyXL** - Excel file support

## 📁 Project Structure

```
prectical 6/
├── bms-dashboard/          # React Frontend
│   ├── src/
│   │   ├── components/     # UI Components
│   │   ├── services/       # API Integration
│   │   └── App.jsx         # Main App
│   ├── package.json
│   └── README.md
├── bms_api.py              # FastAPI Backend
├── bms_dataset.xlsx        # Your BMS Dataset
├── start_bms.bat           # Windows Startup Script
└── README.md               # This file
```

## 🚀 Quick Start

### Option 1: Automatic Startup (Windows)
1. **Double-click** `start_bms.bat`
2. Wait for both servers to start
3. Open your browser to `http://localhost:5173`

### Option 2: Manual Startup

#### Backend Setup
```bash
# Install Python dependencies
pip install fastapi uvicorn pandas openpyxl

# Start FastAPI server
python -m uvicorn bms_api:app --reload --port 8000
```

#### Frontend Setup
```bash
# Navigate to frontend directory
cd bms-dashboard

# Install Node.js dependencies
npm install

# Start React development server
npm run dev
```

## 🌐 Access Points

- **Frontend Dashboard**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs
- **API Health Check**: http://localhost:8000/

## 📊 API Endpoints

### GET `/status`
Returns current BMS status with health prediction:
```json
{
  "timestamp": "2025-05-16T08:00:00",
  "module_id": "Module_A",
  "cell_voltage_v": 3.694,
  "cell_temperature_c": 34.2,
  "module_current_a": -25.5,
  "module_power_kw": -8.2,
  "soc_pct": 76.5,
  "soh_pct": 89.2,
  "anomaly_score_pct": 2.35,
  "health_score": 85.3,
  "health_status": "Good"
}
```

### GET `/history?limit=100`
Returns historical data for charts:
```json
[
  {
    "timestamp": "2025-05-16T08:00:00",
    "module_id": "Module_A",
    "cell_voltage_v": 3.694,
    // ... other fields
  }
]
```

### GET `/alerts`
Returns current system alerts:
```json
{
  "alerts": [
    {
      "type": "warning",
      "message": "High temperature",
      "severity": "high"
    }
  ]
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

## 🎨 UI Components

### Dashboard Panels
1. **Battery Status** - Main SOC display with health metrics
2. **Individual Cells** - Cell voltage monitoring with status indicators
3. **Charging/Discharging Chart** - Real-time power flow visualization
4. **Alerts & Diagnostics** - System alerts and AI recommendations
5. **Power Flow** - Energy flow diagram and efficiency metrics
6. **Energy Usage** - 24-hour usage bar chart with statistics

### Interactive Features
- **Real-time Updates**: Live data streaming every second
- **Start/Pause Controls**: Manual data stream control
- **Refresh Button**: Manual data refresh
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dark Theme**: Professional monitoring interface

## 🔧 Configuration

### Backend Configuration
- **Port**: 8000 (configurable in `bms_api.py`)
- **CORS**: Enabled for all origins (development)
- **Data Source**: `bms_dataset.xlsx` in project root
- **Health Algorithm**: Configurable in `_predict_health()` function

### Frontend Configuration
- **API URL**: `http://localhost:8000` (configurable in `bmsDataService.js`)
- **Update Frequency**: 1 second for status, 5 seconds for alerts
- **Theme**: Dark theme with custom BMS color palette

## 📈 Data Flow

1. **Excel Dataset** → **FastAPI Backend** → **React Frontend**
2. **Real-time Updates**: Backend serves latest data from Excel
3. **AI Processing**: Health scores and anomaly detection on backend
4. **Visualization**: Frontend displays data with interactive charts
5. **Alerts**: Real-time alert generation and display

## 🚀 Deployment

### Development
- Use the provided startup scripts
- Both servers run with hot reload
- API documentation available at `/docs`

### Production
- Deploy FastAPI with Gunicorn/Uvicorn
- Build React app with `npm run build`
- Serve static files with Nginx/Apache
- Configure CORS for production domains

## 🔒 Security Considerations

- **CORS Configuration**: Currently open for development
- **Data Validation**: Pydantic models for API validation
- **Error Handling**: Graceful error handling in both frontend and backend
- **Input Sanitization**: All inputs validated and sanitized

## 🐛 Troubleshooting

### Common Issues

1. **Backend won't start**
   - Check if port 8000 is available
   - Ensure all Python packages are installed
   - Verify `bms_dataset.xlsx` exists in project root

2. **Frontend can't connect to backend**
   - Check if backend is running on port 8000
   - Verify CORS settings
   - Check browser console for errors

3. **Data not updating**
   - Check if Excel file is being read correctly
   - Verify API endpoints are responding
   - Check frontend console for fetch errors

### Debug Commands
```bash
# Test backend
curl http://localhost:8000/

# Test API endpoints
curl http://localhost:8000/status
curl http://localhost:8000/history
curl http://localhost:8000/alerts

# Check frontend
cd bms-dashboard
npm run dev
```

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For support and questions:
- Check the API documentation at http://localhost:8000/docs
- Review the troubleshooting section
- Open an issue in the repository

---

**Built with ❤️ using React, FastAPI, and modern web technologies**

**Data Source**: Your `bms_dataset.xlsx` with real BMS monitoring data
#   B M S _ p r o j e c t  
 