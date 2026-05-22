import { useState } from 'react';
import toast from 'react-hot-toast';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { useFetch } from '../hooks/useFetch';
import { apiFetch, getToken } from '../utils/api';
import { CurrencyBadge } from '../components/Badge';
import { Modal } from '../components/Modal';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { Pagination, paginate } from '../components/Pagination';
import { ApiError } from '../components/ApiError';
import { DatePickerField } from '../components/DatePickerField';
import { formatCurrency, formatDate } from '../utils/format';
import { inputClass, btnPrimary, btnSecondary, btnDanger, cardClass } from '../utils/ui';
import { PageHeader } from '../components/PageHeader';

const emptyIncome = {
  description: '',
  amount: 0,
  currency: 'INR',
  type: 'Other',
  receivedDate: new Date(),
  paymentMethod: '',
  project: '',
  client: '',
};

export default function Finance() {
  const { data, loading, error, refetch } = useFetch('/finance');
  const { data: summary, refetch: refetchSummary } = useFetch('/finance/summary');
  const { data: projectsData } = useFetch('/projects');
  const { data: clientsData } = useFetch('/clients');
  const entries = Array.isArray(data) ? data : [];
  const projects = Array.isArray(projectsData) ? projectsData : [];
  const clients = Array.isArray(clientsData) ? clientsData : [];
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyIncome);
  const [deleteId, setDeleteId] = useState(null);

  const { items, totalPages } = paginate(entries, page);

  const openAdd = () => {
    setEditing(null);
    setForm({ ...emptyIncome, receivedDate: new Date() });
    setModalOpen(true);
  };

  const openEdit = (e) => {
    setEditing(e._id);
    setForm({
      ...e,
      project: e.project?._id || '',
      client: e.client?._id || '',
      receivedDate: e.receivedDate ? new Date(e.receivedDate) : new Date(),
    });
    setModalOpen(true);
  };

  const handleSave = async (ev) => {
    ev.preventDefault();
    try {
      const body = {
        ...form,
        amount: Number(form.amount),
        project: form.project || undefined,
        client: form.client || undefined,
      };
      if (editing) {
        await apiFetch(`/finance/${editing}`, { method: 'PUT', body: JSON.stringify(body) });
        toast.success('Payment updated');
      } else {
        await apiFetch('/finance', { method: 'POST', body: JSON.stringify(body) });
        toast.success('Payment logged');
      }
      setModalOpen(false);
      refetch();
      refetchSummary();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDelete = async () => {
    try {
      await apiFetch(`/finance/${deleteId}`, { method: 'DELETE' });
      toast.success('Entry deleted');
      setDeleteId(null);
      refetch();
      refetchSummary();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const exportCSV = async () => {
    try {
      const res = await fetch('/api/finance/export', {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      if (!res.ok) throw new Error('Export failed');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'income-export.csv';
      a.click();
      URL.revokeObjectURL(url);
      toast.success('CSV exported');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const chartData = (summary?.monthly || []).map((m) => ({
    name: m.month,
    INR: m.INR,
    USD: m.USD,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-ink dark:text-on-accent">Finance</h1>
          <p className="text-sm text-ink-muted">Track income and payments</p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={exportCSV} className="rounded-xl border border-[color:var(--border)] px-4 py-2 text-sm light:border-gray-300">
            Export CSV
          </button>
          <button type="button" onClick={openAdd} className="rounded-xl bg-accent px-4 py-2 text-sm text-on-accent">
            + Add Payment
          </button>
        </div>
      </div>

      <ApiError message={error} onRetry={refetch} />

      {summary && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="panel p-4">
            <p className="text-xs text-ink-faint">Total INR</p>
            <p className="font-display text-xl font-semibold tabular-nums text-accent">{formatCurrency(summary.totalINR, 'INR')}</p>
          </div>
          <div className="panel p-4">
            <p className="text-xs text-ink-faint">Total USD</p>
            <p className="font-display text-xl font-semibold tabular-nums text-[#4A6570]">{formatCurrency(summary.totalUSD, 'USD')}</p>
          </div>
          <div className="panel p-4">
            <p className="text-xs text-ink-faint">This Month (INR)</p>
            <p className="text-xl font-bold">{formatCurrency(summary.thisMonthINR, 'INR')}</p>
          </div>
          <div className="panel p-4">
            <p className="text-xs text-ink-faint">This Month (USD)</p>
            <p className="text-xl font-bold">{formatCurrency(summary.thisMonthUSD, 'USD')}</p>
          </div>
        </div>
      )}

      <div className="panel p-5">
        <h2 className="mb-4 font-semibold">Monthly Earnings</h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={chartData}>
            <XAxis dataKey="name" tick={{ fill: '#6B7560', fontSize: 10 }} />
            <YAxis tick={{ fill: '#6B7560', fontSize: 11 }} />
            <Tooltip
              contentStyle={{
                background: '#FDFBF4',
                border: '1px solid rgba(156, 171, 132, 0.45)',
                borderRadius: 12,
                color: '#3D4532',
              }}
            />
            <Legend />
            <Bar dataKey="INR" fill="#89986D" radius={[6, 6, 0, 0]} />
            <Bar dataKey="USD" fill="#C5D89D" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="panel overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="table-head">
              <th className="p-3">Date</th>
              <th className="p-3">Description</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Type</th>
              <th className="p-3">Method</th>
              <th className="p-3">Client / Project</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={7} className="p-6 text-center">Loading...</td></tr>
            ) : (
              items.map((e) => (
                <tr key={e._id} className="table-row">
                  <td className="p-3">{formatDate(e.receivedDate)}</td>
                  <td className="p-3">{e.description}</td>
                  <td className="p-3">
                    {formatCurrency(e.amount, e.currency)} <CurrencyBadge currency={e.currency} />
                  </td>
                  <td className="p-3 text-ink-muted">{e.type}</td>
                  <td className="p-3 text-ink-muted">{e.paymentMethod || '—'}</td>
                  <td className="p-3 text-ink-muted">
                    {e.client?.name || e.client?.businessName || '—'}
                    {e.project?.title ? ` / ${e.project.title}` : ''}
                  </td>
                  <td className="p-3">
                    <button type="button" onClick={() => openEdit(e)} className="mr-2 text-accent">Edit</button>
                    <button type="button" onClick={() => setDeleteId(e._id)} className="text-danger">Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        <div className="p-3">
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </div>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Payment' : 'Add Payment'} wide>
        <form onSubmit={handleSave} className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="text-xs text-ink-muted">Description *</label>
            <input className={inputClass} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
          </div>
          <div>
            <label className="text-xs text-ink-muted">Amount *</label>
            <input type="number" className={inputClass} value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required />
          </div>
          <div>
            <label className="text-xs text-ink-muted">Currency</label>
            <select className={inputClass} value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })}>
              <option>INR</option>
              <option>USD</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-ink-muted">Type</label>
            <select className={inputClass} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              {['Deposit', 'Final Payment', 'Retainer', 'Other'].map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs text-ink-muted">Payment Method</label>
            <input className={inputClass} value={form.paymentMethod || ''} onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })} placeholder="Wise, UPI, Stripe..." />
          </div>
          <div>
            <label className="text-xs text-ink-muted">Received Date</label>
            <DatePickerField selected={form.receivedDate} onChange={(d) => setForm({ ...form, receivedDate: d })} />
          </div>
          <div>
            <label className="text-xs text-ink-muted">Client</label>
            <select className={inputClass} value={form.client} onChange={(e) => setForm({ ...form, client: e.target.value })}>
              <option value="">None</option>
              {clients.map((c) => (
                <option key={c._id} value={c._id}>{c.businessName || c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs text-ink-muted">Project</label>
            <select className={inputClass} value={form.project} onChange={(e) => setForm({ ...form, project: e.target.value })}>
              <option value="">None</option>
              {projects.map((p) => (
                <option key={p._id} value={p._id}>{p.title}</option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2 flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-[color:var(--border)] px-4 py-2 text-sm">Cancel</button>
            <button type="submit" className="rounded-xl bg-accent px-4 py-2 text-sm text-on-accent">Save</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} title="Delete Entry" message="Delete this income entry?" />
    </div>
  );
}
