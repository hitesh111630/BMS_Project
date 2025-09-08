import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const EnergyUsage = ({ historicalData }) => {
  // Generate usage data for the last 24 hours (simulated)
  const generateUsageData = () => {
    const data = [];
    for (let i = 0; i < 24; i++) {
      data.push({
        hour: i,
        usage: Math.random() * 10 + 2, // 2-12 kWh per hour
        efficiency: 85 + Math.random() * 10 // 85-95% efficiency
      });
    }
    return data;
  };

  const usageData = generateUsageData();
  const totalUsage = usageData.reduce((sum, item) => sum + item.usage, 0);
  const avgEfficiency = usageData.reduce((sum, item) => sum + item.efficiency, 0) / usageData.length;

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-gray-700 rounded-lg p-3 shadow-lg">
          <p className="text-sm text-muted">Hour: {label}:00</p>
          <p className="text-sm text-accent">
            Usage: {payload[0].value.toFixed(2)} kWh
          </p>
          <p className="text-sm text-good">
            Efficiency: {usageData[label].efficiency.toFixed(1)}%
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="text-lg font-semibold text-text">Energy Usage</h3>
      </div>
      <div className="card-body">
        {/* Usage Chart */}
        <div className="h-48 mb-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={usageData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="hour" 
                stroke="#9CA3AF"
                fontSize={10}
                tick={{ fill: '#9CA3AF' }}
              />
              <YAxis 
                stroke="#9CA3AF"
                fontSize={10}
                tick={{ fill: '#9CA3AF' }}
                domain={[0, 15]}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey="usage" 
                fill="#55e7f0" 
                radius={[2, 2, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Usage Statistics */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="p-3 bg-gray-800 rounded-lg">
            <div className="text-xs text-muted mb-1">Total Usage</div>
            <div className="text-lg font-semibold text-text">
              {totalUsage.toFixed(1)} kWh
            </div>
          </div>
          
          <div className="p-3 bg-gray-800 rounded-lg">
            <div className="text-xs text-muted mb-1">Efficiency</div>
            <div className="text-lg font-semibold text-accent">
              {avgEfficiency.toFixed(1)}%
            </div>
          </div>
        </div>

        {/* Usage Breakdown */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted">Peak Usage:</span>
            <span className="text-text font-medium">
              {Math.max(...usageData.map(d => d.usage)).toFixed(2)} kWh
            </span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted">Average Usage:</span>
            <span className="text-text font-medium">
              {(totalUsage / 24).toFixed(2)} kWh
            </span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted">Peak Hour:</span>
            <span className="text-text font-medium">
              {usageData.findIndex(d => d.usage === Math.max(...usageData.map(d => d.usage)))}:00
            </span>
          </div>
        </div>

        {/* Efficiency Indicator */}
        <div className="mt-4 p-3 bg-gray-800 rounded-lg">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-muted">System Efficiency</span>
            <span className="text-sm font-semibold text-accent">{avgEfficiency.toFixed(1)}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className="h-2 rounded-full bg-accent transition-all duration-300"
              style={{ width: `${avgEfficiency}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs text-muted mt-1">
            <span>0%</span>
            <span>100%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnergyUsage;
