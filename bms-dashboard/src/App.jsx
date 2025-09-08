import React, { useState, useEffect } from "react";
import { Play, Pause, RefreshCw } from "lucide-react";
import { bmsDataService } from "./services/bmsDataService";
import BatteryStatus from "./components/BatteryStatus";
import IndividualCells from "./components/IndividualCells";
import ChargingChart from "./components/ChargingChart";
import AlertsDiagnostics from "./components/AlertsDiagnostics";
import PowerFlow from "./components/PowerFlow";
import EnergyUsage from "./components/EnergyUsage";

function App() {
  const [currentData, setCurrentData] = useState(null);
  const [historicalData, setHistoricalData] = useState([]);
  const [cellVoltages, setCellVoltages] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Subscribe to real-time data updates
    const unsubscribe = bmsDataService.subscribe((newData, allData) => {
      setCurrentData(newData);
      setHistoricalData(allData);
      setCellVoltages(bmsDataService.getCellVoltages());
      setLastUpdate(new Date());
      setIsLoading(false);
    });

    // Start the data service
    const startService = async () => {
      await bmsDataService.startRealTimeData();
      setIsRunning(true);
    };
    startService();

    return () => {
      unsubscribe();
      bmsDataService.stopRealTimeData();
    };
  }, []);

  // Fetch alerts separately since they're async
  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const alertsData = await bmsDataService.getAlerts();
        setAlerts(alertsData);
      } catch (error) {
        console.error("Error fetching alerts:", error);
      }
    };

    if (isRunning) {
      fetchAlerts();
      const interval = setInterval(fetchAlerts, 5000); // Update alerts every 5 seconds
      return () => clearInterval(interval);
    }
  }, [isRunning]);

  const toggleDataStream = async () => {
    if (isRunning) {
      bmsDataService.stopRealTimeData();
      setIsRunning(false);
    } else {
      await bmsDataService.startRealTimeData();
      setIsRunning(true);
    }
  };

  const refreshData = async () => {
    if (currentData) {
      setCellVoltages(bmsDataService.getCellVoltages());
      try {
        const alertsData = await bmsDataService.getAlerts();
        setAlerts(alertsData);
      } catch (error) {
        console.error("Error refreshing alerts:", error);
      }
      setLastUpdate(new Date());
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-bg text-text flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-muted">Loading BMS Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg text-text">
      {/* Header */}
      <header className="bg-panel border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-bold text-accent">BMS Dashboard</h1>
              <div className="flex items-center space-x-2">
                <div
                  className={`w-2 h-2 rounded-full ${
                    isRunning ? "bg-good" : "bg-muted"
                  }`}
                ></div>
                <span className="text-sm text-muted">
                  {isRunning ? "Live" : "Paused"}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {lastUpdate && (
                <span className="text-sm text-muted">
                  Last update: {lastUpdate.toLocaleTimeString()}
                </span>
              )}

              <button
                onClick={toggleDataStream}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors duration-200 ${
                  isRunning
                    ? "bg-warn/20 text-warn hover:bg-warn/30"
                    : "bg-good/20 text-good hover:bg-good/30"
                }`}
              >
                {isRunning ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
                <span className="text-sm font-medium">
                  {isRunning ? "Pause" : "Start"}
                </span>
              </button>

              <button
                onClick={refreshData}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-accent/20 text-accent hover:bg-accent/30 transition-colors duration-200"
              >
                <RefreshCw className="w-4 h-4" />
                <span className="text-sm font-medium">Refresh</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Dashboard */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Top Row */}
          <BatteryStatus data={currentData} />
          <IndividualCells cellVoltages={cellVoltages} />
          <ChargingChart historicalData={historicalData} />

          {/* Bottom Row */}
          <AlertsDiagnostics
            alerts={alerts}
            healthPrediction={currentData?.health_prediction}
          />
          <PowerFlow data={currentData} />
          <EnergyUsage historicalData={historicalData} />
        </div>

        {/* AI/ML Insights Panel */}
        {currentData?.health_prediction && (
          <div className="mt-8">
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold text-text">
                  AI/ML Insights
                </h3>
              </div>
              <div className="card-body">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-4 bg-gray-800 rounded-lg">
                    <h4 className="text-sm font-medium text-text mb-2">
                      Battery Health Prediction
                    </h4>
                    <div className="text-2xl font-bold text-accent mb-2">
                      {currentData.health_prediction.score.toFixed(0)}/100
                    </div>
                    <div
                      className={`text-sm font-medium ${
                        currentData.health_prediction.score > 80
                          ? "text-good"
                          : currentData.health_prediction.score > 60
                          ? "text-warn"
                          : "text-bad"
                      }`}
                    >
                      {currentData.health_prediction.status} Health
                    </div>
                  </div>

                  <div className="p-4 bg-gray-800 rounded-lg">
                    <h4 className="text-sm font-medium text-text mb-2">
                      Anomaly Detection
                    </h4>
                    <div className="text-2xl font-bold text-accent mb-2">
                      {currentData.anomaly_score_pct?.toFixed(1)}%
                    </div>
                    <div
                      className={`text-sm font-medium ${
                        currentData.anomaly_score_pct > 7
                          ? "text-bad"
                          : currentData.anomaly_score_pct > 4
                          ? "text-warn"
                          : "text-good"
                      }`}
                    >
                      {currentData.anomaly_score_pct > 7
                        ? "High Risk"
                        : currentData.anomaly_score_pct > 4
                        ? "Medium Risk"
                        : "Low Risk"}
                    </div>
                  </div>

                  <div className="p-4 bg-gray-800 rounded-lg">
                    <h4 className="text-sm font-medium text-text mb-2">
                      System Efficiency
                    </h4>
                    <div className="text-2xl font-bold text-accent mb-2">
                      {currentData.soh_pct?.toFixed(1)}%
                    </div>
                    <div className="text-sm font-medium text-good">
                      State of Health
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
