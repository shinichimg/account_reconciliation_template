import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

interface BalanceCardProps {
  title: string;
  amount: number;
  change: number;
  changeType: 'increase' | 'decrease';
  icon: LucideIcon;
  accountNumber: string;
}

export function BalanceCard({ title, amount, change, changeType, icon: Icon, accountNumber }: BalanceCardProps) {
  const isPositive = changeType === 'increase';
  const isNegative = amount < 0;
  
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-sm transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-gray-50 rounded-lg">
            <Icon className="w-4 h-4 text-gray-600" />
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-900">{title}</h3>
            <p className="text-xs text-gray-500">{accountNumber}</p>
          </div>
        </div>
      </div>
      
      <div className="mb-3">
        <p className={`text-2xl font-bold ${isNegative ? 'text-red-600' : 'text-gray-900'}`}>
          {formatCurrency(amount)}
        </p>
      </div>
      
      <div className="flex items-center justify-between">
        <div className={`flex items-center gap-1 text-sm ${
          isPositive ? 'text-emerald-600' : 'text-red-600'
        }`}>
          {isPositive ? (
            <TrendingUp className="w-4 h-4" />
          ) : (
            <TrendingDown className="w-4 h-4" />
          )}
          <span>{isPositive ? '+' : ''}{change}%</span>
        </div>
        <span className="text-xs text-gray-500">vs last month</span>
      </div>
    </div>
  );
}
