import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'notepad_notes';

const NOTE_COLORS = [
  '#4f6ef7', // blue
  '#e053a0', // pink
  '#f97316', // orange
  '#38a169', // green
  '#9f7aea', // purple
  '#ed8936', // amber
  '#e53e3e', // red
  '#319795', // teal
];

export function pickRandomColor(colors) {
  return colors[Math.floor(Math.random() * colors.length)];
}

function generateId() {
  return `note_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

function loadNotes() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored);
  } catch {
    return [];
  }
}

function saveNotes(notes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

export function useNotes() {
  const [notes, setNotes] = useState(() => loadNotes());

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  const addNote = useCallback((title, content, color) => {
    const newNote = {
      id: generateId(),
      title: title.trim(),
      content: content.trim(),
      color: color || pickRandomColor(NOTE_COLORS),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setNotes((prev) => [newNote, ...prev]);
    return newNote;
  }, []);

  const updateNote = useCallback((id, title, content, color) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id
          ? {
              ...note,
              title: title.trim(),
              content: content.trim(),
              color: color !== undefined ? color : note.color,
              updatedAt: new Date().toISOString(),
            }
          : note
      )
    );
  }, []);

  const deleteNote = useCallback((id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  }, []);

  return { notes, addNote, updateNote, deleteNote, NOTE_COLORS };
}
