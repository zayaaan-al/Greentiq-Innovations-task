'use client';

import { useState, useEffect } from 'react';
import NewSaleModal, { SaleFormData } from '@/components/NewSaleModal';

interface Sale {
  _id?: string;
  id?: number;
  saleName: string;
  status: 'Open' | 'Lost' | 'Sold' | 'Stalled';
  amount: string;
  stage: string;
  nextActivityDate: string;
  saleDate: string;
}

interface PaginationData {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export default function Home() {
  const [sales, setSales] = useState<Sale[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedSaleId, setSelectedSaleId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('Company');
  const [activeSubTab, setActiveSubTab] = useState('Sales');
  const [pagination, setPagination] = useState<PaginationData>({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalError, setModalError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch sales data
  const fetchSales = async (page: number = 1) => {
    try {
      setIsLoading(true);
      setError('');
      const response = await fetch(`/api/sales?page=${page}&limit=10`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch sales');
      }

      const data = await response.json();
      setSales(data.data || []);
      setPagination(data.pagination);
      setCurrentPage(page);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch sales');
      // Set default mock data if API fails
      setSales(MOCK_SALES);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSales(1);
  }, []);

  const handleAddSale = async (formData: SaleFormData) => {
    try {
      setIsSubmitting(true);
      setModalError('');

      const response = await fetch('/api/sales', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to add sale');
      }

      // Refresh sales list
      await fetchSales(1);
      setIsModalOpen(false);
    } catch (err) {
      setModalError(err instanceof Error ? err.message : 'Failed to add sale');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteSale = async (saleId: string) => {
    try {
      setIsSubmitting(true);
      setError('');

      const response = await fetch(`/api/sales/${saleId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Failed to delete sale');
      }

      // Refresh sales list
      await fetchSales(currentPage);
      setSelectedSaleId(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete sale');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'Open':
        return 'bg-teal-100 text-teal-800';
      case 'Lost':
        return 'bg-red-100 text-red-800';
      case 'Sold':
        return 'bg-green-100 text-green-800';
      case 'Stalled':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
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
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-16 bg-primary dark:bg-[#0a3f3a] flex flex-col items-center py-4 z-20 flex-shrink-0 h-full">
        <div className="mb-8 text-white text-4xl font-light font-display select-none">L</div>
        <nav className="flex-1 flex flex-col space-y-4 w-full px-2 items-center overflow-y-auto no-scrollbar">
          <span className="material-icons-outlined sidebar-icon">speed</span>
          <span className="material-icons-outlined sidebar-icon sidebar-icon-active">domain</span>
          <span className="material-icons-outlined sidebar-icon">person_outline</span>
          <span className="material-icons-outlined sidebar-icon">calendar_today</span>
          <span className="material-icons-outlined sidebar-icon">attach_money</span>
          <span className="material-icons-outlined sidebar-icon">assignment</span>
          <span className="material-icons-outlined sidebar-icon">local_activity</span>
          <span className="material-icons-outlined sidebar-icon">devices</span>
          <span className="material-icons-outlined sidebar-icon">alternate_email</span>
          <span className="material-icons-outlined sidebar-icon">chat_bubble_outline</span>
          <span className="material-icons-outlined sidebar-icon">analytics</span>
          <span className="material-icons-outlined sidebar-icon">track_changes</span>
          <span className="material-icons-outlined sidebar-icon">build</span>
        </nav>
        <div className="mt-auto pt-4">
          <span className="material-icons-outlined sidebar-icon">chevron_right</span>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 bg-gray-100 border-b border-gray-200 flex items-center justify-between px-6 flex-shrink-0 shadow-sm z-10">
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center space-x-1 px-3 py-1.5 border border-gray-300 rounded text-teal-700 hover:bg-gray-50 transition"
            >
              <span className="material-icons-outlined text-sm">add</span>
              <span className="text-sm font-medium">New</span>
            </button>
            <button className="p-1.5 border border-gray-300 rounded text-gray-500 hover:text-gray-700">
              <span className="material-icons-outlined text-sm">expand_more</span>
            </button>
            <button className="p-1.5 border border-gray-300 rounded text-gray-500 hover:text-gray-700">
              <span className="material-icons-outlined text-sm">search_off</span>
            </button>
          </div>
          <div className="flex-1 max-w-2xl px-8">
            <div className="relative">
              <span className="material-icons-outlined absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">search</span>
              <input 
                className="w-full pl-10 pr-4 py-2 bg-white border-none rounded-full text-sm focus:ring-2 focus:ring-teal-500 text-gray-900"
                placeholder="Search for anything"
                type="text"
              />
            </div>
          </div>
          <div className="flex items-center space-x-5">
            <div className="relative">
              <span className="material-icons-outlined text-gray-500 cursor-pointer hover:text-gray-700">notifications</span>
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white">3</span>
            </div>
            <span className="material-icons-outlined text-gray-500 cursor-pointer hover:text-gray-700">account_circle</span>
            <span className="material-icons-outlined text-gray-500 cursor-pointer hover:text-gray-700">menu</span>
            <span className="text-gray-500 text-sm font-medium cursor-pointer hover:text-gray-700">Help</span>
            <span className="material-icons-outlined text-gray-500 cursor-pointer hover:text-gray-700 border-l pl-4 border-gray-300">view_sidebar</span>
          </div>
        </header>

        <main className="flex-1 flex overflow-hidden">
          {/* Main Content */}
          <section className="flex-1 overflow-y-auto p-6 bg-white">
            {error && (
              <div className="mb-4 bg-red-50 border border-red-200 rounded p-4 text-red-700">
                {error}
              </div>
            )}

            {/* Company Details Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                    <span className="material-icons-outlined text-2xl">layers</span>
                  </div>
                  <div>
                    <h1 className="text-2xl font-semibold text-gray-900 flex items-center gap-2">
                      SuperCompany Ltd ASA
                      <span className="material-icons-outlined text-orange-400 text-lg cursor-pointer hover:text-orange-500">star_border</span>
                    </h1>
                    <p className="text-sm text-gray-500">Department Stockholm</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="p-2 rounded-full bg-orange-500 hover:bg-orange-600 text-white shadow-md transition">
                    <span className="material-icons-outlined text-sm block">edit</span>
                  </button>
                  <button className="p-2 rounded-full border border-gray-300 hover:bg-gray-50 text-gray-500 transition">
                    <span className="material-icons-outlined text-sm block">more_horiz</span>
                  </button>
                </div>
              </div>

              <div className="flex space-x-2 mb-6 overflow-x-auto pb-2 border-b border-gray-100">
                <div 
                  onClick={() => setActiveTab('Company')}
                  className={`nav-tab cursor-pointer ${activeTab === 'Company' ? 'nav-tab-active' : 'nav-tab-inactive'}`}
                >
                  Company
                </div>
                <div 
                  onClick={() => setActiveTab('More')}
                  className={`nav-tab cursor-pointer ${activeTab === 'More' ? 'nav-tab-active' : 'nav-tab-inactive'}`}
                >
                  More
                </div>
                <div 
                  onClick={() => setActiveTab('Interest')}
                  className={`nav-tab cursor-pointer ${activeTab === 'Interest' ? 'nav-tab-active' : 'nav-tab-inactive'}`}
                >
                  Interest
                </div>
                <div 
                  onClick={() => setActiveTab('Note')}
                  className={`nav-tab cursor-pointer ${activeTab === 'Note' ? 'nav-tab-active' : 'nav-tab-inactive'}`}
                >
                  Note
                </div>
                <div 
                  onClick={() => setActiveTab('Market data')}
                  className={`nav-tab cursor-pointer ${activeTab === 'Market data' ? 'nav-tab-active' : 'nav-tab-inactive'}`}
                >
                  Market data
                </div>
                <div 
                  onClick={() => setActiveTab('Misc')}
                  className={`nav-tab cursor-pointer ${activeTab === 'Misc' ? 'nav-tab-active' : 'nav-tab-inactive'}`}
                >
                  Misc
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3 text-sm mb-6">
                <div className="grid grid-cols-[100px_1fr] gap-y-3 items-center">
                  <span className="text-gray-500">Postal:</span>
                  <span className="text-blue-600 cursor-pointer hover:underline">Västgötagatan 5, 102 61 Stock..</span>
                  <span className="text-gray-500">Country:</span>
                  <span className="text-gray-900 font-medium">Sweden</span>
                  <span className="text-gray-500">Phone:</span>
                  <div>
                    <span className="text-blue-600 cursor-pointer hover:underline">+46 800 193 2820</span>
                    <span className="text-gray-400 ml-2">Main</span>
                  </div>
                  <span className="text-gray-500">Webbadress:</span>
                  <span className="text-blue-600 cursor-pointer hover:underline">info@sc.se</span>
                  <span className="text-gray-500">E-mail:</span>
                  <span className="text-blue-600 cursor-pointer hover:underline">www.sc.se</span>
                </div>
                <div className="grid grid-cols-[100px_1fr] gap-y-3 items-center">
                  <span className="text-gray-500">Category:</span>
                  <span className="text-gray-900">Customer A</span>
                  <span className="text-gray-500">Code:</span>
                  <span className="text-gray-900">SUPERCO</span>
                  <span className="text-gray-500">Number:</span>
                  <span className="text-gray-900">2002</span>
                  <span className="text-gray-500">VAT No.:</span>
                  <span className="text-gray-900">SE123456789</span>
                  <span className="text-gray-500">Business:</span>
                  <span className="text-gray-900">IT</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm pt-4 border-t border-gray-100">
                <div className="flex items-center space-x-6">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input 
                      className="rounded text-teal-600 focus:ring-teal-500 border-gray-300 bg-white"
                      type="checkbox"
                    />
                    <span className="text-gray-700">Stop</span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      className="rounded text-teal-600 focus:ring-teal-500 border-gray-300 bg-white"
                      type="checkbox"
                    />
                    <span className="text-gray-700">No mailings</span>
                  </label>
                </div>
                <div className="text-gray-400 flex items-center space-x-2">
                  <span>Updated: 18/09/2023 OG</span>
                  <div className="flex space-x-1">
                    <button className="w-6 h-6 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100">
                      <span className="material-icons-outlined text-xs">chevron_left</span>
                    </button>
                    <button className="w-6 h-6 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100">
                      <span className="material-icons-outlined text-xs">chevron_right</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Sales Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col">
              <div className="px-6 pt-6 pb-2 border-b border-gray-100 flex space-x-4 overflow-x-auto">
                <div 
                  onClick={() => setActiveSubTab('Activities')}
                  className={`sub-tab cursor-pointer ${activeSubTab === 'Activities' ? 'sub-tab-active' : 'sub-tab-inactive'}`}
                >
                  Activities
                </div>
                <div 
                  onClick={() => setActiveSubTab('Contacts')}
                  className={`sub-tab cursor-pointer ${activeSubTab === 'Contacts' ? 'sub-tab-active' : 'sub-tab-inactive'}`}
                >
                  Contacts
                </div>
                <div 
                  onClick={() => setActiveSubTab('Projects')}
                  className={`sub-tab cursor-pointer ${activeSubTab === 'Projects' ? 'sub-tab-active' : 'sub-tab-inactive'}`}
                >
                  Projects
                </div>
                <div 
                  onClick={() => setActiveSubTab('Sales')}
                  className={`sub-tab cursor-pointer ${activeSubTab === 'Sales' ? 'sub-tab-active' : 'sub-tab-inactive'}`}
                >
                  Sales
                </div>
                <div 
                  onClick={() => setActiveSubTab('Requests')}
                  className={`sub-tab cursor-pointer ${activeSubTab === 'Requests' ? 'sub-tab-active' : 'sub-tab-inactive'}`}
                >
                  Requests
                </div>
              </div>
              
              {isLoading ? (
                <div className="p-6 text-center">
                  <p className="text-gray-500">Loading sales data...</p>
                </div>
              ) : (
                <>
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
                          <th className="table-th">Stage <span className="material-icons-outlined text-xs align-middle">arrow_downward</span></th>
                          <th className="table-th">Next activity</th>
                          <th className="table-th">Sale name</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 bg-white">
                        {sales.map((sale, index) => (
                          <tr 
                            key={sale._id || index} 
                            onClick={() => setSelectedSaleId(sale._id || String(index))}
                            className={`cursor-pointer transition-colors ${
                              selectedSaleId === (sale._id || String(index)) 
                                ? 'bg-teal-100 hover:bg-teal-100' 
                                : 'hover:bg-gray-50'
                            }`}
                          >
                            <td className="px-4 py-3">
                              <button className={`${selectedSaleId === (sale._id || String(index)) ? 'bg-teal-500' : 'border border-gray-300'} text-white rounded w-5 h-5 flex items-center justify-center shadow-sm`}>
                                <span className="material-icons-outlined text-xs">{selectedSaleId === (sale._id || String(index)) ? 'check' : ''}</span>
                              </button>
                            </td>
                            <td className="table-td">
                              <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getStatusBadgeColor(sale.status)}`}>
                                {getStatusIcon(sale.status) && (
                                  <span className="material-icons-outlined text-[10px] mr-1">{getStatusIcon(sale.status)}</span>
                                )}
                                {sale.status}
                              </span>
                            </td>
                            <td className="table-td">{sale.saleDate}</td>
                            <td className="table-td text-right font-medium">{sale.amount}</td>
                            <td className="table-td">{sale.stage}</td>
                            <td className="table-td">{sale.nextActivityDate}</td>
                            <td className="table-td text-gray-900 font-medium">{sale.saleName}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Pagination */}
                  <div className="p-4 border-t border-gray-100 flex items-center justify-between">
                    <div className="flex space-x-6 text-sm">
                      <button 
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center space-x-1 text-orange-600 hover:text-orange-700 font-medium"
                      >
                        <span className="material-icons-outlined text-sm">add_circle_outline</span>
                        <span>Add</span>
                      </button>
                      <button 
                        onClick={() => {
                          if (selectedSaleId) {
                            handleDeleteSale(selectedSaleId);
                          }
                        }}
                        disabled={!selectedSaleId}
                        className="flex items-center space-x-1 text-orange-600 hover:text-orange-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                      >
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
                    
                    {/* Refresh Button */}
                    <button className="text-gray-400 hover:text-gray-600">
                      <span className="material-icons-outlined">refresh</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </section>

          {/* Right Sidebar */}
          <aside className="w-80 bg-white border-l border-gray-200 flex flex-col h-full overflow-y-auto flex-shrink-0 hidden xl:flex">
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <div className="flex space-x-3 text-gray-500">
                <button className="bg-gray-100 p-1.5 rounded-md text-teal-600">
                  <span className="material-icons-outlined text-sm">menu</span>
                </button>
                <button className="hover:text-gray-700">
                  <span className="material-icons-outlined text-sm">attach_money</span>
                </button>
                <button className="hover:text-gray-700">
                  <span className="material-icons-outlined text-sm">calendar_today</span>
                </button>
                <button className="hover:text-gray-700">
                  <span className="material-icons-outlined text-sm">assignment</span>
                </button>
                <button className="text-teal-500 hover:text-teal-600">
                  <span className="material-icons-outlined text-sm">auto_awesome</span>
                </button>
              </div>
              <button className="text-gray-400 hover:text-gray-600">
                <span className="material-icons-outlined">expand_more</span>
              </button>
            </div>
            <div className="p-6">
              <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Preview</div>
              <div className="flex items-start space-x-3 mb-6">
                <div className="bg-teal-100 p-2 rounded-full text-teal-700">
                  <span className="material-icons-outlined text-xl">attach_money</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-blue-600 leading-tight">45 Components - RTS</h3>
                  <p className="text-gray-500 mt-1">17 344 EUR</p>
                </div>
              </div>
              <div className="space-y-3 text-sm mb-8">
                <div className="grid grid-cols-[80px_1fr]">
                  <span className="text-gray-500">Company:</span>
                  <span className="text-blue-600 truncate">SuperCompany Ltd ASA</span>
                </div>
                <div className="grid grid-cols-[80px_1fr]">
                  <span className="text-gray-500">Contact:</span>
                  <span className="text-blue-600">Peter Elliot</span>
                </div>
                <div className="grid grid-cols-[80px_1fr]">
                  <span className="text-gray-500">Sale date:</span>
                  <span className="text-gray-900">01/02/2025</span>
                </div>
                <div className="grid grid-cols-[80px_1fr]">
                  <span className="text-gray-500">Owner:</span>
                  <span className="text-gray-900">Eric Davies</span>
                </div>
                <div className="grid grid-cols-[80px_1fr]">
                  <span className="text-gray-500">Sale type:</span>
                  <span className="text-gray-900 truncate">Cross-sale to existing cust..</span>
                </div>
                <div className="grid grid-cols-[80px_1fr]">
                  <span className="text-gray-500">Status:</span>
                  <span className="text-gray-900">Open (20%)</span>
                </div>
              </div>
              <div className="border-t border-gray-100 my-6"></div>
              <h4 className="font-semibold text-gray-900 mb-4">Activities</h4>
              <div className="space-y-3 text-sm">
                <div className="grid grid-cols-[80px_1fr] gap-x-2">
                  <span className="text-gray-500">04/11/2024</span>
                  <a className="text-blue-600 hover:underline" href="#">Follow-up call</a>
                </div>
                <div className="grid grid-cols-[80px_1fr] gap-x-2">
                  <span className="text-gray-500">01/11/2024</span>
                  <a className="text-blue-600 hover:underline truncate" href="#">Quote for 45 components...</a>
                </div>
                <div className="grid grid-cols-[80px_1fr] gap-x-2">
                  <span className="text-gray-500">23/09/2024</span>
                  <a className="text-blue-600 hover:underline" href="#">Prospect meeting</a>
                </div>
                <div className="grid grid-cols-[80px_1fr] gap-x-2">
                  <span className="text-gray-500">22/09/2024</span>
                  <a className="text-blue-600 hover:underline" href="#">Introduction call</a>
                </div>
              </div>
              <div className="border-t border-gray-100 my-6"></div>
              <h4 className="font-semibold text-gray-900 mb-4">Stakeholders</h4>
              <div className="space-y-2 text-sm">
                <div className="text-gray-600">James Vargas</div>
                <div className="text-gray-600">Lisa Jansson</div>
              </div>
            </div>
          </aside>
        </main>
      </div>

      {/* New Sale Modal */}
      <NewSaleModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddSale}
        isLoading={isSubmitting}
        error={modalError}
      />
    </div>
  );
}

// Mock data for fallback
const MOCK_SALES = [
  {
    saleName: '45 Components - RTS',
    status: 'Open' as const,
    saleDate: '01/02/2025',
    amount: '17,344.00',
    stage: 'Proposal (60%)',
    nextActivityDate: '06/11/2024',
  },
  {
    saleName: 'Premium Support',
    status: 'Lost' as const,
    saleDate: '07/07/2024',
    amount: '3,200.00',
    stage: 'Lost',
    nextActivityDate: '07/07/2024',
  },
  {
    saleName: 'Introduction package - 48..',
    status: 'Sold' as const,
    saleDate: '27/04/2024',
    amount: '47,230.00',
    stage: 'Sold',
    nextActivityDate: '27/04/2024',
  },
  {
    saleName: 'Introduction package for..',
    status: 'Stalled' as const,
    saleDate: '02/03/2021',
    amount: '23,550.00',
    stage: 'Stalled',
    nextActivityDate: '02/03/2024',
  },
];
