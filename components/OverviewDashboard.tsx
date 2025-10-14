'use client';

import { useEffect, useState } from 'react';
import { supabase, Equipment, Alert, EnergyMetrics } from '../lib/supabase';
import { Activity, Zap, AlertTriangle, TrendingUp } from 'lucide-react';

type Stats = {
  totalEquipment: number;
  operationalEquipment: number;
  activeAlerts: number;
  avgEnergyEfficiency: number;
  renewableEnergyPercent: number;
};

export default function OverviewDashboard() {
  const [stats, setStats] = useState<Stats>({
    totalEquipment: 0,
    operationalEquipment: 0,
    activeAlerts: 0,
    avgEnergyEfficiency: 0,
    renewableEnergyPercent: 0,
  });
  const [recentAlerts, setRecentAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);

    const [equipmentRes, alertsRes, energyRes] = await Promise.all([
      supabase.from('equipment').select('*'),
      supabase
        .from('alerts')
        .select('*')
        .eq('acknowledged', false)
        .order('timestamp', { ascending: false })
        .limit(5),
      supabase
        .from('energy_metrics')
        .select('*')
        .order('timestamp', { ascending: false })
        .limit(100),
    ]);

    if (equipmentRes.data) {
      const operational = equipmentRes.data.filter(e => e.status === 'OPERATIONAL').length;
      setStats(prev => ({
        ...prev,
        totalEquipment: equipmentRes.data.length,
        operationalEquipment: operational,
      }));
    }

    if (alertsRes.data) {
      setRecentAlerts(alertsRes.data);
      setStats(prev => ({
        ...prev,
        activeAlerts: alertsRes.data.length,
      }));
    }

    if (energyRes.data && energyRes.data.length > 0) {
      const avgRenewable =
        energyRes.data.reduce((sum, e) => sum + (e.renewable_energy_percent || 0), 0) /
        energyRes.data.length;
      const avgSpecificEnergy =
        energyRes.data
          .filter(e => e.specific_energy_kwh_t)
          .reduce((sum, e) => sum + (e.specific_energy_kwh_t || 0), 0) /
        energyRes.data.filter(e => e.specific_energy_kwh_t).length;

      setStats(prev => ({
        ...prev,
        avgEnergyEfficiency: avgSpecificEnergy,
        renewableEnergyPercent: avgRenewable,
      }));
    }

    setLoading(false);
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'CRITICAL':
        return 'text-red-400 bg-red-500/10';
      case 'ERROR':
        return 'text-orange-400 bg-orange-500/10';
      case 'WARNING':
        return 'text-yellow-400 bg-yellow-500/10';
      default:
        return 'text-blue-400 bg-blue-500/10';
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
        <h2 className="text-3xl font-bold text-white mb-2">Dashboard Overview</h2>
        <p className="text-slate-400">Real-time monitoring of mining comminution operations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Equipment"
          value={stats.totalEquipment}
          subtitle={`${stats.operationalEquipment} operational`}
          icon={Activity}
          color="emerald"
        />
        <StatCard
          title="Active Alerts"
          value={stats.activeAlerts}
          subtitle="Requiring attention"
          icon={AlertTriangle}
          color="red"
        />
        <StatCard
          title="Energy Efficiency"
          value={stats.avgEnergyEfficiency.toFixed(1)}
          subtitle="kWh/tonne"
          icon={Zap}
          color="yellow"
        />
        <StatCard
          title="Renewable Energy"
          value={`${stats.renewableEnergyPercent.toFixed(1)}%`}
          subtitle="Solar & Wind"
          icon={TrendingUp}
          color="green"
        />
      </div>

      <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
        <h3 className="text-xl font-semibold mb-4 text-white">Recent Alerts</h3>
        <div className="space-y-3">
          {recentAlerts.length === 0 ? (
            <p className="text-slate-400 text-center py-8">No active alerts</p>
          ) : (
            recentAlerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-start gap-4 p-4 bg-slate-800 rounded-lg border border-slate-700"
              >
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${getSeverityColor(
                    alert.severity
                  )}`}
                >
                  {alert.severity}
                </span>
                <div className="flex-1">
                  <h4 className="font-medium text-white">{alert.title}</h4>
                  <p className="text-sm text-slate-400 mt-1">{alert.message}</p>
                  <p className="text-xs text-slate-500 mt-2">
                    {new Date(alert.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, subtitle, icon: Icon, color }: any) {
  const colorClasses = {
    emerald: 'bg-emerald-500/10 text-emerald-400',
    red: 'bg-red-500/10 text-red-400',
    yellow: 'bg-yellow-500/10 text-yellow-400',
    green: 'bg-green-500/10 text-green-400',
  };

  return (
    <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-slate-400 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-white mt-2">{value}</p>
          <p className="text-slate-500 text-xs mt-1">{subtitle}</p>
        </div>
        <div className={`p-3 rounded-lg ${colorClasses[color as keyof typeof colorClasses]}`}>
          <Icon size={24} />
        </div>
      </div>
    </div>
  );
}
