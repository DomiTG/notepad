import { useState, useEffect, useRef } from 'react';
import { pickRandomColor } from '../hooks/useNotes';

export default function NoteModal({ note, colors, onSave, onClose }) {
  const [title, setTitle] = useState(note?.title ?? '');
  const [content, setContent] = useState(note?.content ?? '');
  const [color, setColor] = useState(() => note?.color ?? pickRandomColor(colors));

  const titleRef = useRef(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  // Close on Escape key
  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  function handleSubmit(e) {
    e.preventDefault();
    onSave(title, content, color);
  }

  const isEditing = !!note;

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal__header" style={{ borderTop: `4px solid ${color}`, borderRadius: '16px 16px 0 0' }}>
          <h2 className="modal__title" id="modal-title">
            {isEditing ? 'Upravit poznámku' : 'Nová poznámka'}
          </h2>
          <button className="modal__close" onClick={onClose} aria-label="Zavřít">
            ✕
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal__body">
            <div className="form-group">
              <label className="form-label" htmlFor="note-title">
                Název
              </label>
              <input
                ref={titleRef}
                id="note-title"
                type="text"
                className="form-input"
                placeholder="Zadejte název poznámky…"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={120}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="note-content">
                Obsah
              </label>
              <textarea
                id="note-content"
                className="form-textarea"
                placeholder="Napište obsah poznámky…"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>
            <div className="form-group">
              <span className="form-label">Barva</span>
              <div className="color-picker" role="radiogroup" aria-label="Barva poznámky">
                {colors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={`color-option${color === c ? ' color-option--selected' : ''}`}
                    style={{ backgroundColor: c }}
                    onClick={() => setColor(c)}
                    aria-label={`Barva ${c}`}
                    aria-pressed={color === c}
                    title={c}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="modal__footer">
            <div />
            <div className="modal__footer-right">
              <button type="button" className="btn btn--ghost" onClick={onClose}>
                Zrušit
              </button>
              <button type="submit" className="btn btn--primary">
                {isEditing ? '💾 Uložit změny' : '➕ Přidat poznámku'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
