export interface FilterState {
  dateRange: string;
  accountType: string;
  status: string;
  searchTerm: string;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  reference: string;
  account: string;
  category: string;
  amount: number;
  type: 'debit' | 'credit';
  status: 'completed' | 'pending' | 'failed';
}

export interface Balance {
  id: string;
  name: string;
  balance: number;
  change: number;
  changeType: 'increase' | 'decrease';
  type: string;
  accountNumber: string;
}

export interface Alert {
  id: string;
  type: 'warning' | 'success' | 'info' | 'error';
  title: string;
  message: string;
  timestamp: string;
}
