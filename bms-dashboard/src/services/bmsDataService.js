// BMS data service that connects to the FastAPI backend
// Fetches real data from the Excel dataset via API endpoints

const API_BASE_URL = 'http://localhost:8000';

export class BMSDataService {
  constructor() {
    this.data = [];
    this.currentIndex = 0;
    this.isRunning = false;
    this.subscribers = [];
    this.currentStatus = null;
  }

  // Fetch current status from API
  async fetchStatus() {
    try {
      const response = await fetch(`${API_BASE_URL}/status`);
      if (!response.ok) throw new Error('Failed to fetch status');
      const data = await response.json();
      
      // Transform API data to match expected format
      const transformedData = {
        timestamp: new Date(data.timestamp),
        module_id: data.module_id,
        cell_voltage_v: data.cell_voltage_v,
        cell_temperature_c: data.cell_temperature_c,
        module_current_a: data.module_current_a,
        module_power_kw: data.module_power_kw,
        converter_command_pct: data.converter_command_pct,
        soc_pct: data.soc_pct,
        soh_pct: data.soh_pct,
        anomaly_score_pct: data.anomaly_score_pct,
        diagnostic_flag: data.diagnostic_flag,
        latency_ms: data.latency_ms,
        health_prediction: {
          score: data.health_score,
          status: data.health_status,
          recommendations: this.generateRecommendations(data)
        }
      };

      return transformedData;
    } catch (error) {
      console.error('Error fetching status:', error);
      return null;
    }
  }

  // Fetch historical data from API
  async fetchHistory(limit = 50) {
    try {
      const response = await fetch(`${API_BASE_URL}/history?limit=${limit}`);
      if (!response.ok) throw new Error('Failed to fetch history');
      const data = await response.json();
      
      // Transform historical data
      return data.map(item => ({
        timestamp: new Date(item.timestamp),
        module_id: item.module_id,
        cell_voltage_v: item.cell_voltage_v,
        cell_temperature_c: item.cell_temperature_c,
        module_current_a: item.module_current_a,
        module_power_kw: item.module_power_kw,
        converter_command_pct: item.converter_command_pct,
        soc_pct: item.soc_pct,
        soh_pct: item.soh_pct,
        anomaly_score_pct: item.anomaly_score_pct,
        diagnostic_flag: item.diagnostic_flag,
        latency_ms: item.latency_ms
      }));
    } catch (error) {
      console.error('Error fetching history:', error);
      return [];
    }
  }

  // Fetch alerts from API
  async fetchAlerts() {
    try {
      const response = await fetch(`${API_BASE_URL}/alerts`);
      if (!response.ok) throw new Error('Failed to fetch alerts');
      const data = await response.json();
      return data.alerts || [];
    } catch (error) {
      console.error('Error fetching alerts:', error);
      return [];
    }
  }

  generateRecommendations(data) {
    const recommendations = [];
    
    if (data.soc_pct < 20) recommendations.push('Low battery - consider charging');
    if (data.soc_pct > 90) recommendations.push('High battery - consider discharging');
    if (data.cell_temperature_c > 35) recommendations.push('High temperature - check cooling system');
    if (data.anomaly_score_pct > 5) recommendations.push('Anomaly detected - run diagnostics');
    if (data.health_score < 60) recommendations.push('Battery health critical - schedule maintenance');
    
    return recommendations;
  }

  // Start real-time data updates
  async startRealTimeData() {
    this.isRunning = true;
    await this.simulateData();
  }

  stopRealTimeData() {
    this.isRunning = false;
  }

  async simulateData() {
    if (!this.isRunning) return;

    try {
      // Fetch current status
      const newData = await this.fetchStatus();
      if (newData) {
        this.currentStatus = newData;
        this.data.push(newData);
        if (this.data.length > 100) {
          this.data.shift(); // Keep only last 100 data points
        }

        // Notify subscribers
        this.subscribers.forEach(callback => callback(newData, this.data));
      }
    } catch (error) {
      console.error('Error in data simulation:', error);
    }

    // Schedule next update
    setTimeout(() => this.simulateData(), 1000);
  }

  // Subscribe to real-time updates
  subscribe(callback) {
    this.subscribers.push(callback);
    return () => {
      this.subscribers = this.subscribers.filter(sub => sub !== callback);
    };
  }

  // Get historical data for charts
  async getHistoricalData() {
    return await this.fetchHistory(50);
  }

  // Get current status
  getCurrentStatus() {
    return this.currentStatus;
  }

  // Get cell voltages for individual cell monitoring
  getCellVoltages() {
    const current = this.getCurrentStatus();
    if (!current) return [];
    
    // Simulate multiple cells based on current voltage
    return [
      { id: 1, voltage: current.cell_voltage_v + (Math.random() * 0.1 - 0.05) },
      { id: 2, voltage: current.cell_voltage_v + (Math.random() * 0.1 - 0.05) },
      { id: 3, voltage: current.cell_voltage_v + (Math.random() * 0.1 - 0.05) },
      { id: 4, voltage: current.cell_voltage_v + (Math.random() * 0.1 - 0.05) }
    ];
  }

  // Get alerts based on current data
  async getAlerts() {
    return await this.fetchAlerts();
  }
}

// Export singleton instance
export const bmsDataService = new BMSDataService();
