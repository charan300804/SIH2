'use client';

import { ReactNode, useState } from 'react';
import {
  Activity,
  Zap,
  Leaf,
  AlertTriangle,
  Package,
  Brain,
  Menu,
  X,
} from 'lucide-react';

type LayoutProps = {
  children: ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
};

export default function Layout({ children, activeTab, onTabChange }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'energy', label: 'Energy Optimization', icon: Zap },
    { id: 'equipment', label: 'Equipment Health', icon: Activity },
    { id: 'sustainability', label: 'Sustainability', icon: Leaf },
    { id: 'maintenance', label: 'Predictive Maintenance', icon: AlertTriangle },
    { id: 'blockchain', label: 'Ore Traceability', icon: Package },
    { id: 'ai-optimization', label: 'AI Optimization', icon: Brain },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <nav className="bg-slate-900 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-xl font-bold text-emerald-400">
                  ComminuTech AI Platform
                </h1>
              </div>
            </div>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800"
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      <div className="flex">
        <aside
          className={`${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-50 w-64 bg-slate-900 border-r border-slate-800 transition-transform duration-300 ease-in-out overflow-y-auto`}
        >
          <nav className="mt-5 px-2 space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    onTabChange(tab.id);
                    setSidebarOpen(false);
                  }}
                  className={`${
                    activeTab === tab.id
                      ? 'bg-slate-800 text-emerald-400'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  } group flex items-center px-2 py-2 text-sm font-medium rounded-md w-full transition-colors`}
                >
                  <Icon
                    className={`${
                      activeTab === tab.id ? 'text-emerald-400' : 'text-slate-400'
                    } mr-3 flex-shrink-0 h-5 w-5`}
                  />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </aside>

        {sidebarOpen && (
          <div
            className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <main className="flex-1 min-h-screen">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
