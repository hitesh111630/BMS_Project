import React from 'react';
import { Battery, Zap, Thermometer, Heart } from 'lucide-react';

const BatteryStatus = ({ data }) => {
  if (!data) {
    return (
      <div className="card">
        <div className="card-header">
          <h3 className="text-lg font-semibold text-text">Battery Status</h3>
        </div>
        <div className="card-body">
          <div className="text-muted">Loading...</div>
        </div>
      </div>
    );
  }

  const { soc_pct, cell_voltage_v, cell_temperature_c, health_prediction } = data;

  const getHealthColor = (status) => {
    switch (status) {
      case 'Good': return 'text-good';
      case 'Fair': return 'text-warn';
      case 'Poor': return 'text-bad';
      default: return 'text-muted';
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="text-lg font-semibold text-text">Battery Status</h3>
      </div>
      <div className="card-body">
        {/* Main SOC Display */}
        <div className="flex items-center justify-center mb-6">
          <div className="text-center">
            <div className="text-5xl font-bold text-accent mb-2">{soc_pct?.toFixed(0)}%</div>
            <div className="text-sm text-muted">State of Charge</div>
          </div>
        </div>

        {/* Status Grid */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Zap className="w-5 h-5 text-accent" />
            </div>
            <div className="text-lg font-semibold text-text">{cell_voltage_v?.toFixed(2)} V</div>
            <div className="text-xs text-muted">Voltage</div>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Thermometer className="w-5 h-5 text-accent" />
            </div>
            <div className="text-lg font-semibold text-text">{cell_temperature_c?.toFixed(1)} °C</div>
            <div className="text-xs text-muted">Temperature</div>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Heart className="w-5 h-5 text-accent" />
            </div>
            <div className={`text-lg font-semibold ${getHealthColor(health_prediction?.status)}`}>
              {health_prediction?.status || 'Unknown'}
            </div>
            <div className="text-xs text-muted">Health</div>
          </div>
        </div>

        {/* Health Score */}
        {health_prediction && (
          <div className="mt-4 p-3 bg-gray-800 rounded-lg">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted">Health Score</span>
              <span className="text-sm font-semibold text-accent">{health_prediction.score.toFixed(0)}/100</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-300 ${
                  health_prediction.score > 80 ? 'bg-good' : 
                  health_prediction.score > 60 ? 'bg-warn' : 'bg-bad'
                }`}
                style={{ width: `${health_prediction.score}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BatteryStatus;
