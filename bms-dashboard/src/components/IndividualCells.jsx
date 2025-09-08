import React from 'react';
import { Battery, CheckCircle, AlertCircle } from 'lucide-react';

const IndividualCells = ({ cellVoltages }) => {
  const getCellStatus = (voltage) => {
    if (voltage >= 3.0 && voltage <= 4.2) return 'good';
    if (voltage >= 2.8 && voltage < 3.0) return 'warning';
    return 'critical';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'good': return 'text-good';
      case 'warning': return 'text-warn';
      case 'critical': return 'text-bad';
      default: return 'text-muted';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'good': return <CheckCircle className="w-4 h-4 text-good" />;
      case 'warning': return <AlertCircle className="w-4 h-4 text-warn" />;
      case 'critical': return <AlertCircle className="w-4 h-4 text-bad" />;
      default: return <Battery className="w-4 h-4 text-muted" />;
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="text-lg font-semibold text-text">Individual Cells</h3>
      </div>
      <div className="card-body">
        <div className="space-y-3">
          {cellVoltages?.map((cell) => {
            const status = getCellStatus(cell.voltage);
            return (
              <div key={cell.id} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(status)}
                    <span className="text-sm font-medium text-text">Cell {cell.id}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`text-sm font-semibold ${getStatusColor(status)}`}>
                    {cell.voltage.toFixed(3)} V
                  </span>
                  <div className={`w-2 h-2 rounded-full ${
                    status === 'good' ? 'bg-good' : 
                    status === 'warning' ? 'bg-warn' : 'bg-bad'
                  }`}></div>
                </div>
              </div>
            );
          }) || (
            <div className="text-center text-muted py-8">
              <Battery className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No cell data available</p>
            </div>
          )}
        </div>

        {/* Cell Statistics */}
        {cellVoltages && cellVoltages.length > 0 && (
          <div className="mt-4 p-3 bg-gray-800 rounded-lg">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted">Min Voltage:</span>
                <span className="ml-2 text-text font-medium">
                  {Math.min(...cellVoltages.map(c => c.voltage)).toFixed(3)} V
                </span>
              </div>
              <div>
                <span className="text-muted">Max Voltage:</span>
                <span className="ml-2 text-text font-medium">
                  {Math.max(...cellVoltages.map(c => c.voltage)).toFixed(3)} V
                </span>
              </div>
              <div>
                <span className="text-muted">Avg Voltage:</span>
                <span className="ml-2 text-text font-medium">
                  {(cellVoltages.reduce((sum, c) => sum + c.voltage, 0) / cellVoltages.length).toFixed(3)} V
                </span>
              </div>
              <div>
                <span className="text-muted">Voltage Spread:</span>
                <span className="ml-2 text-text font-medium">
                  {(Math.max(...cellVoltages.map(c => c.voltage)) - Math.min(...cellVoltages.map(c => c.voltage))).toFixed(3)} V
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default IndividualCells;
