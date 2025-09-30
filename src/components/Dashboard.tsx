import { useState } from 'react';
import { DashboardHeader } from './DashboardHeader';
import { BalanceCards } from './BalanceCards';
import { AlertsPanel } from './AlertsPanel';
import { TransactionFilters } from './TransactionFilters';
import { TransactionTable } from './TransactionTable';
import { ReconciliationStatus } from './ReconciliationStatus';
import { SummaryStats } from './SummaryStats';
import { FilterState } from '../types/dashboard';

export default function Dashboard() {
  const [filters, setFilters] = useState<FilterState>({
    dateRange: 'last30',
    accountType: 'all',
    status: 'all',
    searchTerm: ''
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <DashboardHeader />
        
        {/* Main Content Grid */}
        <div className="space-y-6">
          {/* Top Row - Balance Cards (Full Width) */}
          <div className="w-full">
            <BalanceCards />
          </div>

          {/* Middle Row - Stats with Reconciliation and Alerts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Left Column - Summary Stats + Reconciliation */}
            <div className="lg:col-span-2 space-y-4">
              <SummaryStats />
              <ReconciliationStatus />
            </div>
            
            {/* Right Column - Alerts */}
            <div className="lg:col-span-1">
              <AlertsPanel />
            </div>
          </div>

          {/* Bottom Row - Transactions */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <h2 className="text-lg font-semibold text-gray-900">Transactions</h2>
              </div>
              <TransactionFilters filters={filters} onFiltersChange={setFilters} />
            </div>
            <TransactionTable filters={filters} />
          </div>
        </div>
      </div>
    </div>
  );
}
