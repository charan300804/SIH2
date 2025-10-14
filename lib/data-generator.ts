import { supabase } from './supabase';

export async function generateSyntheticData() {
  const siteId = await createSite();
  const equipmentIds = await createEquipment(siteId);

  await Promise.all([
    generateIoTSensorData(equipmentIds),
    generateEnergyMetrics(equipmentIds),
    generateSustainabilityMetrics(siteId),
    generatePredictiveMaintenance(equipmentIds),
    generateOreBatches(siteId),
    generateAIOptimizationLogs(equipmentIds),
    generateAlerts(siteId, equipmentIds),
  ]);

  return { siteId, equipmentIds };
}

async function createSite() {
  const { data, error } = await supabase
    .from('sites')
    .insert({
      name: 'Phoenix Mining Complex',
      location: 'Northern Territory, Australia',
      latitude: -23.6980,
      longitude: 133.8807,
      timezone: 'Australia/Darwin',
    })
    .select()
    .maybeSingle();

  if (error && !error.message.includes('duplicate')) {
    console.error('Error creating site:', error);
  }

  if (data) return data.id;

  const { data: existing } = await supabase
    .from('sites')
    .select('id')
    .eq('name', 'Phoenix Mining Complex')
    .maybeSingle();

  return existing?.id;
}

async function createEquipment(siteId: string) {
  const equipment = [
    {
      site_id: siteId,
      equipment_type: 'SAG_MILL',
      name: 'SAG Mill 01',
      manufacturer: 'Metso Outotec',
      model: 'SAG-4200',
      installation_date: '2018-03-15',
      rated_power_kw: 8500,
      status: 'OPERATIONAL',
    },
    {
      site_id: siteId,
      equipment_type: 'BALL_MILL',
      name: 'Ball Mill 02',
      manufacturer: 'FLSmidth',
      model: 'BM-3800',
      installation_date: '2019-06-20',
      rated_power_kw: 6200,
      status: 'OPERATIONAL',
    },
    {
      site_id: siteId,
      equipment_type: 'CRUSHER',
      name: 'Primary Crusher',
      manufacturer: 'Sandvik',
      model: 'CJ815',
      installation_date: '2017-11-10',
      rated_power_kw: 560,
      status: 'OPERATIONAL',
    },
    {
      site_id: siteId,
      equipment_type: 'HPGR',
      name: 'HPGR Unit 01',
      manufacturer: 'ThyssenKrupp',
      model: 'HPGR-2400',
      installation_date: '2020-08-05',
      rated_power_kw: 3200,
      status: 'OPERATIONAL',
    },
  ];

  const { data } = await supabase
    .from('equipment')
    .upsert(equipment, { onConflict: 'name' })
    .select();

  return data?.map(e => e.id) || [];
}

async function generateIoTSensorData(equipmentIds: string[]) {
  const now = new Date();
  const records = [];

  for (let i = 0; i < 20; i++) {
    for (const equipmentId of equipmentIds) {
      const timestamp = new Date(now.getTime() - i * 60000);

      records.push(
        {
          equipment_id: equipmentId,
          timestamp: timestamp.toISOString(),
          sensor_type: 'VIBRATION',
          value: 3.5 + Math.random() * 2,
          unit: 'mm/s',
        },
        {
          equipment_id: equipmentId,
          timestamp: timestamp.toISOString(),
          sensor_type: 'TEMPERATURE',
          value: 65 + Math.random() * 15,
          unit: '°C',
        },
        {
          equipment_id: equipmentId,
          timestamp: timestamp.toISOString(),
          sensor_type: 'POWER',
          value: 5000 + Math.random() * 3000,
          unit: 'kW',
        }
      );
    }
  }

  await supabase.from('iot_sensor_data').insert(records);
}

async function generateEnergyMetrics(equipmentIds: string[]) {
  const now = new Date();
  const records = [];

  for (let i = 0; i < 24; i++) {
    for (const equipmentId of equipmentIds) {
      const timestamp = new Date(now.getTime() - i * 3600000);
      const energyKwh = 4500 + Math.random() * 2000;
      const renewablePercent = 15 + Math.random() * 25;

      records.push({
        equipment_id: equipmentId,
        timestamp: timestamp.toISOString(),
        power_consumption_kw: 4500 + Math.random() * 2000,
        energy_consumption_kwh: energyKwh,
        specific_energy_kwh_t: 12.5 + Math.random() * 3,
        renewable_energy_percent: renewablePercent,
        grid_energy_kwh: energyKwh * (1 - renewablePercent / 100),
        solar_energy_kwh: energyKwh * (renewablePercent / 100) * 0.6,
        wind_energy_kwh: energyKwh * (renewablePercent / 100) * 0.4,
        cost_usd: energyKwh * 0.12,
      });
    }
  }

  await supabase.from('energy_metrics').insert(records);
}

async function generateSustainabilityMetrics(siteId: string) {
  const now = new Date();
  const records = [];

  for (let i = 0; i < 7; i++) {
    const timestamp = new Date(now.getTime() - i * 86400000);

    records.push({
      site_id: siteId,
      timestamp: timestamp.toISOString(),
      water_consumption_m3: 1200 + Math.random() * 300,
      water_recycled_m3: 800 + Math.random() * 200,
      co2_emissions_kg: 15000 + Math.random() * 5000,
      co2_saved_kg: 3000 + Math.random() * 1000,
      dust_emissions_kg: 50 + Math.random() * 20,
      esg_compliance_score: 75 + Math.random() * 20,
    });
  }

  await supabase.from('sustainability_metrics').insert(records);
}

