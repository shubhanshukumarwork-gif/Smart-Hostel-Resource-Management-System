import { useState } from 'react';
import { GraduationCap, Shield, User, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { UserRole, AuthUser } from '../types';
import { admins, wardens, students } from '../store';

interface LoginPageProps {
  onLogin: (user: AuthUser) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const roles = [
    { key: 'admin' as UserRole, label: 'Administrator', icon: Shield, color: 'from-blue-600 to-indigo-700', desc: 'Full system control' },
    { key: 'warden' as UserRole, label: 'Warden', icon: User, color: 'from-teal-500 to-cyan-600', desc: 'Hostel operations' },
    { key: 'student' as UserRole, label: 'Student', icon: GraduationCap, color: 'from-emerald-500 to-teal-600', desc: 'Personal dashboard' },
  ];

  const handleLogin = async () => {
    setError('');
    setIsLoading(true);

    await new Promise(r => setTimeout(r, 600));

    let user: AuthUser | null = null;

    if (selectedRole === 'admin') {
      const admin = admins.find(a => a.email === email && a.password === password);
      if (admin) user = { id: admin.admin_id, name: admin.name, email: admin.email, role: 'admin' };
    } else if (selectedRole === 'warden') {
      const warden = wardens.find(w => w.email === email && w.password === password);
      if (warden) user = { id: warden.warden_id, name: warden.name, email: warden.email, role: 'warden' };
    } else {
      const student = students.find(s => s.email === email && s.password === password);
      if (student) user = { id: student.student_id, name: student.name, email: student.email, role: 'student' };
    }

    setIsLoading(false);

    if (user) {
      onLogin(user);
    } else {
      setError('Invalid email or password. Please try again.');
    }
  };

  const quickLogin = (role: UserRole) => {
    if (role === 'admin') { setEmail('admin@hostel.com'); setPassword('admin123'); }
    else if (role === 'warden') { setEmail('suresh@hostel.com'); setPassword('warden123'); }
    else { setEmail('aarav@student.com'); setPassword('student123'); }
    setSelectedRole(role);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-emerald-50/30 flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-teal-500 rounded-2xl mb-4 shadow-lg shadow-blue-500/25">
            <GraduationCap className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-1">HostelManage</h1>
          <p className="text-gray-500 text-sm">Student Resource Management System</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-xl p-8">
          {/* Role Selection */}
          <div className="grid grid-cols-3 gap-2 mb-6">
            {roles.map(role => (
              <button
                key={role.key}
                onClick={() => { setSelectedRole(role.key); setError(''); }}
                className={`relative p-3 rounded-xl border-2 transition-all duration-300 text-center ${
                  selectedRole === role.key
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300 bg-gray-50/50'
                }`}
              >
                <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br ${role.color} mb-2 mx-auto shadow-lg`}>
                  <role.icon size={18} className="text-white" />
                </div>
                <p className={`text-xs font-semibold ${selectedRole === role.key ? 'text-blue-700' : 'text-gray-600'}`}>
                  {role.label}
                </p>
              </button>
            ))}
          </div>

          {/* Form */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={e => { setEmail(e.target.value); setError(''); }}
                placeholder="Enter your email"
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError(''); }}
                  placeholder="Enter your password"
                  onKeyDown={e => e.key === 'Enter' && handleLogin()}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-400 pr-11 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="px-4 py-2.5 bg-red-50 border border-red-100 rounded-lg text-red-700 text-sm">
                {error}
              </div>
            )}

            <button
              onClick={handleLogin}
              disabled={isLoading || !email || !password}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-teal-500 text-white rounded-lg font-semibold text-sm hover:from-blue-700 hover:to-teal-600 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Sign In <ArrowRight size={16} /></>
              )}
            </button>
          </div>

          {/* Quick Login */}
          <div className="mt-6 pt-5 border-t border-gray-100">
            <p className="text-[11px] text-gray-400 text-center mb-3">Quick Demo Access</p>
            <div className="grid grid-cols-3 gap-2">
              {roles.map(role => (
                <button
                  key={role.key}
                  onClick={() => quickLogin(role.key)}
                  className="px-3 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-100 rounded-lg text-[11px] text-gray-600 hover:text-gray-800 transition-all font-medium"
                >
                  {role.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="text-center text-[11px] text-gray-400 mt-6">
          © 2025 Hostel Management System. All rights reserved.
        </p>
      </div>
    </div>
  );
}