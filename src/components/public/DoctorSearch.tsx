import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, Stethoscope } from 'lucide-react';
import { publicSpecialties } from '../../data/publicContent';

/**
 * Sends visitors to the existing doctor directory with the same `q` and
 * `specialty` query parameters that FindDoctorsPage reads.
 */
export function DoctorSearch() {
  const [query, setQuery] = useState('');
  const [specialty, setSpecialty] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (specialty) params.set('specialty', specialty);
    const search = params.toString();
    navigate(`/patient/doctors${search ? `?${search}` : ''}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label="Search doctors"
      className="rounded-2xl border border-[var(--pub-line)] bg-white p-2 pub-shadow"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <label className="flex flex-1 items-center gap-2.5 rounded-xl px-3 py-2.5 transition-colors focus-within:bg-[var(--pub-ice-50)]">
          <Search size={18} className="flex-shrink-0 text-[var(--pub-teal)]" aria-hidden="true" />
          <span className="sr-only">Search by doctor name or specialty</span>
          <input
            type="search"
            value={query}
            onChange={event => setQuery(event.target.value)}
            placeholder="Doctor name or specialty"
            className="w-full bg-transparent text-sm text-[var(--pub-charcoal)] outline-none placeholder:text-[#8A94A3]"
          />
        </label>

        <div className="hidden h-8 w-px bg-[var(--pub-line)] sm:block" aria-hidden="true" />

        <label className="flex items-center gap-2 px-3 sm:w-[196px]">
          <Stethoscope size={16} className="flex-shrink-0 text-[var(--pub-muted)]" aria-hidden="true" />
          <span className="sr-only">Filter by specialty</span>
          <select
            value={specialty}
            onChange={event => setSpecialty(event.target.value)}
            className="w-full cursor-pointer bg-transparent py-2 text-sm text-[var(--pub-charcoal)] outline-none"
          >
            <option value="">All specialties</option>
            {publicSpecialties.map(item => (
              <option key={item.name} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </label>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--pub-teal)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--pub-teal-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pub-cyan)] focus-visible:ring-offset-2"
        >
          Search
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>

      <p className="px-3 pb-1 pt-2 text-[0.72rem] text-[var(--pub-muted)]">
        Opens the doctor directory — sign in to view profiles and book.
      </p>
    </form>
  );
}
