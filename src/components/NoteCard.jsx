function formatDate(iso) {
  const date = new Date(iso);
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function NoteCard({ note, onEdit, onDelete }) {
  return (
    <article className="note-card">
      <div
        className="note-card__color-bar"
        style={{ backgroundColor: note.color }}
        aria-hidden="true"
      />
      <div className="note-card__header">
        <h2 className={`note-card__title${!note.title ? ' note-card__title--untitled' : ''}`}>
          {note.title || 'Bez názvu'}
        </h2>
        <div className="note-card__actions" role="group" aria-label="Akce s poznámkou">
          <button
            className="btn btn--ghost btn--icon"
            onClick={() => onEdit(note)}
            aria-label="Upravit poznámku"
            title="Upravit"
          >
            ✏️
          </button>
          <button
            className="btn btn--ghost btn--icon"
            onClick={() => onDelete(note)}
            aria-label="Smazat poznámku"
            title="Smazat"
          >
            🗑️
          </button>
        </div>
      </div>
      <p className={`note-card__content${!note.content ? ' note-card__content--empty' : ''}`}>
        {note.content || 'Žádný obsah…'}
      </p>
      <footer className="note-card__footer">
        <time className="note-card__date" dateTime={note.updatedAt}>
          {note.updatedAt !== note.createdAt
            ? `Upraveno ${formatDate(note.updatedAt)}`
            : `Vytvořeno ${formatDate(note.createdAt)}`}
        </time>
      </footer>
    </article>
  );
}
