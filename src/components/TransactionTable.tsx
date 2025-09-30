import { useState } from 'react';
import { ChevronDown, ChevronUp, MoreHorizontal, Download, Eye } from 'lucide-react';
import { FilterState } from '../types/dashboard';
import { MOCK_TRANSACTIONS } from '../constants/mockData';
import { formatCurrency, formatDate } from '../utils/formatters';
import { filterTransactions } from '../utils/filters';

interface TransactionTableProps {
  filters: FilterState;
}

export function TransactionTable({ filters }: TransactionTableProps) {
  const [sortField, setSortField] = useState<string>('date');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredTransactions = filterTransactions(MOCK_TRANSACTIONS, filters);
  
  const sortedTransactions = [...filteredTransactions].sort((a, b) => {
    const aValue = a[sortField as keyof typeof a];
    const bValue = b[sortField as keyof typeof b];
    
    if (sortDirection === 'asc') {
      return aValue > bValue ? 1 : -1;
    }
    return aValue < bValue ? 1 : -1;
  });

  const totalPages = Math.ceil(sortedTransactions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTransactions = sortedTransactions.slice(startIndex, startIndex + itemsPerPage);

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'completed': 
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'pending': 
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'failed': 
        return 'bg-red-50 text-red-700 border-red-200';
      default: 
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const SortIcon = ({ field }: { field: string }) => {
    if (sortField !== field) return null;
    return sortDirection === 'asc' ? 
      <ChevronUp className="w-4 h-4 text-primary" /> : 
      <ChevronDown className="w-4 h-4 text-primary" />;
  };

  return (
    <div className="bg-white">
      {/* Results Info */}
      <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>{filteredTransactions.length} transactions found</span>
          <span>Page {currentPage} of {totalPages}</span>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th 
                className="text-left py-3 px-4 font-medium text-gray-700 cursor-pointer hover:text-gray-900"
                onClick={() => handleSort('date')}
              >
                <div className="flex items-center gap-1">
                  Date
                  <SortIcon field="date" />
                </div>
              </th>
              <th 
                className="text-left py-3 px-4 font-medium text-gray-700 cursor-pointer hover:text-gray-900"
                onClick={() => handleSort('description')}
              >
                <div className="flex items-center gap-1">
                  Description
                  <SortIcon field="description" />
                </div>
              </th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Account</th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Category</th>
              <th 
                className="text-right py-3 px-4 font-medium text-gray-700 cursor-pointer hover:text-gray-900"
                onClick={() => handleSort('amount')}
              >
                <div className="flex items-center justify-end gap-1">
                  Amount
                  <SortIcon field="amount" />
                </div>
              </th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Status</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {paginatedTransactions.map((transaction) => (
              <tr key={transaction.id} className="hover:bg-gray-50">
                <td className="py-3 px-4">
                  <div className="text-sm text-gray-900">
                    {formatDate(transaction.date)}
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      {transaction.description}
                    </div>
                    <div className="text-xs text-gray-500">
                      {transaction.reference}
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="text-sm text-gray-600">
                    {transaction.account}
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-700">
                    {transaction.category}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  <div className={`text-sm font-medium ${
                    transaction.type === 'credit' 
                      ? 'text-emerald-600' 
                      : 'text-gray-900'
                  }`}>
                    {transaction.type === 'credit' ? '+' : ''}
                    {formatCurrency(transaction.amount)}
                  </div>
                </td>
                <td className="py-3 px-4 text-center">
                  <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium border ${getStatusConfig(transaction.status)}`}>
                    {transaction.status}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center justify-center gap-1">
                    <button 
                      className="p-1 hover:bg-gray-100 rounded"
                      data-name="view-transaction-button"
                      data-description="View transaction details"
                    >
                      <Eye className="w-4 h-4 text-gray-500" />
                    </button>
                    <button 
                      className="p-1 hover:bg-gray-100 rounded"
                      data-name="download-transaction-button"
                      data-description="Download transaction"
                    >
                      <Download className="w-4 h-4 text-gray-500" />
                    </button>
                    <button 
                      className="p-1 hover:bg-gray-100 rounded"
                      data-name="transaction-menu-button"
                      data-description="More options"
                    >
                      <MoreHorizontal className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="px-4 py-3 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, sortedTransactions.length)} of {sortedTransactions.length} transactions
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 text-sm border border-gray-200 rounded hover:bg-white disabled:opacity-50"
                data-name="previous-page-button"
                data-description="Previous page"
              >
                Previous
              </button>
              
              <div className="flex items-center gap-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const page = i + 1;
                  return (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-2 py-1 text-sm rounded ${
                        currentPage === page
                          ? 'bg-primary text-white'
                          : 'border border-gray-200 hover:bg-white'
                      }`}
                      data-name="page-number-button"
                      data-description={`Go to page ${page}`}
                    >
                      {page}
                    </button>
                  );
                })}
              </div>
              
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1 text-sm border border-gray-200 rounded hover:bg-white disabled:opacity-50"
                data-name="next-page-button"
                data-description="Next page"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
