import { useState, useCallback, useRef } from 'react';
import './App.css';
import { useNotes } from './hooks/useNotes';
import NoteCard from './components/NoteCard';
import NoteModal from './components/NoteModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import Toast from './components/Toast';

export default function App() {
  const { notes, addNote, updateNote, deleteNote, NOTE_COLORS } = useNotes();

  const [search, setSearch] = useState('');
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [deletingNote, setDeletingNote] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast({ message, id: Date.now() });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 2500);
  }, []);

  const handleOpenNew = () => {
    setEditingNote(null);
    setShowNoteModal(true);
  };

  const handleOpenEdit = (note) => {
    setEditingNote(note);
    setShowNoteModal(true);
  };

  const handleSave = (title, content, color) => {
    if (editingNote) {
      updateNote(editingNote.id, title, content, color);
      showToast('Poznámka byla uložena');
    } else {
      addNote(title, content, color);
      showToast('Poznámka byla přidána');
    }
    setShowNoteModal(false);
    setEditingNote(null);
  };

  const handleDeleteRequest = (note) => {
    setDeletingNote(note);
  };

  const handleDeleteConfirm = (id) => {
    deleteNote(id);
    setDeletingNote(null);
    showToast('Poznámka byla smazána');
  };

  const filteredNotes = notes.filter((note) => {
    const q = search.toLowerCase();
    return (
      note.title.toLowerCase().includes(q) ||
      note.content.toLowerCase().includes(q)
    );
  });

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header__logo">
          <span className="header__logo-icon">📒</span>
          <span className="header__title">Poznámkový blok</span>
        </div>
        <button className="btn btn--primary" onClick={handleOpenNew}>
          ➕ Nová poznámka
        </button>
      </header>

      {/* Main content */}
      <main className="main">
        {/* Toolbar */}
        <div className="toolbar">
          <div className="toolbar__left">
            <span className="toolbar__count">
              {notes.length === 0
                ? 'Žádné poznámky'
                : `${notes.length} ${notes.length === 1 ? 'poznámka' : notes.length < 5 ? 'poznámky' : 'poznámek'}`}
            </span>
            <input
              type="search"
              className="search-input"
              placeholder="Hledat poznámky…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Hledat poznámky"
            />
          </div>
        </div>

        {/* Notes grid */}
        {notes.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__icon">📝</div>
            <h2 className="empty-state__title">Zatím žádné poznámky</h2>
            <p className="empty-state__desc">
              Začněte přidáním své první poznámky kliknutím na tlačítko níže.
            </p>
            <button className="btn btn--primary" onClick={handleOpenNew}>
              ➕ Přidat první poznámku
            </button>
          </div>
        ) : filteredNotes.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__icon">🔍</div>
            <h2 className="empty-state__title">Nic nenalezeno</h2>
            <p className="empty-state__desc">
              Žádná poznámka neodpovídá vyhledávání &ldquo;{search}&rdquo;.
            </p>
          </div>
        ) : (
          <div className="notes-grid">
            {filteredNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={handleOpenEdit}
                onDelete={handleDeleteRequest}
              />
            ))}
          </div>
        )}
      </main>

      {/* Note create/edit modal */}
      {showNoteModal && (
        <NoteModal
          note={editingNote}
          colors={NOTE_COLORS}
          onSave={handleSave}
          onClose={() => {
            setShowNoteModal(false);
            setEditingNote(null);
          }}
        />
      )}

      {/* Delete confirmation modal */}
      {deletingNote && (
        <DeleteConfirmModal
          note={deletingNote}
          onConfirm={handleDeleteConfirm}
          onClose={() => setDeletingNote(null)}
        />
      )}

      {/* Save confirmation toast */}
      {toast && <Toast key={toast.id} message={toast.message} />}
    </div>
  );
}
