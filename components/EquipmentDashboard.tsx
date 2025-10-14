'use client';

import { useEffect, useState } from 'react';
import { supabase, Equipment, IoTSensorData } from '../lib/supabase';
import { Activity, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function EquipmentDashboard() {
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);
  const [sensorData, setSensorData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEquipment();
  }, []);

  useEffect(() => {
    if (selectedEquipment) {
      fetchSensorData(selectedEquipment.id);
    }
  }, [selectedEquipment]);

  async function fetchEquipment() {
    setLoading(true);
    const { data } = await supabase.from('equipment').select('*').order('name');
    if (data) {
      setEquipment(data);
      if (data.length > 0) {
        setSelectedEquipment(data[0]);
      }
    }
    setLoading(false);
  }

  async function fetchSensorData(equipmentId: string) {
    const { data } = await supabase
      .from('iot_sensor_data')
      .select('*')
      .eq('equipment_id', equipmentId)
      .order('timestamp', { ascending: false })
      .limit(20);

    if (data) {
      const groupedData = data.reduce((acc: any, curr) => {
        const time = new Date(curr.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const existing = acc.find((item: any) => item.time === time);

        if (existing) {
          existing[curr.sensor_type.toLowerCase()] = Math.round(curr.value * 10) / 10;
        } else {
          acc.push({
            time,
            [curr.sensor_type.toLowerCase()]: Math.round(curr.value * 10) / 10,
          });
        }

        return acc;
      }, []);

      setSensorData(groupedData.reverse());
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'OPERATIONAL':
        return <CheckCircle className="text-green-400" size={20} />;
      case 'MAINTENANCE':
        return <AlertCircle className="text-yellow-400" size={20} />;
      case 'OFFLINE':
        return <XCircle className="text-red-400" size={20} />;
      case 'ALERT':
        return <AlertCircle className="text-orange-400" size={20} />;
      default:
        return <Activity className="text-slate-400" size={20} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'OPERATIONAL':
        return 'bg-green-500/10 text-green-400 border-green-500/30';
      case 'MAINTENANCE':
        return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30';
      case 'OFFLINE':
        return 'bg-red-500/10 text-red-400 border-red-500/30';
      case 'ALERT':
        return 'bg-orange-500/10 text-orange-400 border-orange-500/30';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-400"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Equipment Health Monitoring</h2>
        <p className="text-slate-400">Real-time IoT sensor data and equipment status</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <h3 className="text-xl font-semibold mb-4 text-white">Equipment List</h3>
          <div className="space-y-3">
            {equipment.map((eq) => (
              <button
                key={eq.id}
                onClick={() => setSelectedEquipment(eq)}
                className={`w-full text-left p-4 rounded-lg border transition-colors ${
                  selectedEquipment?.id === eq.id
                    ? 'bg-slate-800 border-emerald-500'
                    : 'bg-slate-800/50 border-slate-700 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-white">{eq.name}</span>
                  {getStatusIcon(eq.status)}
                </div>
                <div className="text-xs text-slate-400">{eq.equipment_type.replace('_', ' ')}</div>
                <div className={`mt-2 px-2 py-1 rounded text-xs font-medium inline-block border ${getStatusColor(eq.status)}`}>
                  {eq.status}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          {selectedEquipment && (
            <>
              <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
                <h3 className="text-xl font-semibold mb-4 text-white">Equipment Details</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-slate-400 text-sm">Name</p>
                    <p className="text-white font-medium">{selectedEquipment.name}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Type</p>
                    <p className="text-white font-medium">{selectedEquipment.equipment_type.replace('_', ' ')}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Manufacturer</p>
                    <p className="text-white font-medium">{selectedEquipment.manufacturer || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Model</p>
                    <p className="text-white font-medium">{selectedEquipment.model || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Rated Power</p>
                    <p className="text-white font-medium">{selectedEquipment.rated_power_kw} kW</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Status</p>
                    <span className={`px-2 py-1 rounded text-xs font-medium inline-block border ${getStatusColor(selectedEquipment.status)}`}>
                      {selectedEquipment.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
                <h3 className="text-xl font-semibold mb-4 text-white">Real-Time Sensor Data</h3>
                {sensorData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={350}>
                    <LineChart data={sensorData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="time" stroke="#94a3b8" style={{ fontSize: '12px' }} />
                      <YAxis stroke="#94a3b8" style={{ fontSize: '12px' }} />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                        labelStyle={{ color: '#e2e8f0' }}
                      />
                      <Legend wrapperStyle={{ color: '#e2e8f0' }} />
                      {sensorData.some(d => d.vibration) && (
                        <Line type="monotone" dataKey="vibration" stroke="#3b82f6" strokeWidth={2} dot={false} name="Vibration (mm/s)" />
                      )}
                      {sensorData.some(d => d.temperature) && (
                        <Line type="monotone" dataKey="temperature" stroke="#f59e0b" strokeWidth={2} dot={false} name="Temperature (°C)" />
                      )}
                      {sensorData.some(d => d.power) && (
                        <Line type="monotone" dataKey="power" stroke="#10b981" strokeWidth={2} dot={false} name="Power (kW)" />
                      )}
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <p className="text-slate-400 text-center py-8">No sensor data available</p>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
