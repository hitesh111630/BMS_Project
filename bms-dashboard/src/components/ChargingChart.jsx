import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const ChargingChart = ({ historicalData }) => {
  // Transform data for the chart
  const chartData = historicalData?.map((data, index) => ({
    time: index,
    power: data.module_power_kw,
    current: data.module_current_a,
    soc: data.soc_pct
  })) || [];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-gray-700 rounded-lg p-3 shadow-lg">
          <p className="text-sm text-muted">Time: {label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value?.toFixed(2)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="text-lg font-semibold text-text">Charging/Discharging</h3>
      </div>
      <div className="card-body">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="time" 
                stroke="#9CA3AF"
                fontSize={12}
                tick={{ fill: '#9CA3AF' }}
              />
              <YAxis 
                stroke="#9CA3AF"
                fontSize={12}
                tick={{ fill: '#9CA3AF' }}
                domain={[-10, 10]}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="power" 
                stroke="#55e7f0" 
                strokeWidth={2}
                dot={false}
                name="Power (kW)"
              />
              <Line 
                type="monotone" 
                dataKey="current" 
                stroke="#3de5a4" 
                strokeWidth={2}
                dot={false}
                name="Current (A)"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        {/* Chart Legend */}
        <div className="mt-4 flex items-center justify-center space-x-6 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-accent rounded-full"></div>
            <span className="text-muted">Power (kW)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-good rounded-full"></div>
            <span className="text-muted">Current (A)</span>
          </div>
        </div>

        {/* Current Status */}
        {chartData.length > 0 && (
          <div className="mt-4 p-3 bg-gray-800 rounded-lg">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted">Current Power:</span>
                <span className={`ml-2 font-medium ${
                  chartData[chartData.length - 1].power > 0 ? 'text-good' : 'text-warn'
                }`}>
                  {chartData[chartData.length - 1].power.toFixed(2)} kW
                </span>
              </div>
              <div>
                <span className="text-muted">Current Flow:</span>
                <span className={`ml-2 font-medium ${
                  chartData[chartData.length - 1].power > 0 ? 'text-good' : 'text-warn'
                }`}>
                  {chartData[chartData.length - 1].power > 0 ? 'Charging' : 'Discharging'}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChargingChart;
