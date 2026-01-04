'use client';

import { useState } from 'react';
import Modal from './Modal';

interface NewSaleFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (formData: SaleFormData) => Promise<void>;
  isLoading?: boolean;
  error?: string;
}

export interface SaleFormData {
  saleName: string;
  status: 'Open' | 'Lost' | 'Sold' | 'Stalled';
  amount: string;
  stage: string;
  nextActivityDate: string;
}

export default function NewSaleModal({ isOpen, onClose, onSubmit, isLoading = false, error = '' }: NewSaleFormProps) {
  const [formData, setFormData] = useState<SaleFormData>({
    saleName: '',
    status: 'Open',
    amount: '',
    stage: '',
    nextActivityDate: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(formData);
    setFormData({
      saleName: '',
      status: 'Open',
      amount: '',
      stage: '',
      nextActivityDate: '',
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Sale">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
            {error}
          </div>
        )}
        <div>
          <label htmlFor="saleName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Sale Name
          </label>
          <input
            id="saleName"
            type="text"
            name="saleName"
            value={formData.saleName}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-teal-500"
            placeholder="e.g., Premium Support"
            title="Sale name"
          />
        </div>

        <div>
          <label htmlFor="status" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Status
          </label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-teal-500"
            title="Sale status"
          >
            <option>Open</option>
            <option>Lost</option>
            <option>Sold</option>
            <option>Stalled</option>
          </select>
        </div>

        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Amount (EUR)
          </label>
          <input
            id="amount"
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-teal-500"
            placeholder="0.00"
            step="0.01"
            title="Sale amount"
          />
        </div>

        <div>
          <label htmlFor="stage" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Stage
          </label>
          <input
            id="stage"
            type="text"
            name="stage"
            value={formData.stage}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-teal-500"
            placeholder="e.g., Proposal (60%)"
            title="Sale stage"
          />
        </div>

        <div>
          <label htmlFor="nextActivityDate" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Next Activity Date
          </label>
          <input
            id="nextActivityDate"
            type="date"
            name="nextActivityDate"
            value={formData.nextActivityDate}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-teal-500"
            title="Next activity date"
          />
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Adding...' : 'Add Sale'}
          </button>
        </div>
      </form>
    </Modal>
  );
}