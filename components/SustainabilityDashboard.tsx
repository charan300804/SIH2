'use client';

import { useEffect, useState } from 'react';
import { supabase, SustainabilityMetrics } from '../lib/supabase';
import { Droplet, Wind, Leaf, TrendingDown } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Area, AreaChart } from 'recharts';

export default function SustainabilityDashboard() {
  const [data, setData] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalWater: 0,
    waterRecycled: 0,
    co2Emissions: 0,
    co2Saved: 0,
    avgESGScore: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);

    const { data: metrics } = await supabase
      .from('sustainability_metrics')
      .select('*')
      .order('timestamp', { ascending: false })
      .limit(7);

    if (metrics) {
      const formattedData = metrics.reverse().map(m => ({
        date: new Date(m.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        waterConsumption: Math.round(m.water_consumption_m3),
        waterRecycled: Math.round(m.water_recycled_m3),
        co2Emissions: Math.round(m.co2_emissions_kg / 1000),
        co2Saved: Math.round(m.co2_saved_kg / 1000),
        esgScore: Math.round(m.esg_compliance_score),
        dustEmissions: Math.round(m.dust_emissions_kg),
      }));

      setData(formattedData);

      const totalWater = metrics.reduce((sum, m) => sum + m.water_consumption_m3, 0);
      const totalRecycled = metrics.reduce((sum, m) => sum + m.water_recycled_m3, 0);
      const totalCO2 = metrics.reduce((sum, m) => sum + m.co2_emissions_kg, 0);
      const totalSaved = metrics.reduce((sum, m) => sum + m.co2_saved_kg, 0);
      const avgESG = metrics.reduce((sum, m) => sum + m.esg_compliance_score, 0) / metrics.length;

      setStats({
        totalWater: Math.round(totalWater),
        waterRecycled: Math.round(totalRecycled),
        co2Emissions: Math.round(totalCO2 / 1000),
        co2Saved: Math.round(totalSaved / 1000),
        avgESGScore: Math.round(avgESG),
      });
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

  const waterRecyclingRate = stats.totalWater > 0 ? Math.round((stats.waterRecycled / stats.totalWater) * 100) : 0;
  const co2ReductionRate = stats.co2Emissions > 0 ? Math.round((stats.co2Saved / stats.co2Emissions) * 100) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Sustainability & ESG Metrics</h2>
        <p className="text-slate-400">Environmental impact tracking and compliance monitoring</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">Water Consumption</p>
              <p className="text-3xl font-bold text-white mt-2">{stats.totalWater}</p>
              <p className="text-slate-500 text-xs mt-1">m³ (7 days)</p>
            </div>
            <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400">
              <Droplet size={24} />
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-800">
            <p className="text-sm text-emerald-400">
              {waterRecyclingRate}% recycled
            </p>
          </div>
        </div>

        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">CO₂ Emissions</p>
              <p className="text-3xl font-bold text-white mt-2">{stats.co2Emissions}</p>
              <p className="text-slate-500 text-xs mt-1">tonnes (7 days)</p>
            </div>
            <div className="p-3 rounded-lg bg-orange-500/10 text-orange-400">
              <Wind size={24} />
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-800">
            <p className="text-sm text-emerald-400">
              {stats.co2Saved}t saved
            </p>
          </div>
        </div>

        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">ESG Compliance</p>
              <p className="text-3xl font-bold text-emerald-400 mt-2">{stats.avgESGScore}</p>
              <p className="text-slate-500 text-xs mt-1">out of 100</p>
            </div>
            <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-400">
              <Leaf size={24} />
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-800">
            <p className="text-sm text-emerald-400">
              Excellent rating
            </p>
          </div>
        </div>

        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">Carbon Reduction</p>
              <p className="text-3xl font-bold text-green-400 mt-2">{co2ReductionRate}%</p>
              <p className="text-slate-500 text-xs mt-1">vs baseline</p>
            </div>
            <div className="p-3 rounded-lg bg-green-500/10 text-green-400">
              <TrendingDown size={24} />
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-800">
            <p className="text-sm text-emerald-400">
              On track for goals
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <h3 className="text-xl font-semibold mb-4 text-white">Water Usage & Recycling</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="date" stroke="#94a3b8" style={{ fontSize: '12px' }} />
              <YAxis stroke="#94a3b8" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                labelStyle={{ color: '#e2e8f0' }}
              />
              <Legend wrapperStyle={{ color: '#e2e8f0' }} />
              <Bar dataKey="waterConsumption" fill="#3b82f6" name="Consumption (m³)" radius={[8, 8, 0, 0]} />
              <Bar dataKey="waterRecycled" fill="#10b981" name="Recycled (m³)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <h3 className="text-xl font-semibold mb-4 text-white">CO₂ Emissions vs Savings</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data}>
              <defs>
                <linearGradient id="emissionsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="savedGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="date" stroke="#94a3b8" style={{ fontSize: '12px' }} />
              <YAxis stroke="#94a3b8" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                labelStyle={{ color: '#e2e8f0' }}
              />
              <Legend wrapperStyle={{ color: '#e2e8f0' }} />
              <Area
                type="monotone"
                dataKey="co2Emissions"
                stroke="#f59e0b"
                fillOpacity={1}
                fill="url(#emissionsGradient)"
                name="Emissions (tonnes)"
              />
              <Area
                type="monotone"
                dataKey="co2Saved"
                stroke="#10b981"
                fillOpacity={1}
                fill="url(#savedGradient)"
                name="Saved (tonnes)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
        <h3 className="text-xl font-semibold mb-4 text-white">ESG Compliance Score Trend</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="date" stroke="#94a3b8" style={{ fontSize: '12px' }} />
            <YAxis domain={[0, 100]} stroke="#94a3b8" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
              labelStyle={{ color: '#e2e8f0' }}
            />
            <Line
              type="monotone"
              dataKey="esgScore"
              stroke="#10b981"
              strokeWidth={3}
              dot={{ fill: '#10b981', r: 5 }}
              name="ESG Score"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <h3 className="text-lg font-semibold mb-3 text-white">Key Achievements</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-emerald-400 mt-0.5">✓</span>
              <span className="text-slate-300">{waterRecyclingRate}% water recycling rate achieved</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-400 mt-0.5">✓</span>
              <span className="text-slate-300">{co2ReductionRate}% reduction in CO₂ emissions</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-400 mt-0.5">✓</span>
              <span className="text-slate-300">ESG score above industry average</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-400 mt-0.5">✓</span>
              <span className="text-slate-300">Renewable energy integration increasing</span>
            </li>
          </ul>
        </div>

        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <h3 className="text-lg font-semibold mb-3 text-white">Compliance Status</h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-300">Water Management</span>
                <span className="text-emerald-400">Compliant</span>
              </div>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-400" style={{ width: '92%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-300">Air Quality</span>
                <span className="text-emerald-400">Compliant</span>
              </div>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-400" style={{ width: '88%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-300">Carbon Footprint</span>
                <span className="text-yellow-400">Monitoring</span>
              </div>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-yellow-400" style={{ width: '75%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <h3 className="text-lg font-semibold mb-3 text-white">Sustainability Goals</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-blue-400 mt-0.5">→</span>
              <span className="text-slate-300">Achieve 85% water recycling by 2025</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-400 mt-0.5">→</span>
              <span className="text-slate-300">Reduce CO₂ emissions by 30% by 2026</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-400 mt-0.5">→</span>
              <span className="text-slate-300">50% renewable energy by 2027</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-400 mt-0.5">→</span>
              <span className="text-slate-300">Maintain ESG score above 85</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
