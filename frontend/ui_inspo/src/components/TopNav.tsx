import { Bell, Search, Trash2, Plus } from "lucide-react";

export function TopNav({ onRegisterClick }: { onRegisterClick?: () => void }) {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="flex items-center gap-12">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-indigo-100 p-1.5 rounded-lg">
            <Trash2 className="w-5 h-5 text-indigo-600" />
          </div>
          <span className="text-lg font-semibold text-slate-900 tracking-tight">Smart Waste</span>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-medium text-indigo-600 border-b-2 border-indigo-600 pb-1">Dashboard</a>
          <a href="#" className="text-sm font-medium text-slate-500 hover:text-slate-900 pb-1">Fleet</a>
          <a href="#" className="text-sm font-medium text-slate-500 hover:text-slate-900 pb-1">Routes</a>
          <a href="#" className="text-sm font-medium text-slate-500 hover:text-slate-900 pb-1">Settings</a>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-6">
        <button 
          onClick={onRegisterClick}
          className="hidden md:flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-xl text-sm font-medium hover:bg-indigo-100 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Register Bin
        </button>
        <button className="text-slate-400 hover:text-slate-600 transition-colors">
          <Search className="w-5 h-5" />
        </button>
        <button className="text-slate-400 hover:text-slate-600 transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
        </button>
        <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-200">
          <img src="https://picsum.photos/seed/user/100/100" alt="User" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
      </div>
    </nav>
  );
}
