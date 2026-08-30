import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Role, User } from '../types';
import { mockPatients } from '../data/mockData';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (userId: string, password: string) => { success: boolean; error?: string };
  register: (data: Partial<User> & { password?: string }, role: Role) => { success: boolean; error?: string };
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthState | null>(null);

const demoPatient: User = {
  id: 'admin101',
  name: 'Sarah Johnson',
  email: 'sarah.johnson@email.com',
  phone: '+91 98765 43210',
  role: 'patient',
  dob: '1992-05-15',
  gender: 'Female',
  initials: 'SJ',
};

const demoDoctor: User = {
  id: 'doc101',
  name: 'Dr. Rajesh Kumar',
  email: 'rajesh.kumar@email.com',
  phone: '+91 98765 43220',
  role: 'doctor',
  specialization: 'Cardiology',
  qualification: 'MD, DM Cardiology',
  experience: 18,
  clinic: 'Apollo Hospital, Mumbai',
  verified: true,
  initials: 'RK',
};

const USERS_KEY = 'yc-users';
const AUTH_KEY = 'yc-auth';

function getStoredUsers(): Record<string, { password: string; user: User }> {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '{}');
  } catch { return {}; }
}

function storeUser(userId: string, password: string, user: User) {
  const users = getStoredUsers();
  users[userId] = { password, user };
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(AUTH_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setUser(parsed);
      } catch { localStorage.removeItem(AUTH_KEY); }
    }
    setLoading(false);
  }, []);

  const login = (userId: string, password: string): { success: boolean; error?: string } => {
    // Check demo credentials
    if (userId === 'admin101' && password === '101') {
      setUser(demoPatient);
      localStorage.setItem(AUTH_KEY, JSON.stringify(demoPatient));
      return { success: true };
    }
    if (userId === 'doc101' && password === '101') {
      setUser(demoDoctor);
      localStorage.setItem(AUTH_KEY, JSON.stringify(demoDoctor));
      return { success: true };
    }

    // Check registered users
    const users = getStoredUsers();
    const entry = users[userId];
    if (entry && entry.password === password) {
      setUser(entry.user);
      localStorage.setItem(AUTH_KEY, JSON.stringify(entry.user));
      return { success: true };
    }

    return { success: false, error: 'Invalid User ID or password.' };
  };

  const register = (data: Partial<User> & { password?: string }, role: Role): { success: boolean; error?: string } => {
    const email = data.email || '';
    const users = getStoredUsers();
    if (users[email]) {
      return { success: false, error: 'An account with this email already exists.' };
    }

    const name = data.name || 'New User';
    const newUser: User = {
      id: email,
      name,
      email,
      phone: data.phone || '',
      role,
      dob: data.dob,
      gender: data.gender,
      specialization: data.specialization,
      qualification: data.qualification,
      experience: data.experience,
      clinic: data.clinic,
      verified: role === 'doctor' ? false : undefined,
      initials: name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2),
    };

    storeUser(email, data.password || '', newUser);
    setUser(newUser);
    localStorage.setItem(AUTH_KEY, JSON.stringify(newUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(AUTH_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
