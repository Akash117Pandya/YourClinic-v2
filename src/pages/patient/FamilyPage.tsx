import { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { PageHeader } from '../../components/ui/PageHeader';
import { Avatar, Badge } from '../../components/ui/Avatar';
import { Modal } from '../../components/ui/Modal';
import { useToast } from '../../contexts/ToastContext';
import { Users, Plus, Calendar, FileText, MessageSquare, Pill, ChevronRight } from 'lucide-react';
import type { FamilyMember } from '../../types';

const avatarColors = ['blue', 'teal', 'rose', 'amber', 'purple', 'green'] as const;

export function FamilyPage() {
  const { familyMembers, addFamilyMember, selectFamilyMember } = useApp();
  const { addToast } = useToast();
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState('');
  const [relation, setRelation] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('Female');

  const handleAdd = () => {
    if (!name.trim() || !relation) { addToast('Please fill all fields', 'error'); return; }
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    const age = dob ? Math.floor((Date.now() - new Date(dob).getTime()) / (365.25 * 24 * 60 * 60 * 1000)) : 0;
    addFamilyMember({
      id: `fam-${Date.now()}`, name, relation, initials,
      color: avatarColors[familyMembers.length % avatarColors.length],
      dob, age, gender,
    });
    addToast(`${name} added to family`);
    setShowAdd(false);
    setName(''); setRelation(''); setDob(''); setGender('Female');
  };

  return (
    <div className="animate-fade-in">
      <PageHeader title="My Family" subtitle="Manage family member profiles">
        <button onClick={() => setShowAdd(true)} className="px-4 py-2 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-all flex items-center gap-2 shadow-sm">
          <Plus size={16} /> Add Member
        </button>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {familyMembers.map(member => (
          <div key={member.id} className={`bg-white rounded-xl border-2 p-5 cursor-pointer transition-all hover:shadow-md hover:-translate-y-0.5 ${
            member.isPrimary ? 'border-blue-400 bg-blue-50/50' : 'border-slate-100 hover:border-blue-200'
          }`} onClick={() => { selectFamilyMember(member.id); addToast(`Viewing ${member.name}'s records`); }}>
            <div className="flex items-center gap-3 mb-4">
              <Avatar initials={member.initials} size="lg" color={member.color as any} />
              <div>
                <div className="font-bold text-slate-900">{member.name}</div>
                <div className="text-xs text-slate-500">{member.relation} · {member.age} years</div>
                {member.isPrimary && <Badge variant="blue" className="mt-1">You</Badge>}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs text-slate-500">
              <div className="flex items-center gap-1.5 bg-slate-50 rounded-lg p-2"><Calendar size={13} /> Appointments</div>
              <div className="flex items-center gap-1.5 bg-slate-50 rounded-lg p-2"><FileText size={13} /> Documents</div>
              <div className="flex items-center gap-1.5 bg-slate-50 rounded-lg p-2"><MessageSquare size={13} /> Consultations</div>
              <div className="flex items-center gap-1.5 bg-slate-50 rounded-lg p-2"><Pill size={13} /> Medications</div>
            </div>
          </div>
        ))}
      </div>

      {familyMembers.length === 0 && (
        <div className="text-center py-16">
          <Users size={48} className="text-slate-300 mx-auto mb-3" />
          <h3 className="font-semibold text-slate-700 mb-1">No family members</h3>
          <p className="text-sm text-slate-500 mb-4">Add family members to manage their healthcare.</p>
          <button onClick={() => setShowAdd(true)} className="px-5 py-2 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700">Add Family Member</button>
        </div>
      )}

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Family Member">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-1">Full Name</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-400" placeholder="Enter name" />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-1">Relationship</label>
            <select value={relation} onChange={e => setRelation(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-400">
              <option value="">Select relationship</option>
              <option>Spouse</option><option>Father</option><option>Mother</option>
              <option>Son</option><option>Daughter</option><option>Brother</option><option>Sister</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-1">Date of Birth</label>
            <input type="date" value={dob} onChange={e => setDob(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-400" />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 block mb-1">Gender</label>
            <select value={gender} onChange={e => setGender(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-400">
              <option>Female</option><option>Male</option><option>Other</option>
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={() => setShowAdd(false)} className="flex-1 py-2.5 rounded-lg text-sm font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50">Cancel</button>
            <button onClick={handleAdd} className="flex-1 py-2.5 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700">Add Member</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
