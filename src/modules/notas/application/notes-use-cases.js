import {
  applyNoteCorrection,
  canCorrectNote,
  canManageNote,
  createNote,
  getTrashedNotes,
  getVisibleNotes,
  restoreNote,
} from '../domain/notes.js';

export function createNotesUseCases(repository, options = {}) {
  const now = options.now || (() => new Date().toISOString());
  const makeId = options.makeId || (() => `note-${Math.random().toString(36).slice(2, 11)}`);

  const ownerId = repository.getOwnerId();
  let records = repository.getAll();

  function persist() {
    repository.saveAll(records);
  }

  function getAll() {
    return records;
  }

  function getVisible() {
    return getVisibleNotes(records, ownerId);
  }

  function getTrash() {
    return getTrashedNotes(records, ownerId);
  }

  function add(input) {
    const note = createNote({
      ...input,
      ownerId,
      id: makeId(),
      createdAt: now(),
    });

    records.push(note);
    persist();
    return note;
  }

  function correct(id, text) {
    const note = records.find((item) => item.id === id);
    if (!applyNoteCorrection(note, text, now(), ownerId)) return false;
    persist();
    return true;
  }

  function move(id, x, y) {
    const note = records.find((item) => item.id === id);
    if (!note || note.deletedAt) return false;
    note.x = x;
    note.y = y;
    persist();
    return true;
  }

  function remove(id) {
    const note = records.find((item) => item.id === id);
    if (!note || note.deletedAt) return false;
    note.deletedAt = now();
    persist();
    return true;
  }

  function restore(id) {
    const note = records.find((item) => item.id === id);
    if (!restoreNote(note)) return false;
    persist();
    return true;
  }

  function emptyTrash() {
    const trashed = new Set(getTrash().map((note) => note.id));
    records = records.filter((note) => !trashed.has(note.id));
    persist();
  }

  function canManage(id) {
    return canManageNote(records.find((item) => item.id === id), ownerId);
  }

  function canCorrect(id) {
    return canCorrectNote(records.find((item) => item.id === id), ownerId);
  }

  return {
    getAll,
    getVisible,
    getTrash,
    add,
    correct,
    move,
    remove,
    restore,
    emptyTrash,
    canCorrect,
    canManage,
    persist,
  };
}
