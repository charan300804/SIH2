import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Site = {
  id: string;
  name: string;
  location: string;
  latitude: number | null;
  longitude: number | null;
  timezone: string;
  created_at: string;
  updated_at: string;
};

export type Equipment = {
  id: string;
  site_id: string;
  equipment_type: 'SAG_MILL' | 'BALL_MILL' | 'CRUSHER' | 'HPGR' | 'STIRRED_MILL';
  name: string;
  manufacturer: string | null;
  model: string | null;
  installation_date: string | null;
  rated_power_kw: number | null;
  status: 'OPERATIONAL' | 'MAINTENANCE' | 'OFFLINE' | 'ALERT';
  created_at: string;
  updated_at: string;
};

export type IoTSensorData = {
  id: string;
  equipment_id: string;
  timestamp: string;
  sensor_type: 'VIBRATION' | 'TEMPERATURE' | 'POWER' | 'PRESSURE' | 'FLOW';
  value: number;
  unit: string;
  created_at: string;
};

export type EnergyMetrics = {
  id: string;
  equipment_id: string;
  timestamp: string;
  power_consumption_kw: number;
  energy_consumption_kwh: number;
  specific_energy_kwh_t: number | null;
  renewable_energy_percent: number;
  grid_energy_kwh: number;
  solar_energy_kwh: number;
  wind_energy_kwh: number;
  cost_usd: number | null;
  created_at: string;
};

export type SustainabilityMetrics = {
  id: string;
  site_id: string;
  timestamp: string;
  water_consumption_m3: number;
  water_recycled_m3: number;
  co2_emissions_kg: number;
  co2_saved_kg: number;
  dust_emissions_kg: number;
  esg_compliance_score: number;
  created_at: string;
};

export type PredictiveMaintenance = {
  id: string;
  equipment_id: string;
  timestamp: string;
  failure_type: 'BEARING_WEAR' | 'LINER_WEAR' | 'OVERLOAD' | 'LUBRICATION' | 'ELECTRICAL' | 'OTHER';
  probability: number;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  predicted_failure_date: string | null;
  recommended_action: string | null;
  status: 'OPEN' | 'ACKNOWLEDGED' | 'RESOLVED';
  created_at: string;
  resolved_at: string | null;
};

export type OreBatch = {
  id: string;
  batch_number: string;
  site_id: string;
  extraction_date: string;
  ore_type: string;
  mass_tonnes: number;
  grade_percent: number | null;
  source_location: string | null;
  blockchain_hash: string | null;
  blockchain_timestamp: string | null;
  ethical_certification: boolean;
  processing_status: 'EXTRACTED' | 'IN_TRANSIT' | 'PROCESSING' | 'PROCESSED';
  created_at: string;
  updated_at: string;
};

export type AIOptimizationLog = {
  id: string;
  equipment_id: string;
  timestamp: string;
  optimization_type: 'ENERGY' | 'THROUGHPUT' | 'STABILITY' | 'MULTI_OBJECTIVE';
  previous_parameters: any;
  optimized_parameters: any;
  predicted_improvement_percent: number | null;
  actual_improvement_percent: number | null;
  model_confidence: number | null;
  applied: boolean;
  created_at: string;
};

export type Alert = {
  id: string;
  site_id: string;
  equipment_id: string | null;
  timestamp: string;
  alert_type: 'EQUIPMENT_FAILURE' | 'ENERGY_SPIKE' | 'OVERLOAD' | 'ENVIRONMENTAL' | 'MAINTENANCE' | 'OPTIMIZATION' | 'SYSTEM';
  severity: 'INFO' | 'WARNING' | 'ERROR' | 'CRITICAL';
  title: string;
  message: string;
  acknowledged: boolean;
  acknowledged_by: string | null;
  acknowledged_at: string | null;
  created_at: string;
};
