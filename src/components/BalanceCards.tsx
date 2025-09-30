import { TrendingUp, TrendingDown, DollarSign, CreditCard, PiggyBank, Wallet } from 'lucide-react';
import { BalanceCard } from './BalanceCard';
import { MOCK_BALANCES } from '../constants/mockData';

export function BalanceCards() {
  const iconMap = {
    checking: Wallet,
    savings: PiggyBank,
    credit: CreditCard,
    investment: TrendingUp
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {MOCK_BALANCES.map((balance) => {
        const IconComponent = iconMap[balance.type as keyof typeof iconMap] || DollarSign;
        
        return (
          <BalanceCard
            key={balance.id}
            title={balance.name}
            amount={balance.balance}
            change={balance.change}
            changeType={balance.changeType}
            icon={IconComponent}
            accountNumber={balance.accountNumber}
          />
        );
      })}
    </div>
  );
}
