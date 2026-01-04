'use client';

import { useState } from 'react';
import Pagination from './Pagination';
import { SaleFormData } from './NewSaleModal';

export interface SaleRecord extends SaleFormData {
  id: number;
  saleDate: string;
}

interface SalesTableProps {
  sales: SaleRecord[];
  onAddSale?: () => void;
}

const ITEMS_PER_PAGE = 5;

export default function SalesTable({ sales, onAddSale }: SalesTableProps) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(sales.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentSales = sales.slice(startIndex, endIndex);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Open':
        return 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200';
      case 'Lost':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'Sold':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Stalled':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Open':
        return '€';
      case 'Lost':
        return 'close';
      case 'Sold':
        return 'check';
      case 'Stalled':
        return 'filter_list';
      default:
        return '';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-border-light flex flex-col">
      <div className="px-6 pt-6 pb-2 border-b border-gray-100 flex space-x-4 overflow-x-auto">
        <div className="sub-tab sub-tab-inactive">Activities</div>
        <div className="sub-tab sub-tab-inactive">Contacts</div>
        <div className="sub-tab sub-tab-inactive">Projects</div>
        <div className="sub-tab sub-tab-active">Sales</div>
        <div className="sub-tab sub-tab-inactive">Requests</div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-100">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 w-10">
                <button className="bg-teal-600 text-white rounded w-5 h-5 flex items-center justify-center shadow-sm">
                  <span className="material-icons-outlined text-xs">remove</span>
                </button>
              </th>
              <th className="table-th">Status</th>
              <th className="table-th">Sale date</th>
              <th className="table-th text-right">Amount</th>
              <th className="table-th">Stage</th>
              <th className="table-th">Next activity</th>
              <th className="table-th">Sale name</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white">
            {currentSales.map((sale) => (
              <tr key={sale.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                <td className="px-4 py-3">
                  <input 
                    className="rounded text-teal-600 border-gray-300 dark:border-gray-600 dark:bg-gray-700" 
                    type="checkbox"
                    title={`Select sale ${sale.saleName}`}
                    aria-label={`Select sale ${sale.saleName}`}
                  />
                </td>
                <td className="table-td">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getStatusColor(sale.status)}`}>
                    {getStatusIcon(sale.status) && (
                      <span className="material-icons-outlined text-[10px] mr-1">{getStatusIcon(sale.status)}</span>
                    )}
                    {sale.status}
                  </span>
                </td>
                <td className="table-td">{sale.saleDate}</td>
                <td className="table-td text-right font-medium">€{parseFloat(sale.amount).toLocaleString('de-DE', { minimumFractionDigits: 2 })}</td>
                <td className="table-td">{sale.stage}</td>
                <td className="table-td">{sale.nextActivityDate}</td>
                <td className="table-td text-gray-900 dark:text-white font-medium">{sale.saleName}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between">
        <div className="flex space-x-6 text-sm">
          <button
            onClick={onAddSale}
            className="flex items-center space-x-1 text-orange-600 hover:text-orange-700 font-medium"
          >
            <span className="material-icons-outlined text-sm">add_circle_outline</span>
            <span>Add</span>
          </button>
          <button className="flex items-center space-x-1 text-orange-600 hover:text-orange-700 font-medium">
            <span className="material-icons-outlined text-sm">delete_outline</span>
            <span>Delete</span>
          </button>
          <button className="flex items-center space-x-1 text-orange-600 hover:text-orange-700 font-medium">
            <span className="material-icons-outlined text-sm">filter_alt</span>
            <span>Filter</span>
          </button>
          <button className="flex items-center space-x-1 text-orange-600 hover:text-orange-700 font-medium">
            <span className="material-icons-outlined text-sm">download</span>
            <span>Export</span>
          </button>
        </div>
        <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
          <span className="material-icons-outlined">refresh</span>
        </button>
      </div>
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
}