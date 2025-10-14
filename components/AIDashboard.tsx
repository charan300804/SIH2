'use client';

import { useEffect, useState } from 'react';
import { supabase, AIOptimizationLog, Equipment } from '../lib/supabase';
import { Brain, TrendingUp, CheckCircle, Clock } from 'lucide-react';

export default function AIDashboard() {
  const [logs, setLogs] = useState<(AIOptimizationLog & { equipment?: Equipment })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);

    const { data } = await supabase
      .from('ai_optimization_logs')
      .select('*, equipment(*)')
      .order('timestamp', { ascending: false })
      .limit(20);

    if (data) {
      setLogs(data as any);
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

  const totalOptimizations = logs.length;
  const appliedOptimizations = logs.filter(l => l.applied).length;
  const avgPredictedImprovement = logs.reduce((sum, l) => sum + (l.predicted_improvement_percent || 0), 0) / logs.length;
  const avgActualImprovement = logs.filter(l => l.actual_improvement_percent).reduce((sum, l) => sum + (l.actual_improvement_percent || 0), 0) / logs.filter(l => l.actual_improvement_percent).length;
  const avgConfidence = logs.reduce((sum, l) => sum + (l.model_confidence || 0), 0) / logs.length;

  const getOptimizationTypeColor = (type: string) => {
    switch (type) {
      case 'ENERGY':
        return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30';
      case 'THROUGHPUT':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
      case 'STABILITY':
        return 'bg-green-500/10 text-green-400 border-green-500/30';
      case 'MULTI_OBJECTIVE':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/30';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">AI Autonomous Optimization</h2>
        <p className="text-slate-400">Machine learning-driven parameter optimization and performance analytics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">Total Optimizations</p>
              <p className="text-3xl font-bold text-white mt-2">{totalOptimizations}</p>
              <p className="text-slate-500 text-xs mt-1">{appliedOptimizations} applied</p>
            </div>
            <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-400">
              <Brain size={24} />
            </div>
          </div>
        </div>

        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">Predicted Improvement</p>
              <p className="text-3xl font-bold text-blue-400 mt-2">
                {avgPredictedImprovement.toFixed(1)}%
              </p>
              <p className="text-slate-500 text-xs mt-1">Average forecast</p>
            </div>
            <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400">
              <TrendingUp size={24} />
            </div>
          </div>
        </div>

        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">Actual Improvement</p>
              <p className="text-3xl font-bold text-green-400 mt-2">
                {avgActualImprovement.toFixed(1)}%
              </p>
              <p className="text-slate-500 text-xs mt-1">Measured results</p>
            </div>
            <div className="p-3 rounded-lg bg-green-500/10 text-green-400">
              <CheckCircle size={24} />
            </div>
          </div>
        </div>

        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">Model Confidence</p>
              <p className="text-3xl font-bold text-emerald-400 mt-2">
                {(avgConfidence * 100).toFixed(0)}%
              </p>
              <p className="text-slate-500 text-xs mt-1">AI certainty</p>
            </div>
            <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-400">
              <TrendingUp size={24} />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
        <h3 className="text-xl font-semibold mb-4 text-white">Model Performance Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-slate-400 text-sm mb-2">Prediction Accuracy</p>
            <div className="flex items-end gap-2 mb-3">
              <span className="text-3xl font-bold text-emerald-400">
                {((avgActualImprovement / avgPredictedImprovement) * 100).toFixed(0)}%
              </span>
              <span className="text-sm text-slate-500 mb-1">accuracy rate</span>
            </div>
            <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-400"
                style={{ width: `${(avgActualImprovement / avgPredictedImprovement) * 100}%` }}
              ></div>
            </div>
          </div>

          <div>
            <p className="text-slate-400 text-sm mb-2">Success Rate</p>
            <div className="flex items-end gap-2 mb-3">
              <span className="text-3xl font-bold text-blue-400">
                {((appliedOptimizations / totalOptimizations) * 100).toFixed(0)}%
              </span>
              <span className="text-sm text-slate-500 mb-1">applied</span>
            </div>
            <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-400"
                style={{ width: `${(appliedOptimizations / totalOptimizations) * 100}%` }}
              ></div>
            </div>
          </div>

          <div>
            <p className="text-slate-400 text-sm mb-2">Average Confidence</p>
            <div className="flex items-end gap-2 mb-3">
              <span className="text-3xl font-bold text-purple-400">
                {(avgConfidence * 100).toFixed(0)}%
              </span>
              <span className="text-sm text-slate-500 mb-1">certainty</span>
            </div>
            <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-purple-400"
                style={{ width: `${avgConfidence * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
        <h3 className="text-xl font-semibold mb-4 text-white">Recent Optimization Logs</h3>
        <div className="space-y-4">
          {logs.length === 0 ? (
            <p className="text-slate-400 text-center py-8">No optimization logs available</p>
          ) : (
            logs.map((log) => (
              <div
                key={log.id}
                className="p-4 bg-slate-800 rounded-lg border border-slate-700"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3 flex-1">
                    <Brain className="text-emerald-400 flex-shrink-0" size={20} />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-medium text-white">
                          {log.equipment?.name || 'Unknown Equipment'}
                        </h4>
                        <span
                          className={`px-2 py-1 rounded text-xs font-semibold border ${getOptimizationTypeColor(
                            log.optimization_type
                          )}`}
                        >
                          {log.optimization_type.replace('_', ' ')}
                        </span>
                        {log.applied ? (
                          <span className="px-2 py-1 bg-green-500/10 text-green-400 rounded text-xs font-medium border border-green-500/30">
                            APPLIED
                          </span>
                        ) : (
                          <span className="px-2 py-1 bg-slate-700 text-slate-400 rounded text-xs font-medium border border-slate-600">
                            PENDING
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                  <div className="p-3 bg-slate-900 rounded border border-slate-700">
                    <p className="text-xs text-slate-400 mb-2 font-medium">Previous Parameters</p>
                    <div className="space-y-1">
                      {Object.entries(log.previous_parameters).map(([key, value]) => (
                        <div key={key} className="flex justify-between text-xs">
                          <span className="text-slate-400">{key.replace(/_/g, ' ')}:</span>
                          <span className="text-white font-medium">{value as any}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 bg-slate-900 rounded border border-emerald-500/30">
                    <p className="text-xs text-emerald-400 mb-2 font-medium">Optimized Parameters</p>
                    <div className="space-y-1">
                      {Object.entries(log.optimized_parameters).map(([key, value]) => (
                        <div key={key} className="flex justify-between text-xs">
                          <span className="text-slate-400">{key.replace(/_/g, ' ')}:</span>
                          <span className="text-emerald-400 font-medium">{value as any}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-3 border-t border-slate-700">
                  <div>
                    <p className="text-xs text-slate-400 mb-1">Predicted</p>
                    <p className="text-sm font-medium text-blue-400">
                      +{log.predicted_improvement_percent?.toFixed(1)}%
                    </p>
                  </div>
                  {log.actual_improvement_percent && (
                    <div>
                      <p className="text-xs text-slate-400 mb-1">Actual</p>
                      <p className="text-sm font-medium text-green-400">
                        +{log.actual_improvement_percent?.toFixed(1)}%
                      </p>
                    </div>
                  )}
                  <div>
                    <p className="text-xs text-slate-400 mb-1">Confidence</p>
                    <p className="text-sm font-medium text-white">
                      {((log.model_confidence || 0) * 100).toFixed(0)}%
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 mb-1">Timestamp</p>
                    <p className="text-sm font-medium text-white">
                      {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
        <h3 className="text-xl font-semibold mb-4 text-white">AI Optimization Impact</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
            <div className="flex items-center gap-2 mb-3">
              <div className="p-2 bg-yellow-500/10 rounded">
                <TrendingUp className="text-yellow-400" size={20} />
              </div>
              <h4 className="font-medium text-white">Energy Efficiency</h4>
            </div>
            <p className="text-2xl font-bold text-yellow-400 mb-1">
              -{logs.filter(l => l.optimization_type === 'ENERGY' && l.applied).reduce((sum, l) => sum + (l.actual_improvement_percent || 0), 0).toFixed(1)}%
            </p>
            <p className="text-xs text-slate-400">Energy consumption reduction</p>
          </div>

          <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
            <div className="flex items-center gap-2 mb-3">
              <div className="p-2 bg-blue-500/10 rounded">
                <TrendingUp className="text-blue-400" size={20} />
              </div>
              <h4 className="font-medium text-white">Throughput</h4>
            </div>
            <p className="text-2xl font-bold text-blue-400 mb-1">
              +{logs.filter(l => l.optimization_type === 'THROUGHPUT' && l.applied).reduce((sum, l) => sum + (l.actual_improvement_percent || 0), 0).toFixed(1)}%
            </p>
            <p className="text-xs text-slate-400">Production increase</p>
          </div>

          <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
            <div className="flex items-center gap-2 mb-3">
              <div className="p-2 bg-green-500/10 rounded">
                <CheckCircle className="text-green-400" size={20} />
              </div>
              <h4 className="font-medium text-white">Stability</h4>
            </div>
            <p className="text-2xl font-bold text-green-400 mb-1">
              +{logs.filter(l => l.optimization_type === 'STABILITY' && l.applied).reduce((sum, l) => sum + (l.actual_improvement_percent || 0), 0).toFixed(1)}%
            </p>
            <p className="text-xs text-slate-400">Operational stability improvement</p>
          </div>
        </div>
      </div>
    </div>
  );
}
