from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
from pathlib import Path
from datetime import datetime

EXCEL_PATH = Path(__file__).parent / 'bms_dataset.xlsx'

app = FastAPI(title='BMS API', version='0.1.0')
app.add_middleware(
	CORSMiddleware,
	allow_origins=['*'],
	allow_credentials=True,
	allow_methods=['*'],
	allow_headers=['*'],
)

class Status(BaseModel):
	timestamp: str
	module_id: str
	cell_voltage_v: float
	cell_temperature_c: float
	module_current_a: float
	module_power_kw: float
	converter_command_pct: float
	soc_pct: float
	soh_pct: float
	anomaly_score_pct: float
	diagnostic_flag: bool
	latency_ms: float
	health_score: float
	health_status: str

_df_cache: pd.DataFrame | None = None


def _load_df() -> pd.DataFrame:
	global _df_cache
	if _df_cache is None:
		_df_cache = pd.read_excel(EXCEL_PATH)
		# ensure timestamp is string
		if 'timestamp' in _df_cache.columns:
			_df_cache['timestamp'] = _df_cache['timestamp'].astype(str)
	return _df_cache


def _predict_health(row: pd.Series) -> tuple[float, str]:
	health = 100.0
	soc = float(row.get('soc_pct', 0))
	soh = float(row.get('soh_pct', 0))
	temp = float(row.get('cell_temperature_c', 0))
	anom = float(row.get('anomaly_score_pct', 0))
	# SOC
	if soc < 20 or soc > 90:
		health -= 20
	elif soc < 30 or soc > 80:
		health -= 10
	# SOH
	if soh < 70:
		health -= 30
	elif soh < 80:
		health -= 15
	# Temp
	if temp > 45:
		health -= 25
	elif temp > 35:
		health -= 10
	# Anomaly
	health -= anom * 2
	health = max(0.0, health)
	status = 'Good' if health > 80 else 'Fair' if health > 60 else 'Poor'
	return health, status


@app.get('/status', response_model=Status)
def get_status(index: int | None = None):
	df = _load_df()
	row = df.iloc[-1] if index is None else df.iloc[max(0, min(index, len(df)-1))]
	health, status = _predict_health(row)
	payload = {
		**row.to_dict(),
		'health_score': health,
		'health_status': status,
	}
	return payload


@app.get('/history')
def history(limit: int = 100):
	df = _load_df()
	return df.tail(limit).to_dict(orient='records')


@app.get('/alerts')
def alerts():
	df = _load_df()
	row = df.iloc[-1]
	alerts_list = []
	if float(row.get('cell_temperature_c', 0)) > 40:
		alerts_list.append({'type': 'warning', 'message': 'High temperature', 'severity': 'high'})
	if float(row.get('anomaly_score_pct', 0)) > 7:
		alerts_list.append({'type': 'error', 'message': 'Anomaly detected', 'severity': 'critical'})
	if float(row.get('soc_pct', 0)) < 15:
		alerts_list.append({'type': 'warning', 'message': 'Low battery', 'severity': 'medium'})
	return {'alerts': alerts_list}


@app.get('/')
def root():
	return {'ok': True, 'message': 'BMS API running', 'time': datetime.utcnow().isoformat()}
