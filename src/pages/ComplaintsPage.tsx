import { useState } from 'react';
import { Search, Plus, MessageSquareWarning } from 'lucide-react';
import { complaints, getStudentName, getWardenName, generateId } from '../store';
import { AuthUser, Complaint } from '../types';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';

interface Props {
  user: AuthUser;
}

export default function ComplaintsPage({ user }: Props) {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [, forceUpdate] = useState(0);

  const [form, setForm] = useState({ description: '', category: 'General' });

  const categories = ['General', 'Plumbing', 'Electrical', 'Network', 'Furniture', 'Hygiene', 'Food', 'Other'];

  let displayComplaints = [...complaints];
  if (user.role === 'student') {
    displayComplaints = displayComplaints.filter(c => c.student_id === user.id);
  } else if (user.role === 'warden') {
    displayComplaints = displayComplaints.filter(c => c.warden_id === user.id || c.warden_id === null);
  }

  const filtered = displayComplaints
    .filter(c => {
      const matchSearch = c.description.toLowerCase().includes(search.toLowerCase()) ||
        c.category.toLowerCase().includes(search.toLowerCase()) ||
        getStudentName(c.student_id).toLowerCase().includes(search.toLowerCase());
      const matchStatus = filterStatus === 'all' || c.status === filterStatus;
      return matchSearch && matchStatus;
    })
    .sort((a, b) => b.created_at.localeCompare(a.created_at));

  const handleRaise = () => {
    if (!form.description) return;
    complaints.push({
      complaint_id: generateId('CMP'),
      student_id: user.id,
      warden_id: null,
      description: form.description,
      category: form.category,
      status: 'pending',
      created_at: new Date().toISOString().split('T')[0],
    });
    setShowModal(false);
    setForm({ description: '', category: 'General' });
    forceUpdate(n => n + 1);
  };

  const updateStatus = (id: string, status: Complaint['status']) => {
    const idx = complaints.findIndex(c => c.complaint_id === id);
    if (idx >= 0) {
      complaints[idx] = { ...complaints[idx], status, warden_id: complaints[idx].warden_id || user.id };
    }
    setShowDetailModal(false);
    forceUpdate(n => n + 1);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Complaints</h1>
          <p className="text-sm text-gray-500 mt-1">{filtered.length} complaints found</p>
        </div>
        {user.role === 'student' && (
          <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2.5 bg-amber-600 text-white rounded-lg text-sm font-semibold hover:bg-amber-700 transition-colors shadow-md">
            <Plus size={16} /> Raise Complaint
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 max-w-md">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search complaints..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all" />
        </div>
        <div className="flex gap-2">
          {['all', 'pending', 'in-progress', 'resolved', 'rejected'].map(status => (
            <button key={status} onClick={() => setFilterStatus(status)}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-all capitalize ${
                filterStatus === status
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
              }`}>{status === 'all' ? 'All' : status.replace('-', ' ')}</button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="space-y-3">
        {filtered.map(c => (
          <div key={c.complaint_id}
            onClick={() => { setSelectedComplaint(c); setShowDetailModal(true); }}
            className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md hover:border-gray-300 transition-all cursor-pointer">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center text-amber-700">
                  <MessageSquareWarning size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{c.category}</p>
                  <p className="text-xs text-gray-500">{c.complaint_id} · {c.created_at}</p>
                </div>
              </div>
              <StatusBadge status={c.status} />
            </div>
            <p className="text-sm text-gray-600 ml-[52px]">{c.description}</p>
            <div className="flex items-center gap-4 mt-3 ml-[52px] text-xs text-gray-400">
              <span>By: <span className="text-gray-600">{getStudentName(c.student_id)}</span></span>
              <span>Assigned: <span className="text-gray-600">{getWardenName(c.warden_id)}</span></span>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-400 text-sm">No complaints found</div>
        )}
      </div>

      {/* Raise Complaint Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Raise a Complaint" size="sm">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Category</label>
            <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all bg-white">
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Description *</label>
            <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
              rows={4} placeholder="Describe your complaint in detail..."
              className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all resize-none" />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button onClick={() => setShowModal(false)} className="px-4 py-2.5 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">Cancel</button>
            <button onClick={handleRaise} className="px-6 py-2.5 text-sm font-semibold text-white bg-amber-600 hover:bg-amber-700 rounded-lg shadow-md transition-colors">Submit</button>
          </div>
        </div>
      </Modal>

      {/* Detail Modal */}
      <Modal isOpen={showDetailModal} onClose={() => setShowDetailModal(false)} title="Complaint Details" size="sm">
        {selectedComplaint && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-medium text-gray-500">Complaint ID</p>
                <p className="text-sm font-medium text-gray-900">{selectedComplaint.complaint_id}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500">Status</p>
                <StatusBadge status={selectedComplaint.status} size="md" />
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500">Category</p>
                <p className="text-sm font-medium text-gray-900">{selectedComplaint.category}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500">Date</p>
                <p className="text-sm font-medium text-gray-900">{selectedComplaint.created_at}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500">Raised By</p>
                <p className="text-sm font-medium text-gray-900">{getStudentName(selectedComplaint.student_id)}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500">Assigned Warden</p>
                <p className="text-sm font-medium text-gray-900">{getWardenName(selectedComplaint.warden_id)}</p>
              </div>
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 mb-1">Description</p>
              <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">{selectedComplaint.description}</p>
            </div>

            {(user.role === 'admin' || user.role === 'warden') && selectedComplaint.status !== 'resolved' && (
              <div className="flex gap-2 pt-2">
                {selectedComplaint.status === 'pending' && (
                  <button onClick={() => updateStatus(selectedComplaint.complaint_id, 'in-progress')}
                    className="flex-1 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors">
                    Start Progress
                  </button>
                )}
                <button onClick={() => updateStatus(selectedComplaint.complaint_id, 'resolved')}
                  className="flex-1 py-2.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors">
                  Mark Resolved
                </button>
                <button onClick={() => updateStatus(selectedComplaint.complaint_id, 'rejected')}
                  className="py-2.5 px-4 text-sm font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors">
                  Reject
                </button>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}