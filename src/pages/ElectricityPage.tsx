import { useState } from 'react';
import { Zap, Plus, TrendingUp, TrendingDown } from 'lucide-react';
import { electricityUsage, rooms, getRoomNumber, generateId } from '../store';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import Modal from '../components/Modal';

export default function ElectricityPage() {
  const [selectedRoom, setSelectedRoom] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ room_id: '', month: '', units_consumed: 0 });
  const [, forceUpdate] = useState(0);

  const occupiedRooms = rooms.filter(r => r.status === 'occupied');

  const monthlyTotals: Record<string, number> = {};
  electricityUsage.forEach(e => {
    monthlyTotals[e.month] = (monthlyTotals[e.month] || 0) + e.units_consumed;
  });
  const monthlyData = Object.entries(monthlyTotals)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([month, total]) => ({
      month: month.split('-')[1] + '/' + month.split('-')[0].slice(2),
      total,
    }));

  const latestByRoom = occupiedRooms.map(r => {
    const usage = electricityUsage
      .filter(e => e.room_id === r.room_id)
      .sort((a, b) => b.month.localeCompare(a.month));
    const latest = usage[0];
    const previous = usage[1];
    const trend = latest && previous ? latest.units_consumed - previous.units_consumed : 0;
    return {
      room: r,
      latest: latest?.units_consumed || 0,
      month: latest?.month || 'N/A',
      trend,
    };
  }).sort((a, b) => b.latest - a.latest);

  const roomChartData = selectedRoom !== 'all'
    ? electricityUsage
        .filter(e => e.room_id === selectedRoom)
        .sort((a, b) => a.month.localeCompare(b.month))
        .map(e => ({
          month: e.month.split('-')[1] + '/' + e.month.split('-')[0].slice(2),
          units: e.units_consumed,
        }))
    : [];

  const totalUnitsThisMonth = electricityUsage
    .filter(e => e.month === '2025-01')
    .reduce((sum, e) => sum + e.units_consumed, 0);

  const handleAdd = () => {
    if (!form.room_id || !form.month || form.units_consumed <= 0) return;
    electricityUsage.push({
      usage_id: generateId('EU'),
      room_id: form.room_id,
      month: form.month,
      units_consumed: form.units_consumed,
      recorded_at: new Date().toISOString().split('T')[0],
    });
    setShowModal(false);
    setForm({ room_id: '', month: '', units_consumed: 0 });
    forceUpdate(n => n + 1);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Electricity Usage</h1>
          <p className="text-sm text-gray-500 mt-1">Monitor and track power consumption per room</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2.5 bg-teal-600 text-white rounded-lg text-sm font-semibold hover:bg-teal-700 transition-colors shadow-md">
          <Plus size={16} /> Record Usage
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Total (Jan 2025)</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{totalUnitsThisMonth} kWh</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-teal-100 flex items-center justify-center">
              <Zap size={22} className="text-teal-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Highest Consumer</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">Room {latestByRoom[0]?.room.room_number || 'N/A'}</p>
          <p className="text-xs text-gray-500 mt-0.5">{latestByRoom[0]?.latest || 0} kWh this month</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Avg per Room</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{occupiedRooms.length ? Math.round(totalUnitsThisMonth / occupiedRooms.length) : 0} kWh</p>
          <p className="text-xs text-gray-500 mt-0.5">Across {occupiedRooms.length} occupied rooms</p>
        </div>
      </div>

      {/* Room filter */}
      <div className="flex items-center gap-2 flex-wrap">
        <button onClick={() => setSelectedRoom('all')}
          className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-all ${
            selectedRoom === 'all' ? 'bg-blue-600 text-white border-blue-600 shadow-md' : 'bg-white text-gray-600 border-gray-200'
          }`}>All Rooms</button>
        {occupiedRooms.map(r => (
          <button key={r.room_id} onClick={() => setSelectedRoom(r.room_id)}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-all ${
              selectedRoom === r.room_id ? 'bg-blue-600 text-white border-blue-600 shadow-md' : 'bg-white text-gray-600 border-gray-200'
            }`}>Room {r.room_number}</button>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">
            {selectedRoom === 'all' ? 'Monthly Total Consumption' : `Room ${getRoomNumber(selectedRoom)} Usage Trend`}
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            {selectedRoom === 'all' ? (
              <BarChart data={monthlyData}>
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }} />
                <Bar dataKey="total" fill="#0891b2" radius={[4, 4, 0, 0]} name="kWh" />
              </BarChart>
            ) : (
              <LineChart data={roomChartData}>
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }} />
                <Line type="monotone" dataKey="units" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 4, fill: '#3b82f6' }} name="kWh" />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Room-wise Latest Usage</h3>
          <div className="space-y-2">
            {latestByRoom.map(item => (
              <div key={item.room.room_id} className="flex items-center gap-4 p-3 rounded-lg bg-gray-50/80 hover:bg-gray-50 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-teal-100 flex items-center justify-center text-teal-700 font-bold text-xs">
                  {item.room.room_number}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">Room {item.room.room_number}</p>
                  <p className="text-xs text-gray-500">Floor {item.room.floor}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-900">{item.latest} kWh</p>
                  <div className={`flex items-center gap-1 text-xs ${item.trend > 0 ? 'text-red-500' : 'text-emerald-500'}`}>
                    {item.trend > 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                    {Math.abs(item.trend)} kWh
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Record Electricity Usage" size="sm">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Room</label>
            <select value={form.room_id} onChange={e => setForm({ ...form, room_id: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all bg-white">
              <option value="">Select Room</option>
              {rooms.map(r => <option key={r.room_id} value={r.room_id}>Room {r.room_number}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Month (YYYY-MM)</label>
            <input type="month" value={form.month} onChange={e => setForm({ ...form, month: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Units Consumed (kWh)</label>
            <input type="number" value={form.units_consumed || ''} onChange={e => setForm({ ...form, units_consumed: Number(e.target.value) })}
              className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all" />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button onClick={() => setShowModal(false)} className="px-4 py-2.5 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">Cancel</button>
            <button onClick={handleAdd} className="px-6 py-2.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg shadow-md transition-colors">Record</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}