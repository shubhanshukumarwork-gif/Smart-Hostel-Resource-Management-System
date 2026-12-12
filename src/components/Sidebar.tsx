import {
  LayoutDashboard, Users, DoorOpen, Zap, MessageSquareWarning,
  CreditCard, CalendarClock, UserCog, LogOut, User, ChevronLeft, ChevronRight
} from 'lucide-react';
import { AuthUser, UserRole } from '../types';

interface SidebarProps {
  user: AuthUser;
  currentPage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  collapsed: boolean;
  onToggle: () => void;
}

interface NavItem {
  key: string;
  label: string;
  icon: React.ReactNode;
  roles: UserRole[];
}

const navItems: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} />, roles: ['admin', 'warden', 'student'] },
  { key: 'students', label: 'Students', icon: <Users size={18} />, roles: ['admin'] },
  { key: 'rooms', label: 'Rooms', icon: <DoorOpen size={18} />, roles: ['admin', 'warden'] },
  { key: 'electricity', label: 'Electricity', icon: <Zap size={18} />, roles: ['admin'] },
  { key: 'complaints', label: 'Complaints', icon: <MessageSquareWarning size={18} />, roles: ['admin', 'warden', 'student'] },
  { key: 'payments', label: 'Payments', icon: <CreditCard size={18} />, roles: ['admin', 'student'] },
  { key: 'leave', label: 'Leave Requests', icon: <CalendarClock size={18} />, roles: ['admin', 'warden', 'student'] },
  { key: 'wardens', label: 'Staff', icon: <UserCog size={18} />, roles: ['admin'] },
  { key: 'profile', label: 'My Profile', icon: <User size={18} />, roles: ['student'] },
  { key: 'room-details', label: 'My Room', icon: <DoorOpen size={18} />, roles: ['student'] },
];

const roleColors: Record<UserRole, string> = {
  admin: 'text-blue-600',
  warden: 'text-teal-600',
  student: 'text-emerald-600',
};

const roleLabels: Record<UserRole, string> = {
  admin: 'Administrator',
  warden: 'Warden',
  student: 'Student',
};

export default function Sidebar({ user, currentPage, onNavigate, onLogout, collapsed, onToggle }: SidebarProps) {
  const filteredItems = navItems.filter(item => item.roles.includes(user.role));
  const roleColor = roleColors[user.role];
  const roleLabel = roleLabels[user.role];

  return (
    <aside className={`fixed left-0 top-0 h-screen bg-white border-r border-gray-200 transition-all duration-300 z-40 ${
      collapsed ? 'w-[72px]' : 'w-60'
    } shadow-lg`}>
      {/* Logo Section */}
      <div className="flex items-center justify-center h-16 border-b border-gray-100 px-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-md">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><line x1="14" y1="2" x2="14" y2="18"/><line x1="10" y1="6" x2="18" y2="6"/><line x1="10" y1="10" x2="18" y2="10"/><line x1="10" y1="14" x2="18" y2="14"/><line x1="10" y1="18" x2="18" y2="18"/></svg>
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <h1 className="text-lg font-bold text-gray-900 leading-tight">HostelManage</h1>
              <p className="text-xs text-gray-400">Student Portal</p>
            </div>
          )}
        </div>
      </div>

      {/* User Info */}
      {!collapsed && (
        <div className="px-4 py-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-700 font-bold text-lg shadow-sm">
              {user.name.charAt(0)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-gray-900 truncate">{user.name}</p>
              <p className={`text-xs ${roleColor} font-medium`}>{roleLabel}</p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 py-3 px-2 overflow-y-auto">
        <div className="space-y-1">
          {filteredItems.map(item => {
            const isActive = currentPage === item.key;
            return (
              <button
                key={item.key}
                onClick={() => onNavigate(item.key)}
                title={collapsed ? item.label : undefined}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <span className={`shrink-0 ${isActive ? 'text-blue-600' : ''}`}>
                  {item.icon}
                </span>
                {!collapsed && (
                  <>
                    <span className="flex-1 text-left">{item.label}</span>
                    {isActive && (
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                    )}
                  </>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Bottom */}
      <div className="p-2 border-t border-gray-100">
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-lg transition-all mb-1"
          title={collapsed ? 'Expand' : 'Collapse'}
        >
          {!collapsed && <span>{collapsed ? 'Expand' : 'Collapse'}</span>}
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all"
          title="Logout"
        >
          {!collapsed && <span>Logout</span>}
          <LogOut size={16} />
        </button>
      </div>
    </aside>
  );
}