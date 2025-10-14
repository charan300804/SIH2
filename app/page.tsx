'use client';

import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import OverviewDashboard from '../components/OverviewDashboard';
import EnergyDashboard from '../components/EnergyDashboard';
import EquipmentDashboard from '../components/EquipmentDashboard';
import SustainabilityDashboard from '../components/SustainabilityDashboard';
import MaintenanceDashboard from '../components/MaintenanceDashboard';
import BlockchainDashboard from '../components/BlockchainDashboard';
import AIDashboard from '../components/AIDashboard';
import { generateSyntheticData } from '../lib/data-generator';
import { supabase } from '../lib/supabase';

export default function Home() {
  const [activeTab, setActiveTab] = useState('overview');
  const [dataGenerated, setDataGenerated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAndGenerateData();
  }, []);

  async function checkAndGenerateData() {
    const { count } = await supabase
      .from('sites')
      .select('*', { count: 'exact', head: true });

    if (count === 0) {
      try {
        await generateSyntheticData();
        setDataGenerated(true);
      } catch (error) {
        console.error('Error generating data:', error);
      }
    }
    setLoading(false);
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewDashboard />;
      case 'energy':
        return <EnergyDashboard />;
      case 'equipment':
        return <EquipmentDashboard />;
      case 'sustainability':
        return <SustainabilityDashboard />;
      case 'maintenance':
        return <MaintenanceDashboard />;
      case 'blockchain':
        return <BlockchainDashboard />;
      case 'ai-optimization':
        return <AIDashboard />;
      default:
        return <OverviewDashboard />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-emerald-400 mx-auto mb-4"></div>
          <p className="text-white text-lg">Initializing ComminuTech AI Platform...</p>
          <p className="text-slate-400 text-sm mt-2">Loading mining operations data</p>
        </div>
      </div>
    );
  }

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {dataGenerated && (
        <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
          <p className="text-emerald-400 text-sm">
            Sample data has been generated for demonstration purposes. Explore the different tabs to see real-time
            analytics, AI predictions, and blockchain traceability.
          </p>
        </div>
      )}
      {renderContent()}
    </Layout>
  );
}
