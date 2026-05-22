import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useFetch } from '../hooks/useFetch';
import { apiFetch } from '../utils/api';
import { StatusBadge, CurrencyBadge } from '../components/Badge';
import { DatePickerField } from '../components/DatePickerField';
import { formatDate, formatDateTime, countryFlag } from '../utils/format';
import { inputClass, btnPrimary, btnSecondary, cardClass } from '../utils/ui';

export default function ClientDetail() {
  const { id } = useParams();
  const { data, loading, refetch } = useFetch(`/clients/${id}`, [id]);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(null);
  const [noteText, setNoteText] = useState('');

  if (loading || !data) return <div className="text-ink-muted">Loading...</div>;

  const { client, projects, coldCalls } = data;

  const startEdit = () => {
    setForm({ ...client, followUpDate: client.followUpDate || null });
    setEditing(true);
  };

  const saveClient = async () => {
    try {
      await apiFetch(`/clients/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ ...form, followUpDate: form.followUpDate || undefined }),
      });
      toast.success('Client saved');
      setEditing(false);
      refetch();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const addNote = async (e) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    try {
      await apiFetch(`/clients/${id}/notes`, {
        method: 'POST',
        body: JSON.stringify({ text: noteText }),
      });
      toast.success('Note added');
      setNoteText('');
      refetch();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const f = editing ? form : client;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-4">
        <Link to="/clients" className="text-sm text-ink-muted hover:text-accent">
          ← Back to Clients
        </Link>
      </div>

      <div className="panel p-6">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-semibold tracking-tight text-ink dark:text-on-accent">
              {countryFlag(f.country)} {f.name}
            </h1>
            <p className="text-ink-muted">{f.businessName}</p>
            <div className="mt-2 flex gap-2">
              <StatusBadge status={f.status} />
              <CurrencyBadge currency={f.currency} />
            </div>
          </div>
          {!editing ? (
            <button type="button" onClick={startEdit} className="rounded-xl bg-accent px-4 py-2 text-sm text-on-accent">
              Edit
            </button>
          ) : (
            <div className="flex gap-2">
              <button type="button" onClick={() => setEditing(false)} className="rounded-xl border border-[color:var(--border)] px-4 py-2 text-sm">
                Cancel
              </button>
              <button type="button" onClick={saveClient} className="rounded-xl bg-accent px-4 py-2 text-sm text-on-accent">
                Save
              </button>
            </div>
          )}
        </div>

        {editing ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ['name', 'Name'],
              ['businessName', 'Business'],
              ['email', 'Email'],
              ['phone', 'Phone'],
              ['whatsapp', 'WhatsApp'],
              ['location', 'Location'],
              ['source', 'Source'],
            ].map(([key, label]) => (
              <div key={key}>
                <label className="text-xs text-ink-muted">{label}</label>
                <input
                  className={inputClass}
                  value={form[key] || ''}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                />
              </div>
            ))}
            <div>
              <label className="text-xs text-ink-muted">Status</label>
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
              <label className="text-xs text-ink-muted">Follow-up</label>
              <DatePickerField
                selected={form.followUpDate}
                onChange={(d) => setForm({ ...form, followUpDate: d })}
                isClearable
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs text-ink-muted">Notes</label>
              <textarea
                className={inputClass}
                rows={3}
                value={form.notes || ''}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />
            </div>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 text-sm">
            <p>
              <span className="text-ink-faint">Email:</span> {client.email || '—'}
            </p>
            <p>
              <span className="text-ink-faint">Phone:</span> {client.phone || '—'}
            </p>
            <p>
              <span className="text-ink-faint">WhatsApp:</span> {client.whatsapp || '—'}
            </p>
            <p>
              <span className="text-ink-faint">Location:</span> {client.location || '—'}
            </p>
            <p>
              <span className="text-ink-faint">Source:</span> {client.source || '—'}
            </p>
            <p>
              <span className="text-ink-faint">Follow-up:</span> {formatDate(client.followUpDate)}
            </p>
            {client.notes && (
              <p className="sm:col-span-2">
                <span className="text-ink-faint">Notes:</span> {client.notes}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="panel p-6">
        <h2 className="mb-4 text-lg font-semibold">Journal Notes</h2>
        <form onSubmit={addNote} className="mb-4 flex gap-2">
          <input
            className={`${inputClass} flex-1`}
            placeholder="Add a note..."
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
          />
          <button type="submit" className="rounded-xl bg-accent px-4 py-2 text-sm text-on-accent">
            Add
          </button>
        </form>
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {(client.noteLog || []).length === 0 ? (
            <p className="text-sm text-ink-faint">No journal entries yet</p>
          ) : (
            [...(client.noteLog || [])]
              .reverse()
              .map((n) => (
                <div key={n._id} className="rounded-xl bg-[color:color-mix(in_srgb,var(--accent-soft)_14%,transparent)] p-3 ">
                  <p className="text-sm">{n.text}</p>
                  <p className="mt-1 text-xs text-ink-faint">{formatDateTime(n.createdAt)}</p>
                </div>
              ))
          )}
        </div>
      </div>

      <div className="panel p-6">
        <h2 className="mb-4 text-lg font-semibold">Projects</h2>
        {projects.length === 0 ? (
          <p className="text-sm text-ink-faint">No projects linked</p>
        ) : (
          <ul className="space-y-2">
            {projects.map((p) => (
              <li key={p._id} className="flex items-center justify-between rounded-xl bg-[color:color-mix(in_srgb,var(--accent-soft)_14%,transparent)] px-3 py-2 ">
                <Link to={`/projects/${p._id}`} className="font-medium text-accent hover:text-accent hover:underline dark:text-sage-light">
                  {p.title}
                </Link>
                <StatusBadge status={p.status} />
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="panel p-6">
        <h2 className="mb-4 text-lg font-semibold">Cold Call History</h2>
        {coldCalls.length === 0 ? (
          <p className="text-sm text-ink-faint">No cold calls linked</p>
        ) : (
          <ul className="space-y-2 text-sm">
            {coldCalls.map((c) => (
              <li key={c._id} className="flex justify-between rounded-xl bg-[color:color-mix(in_srgb,var(--accent-soft)_14%,transparent)] px-3 py-2 ">
                <span>
                  {c.businessName} — {c.outcome}
                </span>
                <span className="text-ink-faint">{formatDate(c.callDate)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
