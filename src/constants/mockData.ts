import { Transaction, Balance, Alert } from '../types/dashboard';

export const MOCK_BALANCES: Balance[] = [
  {
    id: '1',
    name: 'Main Checking',
    balance: 24580.50,
    change: 5.2,
    changeType: 'increase',
    type: 'checking',
    accountNumber: '****1234'
  },
  {
    id: '2',
    name: 'Business Savings',
    balance: 156780.25,
    change: 12.8,
    changeType: 'increase',
    type: 'savings',
    accountNumber: '****5678'
  },
  {
    id: '3',
    name: 'Credit Card',
    balance: -3240.75,
    change: -8.5,
    changeType: 'decrease',
    type: 'credit',
    accountNumber: '****9012'
  },
  {
    id: '4',
    name: 'Investment Portfolio',
    balance: 89450.00,
    change: 15.3,
    changeType: 'increase',
    type: 'investment',
    accountNumber: '****3456'
  }
];

export const MOCK_ALERTS: Alert[] = [
  {
    id: '1',
    type: 'warning',
    title: 'Low Balance Alert',
    message: 'Your checking account balance is below $1,000',
    timestamp: '2 hours ago'
  },
  {
    id: '2',
    type: 'success',
    title: 'Payment Received',
    message: 'Direct deposit of $3,500 has been processed',
    timestamp: '1 day ago'
  },
  {
    id: '3',
    type: 'info',
    title: 'Reconciliation Complete',
    message: 'Monthly reconciliation for savings account completed',
    timestamp: '2 days ago'
  },
  {
    id: '4',
    type: 'error',
    title: 'Transaction Failed',
    message: 'Payment to vendor ABC Corp was declined',
    timestamp: '3 days ago'
  }
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    date: '2024-01-15',
    description: 'Direct Deposit - Salary',
    reference: 'DD-2024-001',
    account: 'Main Checking',
    category: 'Income',
    amount: 5500.00,
    type: 'credit',
    status: 'completed'
  },
  {
    id: '2',
    date: '2024-01-14',
    description: 'Grocery Store Purchase',
    reference: 'POS-2024-045',
    account: 'Main Checking',
    category: 'Food & Dining',
    amount: -125.50,
    type: 'debit',
    status: 'completed'
  },
  {
    id: '3',
    date: '2024-01-14',
    description: 'Electric Bill Payment',
    reference: 'BILL-2024-012',
    account: 'Main Checking',
    category: 'Utilities',
    amount: -89.75,
    type: 'debit',
    status: 'completed'
  },
  {
    id: '4',
    date: '2024-01-13',
    description: 'Investment Transfer',
    reference: 'INV-2024-003',
    account: 'Investment Portfolio',
    category: 'Investment',
    amount: 2000.00,
    type: 'credit',
    status: 'pending'
  },
  {
    id: '5',
    date: '2024-01-13',
    description: 'Gas Station Purchase',
    reference: 'POS-2024-044',
    account: 'Credit Card',
    category: 'Transportation',
    amount: -45.20,
    type: 'debit',
    status: 'completed'
  },
  {
    id: '6',
    date: '2024-01-12',
    description: 'Online Shopping',
    reference: 'WEB-2024-078',
    account: 'Credit Card',
    category: 'Shopping',
    amount: -299.99,
    type: 'debit',
    status: 'completed'
  },
  {
    id: '7',
    date: '2024-01-12',
    description: 'Rent Payment',
    reference: 'RENT-2024-001',
    account: 'Main Checking',
    category: 'Housing',
    amount: -1850.00,
    type: 'debit',
    status: 'completed'
  },
  {
    id: '8',
    date: '2024-01-11',
    description: 'Freelance Payment',
    reference: 'FREE-2024-005',
    account: 'Business Savings',
    category: 'Income',
    amount: 1200.00,
    type: 'credit',
    status: 'completed'
  },
  {
    id: '9',
    date: '2024-01-11',
    description: 'Coffee Shop',
    reference: 'POS-2024-043',
    account: 'Main Checking',
    category: 'Food & Dining',
    amount: -8.50,
    type: 'debit',
    status: 'completed'
  },
  {
    id: '10',
    date: '2024-01-10',
    description: 'ATM Withdrawal',
    reference: 'ATM-2024-025',
    account: 'Main Checking',
    category: 'Cash',
    amount: -100.00,
    type: 'debit',
    status: 'completed'
  },
  {
    id: '11',
    date: '2024-01-10',
    description: 'Insurance Premium',
    reference: 'INS-2024-001',
    account: 'Main Checking',
    category: 'Insurance',
    amount: -245.00,
    type: 'debit',
    status: 'failed'
  },
  {
    id: '12',
    date: '2024-01-09',
    description: 'Restaurant Dinner',
    reference: 'POS-2024-042',
    account: 'Credit Card',
    category: 'Food & Dining',
    amount: -78.25,
    type: 'debit',
    status: 'completed'
  }
];
