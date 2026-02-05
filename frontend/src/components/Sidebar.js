const Sidebar = ({ onNewNote, onChangeView, activeView }) => {
    return (
      <aside className="w-64 flex flex-col bg-white border-r border-slate-200 h-full p-4">
        <button
          onClick={onNewNote}
          className="group relative flex items-center justify-center w-full mb-8 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl text-sm font-semibold transition-all shadow-lg shadow-indigo-200 hover:shadow-indigo-300 active:scale-95"
        >
          <span className="mr-2 text-lg">+</span> New Note
        </button>
  
        <nav className="flex-1 space-y-2">
          <p className="px-3 mb-2 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Workspace</p>
          <NavItem label="All Notes" active={activeView === "all"} onClick={() => onChangeView("all")} icon="📝" />
          <NavItem label="Favorites" active={activeView === "favorites"} onClick={() => onChangeView("favorites")} icon="⭐" />
          <div className="pt-4 mt-4 border-t border-slate-100">
            <NavItem label="Trash" active={activeView === "trash"} onClick={() => onChangeView("trash")} icon="🗑️" />
          </div>
        </nav>
      </aside>
    );
  };
  
  const NavItem = ({ label, active, onClick, icon }) => (
    <div
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${
        active
          ? "bg-indigo-50 text-indigo-700 shadow-sm"
          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
      }`}
    >
      <span className="text-lg opacity-80">{icon}</span>
      <span className="font-medium text-[14px]">{label}</span>
    </div>
  );
  
  export default Sidebar;
  