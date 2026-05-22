import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { useDraggable, useDroppable } from '@dnd-kit/core';
import { useFetch } from '../hooks/useFetch';
import { apiFetch } from '../utils/api';
import { StatusBadge, CurrencyBadge } from '../components/Badge';
import { Modal } from '../components/Modal';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { Pagination, paginate } from '../components/Pagination';
import { ApiError } from '../components/ApiError';
import { DatePickerField } from '../components/DatePickerField';
import { formatCurrency, formatDate } from '../utils/format';
import { inputClass, btnPrimary, btnSecondary, btnDanger, cardClass } from '../utils/ui';
import { PageHeader } from '../components/PageHeader';

const KANBAN_COLUMNS = ['Not Started', 'In Progress', 'In Review', 'Completed'];
const PROJECT_TYPES = [
  'Starter Website',
  'SEO Landing Page',
  'E-commerce',
  'Redesign',
  'Maintenance Retainer',
  'Other',
];

const emptyProject = {
  client: '',
  title: '',
  description: '',
  type: 'Starter Website',
  status: 'Not Started',
  currency: 'INR',
  agreedPrice: 0,
  depositPaid: false,
  depositAmount: 0,
  finalPaymentReceived: false,
  startDate: null,
  deadline: null,
  techStack: '',
  notes: '',
};

function KanbanCard({ project, onEdit, onDelete }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: project._id,
  });
  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`mb-2 cursor-grab rounded-xl border border-[color:var(--border)] bg-[color:var(--surface-raised)] p-3 text-sm shadow-sm transition active:cursor-grabbing hover:shadow-brand   ${
        isDragging ? 'opacity-50' : ''
      }`}
    >
      <Link to={`/projects/${project._id}`} className="font-medium text-accent hover:text-accent hover:underline dark:text-sage-light" onClick={(e) => e.stopPropagation()}>
        {project.title}
      </Link>
      <p className="mt-1 text-xs text-ink-faint">{project.client?.businessName || project.client?.name}</p>
      <div className="mt-2 flex items-center justify-between">
        <CurrencyBadge currency={project.currency} />
        <span className="text-xs">{formatCurrency(project.agreedPrice, project.currency)}</span>
      </div>
      <div className="mt-2 flex gap-2 text-xs">
        <button type="button" onClick={(e) => { e.stopPropagation(); onEdit(project); }} className="text-accent">Edit</button>
        <button type="button" onClick={(e) => { e.stopPropagation(); onDelete(project._id); }} className="text-danger">Delete</button>
      </div>
    </div>
  );
}

