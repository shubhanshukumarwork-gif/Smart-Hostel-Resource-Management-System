import { Users, DoorOpen, MessageSquareWarning, CalendarClock, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { students, rooms, complaints, leaveRequests, getRoomOccupancy } from '../store';
import { AuthUser } from '../types';

interface Props {
  user: AuthUser;
}

export default function WardenDashboard({ user }: Props) {
  const wardenComplaints = complaints.filter(c => c.warden_id === user.id || c.warden_id === null);
  const wardenLeaves = leaveRequests.filter(l => l.warden_id === user.id || l.warden_id === null);
  const pendingComplaints = wardenComplaints.filter(c => c.status === 'pending').length;
  const pendingLeaves = wardenLeaves.filter(l => l.status === 'pending').length;
  const occupiedRooms = rooms.filter(r => r.status === 'occupied').length;

  const stats = [
    { label: 'Total Students', value: students.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Occupied Rooms', value: occupiedRooms, icon: DoorOpen, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Pending Complaints', value: pendingComplaints, icon: MessageSquareWarning, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Pending Leaves', value: pendingLeaves, icon: CalendarClock, color: 'text-violet-600', bg: 'bg-violet-50' },
  ];

  const recentComplaints = [...wardenComplaints].sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 5);
  const recentLeaves = [...wardenLeaves].filter(l => l.status === 'pending').slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Welcome, {user.name}</h1>
        <p className="text-sm text-gray-500 mt-1">Warden Dashboard — Monitor hostel activities</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className={`rounded-xl p-5 ${stat.bg} border border-gray-100`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">{stat.label}</p>
                <p className={`text-2xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.bg} border border-gray-200`}>
                <stat.icon size={22} className={stat.color} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Complaints */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Recent Complaints</h3>
          <div className="space-y-3">
            {recentComplaints.map(c => {
              const student = students.find(s => s.student_id === c.student_id);
              const statusIcon = c.status === 'resolved' ? <CheckCircle size={16} className="text-emerald-500" /> :
                c.status === 'pending' ? <Clock size={16} className="text-amber-500" /> :
                <AlertTriangle size={16} className="text-blue-500" />;
              return (
                <div key={c.complaint_id} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50/80">
                  {statusIcon}
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900 truncate">{c.description}</p>
                    <p className="text-xs text-gray-500">{student?.name} · {c.created_at}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Leave Requests */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Pending Leave Requests</h3>
          {recentLeaves.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-8">No pending leave requests</p>
          ) : (
            <div className="space-y-3">
              {recentLeaves.map(l => {
                const student = students.find(s => s.student_id === l.student_id);
                return (
                  <div key={l.leave_id} className="p-3 rounded-lg bg-gray-50/80">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium text-gray-900">{student?.name}</p>
                      <span className="text-xs bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full font-medium">Pending</span>
                    </div>
                    <p className="text-xs text-gray-500">{l.from_date} → {l.to_date}</p>
                    <p className="text-xs text-gray-600 mt-1">{l.reason}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Room Overview */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Room Overview</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {rooms.map(room => {
            const occ = getRoomOccupancy(room.room_id);
            const isFull = occ >= room.capacity;

            return (
              <div key={room.room_id} className={`p-3 rounded-lg border text-center transition-all ${
                room.status === 'maintenance' ? 'bg-orange-50 border-orange-200' :
                isFull ? 'bg-blue-50 border-blue-200' :
                'bg-emerald-50 border-emerald-200'
              }`}>
                <p className="text-lg font-bold text-gray-900">{room.room_number}</p>
                <p className="text-xs text-gray-500">Floor {room.floor}</p>
                <p className="text-xs font-medium mt-1">
                  {room.status === 'maintenance' ? (
                    <span className="text-orange-600">Maintenance</span>
                  ) : (
                    <span className={isFull ? 'text-blue-600' : 'text-emerald-600'}>
                      {occ}/{room.capacity} beds
                    </span>
                  )}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}