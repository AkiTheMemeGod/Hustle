import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useFetch } from '../hooks/useFetch';
import { apiFetch } from '../utils/api';
import { StatusBadge, CurrencyBadge } from '../components/Badge';
import { formatCurrency, formatDate } from '../utils/format';
import { inputClass, btnPrimary, cardClass } from '../utils/ui';

export default function ProjectDetail() {
  const { id } = useParams();
  const { data: project, loading, refetch } = useFetch(`/projects/${id}`, [id]);
  const [newDeliverable, setNewDeliverable] = useState('');

  if (loading || !project) return <div className="text-ink-muted">Loading...</div>;

  const toggleDeliverable = async (itemId) => {
    try {
      await apiFetch(`/projects/${id}/deliverables/${itemId}`, { method: 'PATCH' });
      refetch();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const addDeliverable = async (e) => {
    e.preventDefault();
    if (!newDeliverable.trim()) return;
    try {
      const deliverables = [
        ...(project.deliverables || []),
        { item: newDeliverable.trim(), done: false },
      ];
      await apiFetch(`/projects/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ deliverables }),
      });
      setNewDeliverable('');
      toast.success('Deliverable added');
      refetch();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="space-y-8">
      <Link to="/projects" className="text-sm text-ink-muted hover:text-accent">
        ← Back to Projects
      </Link>

      <div className="panel p-6">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-semibold tracking-tight text-ink dark:text-on-accent">{project.title}</h1>
            <p className="text-ink-muted">{project.type}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <StatusBadge status={project.status} />
              <CurrencyBadge currency={project.currency} />
            </div>
          </div>
          <Link
            to={`/clients/${project.client?._id}`}
            className="rounded-xl border border-[color:var(--border)] px-4 py-2 text-sm hover:border-olive light:border-gray-300"
          >
            View Client →
          </Link>
        </div>

        {project.description && <p className="mb-4 text-sm text-ink-muted">{project.description}</p>}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 text-sm">
          <div className="rounded-xl bg-[color:color-mix(in_srgb,var(--accent-soft)_14%,transparent)] p-4 ">
            <p className="text-ink-faint">Agreed Price</p>
            <p className="text-lg font-semibold">{formatCurrency(project.agreedPrice, project.currency)}</p>
          </div>
          <div className="rounded-xl bg-[color:color-mix(in_srgb,var(--accent-soft)_14%,transparent)] p-4 ">
            <p className="text-ink-faint">Deposit</p>
            <p className="font-semibold">
              {project.depositPaid ? `✓ ${formatCurrency(project.depositAmount, project.currency)}` : '✗ Not paid'}
            </p>
          </div>
          <div className="rounded-xl bg-[color:color-mix(in_srgb,var(--accent-soft)_14%,transparent)] p-4 ">
            <p className="text-ink-faint">Final Payment</p>
            <p className="font-semibold">{project.finalPaymentReceived ? '✓ Received' : '✗ Pending'}</p>
          </div>
          <p><span className="text-ink-faint">Start:</span> {formatDate(project.startDate)}</p>
          <p><span className="text-ink-faint">Deadline:</span> {formatDate(project.deadline)}</p>
          <p><span className="text-ink-faint">Completed:</span> {formatDate(project.completedDate)}</p>
          <p className="sm:col-span-2">
            <span className="text-ink-faint">Client:</span>{' '}
            {project.client?.businessName || project.client?.name}
          </p>
          {project.techStack?.length > 0 && (
            <p className="sm:col-span-2">
              <span className="text-ink-faint">Tech:</span>{' '}
              {project.techStack.map((t) => (
                <span key={t} className="mr-2 rounded bg-gray-700 px-2 py-0.5 text-xs light:bg-gray-200">
                  {t}
                </span>
              ))}
            </p>
          )}
        </div>
      </div>

      <div className="panel p-6">
        <h2 className="mb-4 text-lg font-semibold">Deliverables Checklist</h2>
        <form onSubmit={addDeliverable} className="mb-4 flex gap-2">
          <input
            className={inputClass}
            placeholder="Add deliverable..."
            value={newDeliverable}
            onChange={(e) => setNewDeliverable(e.target.value)}
          />
          <button type="submit" className="rounded-xl bg-accent px-4 py-2 text-sm text-on-accent">Add</button>
        </form>
        <ul className="space-y-2">
          {(project.deliverables || []).map((d) => (
            <li key={d._id} className="flex items-center gap-3 rounded-xl bg-[color:color-mix(in_srgb,var(--accent-soft)_14%,transparent)] px-3 py-2 ">
              <input
                type="checkbox"
                checked={d.done}
                onChange={() => toggleDeliverable(d._id)}
                className="h-4 w-4 rounded border-[color:var(--border)] text-accent accent-accent"
              />
              <span className={d.done ? 'text-ink-faint line-through' : ''}>{d.item}</span>
            </li>
          ))}
        </ul>
      </div>

      {project.notes && (
        <div className="panel p-6">
          <h2 className="mb-2 text-lg font-semibold">Notes</h2>
          <p className="text-sm text-ink-muted">{project.notes}</p>
        </div>
      )}
    </div>
  );
}
