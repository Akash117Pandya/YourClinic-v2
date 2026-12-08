import { useState, useMemo, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { mockDoctors } from '../../data/mockData';
import { PageHeader } from '../../components/ui/PageHeader';
import { DoctorImage } from '../../components/ui/DoctorImage';
import { VerifiedBadge } from '../../components/ui/Avatar';
import { Search, Star, MapPin } from 'lucide-react';

const specialties = ['All', 'Cardiology', 'Orthopedics', 'Dermatology', 'General Medicine', 'Neurology', 'Pediatrics'];

export function FindDoctorsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(() => searchParams.get('q') ?? '');
  const [activeSpecialty, setActiveSpecialty] = useState(() => {
    const requested = searchParams.get('specialty');
    return requested && specialties.includes(requested) ? requested : 'All';
  });
  const navigate = useNavigate();

  // Keep ?q= and ?specialty= in the URL so the directory is linkable
  // from the public homepage search and specialty cards.
  useEffect(() => {
    const next = new URLSearchParams();
    if (search) next.set('q', search);
    if (activeSpecialty !== 'All') next.set('specialty', activeSpecialty);
    setSearchParams(next, { replace: true });
  }, [search, activeSpecialty, setSearchParams]);

  const filtered = useMemo(() => {
    return mockDoctors.filter(d => {
      const matchSearch = !search || d.name.toLowerCase().includes(search.toLowerCase()) || d.specialization.toLowerCase().includes(search.toLowerCase());
      const matchSpec = activeSpecialty === 'All' || d.specialization === activeSpecialty;
      return matchSearch && matchSpec;
    });
  }, [search, activeSpecialty]);

  return (
    <div className="animate-fade-in">
      <PageHeader title="Find Doctors" subtitle="Search and book appointments with trusted doctors" />

      <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg border-[1.5px] border-slate-200 dark:border-[var(--border-color)] bg-white dark:bg-[var(--bg-secondary)] mb-4 focus-within:border-blue-400 focus-within:shadow-sm focus-within:shadow-blue-500/10 transition-all">
        <Search size={18} className="text-slate-400 dark:text-[var(--text-muted)] flex-shrink-0" />
        <input
          type="text"
          placeholder="Search doctors or specialties..."
          className="bg-transparent outline-none text-sm text-slate-700 dark:text-[var(--text-primary)] placeholder:text-slate-400 dark:placeholder:text-[var(--text-muted)] w-full"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
        {specialties.map(s => (
          <button
            key={s}
            onClick={() => setActiveSpecialty(s)}
            className={`px-3.5 py-1.5 rounded-full border-[1.5px] text-xs font-medium transition-all whitespace-nowrap ${
              activeSpecialty === s
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 font-semibold'
                : 'border-slate-200 dark:border-[var(--border-color)] bg-white dark:bg-[var(--bg-secondary)] text-slate-600 dark:text-[var(--text-secondary)] hover:border-blue-300 hover:text-blue-600'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(doctor => (
          <div
            key={doctor.id}
            className="bg-white dark:bg-[var(--bg-secondary)] rounded-xl border border-slate-100 dark:border-[var(--border-color)] shadow-sm p-5 hover:shadow-lg hover:-translate-y-1 hover:border-blue-200 dark:hover:border-blue-500/30 transition-all duration-300 cursor-pointer"
          >
            <div className="flex items-center gap-3.5 mb-3.5">
              <DoctorImage src={doctor.profileImage} initials={doctor.initials} name={doctor.name} size="lg" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-slate-900 dark:text-[var(--text-primary)] text-sm">{doctor.name}</span>
                  {doctor.verified && <VerifiedBadge />}
                </div>
                <div className="text-xs text-purple-600 dark:text-purple-400 font-medium">{doctor.specialization}</div>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-[var(--text-muted)] mb-3 flex-wrap">
              <span className="flex items-center gap-1"><Star size={12} className="text-amber-400 fill-amber-400" /> {doctor.rating} ({doctor.reviews})</span>
              <span>{doctor.experience} yrs exp</span>
              <span className="flex items-center gap-1"><MapPin size={12} /> {doctor.location.split(',')[0]}</span>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {doctor.expertise.slice(0, 3).map(exp => (
                <span key={exp} className="px-2 py-0.5 rounded-full text-[0.65rem] font-medium bg-slate-100 dark:bg-[var(--bg-tertiary)] text-slate-600 dark:text-[var(--text-secondary)]">{exp}</span>
              ))}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-[var(--border-color)]">
              <div>
                <span className="text-lg font-extrabold text-slate-900 dark:text-[var(--text-primary)]">₹{doctor.fee}</span>
                <span className="text-xs text-slate-400 dark:text-[var(--text-muted)] ml-1">/ consultation</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={(e) => { e.stopPropagation(); navigate(`/patient/doctors/${doctor.id}`); }}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-[var(--border-color)] text-slate-600 dark:text-[var(--text-secondary)] hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-all"
                >
                  View Profile
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); navigate(`/patient/book/${doctor.id}`); }}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 text-white hover:bg-blue-700 shadow-sm shadow-blue-600/25 transition-all"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <div className="text-5xl mb-4 opacity-30">🔍</div>
          <h3 className="text-base font-semibold text-slate-700 dark:text-[var(--text-primary)] mb-1">No doctors found</h3>
          <p className="text-sm text-slate-500 dark:text-[var(--text-muted)]">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
