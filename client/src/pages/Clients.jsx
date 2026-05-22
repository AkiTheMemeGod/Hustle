import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useFetch } from '../hooks/useFetch';
import { apiFetch } from '../utils/api';
import { StatusBadge, CurrencyBadge } from '../components/Badge';
import { Modal } from '../components/Modal';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { Pagination, paginate } from '../components/Pagination';
import { ApiError } from '../components/ApiError';
import { DatePickerField } from '../components/DatePickerField';
import { formatDate, countryFlag } from '../utils/format';
import { inputClass, btnPrimary, btnSecondary, btnDanger } from '../utils/ui';
import { PageHeader } from '../components/PageHeader';

const emptyClient = {
  name: '',
  businessName: '',
  email: '',
  phone: '',
  whatsapp: '',
  location: '',
  country: 'India',
  currency: 'INR',
  source: '',
  status: 'Lead',
  notes: '',
  followUpDate: null,
};

export default function Clients() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [countryFilter, setCountryFilter] = useState('');
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyClient);
  const [deleteId, setDeleteId] = useState(null);

  const query = useMemo(() => {
    const p = new URLSearchParams();
    if (search) p.set('search', search);
    if (statusFilter) p.set('status', statusFilter);
    if (countryFilter) p.set('country', countryFilter);
    const s = p.toString();
    return `/clients${s ? `?${s}` : ''}`;
  }, [search, statusFilter, countryFilter]);

  const { data, loading, error, refetch } = useFetch(query, [query]);
  const clients = Array.isArray(data) ? data : [];
  const { items, totalPages } = paginate(clients, page);

  const openAdd = () => {
    setEditing(null);
    setForm(emptyClient);
    setModalOpen(true);
  };

  const openEdit = (c) => {
    setEditing(c._id);
    setForm({ ...c, followUpDate: c.followUpDate || null });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const body = {
        ...form,
        followUpDate: form.followUpDate || undefined,
      };
      if (editing) {
        await apiFetch(`/clients/${editing}`, { method: 'PUT', body: JSON.stringify(body) });
        toast.success('Client updated');
      } else {
        await apiFetch('/clients', { method: 'POST', body: JSON.stringify(body) });
        toast.success('Client created');
      }
      setModalOpen(false);
      refetch();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDelete = async () => {
    try {
      await apiFetch(`/clients/${deleteId}`, { method: 'DELETE' });
      toast.success('Client deleted');
      setDeleteId(null);
      refetch();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Clients" subtitle="Manage leads and clients" actionLabel="+ Add Client" onAction={openAdd} />

      <ApiError message={error} onRetry={refetch} />

      <div className="flex flex-wrap gap-3">
        <input
          placeholder="Search..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className={`${inputClass} max-w-xs`}
        />
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className={inputClass}
        >
          <option value="">All statuses</option>
          {['Lead', 'Prospect', 'Active Client', 'Past Client', 'Lost'].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <select
          value={countryFilter}
          onChange={(e) => {
            setCountryFilter(e.target.value);
            setPage(1);
          }}
          className={inputClass}
        >
          <option value="">All countries</option>
          {['India', 'USA', 'Other'].map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="panel overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="table-head">
              <th className="p-3">Name</th>
              <th className="p-3">Business</th>
              <th className="p-3">Country</th>
              <th className="p-3">Status</th>
              <th className="p-3">Currency</th>
              <th className="p-3">Follow-up</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="p-6 text-center text-ink-faint">
                  Loading...
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-6 text-center text-ink-faint">
                  No clients found
                </td>
              </tr>
            ) : (
              items.map((c) => (
                <tr key={c._id} className="table-row">
                  <td className="p-3">
                    <Link to={`/clients/${c._id}`} className="font-medium font-medium text-accent hover:text-accent hover:underline dark:text-sage-light">
                      {c.name}
                    </Link>
                  </td>
                  <td className="p-3 text-ink-muted">{c.businessName}</td>
                  <td className="p-3">
                    {countryFlag(c.country)} {c.country}
                  </td>
                  <td className="p-3">
                    <StatusBadge status={c.status} />
                  </td>
                  <td className="p-3">
                    <CurrencyBadge currency={c.currency} />
                  </td>
                  <td className="p-3 text-ink-muted">{formatDate(c.followUpDate)}</td>
                  <td className="p-3">
                    <button type="button" onClick={() => openEdit(c)} className="mr-2 text-accent">
                      Edit
                    </button>
                    <button type="button" onClick={() => setDeleteId(c._id)} className="text-danger">
                      Delete
                    </button>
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

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Client' : 'Add Client'} wide>
        <form onSubmit={handleSave} className="grid gap-4 sm:grid-cols-2">
          {[
            ['name', 'Name *'],
            ['businessName', 'Business Name'],
            ['email', 'Email'],
            ['phone', 'Phone'],
            ['whatsapp', 'WhatsApp'],
            ['location', 'Location'],
            ['source', 'Source'],
          ].map(([key, label]) => (
            <div key={key}>
              <label className="mb-1 block text-xs text-ink-muted">{label}</label>
              <input
                className={inputClass}
                value={form[key] || ''}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                required={key === 'name'}
              />
            </div>
          ))}
          <div>
            <label className="mb-1 block text-xs text-ink-muted">Country</label>
            <select
              className={inputClass}
              value={form.country}
              onChange={(e) =>
                setForm({
                  ...form,
                  country: e.target.value,
                  currency: e.target.value === 'USA' ? 'USD' : 'INR',
                })
              }
            >
              {['India', 'USA', 'Other'].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs text-ink-muted">Currency</label>
            <select
              className={inputClass}
              value={form.currency}
              onChange={(e) => setForm({ ...form, currency: e.target.value })}
            >
              <option>INR</option>
              <option>USD</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs text-ink-muted">Status</label>
            <select
              className={inputClass}
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              {['Lead', 'Prospect', 'Active Client', 'Past Client', 'Lost'].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs text-ink-muted">Follow-up Date</label>
            <DatePickerField
              selected={form.followUpDate}
              onChange={(d) => setForm({ ...form, followUpDate: d })}
              isClearable
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs text-ink-muted">Notes</label>
            <textarea
              className={inputClass}
              rows={3}
              value={form.notes || ''}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2 flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-[color:var(--border)] px-4 py-2 text-sm">
              Cancel
            </button>
            <button type="submit" className="rounded-xl bg-accent px-4 py-2 text-sm text-on-accent">
              Save
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete Client"
        message="Are you sure you want to delete this client? This cannot be undone."
      />
    </div>
  );
}
