import { Search, Bell, Menu, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useState } from 'react';

interface HeaderProps {
  onToggleSidebar: () => void;
  sidebarOpen: boolean;
}

export function Header({ onToggleSidebar, sidebarOpen }: HeaderProps) {
  const { user } = useAuth();
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <header className="h-16 bg-white dark:bg-[var(--bg-secondary)] border-b border-slate-100 dark:border-[var(--border-color)] flex items-center justify-between px-4 lg:px-7 sticky top-0 z-40 transition-colors duration-200">
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-500 dark:text-[var(--text-muted)] hover:bg-slate-100 dark:hover:bg-[var(--bg-tertiary)] transition-colors lg:hidden"
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <div className={`hidden md:flex items-center gap-2 px-3.5 py-2 rounded-lg border-[1.5px] transition-all duration-200 w-72 ${searchFocused ? 'border-blue-400 bg-white dark:bg-[var(--bg-tertiary)] shadow-sm shadow-blue-500/10' : 'bg-slate-50 dark:bg-[var(--bg-tertiary)] border-slate-200 dark:border-[var(--border-color)]'}`}>
          <Search size={18} className="text-slate-400 dark:text-[var(--text-muted)] flex-shrink-0" />
          <input
            type="text"
            placeholder="Search doctors, appointments..."
            className="bg-transparent outline-none text-sm text-slate-700 dark:text-[var(--text-primary)] placeholder:text-slate-400 dark:placeholder:text-[var(--text-muted)] w-full font-[inherit]"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        <button className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-500 dark:text-[var(--text-muted)] hover:bg-slate-100 dark:hover:bg-[var(--bg-tertiary)] transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500 border-2 border-white dark:border-[var(--bg-secondary)] animate-pulse" />
        </button>
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-sm font-bold cursor-pointer hover:scale-110 transition-transform">
          {user?.initials}
        </div>
      </div>
    </header>
  );
}
