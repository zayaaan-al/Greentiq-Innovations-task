export default function Header() {
  return (
    <header className="h-16 bg-surface-light dark:bg-surface-dark border-b border-border-light dark:border-border-dark flex items-center justify-between px-6 flex-shrink-0 shadow-sm z-10">
      <div className="flex items-center space-x-3">
        <button className="flex items-center space-x-1 px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded text-teal-700 dark:text-teal-400 hover:bg-gray-50 dark:hover:bg-gray-700 transition">
          <span className="material-icons-outlined text-sm">add</span>
          <span className="text-sm font-medium">New</span>
        </button>
        <button className="p-1.5 border border-gray-300 dark:border-gray-600 rounded text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
          <span className="material-icons-outlined text-sm">expand_more</span>
        </button>
        <button className="p-1.5 border border-gray-300 dark:border-gray-600 rounded text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
          <span className="material-icons-outlined text-sm">search_off</span>
        </button>
      </div>
      <div className="flex-1 max-w-2xl px-8">
        <div className="relative">
          <label htmlFor="search" className="sr-only">Search</label>
          <span className="material-icons-outlined absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">search</span>
          <input
            id="search"
            className="w-full pl-10 pr-4 py-2 bg-gray-100 border-none rounded-full text-sm focus:ring-2 focus:ring-teal-500 text-gray-900"
            placeholder="Search for anything"
            type="text"
            title="Search bar"
            aria-label="Search for anything"
          />
        </div>
      </div>
      <div className="flex items-center space-x-5">
        <div className="relative">
          <span className="material-icons-outlined text-gray-500 cursor-pointer hover:text-gray-700 dark:hover:text-gray-300">notifications</span>
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white dark:border-gray-800">3</span>
        </div>
        <span className="material-icons-outlined text-gray-500 cursor-pointer hover:text-gray-700 dark:hover:text-gray-300">account_circle</span>
        <span className="material-icons-outlined text-gray-500 cursor-pointer hover:text-gray-700 dark:hover:text-gray-300">menu</span>
        <span className="text-gray-500 text-sm font-medium cursor-pointer hover:text-gray-700 dark:hover:text-gray-300">Help</span>
        <span className="material-icons-outlined text-gray-500 cursor-pointer hover:text-gray-700 dark:hover:text-gray-300 border-l pl-4 border-gray-300 dark:border-gray-600">view_sidebar</span>
      </div>
    </header>
  );
}