function KanbanColumn({ status, projects, onEdit, onDelete }) {
  const { setNodeRef, isOver } = useDroppable({ id: status });
  const columnProjects = projects.filter((p) => p.status === status);

  return (
    <div
      ref={setNodeRef}
      className={`min-w-[240px] flex-1 rounded-2xl border p-3 transition ${
        isOver
          ? 'border-accent bg-[color:color-mix(in_srgb,var(--accent)_15%,transparent)] shadow-brand'
          : 'border-[color:var(--border)] bg-[color:color-mix(in_srgb,var(--surface-raised)_90%,transparent)]'
      }`}
    >
      <h3 className="mb-3 flex items-center justify-between font-display text-sm font-semibold text-ink dark:text-on-accent">
        {status}
        <span className="rounded-full bg-sage-light/50 px-2 py-0.5 text-xs tabular-nums text-accent dark:bg-sage-dark/30 dark:text-sage-light">
          {columnProjects.length}
        </span>
      </h3>
      {columnProjects.map((p) => (
        <KanbanCard key={p._id} project={p} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default function Projects() {
  const [view, setView] = useState('kanban');
  const [statusFilter, setStatusFilter] = useState('');
  const [currencyFilter, setCurrencyFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyProject);
  const [deleteId, setDeleteId] = useState(null);
  const [activeId, setActiveId] = useState(null);

  const query = useMemo(() => {
    const p = new URLSearchParams();
    if (statusFilter) p.set('status', statusFilter);
    if (currencyFilter) p.set('currency', currencyFilter);
    if (typeFilter) p.set('type', typeFilter);
    const s = p.toString();
    return `/projects${s ? `?${s}` : ''}`;
  }, [statusFilter, currencyFilter, typeFilter]);

  const { data, loading, error, refetch, setData } = useFetch(query, [query]);
  const { data: clientsData } = useFetch('/clients');
  const projects = Array.isArray(data) ? data : [];
  const clients = Array.isArray(clientsData) ? clientsData : [];
  const { items, totalPages } = paginate(projects, page);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }));

  const openAdd = () => {
    setEditing(null);
    setForm(emptyProject);
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setEditing(p._id);
    setForm({
      ...p,
      client: p.client?._id || p.client,
      techStack: (p.techStack || []).join(', '),
      startDate: p.startDate || null,
      deadline: p.deadline || null,
    });
    setModalOpen(true);
  };

  const buildBody = () => ({
    ...form,
    client: form.client,
    agreedPrice: Number(form.agreedPrice) || 0,
    depositAmount: Number(form.depositAmount) || 0,
    techStack: form.techStack
      ? form.techStack.split(',').map((s) => s.trim()).filter(Boolean)
      : [],
    startDate: form.startDate || undefined,
    deadline: form.deadline || undefined,
  });

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const body = buildBody();
      if (editing) {
        await apiFetch(`/projects/${editing}`, { method: 'PUT', body: JSON.stringify(body) });
        toast.success('Project updated');
      } else {
        await apiFetch('/projects', { method: 'POST', body: JSON.stringify(body) });
        toast.success('Project created');
      }
      setModalOpen(false);
      refetch();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDelete = async () => {
    try {
      await apiFetch(`/projects/${deleteId}`, { method: 'DELETE' });
      toast.success('Project deleted');
      setDeleteId(null);
      refetch();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDragEnd = async (event) => {
    const { active, over } = event;
    setActiveId(null);
    if (!over || active.id === over.id) return;

    const project = projects.find((p) => p._id === active.id);
    const newStatus = KANBAN_COLUMNS.includes(over.id) ? over.id : project?.status;
    if (!project || !KANBAN_COLUMNS.includes(newStatus) || project.status === newStatus) return;

    setData(projects.map((p) => (p._id === active.id ? { ...p, status: newStatus } : p)));
    try {
      await apiFetch(`/projects/${active.id}`, {
        method: 'PUT',
        body: JSON.stringify({ status: newStatus }),
      });
      toast.success('Status updated');
    } catch (err) {
      toast.error(err.message);
      refetch();
    }
  };

  const activeProject = activeId ? projects.find((p) => p._id === activeId) : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-ink dark:text-on-accent">Projects</h1>
          <p className="text-sm text-ink-muted">Kanban board & project list</p>
        </div>
        <div className="flex gap-2">
          <div className="flex overflow-hidden rounded-xl border border-[color:var(--border)]">
            {['kanban', 'table'].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setView(v)}
                className={`px-3 py-1.5 text-sm capitalize transition ${view === v ? 'bg-accent text-on-accent' : 'text-ink-muted hover:hover:bg-[color:color-mix(in_srgb,var(--accent-soft)_18%,transparent)]'}`}
              >
                {v}
              </button>
            ))}
          </div>
          <button type="button" onClick={openAdd} className="rounded-xl bg-accent px-4 py-2 text-sm text-on-accent">
            + Add Project
          </button>
        </div>
      </div>

      <ApiError message={error} onRetry={refetch} />

      <div className="flex flex-wrap gap-3">
        <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }} className={inputClass}>
          <option value="">All statuses</option>
          {[...KANBAN_COLUMNS, 'On Hold', 'Cancelled'].map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <select value={currencyFilter} onChange={(e) => { setCurrencyFilter(e.target.value); setPage(1); }} className={inputClass}>
          <option value="">All currencies</option>
          <option>INR</option>
          <option>USD</option>
        </select>
        <select value={typeFilter} onChange={(e) => { setTypeFilter(e.target.value); setPage(1); }} className={inputClass}>
          <option value="">All types</option>
          {PROJECT_TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="text-ink-muted">Loading...</p>
      ) : view === 'kanban' ? (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={(e) => setActiveId(e.active.id)}
          onDragEnd={handleDragEnd}
        >
          <div className="flex gap-4 overflow-x-auto pb-4">
            {KANBAN_COLUMNS.map((status) => (
              <KanbanColumn
                key={status}
                status={status}
                projects={projects}
                onEdit={openEdit}
                onDelete={setDeleteId}
              />
            ))}
          </div>
          <DragOverlay>
            {activeProject ? (
              <div className="rounded-xl border border-olive bg-[color:var(--surface-raised)] p-3 text-sm shadow-brand-lg ">
                {activeProject.title}
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      ) : (
        <div className="panel overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="table-head">
                <th className="p-3">Title</th>
                <th className="p-3">Client</th>
                <th className="p-3">Type</th>
                <th className="p-3">Status</th>
                <th className="p-3">Price</th>
                <th className="p-3">Deadline</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((p) => (
                <tr key={p._id} className="table-row">
                  <td className="p-3">
                    <Link to={`/projects/${p._id}`} className="font-medium text-accent hover:text-accent hover:underline dark:text-sage-light">{p.title}</Link>
                  </td>
                  <td className="p-3">{p.client?.businessName || p.client?.name}</td>
                  <td className="p-3 text-ink-muted">{p.type}</td>
                  <td className="p-3"><StatusBadge status={p.status} /></td>
                  <td className="p-3">{formatCurrency(p.agreedPrice, p.currency)}</td>
                  <td className="p-3 text-ink-muted">{formatDate(p.deadline)}</td>
                  <td className="p-3">
                    <button type="button" onClick={() => openEdit(p)} className="mr-2 text-accent">Edit</button>
                    <button type="button" onClick={() => setDeleteId(p._id)} className="text-danger">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="p-3">
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          </div>
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Project' : 'Add Project'} wide>
        <form onSubmit={handleSave} className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="text-xs text-ink-muted">Client *</label>
            <select className={inputClass} value={form.client} onChange={(e) => setForm({ ...form, client: e.target.value })} required>
              <option value="">Select client</option>
              {clients.map((c) => (
                <option key={c._id} value={c._id}>{c.businessName || c.name}</option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs text-ink-muted">Title *</label>
            <input className={inputClass} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </div>
          <div>
            <label className="text-xs text-ink-muted">Type</label>
            <select className={inputClass} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              {PROJECT_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs text-ink-muted">Status</label>
            <select className={inputClass} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              {[...KANBAN_COLUMNS, 'On Hold', 'Cancelled'].map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs text-ink-muted">Currency</label>
            <select className={inputClass} value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })}>
              <option>INR</option>
              <option>USD</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-ink-muted">Agreed Price</label>
            <input type="number" className={inputClass} value={form.agreedPrice} onChange={(e) => setForm({ ...form, agreedPrice: e.target.value })} />
          </div>
          <div>
            <label className="text-xs text-ink-muted">Deposit Amount</label>
            <input type="number" className={inputClass} value={form.depositAmount} onChange={(e) => setForm({ ...form, depositAmount: e.target.value })} />
          </div>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.depositPaid} onChange={(e) => setForm({ ...form, depositPaid: e.target.checked })} />
              Deposit paid
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.finalPaymentReceived} onChange={(e) => setForm({ ...form, finalPaymentReceived: e.target.checked })} />
              Final payment received
            </label>
          </div>
          <div>
            <label className="text-xs text-ink-muted">Start Date</label>
            <DatePickerField selected={form.startDate} onChange={(d) => setForm({ ...form, startDate: d })} isClearable />
          </div>
          <div>
            <label className="text-xs text-ink-muted">Deadline</label>
            <DatePickerField selected={form.deadline} onChange={(d) => setForm({ ...form, deadline: d })} isClearable />
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs text-ink-muted">Tech Stack (comma-separated)</label>
            <input className={inputClass} value={form.techStack} onChange={(e) => setForm({ ...form, techStack: e.target.value })} />
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs text-ink-muted">Description</label>
            <textarea className={inputClass} rows={2} value={form.description || ''} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div className="sm:col-span-2 flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-[color:var(--border)] px-4 py-2 text-sm">Cancel</button>
            <button type="submit" className="rounded-xl bg-accent px-4 py-2 text-sm text-on-accent">Save</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} title="Delete Project" message="Delete this project permanently?" />
    </div>
  );
}
