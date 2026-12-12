import { useState } from 'react';
import { Search, Plus, IndianRupee } from 'lucide-react';
import { payments, students, getStudentName, generateId } from '../store';
import { AuthUser, Payment } from '../types';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';

interface Props {
  user: AuthUser;
}

export default function PaymentsPage({ user }: Props) {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [, forceUpdate] = useState(0);

  const [form, setForm] = useState({ student_id: '', amount: 0, description: '', status: 'pending' as Payment['status'], payment_date: '' });

  let displayPayments = [...payments];
  if (user.role === 'student') {
    displayPayments = displayPayments.filter(p => p.student_id === user.id);
  }

  const filtered = displayPayments.filter(p => {
    const matchSearch = p.description.toLowerCase().includes(search.toLowerCase()) ||
      p.payment_id.toLowerCase().includes(search.toLowerCase()) ||
      getStudentName(p.student_id).toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || p.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const totalPaid = payments.filter(p => p.status === 'paid').reduce((s, p) => s + p.amount, 0);
  const totalPending = payments.filter(p => p.status === 'pending').reduce((s, p) => s + p.amount, 0);
  const totalOverdue = payments.filter(p => p.status === 'overdue').reduce((s, p) => s + p.amount, 0);

  const handleAdd = () => {
    if (!form.student_id || !form.amount || !form.description) return;
    payments.push({
      payment_id: generateId('PAY'),
      student_id: form.student_id,
      amount: form.amount,
      payment_date: form.payment_date || '',
      description: form.description,
      status: form.status,
    });
    setShowModal(false);
    setForm({ student_id: '', amount: 0, description: '', status: 'pending', payment_date: '' });
    forceUpdate(n => n + 1);
  };

  const markPaid = (id: string) => {
    const idx = payments.findIndex(p => p.payment_id === id);
    if (idx >= 0) {
      payments[idx] = { ...payments[idx], status: 'paid', payment_date: new Date().toISOString().split('T')[0] };
      forceUpdate(n => n + 1);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Payments</h1>
          <p className="text-sm text-gray-500 mt-1">Track and manage payment records</p>
        </div>
        {user.role === 'admin' && (
          <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors shadow-md">
            <Plus size={16} /> Add Payment
          </button>
        )}
      </div>

      {/* Summary */}
      {user.role === 'admin' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Total Collected</p>
                <p className="text-2xl font-bold text-emerald-600 mt-1">₹{totalPaid.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center">
                <IndianRupee size={22} className="text-emerald-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Pending</p>
            <p className="text-2xl font-bold text-amber-600 mt-1">₹{totalPending.toLocaleString()}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Overdue</p>
            <p className="text-2xl font-bold text-red-600 mt-1">₹{totalOverdue.toLocaleString()}</p>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 max-w-md">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search payments..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all" />
        </div>
        <div className="flex gap-2">
          {['all', 'paid', 'pending', 'overdue'].map(s => (
            <button key={s} onClick={() => setFilterStatus(s)}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-all capitalize ${
                filterStatus === s ? 'bg-blue-600 text-white border-blue-600 shadow-md' : 'bg-white text-gray-600 border-gray-200'
              }`}>{s}</button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider bg-gray-50">
                <th className="px-5 py-3.5">Payment ID</th>
                {user.role === 'admin' && <th className="px-5 py-3.5">Student</th>}
                <th className="px-5 py-3.5">Description</th>
                <th className="px-5 py-3.5">Amount</th>
                <th className="px-5 py-3.5">Date</th>
                <th className="px-5 py-3.5">Status</th>
                {user.role === 'admin' && <th className="px-5 py-3.5 text-right">Action</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(p => (
                <tr key={p.payment_id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3.5 font-mono text-xs text-gray-500">{p.payment_id}</td>
                  {user.role === 'admin' && <td className="px-5 py-3.5 font-medium text-gray-900">{getStudentName(p.student_id)}</td>}
                  <td className="px-5 py-3.5 text-gray-700">{p.description}</td>
                  <td className="px-5 py-3.5 font-semibold text-gray-900">₹{p.amount.toLocaleString()}</td>
                  <td className="px-5 py-3.5 text-gray-500">{p.payment_date || '—'}</td>
                  <td className="px-5 py-3.5"><StatusBadge status={p.status} /></td>
                  {user.role === 'admin' && (
                    <td className="px-5 py-3.5 text-right">
                      {p.status !== 'paid' && (
                        <button onClick={() => markPaid(p.payment_id)}
                          className="px-3 py-1.5 text-xs font-medium text-emerald-600 bg-emerald-50 hover:bg-emerald-100 rounded-md transition-colors">
                          Mark Paid
                        </button>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-400 text-sm">No payment records found</div>
          )}
        </div>
      </div>

      {/* Add Payment Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Add Payment Record" size="sm">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Student</label>
            <select value={form.student_id} onChange={e => setForm({ ...form, student_id: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all bg-white">
              <option value="">Select Student</option>
              {students.map(s => <option key={s.student_id} value={s.student_id}>{s.name} ({s.student_id})</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Amount (₹)</label>
              <input type="number" value={form.amount || ''} onChange={e => setForm({ ...form, amount: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Status</label>
              <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value as Payment['status'] })}
                className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all bg-white">
                <option value="pending">Pending</option>
                <option value="paid">Paid</option>
                <option value="overdue">Overdue</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Description</label>
            <input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
              placeholder="e.g., Hostel Fee - Semester 3"
              className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1.5">Payment Date</label>
            <input type="date" value={form.payment_date} onChange={e => setForm({ ...form, payment_date: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all" />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button onClick={() => setShowModal(false)} className="px-4 py-2.5 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">Cancel</button>
            <button onClick={handleAdd} className="px-6 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md transition-colors">Add Payment</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}