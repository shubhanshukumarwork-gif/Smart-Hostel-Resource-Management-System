import { useState } from 'react';
import { Search, Edit2, Trash2, Phone, Mail, Plus } from 'lucide-react';
import { wardens, complaints, leaveRequests, generateId } from '../store';
import { Warden } from '../types';
import Modal from '../components/Modal';

export default function WardensPage() {
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingWarden, setEditingWarden] = useState<Warden | null>(null);
  const [, forceUpdate] = useState(0);

  const [form, setForm] = useState({ name: '', email: '', phone: '', password: 'warden123' });

  const filtered = wardens.filter(w =>
    w.name.toLowerCase().includes(search.toLowerCase()) ||
    w.email.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => {
    setEditingWarden(null);
    setForm({ name: '', email: '', phone: '', password: 'warden123' });
    setShowModal(true);
  };

  const openEdit = (w: Warden) => {
    setEditingWarden(w);
    setForm({ name: w.name, email: w.email, phone: w.phone, password: w.password });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name || !form.email) return;
    if (editingWarden) {
      const idx = wardens.findIndex(w => w.warden_id === editingWarden.warden_id);
      if (idx >= 0) {
        wardens[idx] = { ...wardens[idx], ...form };
      }
    } else {
      wardens.push({
        warden_id: generateId('WAR'),
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
      });
    }
    setShowModal(false);
    forceUpdate(n => n + 1);
  };

  const handleDelete = (id: string) => {
    const idx = wardens.findIndex(w => w.warden_id === id);
    if (idx >= 0) {
      wardens.splice(idx, 1);
      forceUpdate(n => n + 1);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Staff Management</h1>
          <p className="text-sm text-gray-500 mt-1">{wardens.length} wardens managing the hostel</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors shadow-md">
          <Plus size={16} /> Add Warden
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input type="text" value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search wardens..."
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all" />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(w => {
          const assignedComplaints = complaints.filter(c => c.warden_id === w.warden_id).length;
          const assignedLeaves = leaveRequests.filter(l => l.warden_id === w.warden_id).length;

          return (
            <div key={w.warden_id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-lg">
                    {w.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">{w.name}</h3>
                    <p className="text-xs text-gray-500">{w.warden_id}</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => openEdit(w)} className="p-1.5 rounded-md hover:bg-blue-50 text-gray-400 hover:text-blue-600 transition-colors">
                    <Edit2 size={14} />
                  </button>
                  <button onClick={() => handleDelete(w.warden_id)} className="p-1.5 rounded-md hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Mail size={13} />
                  <span>{w.email}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Phone size={13} />
                  <span>{w.phone}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="bg-amber-50 rounded-lg p-3 text-center">
                  <p className="text-lg font-bold text-amber-600">{assignedComplaints}</p>
                  <p className="text-[10px] text-amber-500 font-medium uppercase tracking-wider">Complaints</p>
                </div>
                <div className="bg-violet-50 rounded-lg p-3 text-center">
                  <p className="text-lg font-bold text-violet-600">{assignedLeaves}</p>
                  <p className="text-[10px] text-violet-500 font-medium uppercase tracking-wider">Leaves</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editingWarden ? 'Edit Warden' : 'Add Warden'} size="sm">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Full Name *</label>
            <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Email *</label>
            <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Phone</label>
            <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Password</label>
            <input value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all" />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button onClick={() => setShowModal(false)} className="px-4 py-2.5 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">Cancel</button>
            <button onClick={handleSave} className="px-6 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md transition-colors">
              {editingWarden ? 'Update' : 'Add Warden'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}