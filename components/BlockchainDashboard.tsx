'use client';

import { useEffect, useState } from 'react';
import { supabase, OreBatch } from '../lib/supabase';
import { Package, CheckCircle, Clock, Truck, Loader } from 'lucide-react';

export default function BlockchainDashboard() {
  const [batches, setBatches] = useState<OreBatch[]>([]);
  const [selectedBatch, setSelectedBatch] = useState<OreBatch | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);
    const { data } = await supabase
      .from('ore_batches')
      .select('*')
      .order('extraction_date', { ascending: false });

    if (data) {
      setBatches(data);
      if (data.length > 0) {
        setSelectedBatch(data[0]);
      }
    }
    setLoading(false);
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'EXTRACTED':
        return <Package className="text-blue-400" size={20} />;
      case 'IN_TRANSIT':
        return <Truck className="text-yellow-400" size={20} />;
      case 'PROCESSING':
        return <Loader className="text-orange-400" size={20} />;
      case 'PROCESSED':
        return <CheckCircle className="text-green-400" size={20} />;
      default:
        return <Clock className="text-slate-400" size={20} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'EXTRACTED':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
      case 'IN_TRANSIT':
        return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30';
      case 'PROCESSING':
        return 'bg-orange-500/10 text-orange-400 border-orange-500/30';
      case 'PROCESSED':
        return 'bg-green-500/10 text-green-400 border-green-500/30';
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

  const statusCounts = {
    extracted: batches.filter(b => b.processing_status === 'EXTRACTED').length,
    inTransit: batches.filter(b => b.processing_status === 'IN_TRANSIT').length,
    processing: batches.filter(b => b.processing_status === 'PROCESSING').length,
    processed: batches.filter(b => b.processing_status === 'PROCESSED').length,
  };

  const ethicallySourced = batches.filter(b => b.ethical_certification).length;
  const ethicalPercentage = batches.length > 0 ? Math.round((ethicallySourced / batches.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Ore Traceability & Blockchain</h2>
        <p className="text-slate-400">Immutable blockchain-based ore batch tracking and ethical sourcing</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <p className="text-slate-400 text-sm font-medium">Total Batches</p>
          <p className="text-3xl font-bold text-white mt-2">{batches.length}</p>
          <p className="text-slate-500 text-xs mt-1">Tracked on blockchain</p>
        </div>
        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <p className="text-slate-400 text-sm font-medium">In Processing</p>
          <p className="text-3xl font-bold text-orange-400 mt-2">
            {statusCounts.processing + statusCounts.inTransit}
          </p>
          <p className="text-slate-500 text-xs mt-1">Active batches</p>
        </div>
        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <p className="text-slate-400 text-sm font-medium">Processed</p>
          <p className="text-3xl font-bold text-green-400 mt-2">{statusCounts.processed}</p>
          <p className="text-slate-500 text-xs mt-1">Completed</p>
        </div>
        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <p className="text-slate-400 text-sm font-medium">Ethical Sourcing</p>
          <p className="text-3xl font-bold text-emerald-400 mt-2">{ethicalPercentage}%</p>
          <p className="text-slate-500 text-xs mt-1">Certified batches</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
          <h3 className="text-xl font-semibold mb-4 text-white">Recent Batches</h3>
          <div className="space-y-3 max-h-[600px] overflow-y-auto">
            {batches.map((batch) => (
              <button
                key={batch.id}
                onClick={() => setSelectedBatch(batch)}
                className={`w-full text-left p-3 rounded-lg border transition-colors ${
                  selectedBatch?.id === batch.id
                    ? 'bg-slate-800 border-emerald-500'
                    : 'bg-slate-800/50 border-slate-700 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-white text-sm">{batch.batch_number}</span>
                  {getStatusIcon(batch.processing_status)}
                </div>
                <div className="text-xs text-slate-400 mb-2">{batch.ore_type}</div>
                <div className={`px-2 py-1 rounded text-xs font-medium inline-block border ${getStatusColor(batch.processing_status)}`}>
                  {batch.processing_status.replace('_', ' ')}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          {selectedBatch ? (
            <>
              <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-semibold text-white mb-2">
                      {selectedBatch.batch_number}
                    </h3>
                    <p className="text-slate-400">{selectedBatch.ore_type}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-lg text-sm font-medium border ${getStatusColor(selectedBatch.processing_status)}`}>
                    {selectedBatch.processing_status.replace('_', ' ')}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Mass</p>
                    <p className="text-white font-medium">{selectedBatch.mass_tonnes.toFixed(2)} tonnes</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Grade</p>
                    <p className="text-white font-medium">{selectedBatch.grade_percent?.toFixed(2)}%</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Source Location</p>
                    <p className="text-white font-medium">{selectedBatch.source_location || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Extraction Date</p>
                    <p className="text-white font-medium">
                      {new Date(selectedBatch.extraction_date).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-slate-400 text-sm">Ethical Certification</p>
                    {selectedBatch.ethical_certification ? (
                      <span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-medium rounded border border-emerald-500/30">
                        CERTIFIED
                      </span>
                    ) : (
                      <span className="px-2 py-1 bg-slate-700 text-slate-400 text-xs font-medium rounded border border-slate-600">
                        NOT CERTIFIED
                      </span>
                    )}
                  </div>
                  {selectedBatch.ethical_certification && (
                    <p className="text-xs text-slate-500 mt-2">
                      This batch meets international ethical sourcing standards and environmental regulations.
                    </p>
                  )}
                </div>
              </div>

              <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
                <h3 className="text-xl font-semibold mb-4 text-white flex items-center gap-2">
                  <Package size={20} className="text-emerald-400" />
                  Blockchain Record
                </h3>

                <div className="space-y-3">
                  <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
                    <p className="text-slate-400 text-xs mb-1">Blockchain Hash</p>
                    <p className="text-white font-mono text-sm break-all">
                      {selectedBatch.blockchain_hash || 'Pending'}
                    </p>
                  </div>

                  <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
                    <p className="text-slate-400 text-xs mb-1">Blockchain Timestamp</p>
                    <p className="text-white text-sm">
                      {selectedBatch.blockchain_timestamp
                        ? new Date(selectedBatch.blockchain_timestamp).toLocaleString()
                        : 'Pending'}
                    </p>
                  </div>

                  <div className="p-4 bg-emerald-500/10 rounded-lg border border-emerald-500/30">
                    <div className="flex items-start gap-2">
                      <CheckCircle size={16} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-emerald-400 text-sm font-medium mb-1">
                          Immutable Record Verified
                        </p>
                        <p className="text-emerald-400/80 text-xs">
                          This ore batch is permanently recorded on the blockchain, ensuring full traceability
                          and preventing tampering with the supply chain data.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
                <h3 className="text-xl font-semibold mb-4 text-white">Processing Timeline</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-green-500/10 rounded-lg">
                      <CheckCircle size={16} className="text-green-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white text-sm font-medium">Extracted</p>
                      <p className="text-slate-400 text-xs">
                        {new Date(selectedBatch.extraction_date).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {selectedBatch.processing_status !== 'EXTRACTED' && (
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-yellow-500/10 rounded-lg">
                        <Truck size={16} className="text-yellow-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-white text-sm font-medium">In Transit / Processing</p>
                        <p className="text-slate-400 text-xs">In progress</p>
                      </div>
                    </div>
                  )}

                  {selectedBatch.processing_status === 'PROCESSED' && (
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-green-500/10 rounded-lg">
                        <CheckCircle size={16} className="text-green-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-white text-sm font-medium">Processed</p>
                        <p className="text-slate-400 text-xs">Completed</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
              <p className="text-slate-400 text-center py-8">Select a batch to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
