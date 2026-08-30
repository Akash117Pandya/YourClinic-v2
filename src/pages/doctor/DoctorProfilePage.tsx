import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { Avatar, Badge } from '../../components/ui/Avatar';
import { PageHeader } from '../../components/ui/PageHeader';
import { Save, ShieldCheck, Clock } from 'lucide-react';

export function DoctorProfilePage() {
  const { user } = useAuth();
  const { addToast } = useToast();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [specialization, setSpecialization] = useState(user?.specialization || '');
  const [qualification, setQualification] = useState(user?.qualification || '');
  const [clinic, setClinic] = useState(user?.clinic || '');
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => { setSaving(false); addToast('Profile updated!'); }, 600);
  };

  return (
    <div className="animate-fade-in max-w-4xl">
      <PageHeader title="My Profile" subtitle="Manage your professional information" />

      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 h-36 rounded-2xl relative mb-14 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.1),transparent_50%)]" />
        <div className="absolute -bottom-10 left-7 flex items-end gap-4">
          <Avatar initials={user?.initials || ''} size="xl" color="blue" className="border-4 border-white shadow-lg" />
          <div className="pb-1">
            <h2 className="text-white font-bold text-lg">{user?.name}</h2>
            <p className="text-white/70 text-sm">{user?.specialization} · Doctor</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
            <h3 className="font-bold text-slate-900 mb-4">Professional Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-500 block mb-1.5">Full Name</label>
                <input type="text" value={name} onChange={e => setName(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/10 transition-all" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500 block mb-1.5">Email</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/10 transition-all" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500 block mb-1.5">Phone</label>
                <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/10 transition-all" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500 block mb-1.5">Specialization</label>
                <input type="text" value={specialization} onChange={e => setSpecialization(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/10 transition-all" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500 block mb-1.5">Qualification</label>
                <input type="text" value={qualification} onChange={e => setQualification(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/10 transition-all" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500 block mb-1.5">Clinic / Hospital</label>
                <input type="text" value={clinic} onChange={e => setClinic(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/10 transition-all" />
              </div>
            </div>
            <button onClick={handleSave} disabled={saving} className="mt-5 px-5 py-2.5 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-all flex items-center gap-2 shadow-sm shadow-blue-600/25">
              <Save size={16} /> {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>

        <div className="space-y-5">
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
            <h3 className="font-bold text-slate-900 mb-3">Verification Status</h3>
            {user?.verified ? (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-50 border border-emerald-200">
                <ShieldCheck size={20} className="text-emerald-500" />
                <div>
                  <div className="font-semibold text-sm text-emerald-700">Verified Doctor</div>
                  <div className="text-xs text-emerald-600">Your credentials have been verified.</div>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-amber-50 border border-amber-200">
                <Clock size={20} className="text-amber-500" />
                <div>
                  <div className="font-semibold text-sm text-amber-700">Pending Verification</div>
                  <div className="text-xs text-amber-600">Your credentials are under review.</div>
                </div>
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
            <h3 className="font-bold text-slate-900 mb-3">Security</h3>
            <button onClick={() => addToast('Password change request sent')} className="w-full py-2.5 rounded-lg text-sm font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors">Change Password</button>
          </div>
        </div>
      </div>
    </div>
  );
}
