import { Modal } from './Modal';
import { btnSecondary } from '../utils/ui';

export const ConfirmDialog = ({ open, onClose, onConfirm, title, message, confirmLabel = 'Delete' }) => {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <p className="mb-6 text-sm leading-relaxed text-ink-muted">{message}</p>
      <div className="flex justify-end gap-3">
        <button type="button" onClick={onClose} className={btnSecondary}>
          Cancel
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className="rounded-xl bg-danger px-4 py-2.5 text-sm font-medium text-on-accent transition hover:opacity-90 active:scale-[0.98]"
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
};
