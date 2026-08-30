import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockDoctors, SPECIALTY_MAP, URGENT_KEYWORDS } from '../../data/mockData';
import { PageHeader } from '../../components/ui/PageHeader';
import { AlertTriangle, Search, ArrowRight, Stethoscope, ShieldAlert } from 'lucide-react';

export function SmartFinderPage() {
  const [symptoms, setSymptoms] = useState('');
  const [result, setResult] = useState<{ specialty: string; doctors: typeof mockDoctors } | null>(null);
  const [isUrgent, setIsUrgent] = useState(false);
  const navigate = useNavigate();

  const handleSearch = () => {
    const lower = symptoms.toLowerCase();
    const urgent = URGENT_KEYWORDS.some(k => lower.includes(k));
    setIsUrgent(urgent);

    if (urgent) {
      setResult(null);
      return;
    }

    let matchedSpecialty = 'General Medicine';
    for (const [specialty, keywords] of Object.entries(SPECIALTY_MAP)) {
      if (keywords.some(kw => lower.includes(kw))) {
        matchedSpecialty = specialty;
        break;
      }
    }

    const doctors = mockDoctors.filter(d => d.specialization === matchedSpecialty);
    setResult({ specialty: matchedSpecialty, doctors });
  };

  return (
    <div className="animate-fade-in max-w-3xl">
      <PageHeader title="Find the Right Doctor" subtitle="Describe your symptoms to find the right specialist" />

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 mb-5">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4 text-xs text-blue-700 flex items-start gap-2">
          <ShieldAlert size={16} className="flex-shrink-0 mt-0.5" />
          <div>
            <strong>Disclaimer:</strong> This tool helps you find the appropriate type of doctor. It does not provide a medical diagnosis. Always consult a qualified healthcare professional.
          </div>
        </div>

        <label className="text-sm font-semibold text-slate-700 block mb-2">Describe your symptoms</label>
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={symptoms}
              onChange={e => { setSymptoms(e.target.value); setResult(null); setIsUrgent(false); }}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/10 transition-all"
              placeholder="e.g., I have stomach pain after eating..."
            />
          </div>
          <button onClick={handleSearch} disabled={!symptoms.trim()} className="px-5 py-3 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
            Search
          </button>
        </div>
      </div>

      {/* Urgent Warning */}
      {isUrgent && (
        <div className="bg-red-50 border-2 border-red-300 rounded-xl p-6 mb-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center"><AlertTriangle size={24} className="text-white" /></div>
            <div>
              <h3 className="font-bold text-red-800">Your symptoms may require urgent medical attention</h3>
              <p className="text-sm text-red-600">Online consultation may not be appropriate for urgent or emergency situations.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            <button className="px-4 py-2 rounded-lg text-sm font-semibold bg-red-500 text-white hover:bg-red-600 transition-colors">Seek Emergency Care</button>
            <button className="px-4 py-2 rounded-lg text-sm font-semibold border border-red-300 text-red-700 hover:bg-red-100 transition-colors">Find Nearby Care</button>
            <button onClick={() => { setIsUrgent(false); setSymptoms(''); }} className="px-4 py-2 rounded-lg text-sm font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors">Continue to Doctor Discovery</button>
          </div>
        </div>
      )}

      {/* Results */}
      {result && !isUrgent && (
        <div className="space-y-5">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
            <div className="flex items-center gap-3 mb-2">
              <Stethoscope size={20} className="text-blue-600" />
              <div>
                <div className="text-xs text-blue-600 font-semibold uppercase tracking-wider">Suggested Specialty</div>
                <div className="text-lg font-bold text-blue-900">{result.specialty}</div>
              </div>
            </div>
            <p className="text-xs text-blue-600">Based on your description, a {result.specialty} specialist may be appropriate.</p>
          </div>

          {result.doctors.length > 0 ? (
            <div>
              <h3 className="font-bold text-slate-900 mb-3">Doctors you may want to consider</h3>
              <div className="space-y-3">
                {result.doctors.map(doc => (
                  <div key={doc.id} className="bg-white rounded-xl border border-slate-100 shadow-sm p-4 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer" onClick={() => navigate(`/patient/doctors/${doc.id}`)}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-sm">{doc.initials}</div>
                        <div>
                          <div className="font-bold text-sm text-slate-900">{doc.name}</div>
                          <div className="text-xs text-slate-500">{doc.experience} years · ₹{doc.fee} · ⭐ {doc.rating}</div>
                        </div>
                      </div>
                      <ArrowRight size={16} className="text-slate-300" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-8 bg-slate-50 rounded-xl">
              <p className="text-sm text-slate-500">No {result.specialty} doctors currently available.</p>
              <button onClick={() => navigate('/patient/doctors')} className="mt-3 px-4 py-2 rounded-lg text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700">Browse All Doctors</button>
            </div>
          )}

          <button onClick={() => navigate('/patient/doctors')} className="w-full py-3 rounded-lg text-sm font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors">
            View All Doctors
          </button>
        </div>
      )}

      {!result && !isUrgent && (
        <div className="text-center py-12 bg-slate-50 rounded-xl">
          <Search size={40} className="text-slate-300 mx-auto mb-3" />
          <h3 className="font-semibold text-slate-700 mb-1">Describe your symptoms</h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto">Enter what you're experiencing and we'll suggest the right type of specialist to consult.</p>
          <div className="flex flex-wrap gap-2 justify-center mt-4">
            {['Stomach pain', 'Skin rash', 'Headache', 'Chest pain', 'Joint pain', 'Fever'].map(s => (
              <button key={s} onClick={() => { setSymptoms(s); }} className="px-3 py-1.5 rounded-full text-xs font-medium bg-white border border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600 transition-colors">
                {s}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
