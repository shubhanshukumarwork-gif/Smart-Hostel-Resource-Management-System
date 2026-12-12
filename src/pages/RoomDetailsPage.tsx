import { DoorOpen, Users, Zap } from 'lucide-react';
import { students, rooms, electricityUsage, getStudentsByRoom } from '../store';
import { AuthUser } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface Props {
  user: AuthUser;
}

export default function RoomDetailsPage({ user }: Props) {
  const student = students.find(s => s.student_id === user.id);
  const room = student?.room_id ? rooms.find(r => r.room_id === student.room_id) : null;

  if (!room) {
    return (
      <div className="text-center py-16">
        <DoorOpen size={48} className="text-gray-300 mx-auto mb-4" />
        <p className="text-gray-400 text-sm">No room assigned yet</p>
      </div>
    );
  }

  const roommates = getStudentsByRoom(room.room_id);
  const usage = electricityUsage
    .filter(e => e.room_id === room.room_id)
    .sort((a, b) => a.month.localeCompare(b.month))
    .map(e => ({
      month: e.month.split('-')[1] + '/' + e.month.split('-')[0].slice(2),
      units: e.units_consumed,
    }));

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Room</h1>
        <p className="text-sm text-gray-500 mt-1">Room details and electricity usage</p>
      </div>

      {/* Room Card */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-xl bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-2xl shadow-md">
            {room.room_number}
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900">Room {room.room_number}</h2>
            <p className="text-gray-500 text-sm">Floor {room.floor} · Capacity {room.capacity}</p>
          </div>
          <div className="px-4 py-2 rounded-lg bg-emerald-50 text-emerald-700 text-sm font-medium capitalize">
            {room.status}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-50 rounded-lg p-4 text-center">
            <DoorOpen size={20} className="text-blue-500 mx-auto mb-1" />
            <p className="text-lg font-bold text-blue-700">{room.room_number}</p>
            <p className="text-[10px] text-blue-500 uppercase font-medium">Room Number</p>
          </div>
          <div className="bg-emerald-50 rounded-lg p-4 text-center">
            <Users size={20} className="text-emerald-500 mx-auto mb-1" />
            <p className="text-lg font-bold text-emerald-700">{roommates.length}/{room.capacity}</p>
            <p className="text-[10px] text-emerald-500 uppercase font-medium">Occupancy</p>
          </div>
          <div className="bg-cyan-50 rounded-lg p-4 text-center">
            <Zap size={20} className="text-cyan-500 mx-auto mb-1" />
            <p className="text-lg font-bold text-cyan-700">{usage.length > 0 ? usage[usage.length - 1].units : 0}</p>
            <p className="text-[10px] text-cyan-500 uppercase font-medium">kWh (Latest)</p>
          </div>
        </div>

        {/* Roommates */}
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Roommates</h3>
        <div className="space-y-2 mb-6">
          {roommates.map(s => (
            <div key={s.student_id} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50/80">
              <div className="w-9 h-9 rounded-md bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">
                {s.name.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{s.name} {s.student_id === user.id ? '(You)' : ''}</p>
                <p className="text-xs text-gray-500">{s.course} · Year {s.year}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Electricity chart */}
        {usage.length > 0 && (
          <>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Electricity Usage History</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={usage}>
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }} />
                <Bar dataKey="units" fill="#0891b2" radius={[4, 4, 0, 0]} name="kWh" />
              </BarChart>
            </ResponsiveContainer>
          </>
        )}
      </div>
    </div>
  );
}