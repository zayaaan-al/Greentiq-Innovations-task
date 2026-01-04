export default function RightSidebar() {
  return (
    <aside className="w-80 bg-white border-l border-border-light flex flex-col h-full overflow-y-auto flex-shrink-0 hidden xl:flex">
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
  );
}