import { useApp } from '../../contexts/AppContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import { PageHeader } from '../../components/ui/PageHeader';
import { Globe, Wifi, Sun, Moon, User, Shield, Bell } from 'lucide-react';

export function SettingsPage() {
  const { dataMode, setDataMode, language, setLanguage } = useApp();
  const { darkMode, toggleDarkMode } = useTheme();
  const { user } = useAuth();

  return (
    <div className="animate-fade-in max-w-2xl">
      <PageHeader title="Settings" subtitle="Manage your preferences" />

      <div className="space-y-5">
        {/* Language */}
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center"><Globe size={20} className="text-blue-600" /></div>
            <div>
              <h3 className="font-bold text-slate-900">Language</h3>
              <p className="text-xs text-slate-500">Choose your preferred language</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { code: 'en' as const, label: 'English', native: 'English' },
              { code: 'hi' as const, label: 'Hindi', native: 'हिन्दी' },
            ].map(lang => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`p-3 rounded-lg border-2 text-left transition-all ${
                  language === lang.code
                    ? 'border-blue-500 bg-blue-50 shadow-sm'
                    : 'border-slate-200 hover:border-blue-300'
                }`}
              >
                <div className="font-semibold text-sm text-slate-900">{lang.label}</div>
                <div className="text-xs text-slate-500">{lang.native}</div>
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-400 mt-3">More languages coming soon: Tamil, Telugu, Marathi, Bengali, Kannada, Malayalam</p>
        </div>

        {/* Data Mode */}
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center"><Wifi size={20} className="text-purple-600" /></div>
            <div>
              <h3 className="font-bold text-slate-900">Data Mode</h3>
              <p className="text-xs text-slate-500">Optimize for your connection</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { mode: 'standard' as const, label: 'Standard', desc: 'Full quality video and content' },
              { mode: 'low' as const, label: 'Low Data', desc: 'Reduced video quality, lower data usage' },
            ].map(opt => (
              <button
                key={opt.mode}
                onClick={() => setDataMode(opt.mode)}
                className={`p-3 rounded-lg border-2 text-left transition-all ${
                  dataMode === opt.mode
                    ? 'border-blue-500 bg-blue-50 shadow-sm'
                    : 'border-slate-200 hover:border-blue-300'
                }`}
              >
                <div className="font-semibold text-sm text-slate-900">{opt.label}</div>
                <div className="text-xs text-slate-500">{opt.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Theme */}
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center">{darkMode ? <Moon size={20} className="text-amber-600" /> : <Sun size={20} className="text-amber-600" />}</div>
            <div className="flex-1">
              <h3 className="font-bold text-slate-900">Appearance</h3>
              <p className="text-xs text-slate-500">{darkMode ? 'Dark mode enabled' : 'Light mode enabled'}</p>
            </div>
            <button onClick={toggleDarkMode} className={`relative w-11 h-6 rounded-full transition-colors ${darkMode ? 'bg-blue-500' : 'bg-slate-300'}`}>
              <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${darkMode ? 'left-[22px]' : 'left-0.5'}`} />
            </button>
          </div>
        </div>

        {/* Security */}
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center"><Shield size={20} className="text-emerald-600" /></div>
            <div className="flex-1">
              <h3 className="font-bold text-slate-900">Security</h3>
              <p className="text-xs text-slate-500">Manage your account security</p>
            </div>
            <button className="px-4 py-2 rounded-lg text-xs font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50">Change Password</button>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-rose-50 flex items-center justify-center"><Bell size={20} className="text-rose-600" /></div>
            <div className="flex-1">
              <h3 className="font-bold text-slate-900">Notifications</h3>
              <p className="text-xs text-slate-500">Manage notification preferences</p>
            </div>
            <button className="px-4 py-2 rounded-lg text-xs font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50">Configure</button>
          </div>
        </div>
      </div>
    </div>
  );
}
