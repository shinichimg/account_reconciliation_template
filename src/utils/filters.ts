import { Transaction, FilterState } from '../types/dashboard';

export function filterTransactions(transactions: Transaction[], filters: FilterState): Transaction[] {
  return transactions.filter(transaction => {
    // Search term filter
    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      const matchesSearch = 
        transaction.description.toLowerCase().includes(searchLower) ||
        transaction.reference.toLowerCase().includes(searchLower) ||
        transaction.category.toLowerCase().includes(searchLower) ||
        Math.abs(transaction.amount).toString().includes(searchLower);
      
      if (!matchesSearch) return false;
    }

    // Account type filter
    if (filters.accountType !== 'all') {
      const accountTypeMap: { [key: string]: string[] } = {
        checking: ['Main Checking'],
        savings: ['Business Savings'],
        credit: ['Credit Card'],
        investment: ['Investment Portfolio']
      };
      
      const allowedAccounts = accountTypeMap[filters.accountType] || [];
      if (!allowedAccounts.includes(transaction.account)) return false;
    }

    // Status filter
    if (filters.status !== 'all' && transaction.status !== filters.status) {
      return false;
    }

    // Date range filter
    const transactionDate = new Date(transaction.date);
    const now = new Date();
    
    switch (filters.dateRange) {
      case 'last7':
        const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        return transactionDate >= sevenDaysAgo;
      case 'last30':
        const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        return transactionDate >= thirtyDaysAgo;
      case 'last90':
        const ninetyDaysAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
        return transactionDate >= ninetyDaysAgo;
      case 'thisYear':
        return transactionDate.getFullYear() === now.getFullYear();
      default:
        return true;
    }
  });
}
