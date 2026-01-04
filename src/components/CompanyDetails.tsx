'use client';

import { useState } from 'react';

interface CompanyDetailsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function CompanyDetails({ activeTab, onTabChange }: CompanyDetailsProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-border-light p-6 mb-6">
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
        {['Company', 'Activities', 'Contacts', 'Sales', 'Requests'].map((tab) => (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={`px-4 py-2 text-sm font-medium rounded-full transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === tab
                ? 'bg-[#dccfb4]/30 text-[#0f5e56]'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Company' && (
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
      )}

      {activeTab === 'Activities' && (
        <div className="text-gray-600">
          <p className="mb-4">Recent Activities</p>
          <ul className="space-y-2">
            <li>• 04/11/2024 - Follow-up call</li>
            <li>• 01/11/2024 - Quote for 45 components</li>
            <li>• 23/09/2024 - Prospect meeting</li>
            <li>• 22/09/2024 - Introduction call</li>
          </ul>
        </div>
      )}

      {activeTab === 'Contacts' && (
        <div className="text-gray-600">
          <p className="mb-4">Key Contacts</p>
          <ul className="space-y-2">
            <li>• Peter Elliot</li>
            <li>• James Vargas</li>
            <li>• Lisa Jansson</li>
          </ul>
        </div>
      )}

      {activeTab === 'Sales' && (
        <div className="text-gray-600">
          <p className="mb-4">Sales Overview</p>
          <p>Total Sales: 4</p>
          <p>Total Value: €91,324.00</p>
        </div>
      )}

      {activeTab === 'Requests' && (
        <div className="text-gray-600">
          <p className="mb-4">Pending Requests</p>
          <p>No pending requests at this time.</p>
        </div>
      )}

      <div className="flex items-center justify-between text-sm pt-4 border-t border-gray-100">
        <div className="flex items-center space-x-6">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input 
              id="company-stop-checkbox"
              className="rounded text-teal-600 focus:ring-teal-500 border-gray-300 dark:border-gray-600 dark:bg-gray-700" 
              type="checkbox"
              title="Stop flag"
            />
            <span className="text-gray-700 dark:text-gray-300">Stop</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input 
              id="company-no-mailings-checkbox"
              className="rounded text-teal-600 focus:ring-teal-500 border-gray-300 dark:border-gray-600 dark:bg-gray-700" 
              type="checkbox"
              title="No mailings flag"
            />
            <span className="text-gray-700 dark:text-gray-300">No mailings</span>
          </label>
        </div>
        <div className="text-gray-400 dark:text-gray-500 flex items-center space-x-2">
          <span>Updated: 18/09/2023 OG</span>
        </div>
      </div>
    </div>
  );
}