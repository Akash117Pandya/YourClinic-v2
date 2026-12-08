import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { AppProvider } from './contexts/AppContext';
import { ToastProvider } from './contexts/ToastContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { AppLayout } from './components/layout/AppLayout';

// Public
import { HomePage } from './pages/public/HomePage';

// Auth
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';

// Patient
import { PatientDashboard } from './pages/patient/DashboardPage';
import { FindDoctorsPage } from './pages/patient/FindDoctorsPage';
import { DoctorProfilePage as PatientDoctorProfilePage } from './pages/patient/DoctorProfilePage';
import { BookAppointmentPage } from './pages/patient/BookAppointmentPage';
import { AppointmentsPage } from './pages/patient/AppointmentsPage';
import { AppointmentDetailsPage } from './pages/patient/AppointmentDetailsPage';
import { DocumentsPage } from './pages/patient/DocumentsPage';
import { ConsultationsPage } from './pages/patient/ConsultationsPage';
import { ConsultationDetailPage } from './pages/patient/ConsultationDetailPage';
import { ConsultationPage } from './pages/patient/ConsultationPage';
import { WaitingRoomPage } from './pages/patient/WaitingRoomPage';
import { ProfilePage } from './pages/patient/ProfilePage';
import { HealthTimelinePage } from './pages/patient/HealthTimelinePage';
import { MedicationsPage } from './pages/patient/MedicationsPage';
import { FamilyPage } from './pages/patient/FamilyPage';
import { SmartFinderPage } from './pages/patient/SmartFinderPage';
import { SettingsPage } from './pages/patient/SettingsPage';

// Doctor
import { DoctorDashboard } from './pages/doctor/DoctorDashboardPage';
import { DoctorAppointmentsPage } from './pages/doctor/DoctorAppointmentsPage';
import { DoctorPatientsPage } from './pages/doctor/DoctorPatientsPage';
import { DoctorDocumentsPage } from './pages/doctor/DoctorDocumentsPage';
import { DoctorConsultationsPage } from './pages/doctor/DoctorConsultationsPage';
import { DoctorConsultationPage } from './pages/doctor/DoctorConsultationPage';
import { DoctorAvailabilityPage } from './pages/doctor/DoctorAvailabilityPage';
import { DoctorProfilePage as DoctorDoctorProfilePage } from './pages/doctor/DoctorProfilePage';

/**
 * When the app is served from a sub-path (GitHub Pages project site), the
 * router must strip that prefix, otherwise no route ever matches and the page
 * renders blank. BASE_URL mirrors vite.config.ts `base` and ends with a slash,
 * which BrowserRouter does not want, so it is trimmed here.
 */
const basename = import.meta.env.BASE_URL.replace(/\/+$/, '');

function AuthRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/patient/*" element={<AppLayout><PatientRoutes /></AppLayout>} />
      <Route path="/doctor/*" element={<AppLayout><DoctorRoutes /></AppLayout>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function PatientRoutes() {
  return (
    <Routes>
      <Route path="dashboard" element={<PatientDashboard />} />
      <Route path="doctors" element={<FindDoctorsPage />} />
      <Route path="doctors/:id" element={<PatientDoctorProfilePage />} />
      <Route path="book/:id" element={<BookAppointmentPage />} />
      <Route path="appointments" element={<AppointmentsPage />} />
      <Route path="appointments/:id" element={<AppointmentDetailsPage />} />
      <Route path="documents" element={<DocumentsPage />} />
      <Route path="consultations" element={<ConsultationsPage />} />
      <Route path="consultations/:id" element={<ConsultationDetailPage />} />
      <Route path="consultation/:id" element={<ConsultationPage />} />
      <Route path="waiting/:id" element={<WaitingRoomPage />} />
      <Route path="profile" element={<ProfilePage />} />
      <Route path="timeline" element={<HealthTimelinePage />} />
      <Route path="medications" element={<MedicationsPage />} />
      <Route path="family" element={<FamilyPage />} />
      <Route path="smart-finder" element={<SmartFinderPage />} />
      <Route path="settings" element={<SettingsPage />} />
      <Route path="*" element={<Navigate to="dashboard" replace />} />
    </Routes>
  );
}

function DoctorRoutes() {
  return (
    <Routes>
      <Route path="dashboard" element={<DoctorDashboard />} />
      <Route path="appointments" element={<DoctorAppointmentsPage />} />
      <Route path="patients" element={<DoctorPatientsPage />} />
      <Route path="documents" element={<DoctorDocumentsPage />} />
      <Route path="consultations" element={<DoctorConsultationsPage />} />
      <Route path="consultation/:id" element={<DoctorConsultationPage />} />
      <Route path="availability" element={<DoctorAvailabilityPage />} />
      <Route path="profile" element={<DoctorDoctorProfilePage />} />
      <Route path="*" element={<Navigate to="dashboard" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <AuthProvider>
        <ThemeProvider>
          <ToastProvider>
            <AppProvider>
              <AuthRoutes />
            </AppProvider>
          </ToastProvider>
        </ThemeProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
