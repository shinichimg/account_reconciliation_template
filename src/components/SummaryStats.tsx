import { ArrowUpRight, ArrowDownRight, DollarSign, TrendingUp, BarChart3 } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

export function SummaryStats() {
  const stats = [
    {
      label: 'Total Income',
      value: 45280,
      change: 12.5,
      changeType: 'increase' as const,
      icon: ArrowUpRight,
      color: 'emerald'
    },
    {
      label: 'Total Expenses',
      value: 32150,
      change: -8.2,
      changeType: 'decrease' as const,
      icon: ArrowDownRight,
      color: 'red'
    },
    {
      label: 'Net Cash Flow',
      value: 13130,
      change: 24.7,
      changeType: 'increase' as const,
      icon: TrendingUp,
      color: 'blue'
    },
    {
      label: 'Average Transaction',
      value: 285,
      change: 5.3,
      changeType: 'increase' as const,
      icon: DollarSign,
      color: 'purple'
    }
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-gray-600" />
          <h3 className="font-semibold text-gray-900">Financial Summary</h3>
        </div>
      </div>
      
      <div className="p-4">
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, index) => (
            <div key={index} className="p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="p-1.5 bg-white rounded">
                  <stat.icon className="w-4 h-4 text-gray-600" />
                </div>
                <div className={`text-xs font-medium px-2 py-1 rounded ${
                  stat.changeType === 'increase' 
                    ? 'bg-emerald-100 text-emerald-700' 
                    : 'bg-red-100 text-red-700'
                }`}>
                  {stat.changeType === 'increase' ? '+' : ''}{stat.change}%
                </div>
              </div>
              
              <div>
                <p className="text-xs text-gray-600 mb-1">{stat.label}</p>
                <p className="text-lg font-bold text-gray-900">
                  {formatCurrency(stat.value)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
