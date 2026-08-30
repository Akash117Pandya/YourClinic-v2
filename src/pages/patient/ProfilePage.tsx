import { useState, useRef } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { Avatar } from '../../components/ui/Avatar';
import { Save, Camera, User, Mail, Phone, Calendar, Shield, Heart } from 'lucide-react';

export function ProfilePage() {
  const { user } = useAuth();
  const { addToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [dob, setDob] = useState(user?.dob || '');
  const [gender, setGender] = useState(user?.gender || 'Female');
  const [profileImage, setProfileImage] = useState<string | null>(
    localStorage.getItem('yc-profile-image')
  );
  const [saving, setSaving] = useState(false);

  // Emergency contact state
  const [ecName, setEcName] = useState('Rajesh Johnson');
  const [ecRelation, setEcRelation] = useState('Spouse');
  const [ecPhone, setEcPhone] = useState('+91 99887 76655');

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        // Resize to max 200px wide to keep localStorage manageable
        const canvas = document.createElement('canvas');
        const maxSize = 200;
        let w = img.width, h = img.height;
        if (w > maxSize || h > maxSize) {
          if (w > h) { h = (h / w) * maxSize; w = maxSize; }
          else { w = (w / h) * maxSize; h = maxSize; }
        }
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d')!;
        ctx.drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
        setProfileImage(dataUrl);
        localStorage.setItem('yc-profile-image', dataUrl);
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      localStorage.setItem('yc-profile-name', name);
      localStorage.setItem('yc-profile-email', email);
      localStorage.setItem('yc-profile-phone', phone);
      localStorage.setItem('yc-profile-dob', dob);
      localStorage.setItem('yc-profile-gender', gender);
      setSaving(false);
      addToast('Profile updated successfully!');
    }, 600);
  };

  const handleSaveEmergency = () => {
    addToast('Emergency contact saved');
  };

  const inputClass = "w-full px-3 py-2.5 rounded-lg border border-slate-200 dark:border-[var(--border-color)] bg-white dark:bg-[var(--bg-tertiary)] text-slate-900 dark:text-[var(--text-primary)] text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/10 transition-all";
  const labelClass = "text-xs font-semibold text-slate-500 dark:text-[var(--text-muted)] block mb-1.5";

  return (
    <div className="animate-fade-in max-w-4xl">
      {/* Profile Header */}
      <div className="relative mb-6">
        {/* Gradient Banner - compact */}
        <div className="h-28 sm:h-32 bg-gradient-to-r from-blue-600 via-blue-700 to-purple-700 rounded-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.1),transparent_50%)]" />
          {/* Edit button top-right */}
          <button
            onClick={() => fileInputRef.current?.click()}
            className="absolute top-3 right-3 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm transition-colors flex items-center gap-1.5"
          >
            <Camera size={13} /> Change Photo
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="hidden"
          />
        </div>

        {/* Profile Identity - overlaps the banner bottom */}
        <div className="relative -mt-12 px-5 sm:px-7">
          <div className="flex items-end gap-4">
            {/* Avatar - fully visible, no clipping */}
            <div className="relative flex-shrink-0">
              <div className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] rounded-full border-4 border-white dark:border-[var(--bg-secondary)] shadow-lg overflow-hidden bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                {profileImage ? (
                  <img src={profileImage} alt={`${user?.name} profile photo`} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-2xl sm:text-3xl font-bold text-white">{user?.initials}</span>
                )}
              </div>
              {/* Camera overlay */}
              <button
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg hover:bg-blue-700 transition-colors border-2 border-white dark:border-[var(--bg-secondary)]"
              >
                <Camera size={14} />
              </button>
            </div>

            {/* Name and role */}
            <div className="pb-1.5 min-w-0">
              <h2 className="text-xl font-bold text-slate-900 dark:text-[var(--text-primary)] truncate">{user?.name}</h2>
              <p className="text-sm text-purple-600 dark:text-purple-400 font-medium">Patient</p>
              <p className="text-xs text-slate-400 dark:text-[var(--text-muted)]">Member since January 2025</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          {/* Personal Information */}
          <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm p-5">
            <h3 className="font-bold text-slate-900 dark:text-[var(--text-primary)] mb-4 flex items-center gap-2">
              <User size={16} className="text-blue-600" /> Personal Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Full Name</label>
                <input type="text" value={name} onChange={e => setName(e.target.value)} className={inputClass} aria-label="Full Name" />
              </div>
              <div>
                <label className={labelClass}>Email</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} className={inputClass} aria-label="Email" />
              </div>
              <div>
                <label className={labelClass}>Phone</label>
                <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} className={inputClass} aria-label="Phone" />
              </div>
              <div>
                <label className={labelClass}>Date of Birth</label>
                <input type="date" value={dob} onChange={e => setDob(e.target.value)} className={inputClass} aria-label="Date of Birth" />
              </div>
              <div>
                <label className={labelClass}>Gender</label>
                <select value={gender} onChange={e => setGender(e.target.value)} className={inputClass} aria-label="Gender">
                  <option>Female</option>
                  <option>Male</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
            <button
              onClick={handleSave}
              disabled={saving}
              className="mt-5 px-5 py-2.5 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-all flex items-center gap-2 shadow-sm shadow-blue-600/25 disabled:opacity-70"
            >
              <Save size={16} /> {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>

        <div className="space-y-5">
          {/* Emergency Contact */}
          <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm p-5">
            <h3 className="font-bold text-slate-900 dark:text-[var(--text-primary)] mb-3 flex items-center gap-2">
              <Heart size={16} className="text-red-500" /> Emergency Contact
            </h3>
            <div className="space-y-3">
              <div>
                <label className={labelClass}>Name</label>
                <input type="text" value={ecName} onChange={e => setEcName(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Relationship</label>
                <input type="text" value={ecRelation} onChange={e => setEcRelation(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Phone</label>
                <input type="tel" value={ecPhone} onChange={e => setEcPhone(e.target.value)} className={inputClass} />
              </div>
            </div>
            <button onClick={handleSaveEmergency} className="mt-3 w-full py-2 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[var(--bg-tertiary)] text-slate-700 dark:text-[var(--text-secondary)] hover:bg-slate-200 dark:hover:bg-[var(--bg-primary)] transition-colors">Save</button>
          </div>

          {/* Security */}
          <div className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm p-5">
            <h3 className="font-bold text-slate-900 dark:text-[var(--text-primary)] mb-3 flex items-center gap-2">
              <Shield size={16} className="text-blue-600" /> Security
            </h3>
            <button className="w-full py-2.5 rounded-lg text-sm font-semibold border border-slate-200 dark:border-[var(--border-color)] text-slate-700 dark:text-[var(--text-secondary)] hover:bg-slate-50 dark:hover:bg-[var(--bg-tertiary)] transition-colors">
              Change Password
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
