'use client';

import { useEffect, useState } from 'react';
import { supabase, PredictiveMaintenance, Equipment } from '../lib/supabase';
import { AlertTriangle, Clock, CheckCircle, XCircle } from 'lucide-react';

export default function MaintenanceDashboard() {
  const [predictions, setPredictions] = useState<(PredictiveMaintenance & { equipment?: Equipment })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);

    const { data: predictionData } = await supabase
      .from('predictive_maintenance')
      .select('*, equipment(*)')
      .order('probability', { ascending: false });

    if (predictionData) {
      setPredictions(predictionData as any);
    }

    setLoading(false);
  }

  async function acknowledgePrediction(id: string) {
    await supabase
      .from('predictive_maintenance')
      .update({ status: 'ACKNOWLEDGED' })
      .eq('id', id);

    fetchData();
  }

  async function resolvePrediction(id: string) {
    await supabase
      .from('predictive_maintenance')
      .update({
        status: 'RESOLVED',
        resolved_at: new Date().toISOString(),
      })
      .eq('id', id);

    fetchData();
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'CRITICAL':
        return 'bg-red-500/10 text-red-400 border-red-500/30';
      case 'HIGH':
        return 'bg-orange-500/10 text-orange-400 border-orange-500/30';
      case 'MEDIUM':
        return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30';
      case 'LOW':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'RESOLVED':
        return <CheckCircle className="text-green-400" size={20} />;
      case 'ACKNOWLEDGED':
        return <Clock className="text-yellow-400" size={20} />;
      case 'OPEN':
        return <AlertTriangle className="text-red-400" size={20} />;
      default:
        return <XCircle className="text-slate-400" size={20} />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-400"></div>
      </div>
    );
  }

  const openPredictions = predictions.filter(p => p.status === 'OPEN');
  const acknowledgedPredictions = predictions.filter(p => p.status === 'ACKNOWLEDGED');
  const resolvedPredictions = predictions.filter(p => p.status === 'RESOLVED');
  const criticalPredictions = predictions.filter(p => p.severity === 'CRITICAL' && p.status !== 'RESOLVED');

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Predictive Maintenance</h2>
        <p className="text-slate-400">AI-driven equipment failure prediction and prevention</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <p className="text-slate-400 text-sm font-medium">Open Predictions</p>
          <p className="text-3xl font-bold text-red-400 mt-2">{openPredictions.length}</p>
          <p className="text-slate-500 text-xs mt-1">Requiring attention</p>
        </div>
        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <p className="text-slate-400 text-sm font-medium">Acknowledged</p>
          <p className="text-3xl font-bold text-yellow-400 mt-2">{acknowledgedPredictions.length}</p>
          <p className="text-slate-500 text-xs mt-1">In progress</p>
        </div>
        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <p className="text-slate-400 text-sm font-medium">Resolved</p>
          <p className="text-3xl font-bold text-green-400 mt-2">{resolvedPredictions.length}</p>
          <p className="text-slate-500 text-xs mt-1">Completed</p>
        </div>
        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <p className="text-slate-400 text-sm font-medium">Critical Alerts</p>
          <p className="text-3xl font-bold text-red-400 mt-2">{criticalPredictions.length}</p>
          <p className="text-slate-500 text-xs mt-1">Immediate action</p>
        </div>
      </div>

      <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
        <h3 className="text-xl font-semibold mb-4 text-white">Maintenance Predictions</h3>
        <div className="space-y-4">
          {predictions.length === 0 ? (
            <p className="text-slate-400 text-center py-8">No predictions available</p>
          ) : (
            predictions.map((prediction) => (
              <div
                key={prediction.id}
                className="p-4 bg-slate-800 rounded-lg border border-slate-700"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3 flex-1">
                    {getStatusIcon(prediction.status)}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-medium text-white">
                          {prediction.equipment?.name || 'Unknown Equipment'}
                        </h4>
                        <span
                          className={`px-2 py-1 rounded text-xs font-semibold border ${getSeverityColor(
                            prediction.severity
                          )}`}
                        >
                          {prediction.severity}
                        </span>
                      </div>
                      <p className="text-sm text-slate-300 mb-2">
                        <span className="font-medium">Failure Type:</span>{' '}
                        {prediction.failure_type.replace(/_/g, ' ')}
                      </p>
                      <p className="text-sm text-slate-300 mb-2">
                        <span className="font-medium">Probability:</span>{' '}
                        <span className="text-orange-400">
                          {Math.round(prediction.probability * 100)}%
                        </span>
                      </p>
                      {prediction.predicted_failure_date && (
                        <p className="text-sm text-slate-300 mb-2">
                          <span className="font-medium">Predicted Failure:</span>{' '}
                          {new Date(prediction.predicted_failure_date).toLocaleDateString()}
                        </p>
                      )}
                      {prediction.recommended_action && (
                        <div className="mt-3 p-3 bg-slate-900 rounded border border-slate-700">
                          <p className="text-xs text-slate-400 mb-1 font-medium">
                            Recommended Action:
                          </p>
                          <p className="text-sm text-slate-300">{prediction.recommended_action}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-700">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        prediction.status === 'RESOLVED'
                          ? 'bg-green-500/10 text-green-400'
                          : prediction.status === 'ACKNOWLEDGED'
                          ? 'bg-yellow-500/10 text-yellow-400'
                          : 'bg-red-500/10 text-red-400'
                      }`}
                    >
                      {prediction.status}
                    </span>
                    <span className="text-xs text-slate-500">
                      {new Date(prediction.timestamp).toLocaleString()}
                    </span>
                  </div>

                  {prediction.status === 'OPEN' && (
                    <button
                      onClick={() => acknowledgePrediction(prediction.id)}
                      className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium rounded-lg transition-colors"
                    >
                      Acknowledge
                    </button>
                  )}
                  {prediction.status === 'ACKNOWLEDGED' && (
                    <button
                      onClick={() => resolvePrediction(prediction.id)}
                      className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors"
                    >
                      Mark Resolved
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
        <h3 className="text-xl font-semibold mb-4 text-white">AI Model Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-slate-400 text-sm mb-2">Prediction Accuracy</p>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold text-emerald-400">87%</span>
              <span className="text-sm text-slate-500 mb-1">average</span>
            </div>
            <div className="mt-3 h-2 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-400" style={{ width: '87%' }}></div>
            </div>
          </div>
          <div>
            <p className="text-slate-400 text-sm mb-2">Early Detection Rate</p>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold text-blue-400">92%</span>
              <span className="text-sm text-slate-500 mb-1">detection</span>
            </div>
            <div className="mt-3 h-2 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-blue-400" style={{ width: '92%' }}></div>
            </div>
          </div>
          <div>
            <p className="text-slate-400 text-sm mb-2">Downtime Reduction</p>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold text-green-400">25%</span>
              <span className="text-sm text-slate-500 mb-1">improvement</span>
            </div>
            <div className="mt-3 h-2 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-green-400" style={{ width: '75%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
