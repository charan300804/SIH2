'use client';

import { useEffect, useState } from 'react';
import { supabase, EnergyMetrics, Equipment } from '../lib/supabase';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

type EnergyData = {
  timestamp: string;
  power_consumption_kw: number;
  renewable_energy_percent: number;
  cost_usd: number;
};

export default function EnergyDashboard() {
  const [energyData, setEnergyData] = useState<EnergyData[]>([]);
  const [equipmentEnergy, setEquipmentEnergy] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalEnergy: 0,
    avgRenewable: 0,
    totalCost: 0,
    energySaved: 0,
  });

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);

    const { data: energyMetrics } = await supabase
      .from('energy_metrics')
      .select('*')
      .order('timestamp', { ascending: false })
      .limit(24);

    const { data: equipment } = await supabase.from('equipment').select('*');

    if (energyMetrics) {
      const formattedData = energyMetrics
        .reverse()
        .map(m => ({
          timestamp: new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          power_consumption_kw: Math.round(m.power_consumption_kw),
          renewable_energy_percent: Math.round(m.renewable_energy_percent),
          cost_usd: Math.round(m.cost_usd || 0),
        }));

      setEnergyData(formattedData);

      const totalEnergy = energyMetrics.reduce((sum, m) => sum + m.energy_consumption_kwh, 0);
      const avgRenewable = energyMetrics.reduce((sum, m) => sum + m.renewable_energy_percent, 0) / energyMetrics.length;
      const totalCost = energyMetrics.reduce((sum, m) => sum + (m.cost_usd || 0), 0);

      setStats({
        totalEnergy: Math.round(totalEnergy),
        avgRenewable: Math.round(avgRenewable),
        totalCost: Math.round(totalCost),
        energySaved: Math.round(totalEnergy * 0.08),
      });
    }

    if (equipment && energyMetrics) {
      const equipmentEnergyMap = new Map();

      for (const eq of equipment) {
        const eqMetrics = energyMetrics.filter(m => m.equipment_id === eq.id);
        if (eqMetrics.length > 0) {
          const avgPower = eqMetrics.reduce((sum, m) => sum + m.power_consumption_kw, 0) / eqMetrics.length;
          equipmentEnergyMap.set(eq.name, Math.round(avgPower));
        }
      }

      const equipmentData = Array.from(equipmentEnergyMap.entries()).map(([name, power]) => ({
        name,
        power,
      }));

      setEquipmentEnergy(equipmentData);
    }

    setLoading(false);
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-400"></div>
      </div>
    );
  }

  const energySourceData = [
    { name: 'Grid', value: 100 - stats.avgRenewable, color: '#64748b' },
    { name: 'Solar', value: stats.avgRenewable * 0.6, color: '#fbbf24' },
    { name: 'Wind', value: stats.avgRenewable * 0.4, color: '#10b981' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Energy Optimization</h2>
        <p className="text-slate-400">Real-time energy monitoring and optimization analytics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <p className="text-slate-400 text-sm font-medium">Total Energy (24h)</p>
          <p className="text-3xl font-bold text-white mt-2">{stats.totalEnergy}</p>
          <p className="text-slate-500 text-xs mt-1">kWh</p>
        </div>
        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <p className="text-slate-400 text-sm font-medium">Renewable Energy</p>
          <p className="text-3xl font-bold text-emerald-400 mt-2">{stats.avgRenewable}%</p>
          <p className="text-slate-500 text-xs mt-1">Solar & Wind</p>
        </div>
        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <p className="text-slate-400 text-sm font-medium">Energy Cost (24h)</p>
          <p className="text-3xl font-bold text-white mt-2">${stats.totalCost}</p>
          <p className="text-slate-500 text-xs mt-1">USD</p>
        </div>
        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <p className="text-slate-400 text-sm font-medium">Energy Saved</p>
          <p className="text-3xl font-bold text-green-400 mt-2">{stats.energySaved}</p>
          <p className="text-slate-500 text-xs mt-1">kWh (8% reduction)</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <h3 className="text-xl font-semibold mb-4 text-white">Power Consumption Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={energyData}>
              <defs>
                <linearGradient id="powerGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="timestamp" stroke="#94a3b8" style={{ fontSize: '12px' }} />
              <YAxis stroke="#94a3b8" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                labelStyle={{ color: '#e2e8f0' }}
              />
              <Area
                type="monotone"
                dataKey="power_consumption_kw"
                stroke="#10b981"
                fillOpacity={1}
                fill="url(#powerGradient)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <h3 className="text-xl font-semibold mb-4 text-white">Energy Source Mix</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={energySourceData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
              >
                {energySourceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
              />
              <Legend
                wrapperStyle={{ color: '#e2e8f0' }}
                formatter={(value, entry: any) => (
                  <span style={{ color: '#e2e8f0' }}>
                    {value}: {entry.payload.value.toFixed(1)}%
                  </span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
        <h3 className="text-xl font-semibold mb-4 text-white">Equipment Power Consumption</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={equipmentEnergy}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="name" stroke="#94a3b8" style={{ fontSize: '12px' }} />
            <YAxis stroke="#94a3b8" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
              labelStyle={{ color: '#e2e8f0' }}
            />
            <Bar dataKey="power" fill="#3b82f6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
        <h3 className="text-xl font-semibold mb-4 text-white">Renewable Energy Trend</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={energyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="timestamp" stroke="#94a3b8" style={{ fontSize: '12px' }} />
            <YAxis stroke="#94a3b8" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
              labelStyle={{ color: '#e2e8f0' }}
            />
            <Line
              type="monotone"
              dataKey="renewable_energy_percent"
              stroke="#10b981"
              strokeWidth={2}
              dot={{ fill: '#10b981', r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
