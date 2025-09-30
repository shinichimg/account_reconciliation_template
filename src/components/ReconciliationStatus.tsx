import { CheckCircle, Clock, AlertCircle, RefreshCw, Shield } from 'lucide-react';

export function ReconciliationStatus() {
  const accounts = [
    { name: 'Main Checking', status: 'reconciled', lastSync: '2 hours ago', accuracy: '99.9%' },
    { name: 'Business Savings', status: 'pending', lastSync: '1 day ago', accuracy: '98.5%' },
    { name: 'Credit Card', status: 'reconciled', lastSync: '30 minutes ago', accuracy: '100%' },
    { name: 'Investment Account', status: 'error', lastSync: '3 days ago', accuracy: '95.2%' }
  ];

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'reconciled': 
        return {
          icon: CheckCircle,
          color: 'text-emerald-600',
          bg: 'bg-emerald-50',
          border: 'border-emerald-200'
        };
      case 'pending': 
        return {
          icon: Clock,
          color: 'text-amber-600',
          bg: 'bg-amber-50',
          border: 'border-amber-200'
        };
      case 'error': 
        return {
          icon: AlertCircle,
          color: 'text-red-600',
          bg: 'bg-red-50',
          border: 'border-red-200'
        };
      default: 
        return {
          icon: Clock,
          color: 'text-gray-600',
          bg: 'bg-gray-50',
          border: 'border-gray-200'
        };
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-gray-600" />
            <h3 className="font-semibold text-gray-900">Reconciliation</h3>
          </div>
          <button 
            className="p-1 hover:bg-gray-50 rounded transition-colors"
            data-name="refresh-reconciliation-button"
            data-description="Refresh reconciliation status"
          >
            <RefreshCw className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      </div>
      
      <div className="p-4">
        <div className="space-y-3">
          {accounts.map((account, index) => {
            const config = getStatusConfig(account.status);
            const StatusIcon = config.icon;
            
            return (
              <div key={index} className={`p-3 rounded-lg border ${config.bg} ${config.border}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <StatusIcon className={`w-4 h-4 ${config.color}`} />
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">
                        {account.name}
                      </h4>
                      <div className="text-xs text-gray-600">
                        {account.lastSync} • {account.accuracy}
                      </div>
                    </div>
                  </div>
                  <span className={`text-xs font-medium px-2 py-1 rounded ${config.bg} ${config.color} border ${config.border}`}>
                    {account.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
