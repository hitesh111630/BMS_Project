import React, { useState } from 'react';
import { AlertTriangle, CheckCircle, XCircle, Info, Settings } from 'lucide-react';

const AlertsDiagnostics = ({ alerts, healthPrediction }) => {
  const [showDiagnostics, setShowDiagnostics] = useState(false);

  const getAlertIcon = (type) => {
    switch (type) {
      case 'error': return <XCircle className="w-5 h-5 text-bad" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-warn" />;
      case 'info': return <Info className="w-5 h-5 text-accent" />;
      default: return <Info className="w-5 h-5 text-muted" />;
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'border-bad bg-bad/10';
      case 'high': return 'border-warn bg-warn/10';
      case 'medium': return 'border-accent bg-accent/10';
      default: return 'border-muted bg-muted/10';
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="text-lg font-semibold text-text">Alerts and Diagnostics</h3>
      </div>
      <div className="card-body">
        {/* Current Status */}
        <div className="flex items-center space-x-3 mb-4">
          {alerts && alerts.length > 0 ? (
            <AlertTriangle className="w-6 h-6 text-warn" />
          ) : (
            <CheckCircle className="w-6 h-6 text-good" />
          )}
          <span className={`text-sm font-medium ${
            alerts && alerts.length > 0 ? 'text-warn' : 'text-accent'
          }`}>
            {alerts && alerts.length > 0 ? `${alerts.length} alert(s)` : 'No alerts'}
          </span>
        </div>

        {/* Alerts List */}
        <div className="space-y-2 mb-4">
          {alerts && alerts.length > 0 ? (
            alerts.map((alert, index) => (
              <div 
                key={index} 
                className={`p-3 rounded-lg border-l-4 ${getSeverityColor(alert.severity)}`}
              >
                <div className="flex items-start space-x-3">
                  {getAlertIcon(alert.type)}
                  <div className="flex-1">
                    <p className="text-sm font-medium text-text">{alert.message}</p>
                    <p className="text-xs text-muted mt-1">
                      Severity: {alert.severity.charAt(0).toUpperCase() + alert.severity.slice(1)}
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="p-3 bg-gray-800 rounded-lg">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-good" />
                <span className="text-sm text-muted">All systems operating normally</span>
              </div>
            </div>
          )}
        </div>

        {/* AI/ML Recommendations */}
        {healthPrediction && healthPrediction.recommendations && healthPrediction.recommendations.length > 0 && (
          <div className="mb-4">
            <h4 className="text-sm font-medium text-text mb-2">AI Recommendations</h4>
            <div className="space-y-2">
              {healthPrediction.recommendations.map((rec, index) => (
                <div key={index} className="p-2 bg-accent/10 border border-accent/20 rounded-lg">
                  <p className="text-xs text-accent">{rec}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Diagnostics Button */}
        <button
          onClick={() => setShowDiagnostics(true)}
          className="w-full bg-gray-800 hover:bg-gray-700 text-text px-4 py-2 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
        >
          <Settings className="w-4 h-4" />
          <span>VIEW DIAGNOSTICS</span>
        </button>

        {/* Diagnostics Modal */}
        {showDiagnostics && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-card rounded-lg p-6 max-w-md w-full mx-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-text">System Diagnostics</h3>
                <button
                  onClick={() => setShowDiagnostics(false)}
                  className="text-muted hover:text-text"
                >
                  <XCircle className="w-5 h-5" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="p-3 bg-gray-800 rounded-lg">
                  <h4 className="text-sm font-medium text-text mb-2">System Status</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted">Battery Health:</span>
                      <span className="text-good">Good</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted">Temperature:</span>
                      <span className="text-good">Normal</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted">Voltage:</span>
                      <span className="text-good">Stable</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted">Communication:</span>
                      <span className="text-good">Active</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-gray-800 rounded-lg">
                  <h4 className="text-sm font-medium text-text mb-2">Performance Metrics</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted">Response Time:</span>
                      <span className="text-accent">125ms</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted">Data Accuracy:</span>
                      <span className="text-good">99.8%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted">Uptime:</span>
                      <span className="text-good">99.9%</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setShowDiagnostics(false)}
                  className="w-full bg-accent hover:bg-accent/80 text-black px-4 py-2 rounded-lg transition-colors duration-200"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AlertsDiagnostics;
