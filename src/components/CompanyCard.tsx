export default function CompanyCard() {
  return (
    <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-border-light dark:border-border-dark p-6 mb-6">
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-300">
            <span className="material-icons-outlined text-2xl">layers</span>
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              SuperCompany Ltd ASA
              <span className="material-icons-outlined text-orange-400 text-lg cursor-pointer hover:text-orange-500">star_border</span>
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Department Stockholm</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button className="p-2 rounded-full bg-orange-500 hover:bg-orange-600 text-white shadow-md transition">
            <span className="material-icons-outlined text-sm block">edit</span>
          </button>
          <button className="p-2 rounded-full border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-300 transition">
            <span className="material-icons-outlined text-sm block">more_horiz</span>
          </button>
        </div>
      </div>
      <div className="flex space-x-2 mb-6 overflow-x-auto pb-2 border-b border-gray-100 dark:border-gray-700">
        <div className="nav-tab nav-tab-active">Company</div>
        <div className="nav-tab nav-tab-inactive">More</div>
        <div className="nav-tab nav-tab-inactive">Interest</div>
        <div className="nav-tab nav-tab-inactive">Note</div>
        <div className="nav-tab nav-tab-inactive">Market data</div>
        <div className="nav-tab nav-tab-inactive">Misc</div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3 text-sm mb-6">
        <div className="grid grid-cols-[100px_1fr] gap-y-3 items-center">
          <span className="text-gray-500 dark:text-gray-400">Postal:</span>
          <span className="text-blue-600 dark:text-blue-400 cursor-pointer hover:underline">Västgötagatan 5, 102 61 Stock..</span>
          <span className="text-gray-500 dark:text-gray-400">Country:</span>
          <span className="text-gray-900 dark:text-gray-100 font-medium">Sweden</span>
          <span className="text-gray-500 dark:text-gray-400">Phone:</span>
          <div>
            <span className="text-blue-600 dark:text-blue-400 cursor-pointer hover:underline">+46 800 193 2820</span>
            <span className="text-gray-400 dark:text-gray-500 ml-2">Main</span>
          </div>
          <span className="text-gray-500 dark:text-gray-400">Webbadress:</span>
          <span className="text-blue-600 dark:text-blue-400 cursor-pointer hover:underline">info@sc.se</span>
          <span className="text-gray-500 dark:text-gray-400">E-mail:</span>
          <span className="text-blue-600 dark:text-blue-400 cursor-pointer hover:underline">www.sc.se</span>
        </div>
        <div className="grid grid-cols-[100px_1fr] gap-y-3 items-center">
          <span className="text-gray-500 dark:text-gray-400">Category:</span>
          <span className="text-gray-900 dark:text-gray-100">Customer A</span>
          <span className="text-gray-500 dark:text-gray-400">Code:</span>
          <span className="text-gray-900 dark:text-gray-100">SUPERCO</span>
          <span className="text-gray-500 dark:text-gray-400">Number:</span>
          <span className="text-gray-900 dark:text-gray-100">2002</span>
          <span className="text-gray-500 dark:text-gray-400">VAT No.:</span>
          <span className="text-gray-900 dark:text-gray-100">SE123456789</span>
          <span className="text-gray-500 dark:text-gray-400">Business:</span>
          <span className="text-gray-900 dark:text-gray-100">IT</span>
        </div>
      </div>
      <div className="flex items-center justify-between text-sm pt-4 border-t border-gray-100 dark:border-gray-700">
        <div className="flex items-center space-x-6">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input 
              id="stop-checkbox"
              className="rounded text-teal-600 focus:ring-teal-500 border-gray-300 dark:border-gray-600 dark:bg-gray-700" 
              type="checkbox"
              title="Stop flag"
            />
            <span className="text-gray-700 dark:text-gray-300">Stop</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input 
              id="no-mailings-checkbox"
              className="rounded text-teal-600 focus:ring-teal-500 border-gray-300 dark:border-gray-600 dark:bg-gray-700" 
              type="checkbox"
              title="No mailings flag"
            />
            <span className="text-gray-700 dark:text-gray-300">No mailings</span>
          </label>
        </div>
        <div className="text-gray-400 dark:text-gray-500 flex items-center space-x-2">
          <span>Updated: 18/09/2023 OG</span>
          <div className="flex space-x-1">
            <button className="w-6 h-6 rounded-full border border-gray-200 dark:border-gray-600 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700">
              <span className="material-icons-outlined text-xs">chevron_left</span>
            </button>
            <button className="w-6 h-6 rounded-full border border-gray-200 dark:border-gray-600 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700">
              <span className="material-icons-outlined text-xs">chevron_right</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}