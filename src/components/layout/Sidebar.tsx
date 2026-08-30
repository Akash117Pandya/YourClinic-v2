import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useApp } from '../../contexts/AppContext';
import { t } from '../../data/translations';
import {
  LayoutDashboard, Search, Calendar, FileText, MessageSquare, User, Users,
  Clock, LogOut, Sun, Moon, ChevronRight, Activity, Pill, Heart, Settings, Stethoscope,
} from 'lucide-react';

const patientLinks = [
  { to: '/patient/dashboard', labelKey: 'nav.dashboard', icon: LayoutDashboard },
  { to: '/patient/doctors', labelKey: 'nav.findDoctors', icon: Search },
  { to: '/patient/smart-finder', labelKey: 'Smart Finder', icon: Stethoscope },
  { to: '/patient/appointments', labelKey: 'nav.appointments', icon: Calendar },
  { to: '/patient/documents', labelKey: 'nav.documents', icon: FileText },
  { to: '/patient/consultations', labelKey: 'nav.consultations', icon: MessageSquare },
  { to: '/patient/timeline', labelKey: 'Health Timeline', icon: Activity },
  { to: '/patient/medications', labelKey: 'My Medications', icon: Pill },
  { to: '/patient/family', labelKey: 'My Family', icon: Heart },
  { to: '/patient/profile', labelKey: 'nav.profile', icon: User },
  { to: '/patient/settings', labelKey: 'Settings', icon: Settings },
];

const doctorLinks = [
  { to: '/doctor/dashboard', labelKey: 'nav.dashboard', icon: LayoutDashboard },
  { to: '/doctor/appointments', labelKey: 'nav.appointments', icon: Calendar },
  { to: '/doctor/patients', labelKey: 'nav.patients', icon: Users },
  { to: '/doctor/documents', labelKey: 'nav.documents', icon: FileText },
  { to: '/doctor/consultations', labelKey: 'nav.consultations', icon: MessageSquare },
  { to: '/doctor/availability', labelKey: 'nav.availability', icon: Clock },
  { to: '/doctor/profile', labelKey: 'nav.profile', icon: User },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const { user, logout } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();
  const { language } = useApp();
  const navigate = useNavigate();
  const links = user?.role === 'doctor' ? doctorLinks : patientLinks;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden" onClick={onClose} />
      )}

      <aside className={`fixed top-0 left-0 bottom-0 w-[260px] bg-slate-900 flex flex-col z-50 transition-transform duration-300 ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="flex items-center gap-3 px-5 py-5 border-b border-white/5">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-extrabold text-sm shadow-lg shadow-blue-500/20">YC</div>
          <span className="font-display text-lg font-bold text-white tracking-tight">Your Clinic</span>
        </div>

        <nav className="flex-1 overflow-y-auto py-3 px-3">
          <div className="text-[0.6rem] font-bold text-white/30 uppercase tracking-widest px-3 pb-1.5 pt-4">{t('nav.menu', language)}</div>
          {links.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 mb-0.5 relative ${
                  isActive ? 'bg-blue-500/10 text-blue-400' : 'text-white/50 hover:bg-white/5 hover:text-white/90'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r bg-blue-400" />}
                  <link.icon size={20} className={isActive ? 'opacity-100' : 'opacity-60'} />
                  {t(link.labelKey, language)}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="px-3 pb-1">
          <button onClick={toggleDarkMode} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-white/50 hover:bg-white/5 hover:text-white/90 transition-all w-full">
            {darkMode ? <Sun size={20} className="opacity-60" /> : <Moon size={20} className="opacity-60" />}
            {darkMode ? t('nav.lightMode', language) : t('nav.darkMode', language)}
            <div className={`ml-auto w-9 h-5 rounded-full transition-colors relative ${darkMode ? 'bg-blue-500' : 'bg-white/20'}`}>
              <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${darkMode ? 'left-[18px]' : 'left-0.5'}`} />
            </div>
          </button>
        </div>

        <div className="px-3 pb-3 border-t border-white/5 pt-3">
          <div className="flex items-center gap-3 px-3 py-2.5">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-sm font-bold">{user?.initials}</div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-white truncate">{user?.name}</div>
              <div className="text-[0.65rem] text-white/40 uppercase tracking-wider">{user?.role}</div>
            </div>
            <ChevronRight size={14} className="text-white/30" />
          </div>
          <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-white/40 hover:bg-red-500/10 hover:text-red-400 transition-all w-full mt-1">
            <LogOut size={20} className="opacity-60" />
            {t('nav.logout', language)}
          </button>
        </div>
      </aside>
    </>
  );
}
