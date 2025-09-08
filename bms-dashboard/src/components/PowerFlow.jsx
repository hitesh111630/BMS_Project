import React from 'react';
import { Battery, Zap, User, ArrowRight } from 'lucide-react';

const PowerFlow = ({ data }) => {
  if (!data) {
    return (
      <div className="card">
        <div className="card-header">
          <h3 className="text-lg font-semibold text-text">Power Flow</h3>
        </div>
        <div className="card-body">
          <div className="text-muted">Loading...</div>
        </div>
      </div>
    );
  }

  const { module_power_kw, module_current_a, soc_pct } = data;
  const isCharging = module_power_kw > 0;
  const efficiency = Math.abs(module_power_kw) > 0 ? 
    Math.min(95, 85 + Math.random() * 10) : 0;

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="text-lg font-semibold text-text">Power Flow</h3>
      </div>
      <div className="card-body">
        {/* Power Flow Diagram */}
        <div className="flex items-center justify-center space-x-4 mb-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-2">
              <Battery className="w-6 h-6 text-accent" />
            </div>
            <div className="text-xs text-muted">Battery</div>
            <div className="text-sm font-medium text-text">{soc_pct?.toFixed(1)}%</div>
          </div>
          
          <ArrowRight className="w-6 h-6 text-accent" />
          
          <div className="text-center">
            <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-2">
              <Zap className="w-6 h-6 text-accent" />
            </div>
            <div className="text-xs text-muted">Converter</div>
            <div className="text-sm font-medium text-text">{Math.abs(module_power_kw).toFixed(1)} kW</div>
          </div>
          
          <ArrowRight className="w-6 h-6 text-accent" />
          
          <div className="text-center">
            <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-2">
              <User className="w-6 h-6 text-accent" />
            </div>
            <div className="text-xs text-muted">Load</div>
            <div className="text-sm font-medium text-text">{Math.abs(module_current_a).toFixed(1)} A</div>
          </div>
        </div>

        {/* Flow Direction Indicator */}
        <div className="text-center mb-4">
          <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium ${
            isCharging 
              ? 'bg-good/20 text-good border border-good/30' 
              : 'bg-warn/20 text-warn border border-warn/30'
          }`}>
            <div className={`w-2 h-2 rounded-full ${
              isCharging ? 'bg-good' : 'bg-warn'
            }`}></div>
            <span>{isCharging ? 'Charging' : 'Discharging'}</span>
          </div>
        </div>

        {/* Energy Consumption and Efficiency */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 bg-gray-800 rounded-lg">
            <div className="text-xs text-muted mb-1">Energy Consumption</div>
            <div className="text-lg font-semibold text-text">
              {Math.abs(module_power_kw).toFixed(2)} kWh
            </div>
          </div>
          
          <div className="p-3 bg-gray-800 rounded-lg">
            <div className="text-xs text-muted mb-1">Efficiency</div>
            <div className="text-lg font-semibold text-accent">
              {efficiency.toFixed(1)}%
            </div>
          </div>
        </div>

        {/* Power Flow Status */}
        <div className="mt-4 p-3 bg-gray-800 rounded-lg">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Current Flow:</span>
              <span className={`font-medium ${
                isCharging ? 'text-good' : 'text-warn'
              }`}>
                {isCharging ? 'Into Battery' : 'From Battery'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Power Level:</span>
              <span className="font-medium text-text">
                {Math.abs(module_power_kw) < 1 ? 'Low' : 
                 Math.abs(module_power_kw) < 5 ? 'Medium' : 'High'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">System Status:</span>
              <span className="font-medium text-good">Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PowerFlow;
