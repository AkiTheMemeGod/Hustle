import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useFetch } from '../hooks/useFetch';
import { apiFetch } from '../utils/api';
import { StatusBadge } from '../components/Badge';
import { Modal } from '../components/Modal';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { Pagination, paginate } from '../components/Pagination';
import { ApiError } from '../components/ApiError';
import { DatePickerField } from '../components/DatePickerField';
import { formatDate, countryFlag } from '../utils/format';
import { inputClass, btnPrimary, btnSecondary, btnDanger, cardClass } from '../utils/ui';
import { PageHeader } from '../components/PageHeader';

const emptyCall = {
  businessName: '',
  contactName: '',
  phone: '',
  country: 'India',
  niche: '',
  city: '',
  callDate: new Date(),
  outcome: 'No Answer',
  notes: '',
  followUpDate: null,
};

const StatCard = ({ label, value }) => (
  <div className="panel p-4">
    <p className="text-xs text-ink-faint">{label}</p>
    <p className="font-display text-2xl font-semibold tracking-tight text-ink dark:text-on-accent">{value}</p>
  </div>
);

export default function ColdCalls() {
  const [outcomeFilter, setOutcomeFilter] = useState('');
  const [countryFilter, setCountryFilter] = useState('');
  const [nicheFilter, setNicheFilter] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyCall);
  const [deleteId, setDeleteId] = useState(null);

  const query = useMemo(() => {
    const p = new URLSearchParams();
    if (outcomeFilter) p.set('outcome', outcomeFilter);
    if (countryFilter) p.set('country', countryFilter);
    if (nicheFilter) p.set('niche', nicheFilter);
    if (dateFrom) p.set('from', dateFrom);
    if (dateTo) p.set('to', dateTo);
    const s = p.toString();
    return `/coldcalls${s ? `?${s}` : ''}`;
  }, [outcomeFilter, countryFilter, nicheFilter, dateFrom, dateTo]);

  const { data, loading, error, refetch } = useFetch(query, [query]);
  const { data: stats, refetch: refetchStats } = useFetch('/coldcalls/stats');
  const calls = Array.isArray(data) ? data : [];
  const { items, totalPages } = paginate(calls, page);

  const openAdd = () => {
    setEditing(null);
    setForm({ ...emptyCall, callDate: new Date() });
    setModalOpen(true);
  };

  const openEdit = (c) => {
    setEditing(c._id);
    setForm({ ...c, callDate: c.callDate ? new Date(c.callDate) : new Date(), followUpDate: c.followUpDate || null });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const body = { ...form, followUpDate: form.followUpDate || undefined };
      if (editing) {
        await apiFetch(`/coldcalls/${editing}`, { method: 'PUT', body: JSON.stringify(body) });
        toast.success('Call updated');
      } else {
        await apiFetch('/coldcalls', { method: 'POST', body: JSON.stringify(body) });
        toast.success('Call logged');
      }
      setModalOpen(false);
      refetch();
      refetchStats();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDelete = async () => {
    try {
      await apiFetch(`/coldcalls/${deleteId}`, { method: 'DELETE' });
      toast.success('Call deleted');
      setDeleteId(null);
      refetch();
      refetchStats();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const convertToClient = async (callId) => {
    try {
      const result = await apiFetch(`/coldcalls/${callId}/convert`, { method: 'POST' });
      toast.success('Client created!');
      refetch();
      refetchStats();
      return result.client._id;
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-ink dark:text-on-accent">Cold Calls</h1>
          <p className="text-sm text-ink-muted">Track outreach and conversions</p>
        </div>
        <button type="button" onClick={openAdd} className="rounded-xl bg-accent px-4 py-2 text-sm text-on-accent">
          + Log Call
        </button>
      </div>

      <ApiError message={error} onRetry={refetch} />

      {stats && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Total Calls" value={stats.total} />
          <StatCard label="Interested" value={stats.interested} />
          <StatCard label="Converted" value={stats.converted} />
          <StatCard label="Conversion Rate" value={`${stats.conversionRate}%`} />
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <select value={outcomeFilter} onChange={(e) => { setOutcomeFilter(e.target.value); setPage(1); }} className={inputClass}>
          <option value="">All outcomes</option>
          {['No Answer', 'Not Interested', 'Callback Requested', 'Interested', 'Converted to Client'].map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        <select value={countryFilter} onChange={(e) => { setCountryFilter(e.target.value); setPage(1); }} className={inputClass}>
          <option value="">All countries</option>
          {['India', 'USA', 'Other'].map((c) => <option key={c}>{c}</option>)}
        </select>
        <input placeholder="Niche filter..." value={nicheFilter} onChange={(e) => { setNicheFilter(e.target.value); setPage(1); }} className={`${inputClass} max-w-xs`} />
        <input type="date" value={dateFrom} onChange={(e) => { setDateFrom(e.target.value); setPage(1); }} className={inputClass} />
        <input type="date" value={dateTo} onChange={(e) => { setDateTo(e.target.value); setPage(1); }} className={inputClass} />
      </div>

      <div className="panel overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="table-head">
              <th className="p-3">Business</th>
              <th className="p-3">Contact</th>
              <th className="p-3">Country</th>
              <th className="p-3">Niche</th>
              <th className="p-3">Date</th>
              <th className="p-3">Outcome</th>
              <th className="p-3">Follow-up</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={8} className="p-6 text-center text-ink-faint">Loading...</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={8} className="p-6 text-center text-ink-faint">No calls found</td></tr>
            ) : (
              items.map((c) => (
                <tr key={c._id} className="table-row">
                  <td className="p-3 font-medium">{c.businessName}</td>
                  <td className="p-3">{c.contactName || '—'}</td>
                  <td className="p-3">{countryFlag(c.country)} {c.country}</td>
                  <td className="p-3 text-ink-muted">{c.niche || '—'}</td>
                  <td className="p-3">{formatDate(c.callDate)}</td>
                  <td className="p-3"><StatusBadge status={c.outcome} /></td>
                  <td className="p-3">{formatDate(c.followUpDate)}</td>
                  <td className="p-3 whitespace-nowrap">
                    <button type="button" onClick={() => openEdit(c)} className="mr-2 text-accent">Edit</button>
                    {c.linkedClient ? (
                      <Link to={`/clients/${c.linkedClient._id}`} className="mr-2 font-medium text-accent hover:underline">View Client</Link>
                    ) : c.outcome !== 'Converted to Client' ? (
                      <button type="button" onClick={() => convertToClient(c._id)} className="mr-2 font-medium text-accent hover:underline">
                        Convert
                      </button>
                    ) : null}
                    <button type="button" onClick={() => setDeleteId(c._id)} className="text-danger">Delete</button>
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

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Call' : 'Log Cold Call'} wide>
        <form onSubmit={handleSave} className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs text-ink-muted">Business Name *</label>
            <input className={inputClass} value={form.businessName} onChange={(e) => setForm({ ...form, businessName: e.target.value })} required />
          </div>
          <div>
            <label className="text-xs text-ink-muted">Contact Name</label>
            <input className={inputClass} value={form.contactName || ''} onChange={(e) => setForm({ ...form, contactName: e.target.value })} />
          </div>
          <div>
            <label className="text-xs text-ink-muted">Phone</label>
            <input className={inputClass} value={form.phone || ''} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div>
            <label className="text-xs text-ink-muted">Country</label>
            <select className={inputClass} value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })}>
              {['India', 'USA', 'Other'].map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs text-ink-muted">Niche</label>
            <input className={inputClass} value={form.niche || ''} onChange={(e) => setForm({ ...form, niche: e.target.value })} placeholder="Plumber, Salon..." />
          </div>
          <div>
            <label className="text-xs text-ink-muted">City</label>
            <input className={inputClass} value={form.city || ''} onChange={(e) => setForm({ ...form, city: e.target.value })} />
          </div>
          <div>
            <label className="text-xs text-ink-muted">Call Date</label>
            <DatePickerField selected={form.callDate} onChange={(d) => setForm({ ...form, callDate: d })} />
          </div>
          <div>
            <label className="text-xs text-ink-muted">Outcome</label>
            <select className={inputClass} value={form.outcome} onChange={(e) => setForm({ ...form, outcome: e.target.value })}>
              {['No Answer', 'Not Interested', 'Callback Requested', 'Interested', 'Converted to Client'].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs text-ink-muted">Follow-up Date</label>
            <DatePickerField selected={form.followUpDate} onChange={(d) => setForm({ ...form, followUpDate: d })} isClearable />
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs text-ink-muted">Notes</label>
            <textarea className={inputClass} rows={2} value={form.notes || ''} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          </div>
          <div className="sm:col-span-2 flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-[color:var(--border)] px-4 py-2 text-sm">Cancel</button>
            <button type="submit" className="rounded-xl bg-accent px-4 py-2 text-sm text-on-accent">Save</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} title="Delete Call" message="Delete this cold call record?" />
    </div>
  );
}
