import { Users, DoorOpen, Zap, MessageSquareWarning, CreditCard, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { students, rooms, complaints, payments, electricityUsage, getRoomOccupancy } from '../store';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function AdminDashboard() {
  const totalStudents = students.length;
  const totalRooms = rooms.length;
  const occupiedRooms = rooms.filter(r => r.status === 'occupied').length;
  const availableRooms = rooms.filter(r => r.status === 'available').length;
  const pendingComplaints = complaints.filter(c => c.status === 'pending').length;
  const totalRevenue = payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0);
  const pendingPayments = payments.filter(p => p.status === 'pending' || p.status === 'overdue').length;
  const totalUnits = electricityUsage.filter(e => e.month === '2025-01').reduce((sum, e) => sum + e.units_consumed, 0);

  const stats = [
    { label: 'Total Students', value: totalStudents, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Occupied Rooms', value: `${occupiedRooms}/${totalRooms}`, icon: DoorOpen, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Pending Complaints', value: pendingComplaints, icon: MessageSquareWarning, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Revenue Collected', value: `₹${(totalRevenue / 1000).toFixed(0)}K`, icon: CreditCard, color: 'text-violet-600', bg: 'bg-violet-50' },
    { label: 'Pending Payments', value: pendingPayments, icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50' },
    { label: 'Electricity (Jan)', value: `${totalUnits} kWh`, icon: Zap, color: 'text-cyan-600', bg: 'bg-cyan-50' },
  ];

  const roomChartData = rooms.filter(r => r.status !== 'maintenance').map(r => ({
    room: r.room_number,
    occupancy: getRoomOccupancy(r.room_id),
    capacity: r.capacity,
  }));

  const complaintPieData = [
    { name: 'Pending', value: complaints.filter(c => c.status === 'pending').length, color: '#f59e0b' },
    { name: 'In Progress', value: complaints.filter(c => c.status === 'in-progress').length, color: '#3b82f6' },
    { name: 'Resolved', value: complaints.filter(c => c.status === 'resolved').length, color: '#10b981' },
    { name: 'Rejected', value: complaints.filter(c => c.status === 'rejected').length, color: '#ef4444' },
  ].filter(d => d.value > 0);

  const roomPieData = [
    { name: 'Available', value: availableRooms, color: '#10b981' },
    { name: 'Occupied', value: occupiedRooms, color: '#3b82f6' },
    { name: 'Maintenance', value: rooms.filter(r => r.status === 'maintenance').length, color: '#f59e0b' },
  ];

  const recentComplaints = [...complaints].sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Overview of hostel management metrics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className={`rounded-xl p-5 ${stat.bg} border border-gray-100 hover:shadow-md transition-shadow`}>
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

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Room Occupancy Chart */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Room Occupancy</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={roomChartData} barGap={4}>
              <XAxis dataKey="room" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} domain={[0, 2]} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }} />
              <Bar dataKey="occupancy" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Current" />
              <Bar dataKey="capacity" fill="#e2e8f0" radius={[4, 4, 0, 0]} name="Capacity" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Charts */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Room Status</h3>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={roomPieData} cx="50%" cy="50%" innerRadius={40} outerRadius={65} dataKey="value" stroke="none">
                  {roomPieData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1 mt-2">
              {roomPieData.map((d, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-gray-600">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                  <span>{d.name}: {d.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Complaints</h3>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={complaintPieData} cx="50%" cy="50%" innerRadius={40} outerRadius={65} dataKey="value" stroke="none">
                  {complaintPieData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1 mt-2">
              {complaintPieData.map((d, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-gray-600">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                  <span>{d.name}: {d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Complaints */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Recent Complaints</h3>
        <div className="space-y-3">
          {recentComplaints.map(c => {
            const student = students.find(s => s.student_id === c.student_id);
            const statusIcon = c.status === 'resolved' ? <CheckCircle size={16} className="text-emerald-500" /> :
              c.status === 'pending' ? <Clock size={16} className="text-amber-500" /> :
              <AlertTriangle size={16} className="text-blue-500" />;
            return (
              <div key={c.complaint_id} className="flex items-center gap-4 p-3 rounded-lg bg-gray-50/80 hover:bg-gray-50 transition-colors">
                <div className="shrink-0">{statusIcon}</div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-gray-900 truncate">{c.description}</p>
                  <p className="text-xs text-gray-500 mt-0.5">by {student?.name} · {c.category} · {c.created_at}</p>
                </div>
                <span className={`shrink-0 text-xs font-medium px-2.5 py-1 rounded-full capitalize ${
                  c.status === 'resolved' ? 'bg-emerald-100 text-emerald-700' :
                  c.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                  'bg-blue-100 text-blue-700'
                }`}>{c.status.replace('-', ' ')}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}