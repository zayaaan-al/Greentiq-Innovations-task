export default function SalesTable() {
  return (
    <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-border-light dark:border-border-dark flex flex-col">
      <div className="px-6 pt-6 pb-2 border-b border-gray-100 dark:border-gray-700 flex space-x-4 overflow-x-auto">
        <div className="sub-tab sub-tab-inactive">Activities</div>
        <div className="sub-tab sub-tab-inactive">Contacts</div>
        <div className="sub-tab sub-tab-inactive">Projects</div>
        <div className="sub-tab sub-tab-active">Sales</div>
        <div className="sub-tab sub-tab-inactive">Requests</div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-100 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-800/50">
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
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700 bg-white dark:bg-gray-800">
            <tr className="bg-teal-50/50 dark:bg-teal-900/10">
              <td className="px-4 py-3">
                <button className="bg-teal-500 text-white rounded w-5 h-5 flex items-center justify-center shadow-sm">
                  <span className="material-icons-outlined text-xs">check</span>
                </button>
              </td>
              <td className="table-td">
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200">
                  € Open
                </span>
              </td>
              <td className="table-td">01/02/2025</td>
              <td className="table-td text-right font-medium">17,344.00</td>
              <td className="table-td">Proposal (60%)</td>
              <td className="table-td">06/11/2024</td>
              <td className="table-td text-gray-900 dark:text-white font-medium">45 Components - RTS</td>
            </tr>
            <tr className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
              <td className="px-4 py-3">
                <input 
                  className="rounded text-teal-600 border-gray-300 dark:border-gray-600 dark:bg-gray-700" 
                  type="checkbox"
                  title="Select row"
                  aria-label="Select row"
                />
              </td>
              <td className="table-td">
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                  <span className="material-icons-outlined text-[10px] mr-1">close</span> Lost
                </span>
              </td>
              <td className="table-td">07/07/2024</td>
              <td className="table-td text-right">3,200.00</td>
              <td className="table-td">Lost</td>
              <td className="table-td">07/07/2024</td>
              <td className="table-td">Premium Support</td>
            </tr>
            <tr className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
              <td className="px-4 py-3">
                <input 
                  className="rounded text-teal-600 border-gray-300 dark:border-gray-600 dark:bg-gray-700" 
                  type="checkbox"
                  title="Select row"
                  aria-label="Select row"
                />
              </td>
              <td className="table-td">
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                  <span className="material-icons-outlined text-[10px] mr-1">check</span> Sold
                </span>
              </td>
              <td className="table-td">27/04/2024</td>
              <td className="table-td text-right">47,230.00</td>
              <td className="table-td">Sold</td>
              <td className="table-td">27/04/2024</td>
              <td className="table-td">Introduction package - 48..</td>
            </tr>
            <tr className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
              <td className="px-4 py-3">
                <input 
                  className="rounded text-teal-600 border-gray-300 dark:border-gray-600 dark:bg-gray-700" 
                  type="checkbox"
                  title="Select row"
                  aria-label="Select row"
                />
              </td>
              <td className="table-td">
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">
                  <span className="material-icons-outlined text-[10px] mr-1">filter_list</span> Stalled
                </span>
              </td>
              <td className="table-td">02/03/2021</td>
              <td className="table-td text-right">23,550.00</td>
              <td className="table-td">Stalled</td>
              <td className="table-td">02/03/2024</td>
              <td className="table-td">Introduction package for..</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="p-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between">
        <div className="flex space-x-6 text-sm">
          <button className="flex items-center space-x-1 text-orange-600 hover:text-orange-700 font-medium">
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
    </div>
  );
}