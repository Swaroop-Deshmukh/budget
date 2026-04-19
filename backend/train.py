import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import StandardScaler
from sklearn.multioutput import MultiOutputRegressor
import xgboost as xgb
import joblib
import os

# Set paths
base_dir = os.path.dirname(os.path.abspath(__file__))
data_path = os.path.join(base_dir, 'dataset.csv')
model_path = os.path.join(base_dir, 'model_scenario.pkl')
model_xgb_path = os.path.join(base_dir, 'model_scenario_xgb.pkl')
scaler_path = os.path.join(base_dir, 'scaler_scenario.pkl')
model_alloc_path = os.path.join(base_dir, 'model_allocation.pkl')
scaler_alloc_path = os.path.join(base_dir, 'scaler_allocation.pkl')

print("Loading dataset...")
df = pd.read_csv(data_path)

# ==========================================
# Model 1: Scenario Simulator (What-If Engine)
# ==========================================
features_scenario = [
    'health_insurance_pct', 
    'gdp_share_manufacturing_pct', 
    'gdp_share_agriculture_pct', 
    'total_literacy_rate_2011',
    'gdp_share_public_admin_pct'
]

targets_scenario = [
    'development_index',
    'national_gdp_growth_2122_pct',
    'economic_stress_index'
]

print("Training Scenario Simulator Ensemble Model (Random Forest + XGBoost)...")
df_scen = df.dropna(subset=features_scenario + targets_scenario)
X_scen = df_scen[features_scenario]
y_scen = df_scen[targets_scenario]

scaler_scen = StandardScaler()
X_scen_scaled = scaler_scen.fit_transform(X_scen)

X_train, X_test, y_train, y_test = train_test_split(X_scen_scaled, y_scen, test_size=0.2, random_state=42)

rf_scenario = RandomForestRegressor(n_estimators=100, random_state=42)
rf_scenario.fit(X_train, y_train)

xgb_scenario = MultiOutputRegressor(xgb.XGBRegressor(n_estimators=100, random_state=42, objective='reg:squarederror'))
xgb_scenario.fit(X_train, y_train)

print(f"Scenario RF R^2 Score: {rf_scenario.score(X_test, y_test):.4f}")
print(f"Scenario XGB R^2 Score: {xgb_scenario.score(X_test, y_test):.4f}")

joblib.dump(rf_scenario, model_path)
joblib.dump(xgb_scenario, model_xgb_path)
joblib.dump(scaler_scen, scaler_path)

# ==========================================
# Model 2: State Need & Allocation Predictor
# ==========================================
features_alloc = [
    'population_2011_lakhs',
    'imr_per_1000',
    'stunting_pct',
    'national_gdp_2122_crore'
]

targets_alloc = [
    'budget_need_score',
    'social_need_score',
    'economic_stress_index'
]

print("Training Allocation Model...")
df_alloc = df.dropna(subset=features_alloc + targets_alloc)

X_alloc = df_alloc[features_alloc]
y_alloc = df_alloc[targets_alloc]

scaler_alloc = StandardScaler()
X_alloc_scaled = scaler_alloc.fit_transform(X_alloc)

X_train_a, X_test_a, y_train_a, y_test_a = train_test_split(X_alloc_scaled, y_alloc, test_size=0.2, random_state=42)

rf_alloc = RandomForestRegressor(n_estimators=100, random_state=42)
rf_alloc.fit(X_train_a, y_train_a)

score_alloc = rf_alloc.score(X_test_a, y_test_a)
print(f"Allocation Model R^2 Score: {score_alloc:.4f}")

joblib.dump(rf_alloc, model_alloc_path)
joblib.dump(scaler_alloc, scaler_alloc_path)

print("Training complete! Models saved.")
