import { useState } from 'react';
import { AuthUser } from './types';
import LoginPage from './components/LoginPage';
import Sidebar from './components/Sidebar';
import AdminDashboard from './pages/AdminDashboard';
import WardenDashboard from './pages/WardenDashboard';
import StudentDashboard from './pages/StudentDashboard';
import StudentsPage from './pages/StudentsPage';
import RoomsPage from './pages/RoomsPage';
import ElectricityPage from './pages/ElectricityPage';
import ComplaintsPage from './pages/ComplaintsPage';
import PaymentsPage from './pages/PaymentsPage';
import LeaveRequestsPage from './pages/LeaveRequestsPage';
import WardensPage from './pages/WardensPage';
import ProfilePage from './pages/ProfilePage';
import RoomDetailsPage from './pages/RoomDetailsPage';
import { Bell, Search, ChevronLeft } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [notificationCount] = useState(3);

  const handleLogin = (authUser: AuthUser) => {
    setUser(authUser);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('dashboard');
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        if (user.role === 'admin') return <AdminDashboard />;
        if (user.role === 'warden') return <WardenDashboard user={user} />;
        return <StudentDashboard user={user} />;
      case 'students':
        return <StudentsPage />;
      case 'rooms':
        return <RoomsPage user={user} />;
      case 'electricity':
        return <ElectricityPage />;
      case 'complaints':
        return <ComplaintsPage user={user} />;
      case 'payments':
        return <PaymentsPage user={user} />;
      case 'leave':
        return <LeaveRequestsPage user={user} />;
      case 'wardens':
        return <WardensPage />;
      case 'profile':
        return <ProfilePage user={user} />;
      case 'room-details':
        return <RoomDetailsPage user={user} />;
      default:
        return <AdminDashboard />;
    }
  };

  const pageTitle: Record<string, string> = {
    dashboard: 'Dashboard',
    students: 'Student Management',
    rooms: 'Room Management',
    electricity: 'Electricity Monitoring',
    complaints: 'Complaint Management',
    payments: 'Payment Tracking',
    leave: 'Leave Requests',
    wardens: 'Staff Management',
    profile: 'My Profile',
    'room-details': 'My Room',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar
        user={user}
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        onLogout={handleLogout}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'ml-[72px]' : 'ml-60'}`}>
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm">
          <div className="flex items-center justify-between px-6 h-16">
            <div className="flex items-center gap-4">
              {sidebarCollapsed && (
                <button
                  onClick={() => setSidebarCollapsed(false)}
                  className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>
              )}
              <h2 className="text-lg font-semibold text-gray-900">{pageTitle[currentPage] || 'Dashboard'}</h2>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Search */}
              <div className="relative hidden md:block">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-9 pr-4 py-2 w-64 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all"
                />
              </div>

              {/* Notifications */}
              <button className="relative p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-colors">
                <Bell size={20} />
                {notificationCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 flex items-center justify-center min-w-[16px] h-4 px-1 text-xs font-bold text-white bg-red-500 rounded-full">
                    {notificationCount}
                  </span>
                )}
              </button>

              {/* User Menu */}
              <div className="flex items-center gap-3 pl-3 border-l border-gray-200">
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">{user.name.split(' ')[0]}</p>
                  <p className="text-xs text-gray-500 capitalize">{user.role}</p>
                </div>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md ${
                  user.role === 'admin' ? 'bg-blue-600' :
                  user.role === 'warden' ? 'bg-teal-600' :
                  'bg-emerald-600'
                }`}>
                  {user.name.charAt(0)}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6 pb-10">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}