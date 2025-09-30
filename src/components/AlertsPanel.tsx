import { AlertTriangle, CheckCircle, Clock, X, Bell } from 'lucide-react';
import { MOCK_ALERTS } from '../constants/mockData';

export function AlertsPanel() {
  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'warning': return AlertTriangle;
      case 'success': return CheckCircle;
      case 'info': return Clock;
      default: return AlertTriangle;
    }
  };

  const getAlertStyles = (type: string) => {
    switch (type) {
      case 'warning': 
        return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'success': 
        return 'text-emerald-600 bg-emerald-50 border-emerald-200';
      case 'info': 
        return 'text-blue-600 bg-blue-50 border-blue-200';
      default: 
        return 'text-red-600 bg-red-50 border-red-200';
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-gray-600" />
            <h3 className="font-semibold text-gray-900">Alerts</h3>
          </div>
          <span className="text-xs text-gray-500">{MOCK_ALERTS.length} active</span>
        </div>
      </div>
      
      <div className="p-4">
        <div className="space-y-3">
          {MOCK_ALERTS.slice(0, 4).map((alert) => {
            const IconComponent = getAlertIcon(alert.type);
            const styles = getAlertStyles(alert.type);
            
            return (
              <div 
                key={alert.id} 
                className={`p-3 rounded-lg border ${styles}`}
              >
                <div className="flex items-start gap-3">
                  <IconComponent className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-gray-900 mb-1">
                      {alert.title}
                    </h4>
                    <p className="text-xs text-gray-600 mb-2">
                      {alert.message}
                    </p>
                    <span className="text-xs text-gray-500">
                      {alert.timestamp}
                    </span>
                  </div>
                  <button 
                    className="p-1 hover:bg-white/50 rounded transition-colors"
                    data-name="dismiss-alert-button"
                    data-description="Dismiss this alert"
                  >
                    <X className="w-3 h-3 text-gray-400" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        
        <button 
          className="w-full mt-3 py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
          data-name="view-all-alerts-button"
          data-description="View all alerts"
        >
          View All
        </button>
      </div>
    </div>
  );
}
