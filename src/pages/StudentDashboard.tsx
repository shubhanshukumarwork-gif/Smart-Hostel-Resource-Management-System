import { DoorOpen, MessageSquareWarning, CreditCard, CalendarClock, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { students, rooms, complaints, payments, leaveRequests, electricityUsage, getRoomNumber } from '../store';
import { AuthUser } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface Props {
  user: AuthUser;
}

export default function StudentDashboard({ user }: Props) {
  const student = students.find(s => s.student_id === user.id);
  const room = student?.room_id ? rooms.find(r => r.room_id === student.room_id) : null;
  const myComplaints = complaints.filter(c => c.student_id === user.id);
  const myPayments = payments.filter(p => p.student_id === user.id);
  const myLeaves = leaveRequests.filter(l => l.student_id === user.id);
  const roomElectricity = student?.room_id ? electricityUsage.filter(e => e.room_id === student.room_id) : [];

  const pendingComplaints = myComplaints.filter(c => c.status === 'pending' || c.status === 'in-progress').length;
  const pendingPayments = myPayments.filter(p => p.status === 'pending' || p.status === 'overdue').reduce((sum, p) => sum + p.amount, 0);
  const pendingLeaves = myLeaves.filter(l => l.status === 'pending').length;

  const stats = [
    { label: 'Room Number', value: room?.room_number || 'N/A', icon: DoorOpen, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Active Complaints', value: pendingComplaints, icon: MessageSquareWarning, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Pending Dues', value: pendingPayments > 0 ? `₹${pendingPayments.toLocaleString()}` : '₹0', icon: CreditCard, color: 'text-red-600', bg: 'bg-red-50' },
    { label: 'Pending Leaves', value: pendingLeaves, icon: CalendarClock, color: 'text-violet-600', bg: 'bg-violet-50' },
  ];

  const electricityData = roomElectricity.map(e => ({
    month: e.month.split('-')[1] + '/' + e.month.split('-')[0].slice(2),
    units: e.units_consumed,
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Welcome, {student?.name || user.name}!</h1>
        <p className="text-sm text-gray-500 mt-1">{student?.course} — Year {student?.year} · Room {getRoomNumber(student?.room_id || null)}</p>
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
        {/* Electricity Chart */}
        {electricityData.length > 0 && (
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Room Electricity Usage</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={electricityData}>
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }} />
                <Bar dataKey="units" fill="#0891b2" radius={[4, 4, 0, 0]} name="kWh" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* My Complaints */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">My Complaints</h3>
          {myComplaints.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-8">No complaints raised</p>
          ) : (
            <div className="space-y-3">
              {myComplaints.slice(0, 4).map(c => {
                const statusIcon = c.status === 'resolved' ? <CheckCircle size={16} className="text-emerald-500" /> :
                  c.status === 'pending' ? <Clock size={16} className="text-amber-500" /> :
                  <AlertTriangle size={16} className="text-blue-500" />;
                return (
                  <div key={c.complaint_id} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50/80">
                    {statusIcon}
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-gray-900 truncate">{c.description}</p>
                      <p className="text-xs text-gray-500">{c.category} · {c.created_at}</p>
                    </div>
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full capitalize ${
                      c.status === 'resolved' ? 'bg-emerald-100 text-emerald-700' :
                      c.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>{c.status.replace('-', ' ')}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Payment History */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Recent Payments</h3>
        {myPayments.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-8">No payment records</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                  <th className="pb-3 pr-4">Description</th>
                  <th className="pb-3 pr-4">Amount</th>
                  <th className="pb-3 pr-4">Date</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {myPayments.map(p => (
                  <tr key={p.payment_id} className="hover:bg-gray-50/50">
                    <td className="py-3 pr-4 font-medium text-gray-900">{p.description}</td>
                    <td className="py-3 pr-4 text-gray-700">₹{p.amount.toLocaleString()}</td>
                    <td className="py-3 pr-4 text-gray-500">{p.payment_date || '—'}</td>
                    <td className="py-3">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full capitalize ${
                        p.status === 'paid' ? 'bg-emerald-100 text-emerald-700' :
                        p.status === 'overdue' ? 'bg-red-100 text-red-700' :
                        'bg-amber-100 text-amber-700'
                      }`}>{p.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}