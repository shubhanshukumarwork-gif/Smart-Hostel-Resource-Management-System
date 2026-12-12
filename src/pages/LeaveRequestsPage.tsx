import { useState } from 'react';
import { Search, Plus, CalendarClock } from 'lucide-react';
import { leaveRequests, students, getStudentName, getWardenName, generateId } from '../store';
import { AuthUser, LeaveRequest } from '../types';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';

interface Props {
  user: AuthUser;
}

export default function LeaveRequestsPage({ user }: Props) {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [, forceUpdate] = useState(0);

  const [form, setForm] = useState({ from_date: '', to_date: '', reason: '' });

  let displayLeaves = [...leaveRequests];
  if (user.role === 'student') {
    displayLeaves = displayLeaves.filter(l => l.student_id === user.id);
  } else if (user.role === 'warden') {
    displayLeaves = displayLeaves.filter(l => l.warden_id === user.id || l.warden_id === null);
  }

  const filtered = displayLeaves.filter(l => {
    const matchSearch = l.reason.toLowerCase().includes(search.toLowerCase()) ||
      getStudentName(l.student_id).toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || l.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const handleSubmit = () => {
    if (!form.from_date || !form.to_date || !form.reason) return;
    leaveRequests.push({
      leave_id: generateId('LR'),
      student_id: user.id,
      warden_id: null,
      from_date: form.from_date,
      to_date: form.to_date,
      reason: form.reason,
      status: 'pending',
    });
    setShowModal(false);
    setForm({ from_date: '', to_date: '', reason: '' });
    forceUpdate(n => n + 1);
  };

  const updateStatus = (id: string, status: LeaveRequest['status']) => {
    const idx = leaveRequests.findIndex(l => l.leave_id === id);
    if (idx >= 0) {
      leaveRequests[idx] = { ...leaveRequests[idx], status, warden_id: leaveRequests[idx].warden_id || user.id };
    }
    forceUpdate(n => n + 1);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Leave Requests</h1>
          <p className="text-sm text-gray-500 mt-1">{filtered.length} requests found</p>
        </div>
        {user.role === 'student' && (
          <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors shadow-md">
            <Plus size={16} /> Request Leave
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 max-w-md">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search leave requests..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all" />
        </div>
        <div className="flex gap-2">
          {['all', 'pending', 'approved', 'rejected'].map(s => (
            <button key={s} onClick={() => setFilterStatus(s)}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-all capitalize ${
                filterStatus === s ? 'bg-blue-600 text-white border-blue-600 shadow-md' : 'bg-white text-gray-600 border-gray-200'
              }`}>{s}</button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="space-y-3">
        {filtered.map(l => {
          const student = students.find(s => s.student_id === l.student_id);
          const daysDiff = Math.ceil((new Date(l.to_date).getTime() - new Date(l.from_date).getTime()) / (1000 * 60 * 60 * 24)) + 1;
          return (
            <div key={l.leave_id} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-violet-100 flex items-center justify-center text-violet-700">
                    <CalendarClock size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{student?.name || 'Unknown'}</p>
                    <p className="text-xs text-gray-500">{l.leave_id} · {daysDiff} day{daysDiff > 1 ? 's' : ''}</p>
                  </div>
                </div>
                <StatusBadge status={l.status} />
              </div>
              <div className="ml-[52px] space-y-1.5">
                <div className="flex items-center gap-4 text-xs">
                  <span className="text-gray-500">From: <span className="text-gray-700 font-medium">{l.from_date}</span></span>
                  <span className="text-gray-500">To: <span className="text-gray-700 font-medium">{l.to_date}</span></span>
                </div>
                <p className="text-sm text-gray-700">{l.reason}</p>
                <p className="text-xs text-gray-400">Processed by: {getWardenName(l.warden_id)}</p>

                {(user.role === 'admin' || user.role === 'warden') && l.status === 'pending' && (
                  <div className="flex gap-2 pt-2">
                    <button onClick={() => updateStatus(l.leave_id, 'approved')}
                      className="px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-md transition-colors">
                      Approve
                    </button>
                    <button onClick={() => updateStatus(l.leave_id, 'rejected')}
                      className="px-4 py-2 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-md transition-colors">
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-400 text-sm">No leave requests found</div>
        )}
      </div>

      {/* Submit Leave Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Submit Leave Request" size="sm">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">From Date *</label>
              <input type="date" value={form.from_date} onChange={e => setForm({ ...form, from_date: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">To Date *</label>
              <input type="date" value={form.to_date} onChange={e => setForm({ ...form, to_date: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Reason *</label>
            <textarea value={form.reason} onChange={e => setForm({ ...form, reason: e.target.value })}
              rows={3} placeholder="Explain the reason for your leave..."
              className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all resize-none" />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button onClick={() => setShowModal(false)} className="px-4 py-2.5 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">Cancel</button>
            <button onClick={handleSubmit} className="px-6 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md transition-colors">Submit Request</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}