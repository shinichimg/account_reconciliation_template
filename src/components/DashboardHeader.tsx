import { Bell, Settings, User } from 'lucide-react';

export function DashboardHeader() {
  return (
    <div className="flex items-center justify-between mb-8">
      <div>
        <h1 className="text-3xl font-bold text-text">Financial Dashboard</h1>
        <p className="text-textSecondary mt-1">Monitor your accounts and transactions</p>
      </div>
      
      <div className="flex items-center gap-4">
        <button 
          className="p-2 rounded-lg border border-border hover:bg-accent transition-colors"
          data-name="notifications-button"
          data-description="View notifications and alerts"
        >
          <Bell className="w-5 h-5 text-text" />
        </button>
        <button 
          className="p-2 rounded-lg border border-border hover:bg-accent transition-colors"
          data-name="settings-button"
          data-description="Open dashboard settings"
        >
          <Settings className="w-5 h-5 text-text" />
        </button>
        <button 
          className="p-2 rounded-lg border border-border hover:bg-accent transition-colors"
          data-name="profile-button"
          data-description="View user profile"
        >
          <User className="w-5 h-5 text-text" />
        </button>
      </div>
    </div>
  );
}
