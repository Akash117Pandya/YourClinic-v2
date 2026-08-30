import { useParams, useNavigate } from 'react-router-dom';
import { mockDoctors } from '../../data/mockData';
import { VerifiedBadge, Badge } from '../../components/ui/Avatar';
import { DoctorImage } from '../../components/ui/DoctorImage';
import { Star, MapPin, Clock, GraduationCap, Globe, ArrowLeft, Calendar, ShieldCheck, Award, CheckCircle } from 'lucide-react';

export function DoctorProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const doctor = mockDoctors.find(d => d.id === id);

  if (!doctor) return (
    <div className="text-center py-20">
      <h2 className="text-xl font-bold text-slate-900">Doctor not found</h2>
      <button onClick={() => navigate('/patient/doctors')} className="mt-4 text-blue-600 font-semibold hover:underline">Back to Find Doctors</button>
    </div>
  );

  return (
    <div className="animate-fade-in max-w-5xl">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 transition-colors mb-5 font-medium">
        <ArrowLeft size={16} /> Back
      </button>

      {/* Profile Header */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden mb-5">
        <div className="h-28 bg-gradient-to-r from-blue-600 to-purple-700 relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.1),transparent_50%)]" />
        </div>
        <div className="px-6 pb-6 -mt-12 relative">
          <div className="flex items-end gap-4 mb-4">
            <DoctorImage src={doctor.profileImage} initials={doctor.initials} name={doctor.name} size="xl" className="border-4 border-white shadow-lg" />
            <div className="pb-1">
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-slate-900">{doctor.name}</h1>
                {doctor.verified && <VerifiedBadge />}
              </div>
              <p className="text-sm text-purple-600 font-medium">{doctor.specialization}</p>
            </div>
            <button onClick={() => navigate(`/patient/book/${doctor.id}`)} className="ml-auto mb-1 px-6 py-2.5 rounded-lg text-sm font-semibold bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-600/25 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200">
              Book Appointment
            </button>
          </div>
          <div className="flex items-center gap-5 text-sm text-slate-500 flex-wrap">
            <span className="flex items-center gap-1.5"><Clock size={15} className="text-slate-400" /> {doctor.experience} years experience</span>
            <span className="flex items-center gap-1.5"><Star size={15} className="text-amber-400 fill-amber-400" /> {doctor.rating} ({doctor.reviews} reviews)</span>
            <span className="flex items-center gap-1.5"><MapPin size={15} className="text-slate-400" /> {doctor.location}</span>
            <span className="font-bold text-slate-900">₹{doctor.fee} <span className="text-xs font-normal text-slate-400">/ consultation</span></span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-5">
          {/* Why This Doctor */}
          {doctor.whyThisDoctor && doctor.whyThisDoctor.length > 0 && (
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100 p-5">
              <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                <Award size={18} className="text-blue-600" /> Why This Doctor?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {doctor.whyThisDoctor.map((reason, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-slate-700">
                    <CheckCircle size={16} className="text-emerald-500 flex-shrink-0" />
                    {reason}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
            <h3 className="font-bold text-slate-900 mb-2">About</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{doctor.about}</p>
          </div>

          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
            <h3 className="font-bold text-slate-900 mb-3">Areas of Expertise</h3>
            <div className="flex flex-wrap gap-2">
              {doctor.expertise.map(exp => <Badge key={exp} variant="blue">{exp}</Badge>)}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
            <h3 className="font-bold text-slate-900 mb-3">Education & Qualifications</h3>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center"><GraduationCap size={20} className="text-blue-600" /></div>
              <div>
                <div className="font-semibold text-sm text-slate-900">{doctor.qualification}</div>
                <div className="text-xs text-slate-500">{doctor.experience}+ years of clinical experience</div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Verification Details */}
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
            <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
              <ShieldCheck size={16} className="text-blue-600" /> Verification Details
            </h3>
            {doctor.verificationStatus === 'verified' ? (
              <div className="space-y-2">
                <div className="flex items-center gap-2 p-2 rounded-lg bg-emerald-50 border border-emerald-100">
                  <CheckCircle size={16} className="text-emerald-500" />
                  <span className="text-sm font-semibold text-emerald-700">Verified Doctor</span>
                </div>
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between"><span className="text-slate-500">Qualification</span><span className="font-medium">{doctor.qualification}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500">Registration</span><span className="font-medium text-emerald-600">Verified</span></div>
                  <div className="flex justify-between"><span className="text-slate-500">Identity</span><span className="font-medium text-emerald-600">Verified</span></div>
                  {doctor.verificationDate && <div className="flex justify-between"><span className="text-slate-500">Verified on</span><span className="font-medium">{doctor.verificationDate}</span></div>}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 p-2 rounded-lg bg-amber-50 border border-amber-100">
                <Clock size={16} className="text-amber-500" />
                <span className="text-sm font-semibold text-amber-700">Verification Pending</span>
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
            <h3 className="font-bold text-slate-900 mb-3">Quick Info</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm"><Globe size={16} className="text-slate-400" /><div><div className="font-medium text-slate-700">Languages</div><div className="text-xs text-slate-500">{doctor.languages.join(', ')}</div></div></div>
              <div className="flex items-center gap-3 text-sm"><Clock size={16} className="text-slate-400" /><div><div className="font-medium text-slate-700">Consultation Fee</div><div className="text-xs text-slate-500">₹{doctor.fee}</div></div></div>
              <div className="flex items-center gap-3 text-sm"><MapPin size={16} className="text-slate-400" /><div><div className="font-medium text-slate-700">Location</div><div className="text-xs text-slate-500">{doctor.location}</div></div></div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
            <h3 className="font-bold text-slate-900 mb-3">Available Slots</h3>
            <div className="grid grid-cols-3 gap-1.5">
              {doctor.availability.map(slot => (
                <div key={slot} className="py-2 rounded-lg border border-slate-200 text-center text-xs font-medium text-slate-600 hover:border-blue-400 hover:bg-blue-50 cursor-pointer transition-all">{slot}</div>
              ))}
            </div>
          </div>

          <button onClick={() => navigate(`/patient/book/${doctor.id}`)} className="w-full py-3 rounded-lg text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-600/25 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2">
            <Calendar size={16} /> Book Appointment
          </button>
        </div>
      </div>
    </div>
  );
}