async function generatePredictiveMaintenance(equipmentIds: string[]) {
  const now = new Date();
  const failureTypes = ['BEARING_WEAR', 'LINER_WEAR', 'OVERLOAD', 'LUBRICATION', 'ELECTRICAL'];
  const severities = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
  const records = [];

  for (let i = 0; i < 3; i++) {
    const equipmentId = equipmentIds[Math.floor(Math.random() * equipmentIds.length)];
    const probability = Math.random();
    const severity = severities[Math.floor(probability * severities.length)];
    const daysUntilFailure = Math.floor(7 + Math.random() * 30);

    records.push({
      equipment_id: equipmentId,
      timestamp: now.toISOString(),
      failure_type: failureTypes[i % failureTypes.length],
      probability,
      severity,
      predicted_failure_date: new Date(now.getTime() + daysUntilFailure * 86400000).toISOString(),
      recommended_action: `Inspect and replace ${failureTypes[i % failureTypes.length].toLowerCase().replace('_', ' ')} components within ${daysUntilFailure} days`,
      status: i === 0 ? 'ACKNOWLEDGED' : 'OPEN',
    });
  }

  await supabase.from('predictive_maintenance').insert(records);
}

async function generateOreBatches(siteId: string) {
  const now = new Date();
  const oreTypes = ['Copper Ore', 'Gold Ore', 'Iron Ore', 'Mixed Sulphides'];
  const records = [];

  for (let i = 0; i < 10; i++) {
    const extractionDate = new Date(now.getTime() - i * 86400000);
    const batchNum = `ORE-${extractionDate.getFullYear()}-${String(i + 1).padStart(4, '0')}`;

    records.push({
      batch_number: batchNum,
      site_id: siteId,
      extraction_date: extractionDate.toISOString(),
      ore_type: oreTypes[i % oreTypes.length],
      mass_tonnes: 500 + Math.random() * 300,
      grade_percent: 1.5 + Math.random() * 3,
      source_location: `Pit ${String.fromCharCode(65 + (i % 4))}`,
      blockchain_hash: `0x${Math.random().toString(16).substr(2, 64)}`,
      blockchain_timestamp: extractionDate.toISOString(),
      ethical_certification: Math.random() > 0.2,
      processing_status: i < 3 ? 'PROCESSING' : i < 7 ? 'PROCESSED' : 'EXTRACTED',
    });
  }

  await supabase.from('ore_batches').insert(records);
}

async function generateAIOptimizationLogs(equipmentIds: string[]) {
  const now = new Date();
  const optimizationTypes = ['ENERGY', 'THROUGHPUT', 'STABILITY', 'MULTI_OBJECTIVE'];
  const records = [];

  for (let i = 0; i < 5; i++) {
    const equipmentId = equipmentIds[Math.floor(Math.random() * equipmentIds.length)];
    const timestamp = new Date(now.getTime() - i * 3600000);

    records.push({
      equipment_id: equipmentId,
      timestamp: timestamp.toISOString(),
      optimization_type: optimizationTypes[i % optimizationTypes.length],
      previous_parameters: {
        mill_speed_rpm: 12.5,
        water_addition_lpm: 450,
        feed_rate_tph: 850,
      },
      optimized_parameters: {
        mill_speed_rpm: 13.2,
        water_addition_lpm: 420,
        feed_rate_tph: 880,
      },
      predicted_improvement_percent: 5 + Math.random() * 10,
      actual_improvement_percent: i > 0 ? 4 + Math.random() * 8 : null,
      model_confidence: 0.75 + Math.random() * 0.2,
      applied: i > 0,
    });
  }

  await supabase.from('ai_optimization_logs').insert(records);
}

async function generateAlerts(siteId: string, equipmentIds: string[]) {
  const now = new Date();
  const alertTypes = ['EQUIPMENT_FAILURE', 'ENERGY_SPIKE', 'OVERLOAD', 'ENVIRONMENTAL', 'MAINTENANCE'];
  const severities = ['INFO', 'WARNING', 'ERROR', 'CRITICAL'];
  const records = [];

  for (let i = 0; i < 8; i++) {
    const timestamp = new Date(now.getTime() - i * 1800000);
    const alertType = alertTypes[i % alertTypes.length];
    const severity = severities[Math.min(i % 4, 3)];

    records.push({
      site_id: siteId,
      equipment_id: i % 2 === 0 ? equipmentIds[i % equipmentIds.length] : null,
      timestamp: timestamp.toISOString(),
      alert_type: alertType,
      severity,
      title: `${alertType.replace(/_/g, ' ')} Alert`,
      message: `System detected ${alertType.toLowerCase().replace(/_/g, ' ')} requiring attention.`,
      acknowledged: i > 4,
      acknowledged_by: i > 4 ? 'John Operator' : null,
      acknowledged_at: i > 4 ? timestamp.toISOString() : null,
    });
  }

  await supabase.from('alerts').insert(records);
}
