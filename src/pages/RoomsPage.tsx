import { useState } from 'react';
import { Search, Edit2 } from 'lucide-react';
import { rooms, students, getRoomOccupancy } from '../store';
import { Room, AuthUser } from '../types';
import Modal from '../components/Modal';
import StatusBadge from '../components/StatusBadge';

interface Props {
  user: AuthUser;
}

export default function RoomsPage({ user }: Props) {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const [, forceUpdate] = useState(0);

  const [form, setForm] = useState({ status: 'available' as Room['status'] });

  const filtered = rooms.filter(r => {
    const matchSearch = r.room_number.includes(search) || `floor ${r.floor}`.includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || r.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const openEdit = (r: Room) => {
    setEditingRoom(r);
    setForm({ status: r.status });
    setShowModal(true);
  };

  const handleSave = () => {
    if (editingRoom) {
      const idx = rooms.findIndex(r => r.room_id === editingRoom.room_id);
      if (idx >= 0) {
        rooms[idx] = { ...rooms[idx], status: form.status };
      }
    }
    setShowModal(false);
    forceUpdate(n => n + 1);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Rooms</h1>
        <p className="text-sm text-gray-500 mt-1">{rooms.length} rooms across {Math.max(...rooms.map(r => r.floor))} floors</p>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 max-w-md">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search by room number or floor..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all" />
        </div>
        <div className="flex gap-2">
          {['all', 'available', 'occupied', 'maintenance'].map(status => (
            <button key={status} onClick={() => setFilterStatus(status)}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-all capitalize ${
                filterStatus === status
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
              }`}>
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Room Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map(room => {
          const occupancy = getRoomOccupancy(room.room_id);
          const roomStudents = students.filter(s => s.room_id === room.room_id);
          const isFull = occupancy >= room.capacity;

          return (
            <div key={room.room_id} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Room {room.room_number}</h3>
                  <p className="text-xs text-gray-500">Floor {room.floor} · Capacity {room.capacity}</p>
                </div>
                <StatusBadge status={room.status} />
              </div>

              {/* Occupancy bar */}
              <div className="mb-3">
                <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                  <span>Occupancy</span>
                  <span>{occupancy}/{room.capacity}</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full transition-all ${
                    room.status === 'maintenance' ? 'bg-orange-400' :
                    isFull ? 'bg-blue-500' : 'bg-emerald-500'
                  }`} style={{ width: `${(occupancy / room.capacity) * 100}%` }} />
                </div>
              </div>

              {/* Assigned students */}
              {roomStudents.length > 0 && (
                <div className="space-y-1.5 mb-3">
                  {roomStudents.map(s => (
                    <div key={s.student_id} className="flex items-center gap-2 text-xs">
                      <div className="w-5 h-5 rounded-md bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-[10px]">
                        {s.name.charAt(0)}
                      </div>
                      <span className="text-gray-700 text-sm">{s.name}</span>
                    </div>
                  ))}
                </div>
              )}

              {(user.role === 'admin' || user.role === 'warden') && (
                <button onClick={() => openEdit(room)}
                  className="w-full mt-2 flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                  <Edit2 size={13} /> Update Status
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Add/Edit Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Update Room Status" size="sm">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Room {editingRoom?.room_number} — Status</label>
            <select value={form.status} onChange={e => setForm({ status: e.target.value as Room['status'] })}
              className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all bg-white">
              <option value="available">Available</option>
              <option value="occupied">Occupied</option>
              <option value="maintenance">Maintenance</option>
            </select>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button onClick={() => setShowModal(false)} className="px-4 py-2.5 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">Cancel</button>
            <button onClick={handleSave} className="px-6 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md transition-colors">Update</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}