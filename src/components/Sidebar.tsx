export default function Sidebar() {
  return (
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
  );
}