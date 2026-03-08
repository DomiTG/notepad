export default function DeleteConfirmModal({ note, onConfirm, onClose }) {
  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div
        className="modal delete-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-modal-title"
      >
        <div className="modal__header">
          <h2 className="modal__title" id="delete-modal-title">
            Smazat poznámku
          </h2>
          <button className="modal__close" onClick={onClose} aria-label="Zavřít">
            ✕
          </button>
        </div>
        <div className="modal__body">
          <p className="delete-modal__text">
            Opravdu chcete smazat poznámku{' '}
            <span className="delete-modal__note-title">
              &ldquo;{note.title || 'Bez názvu'}&rdquo;
            </span>
            ? Tuto akci nelze vrátit zpět.
          </p>
        </div>
        <div className="modal__footer">
          <div />
          <div className="modal__footer-right">
            <button className="btn btn--ghost" onClick={onClose}>
              Zrušit
            </button>
            <button className="btn btn--danger" onClick={() => onConfirm(note.id)}>
              🗑️ Smazat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
