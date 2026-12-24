export const NOTES_PALETTE = [
  { id: 'note-yellow', name: 'Amarillo', color: '#f5e6a8' },
  { id: 'note-pink', name: 'Rosa', color: '#f2c9c8' },
  { id: 'note-blue', name: 'Celeste', color: '#c8e1ed' },
  { id: 'note-green', name: 'Verde', color: '#cfe0bd' },
  { id: 'note-lavender', name: 'Lavanda', color: '#ded2ed' },
  { id: 'note-white', name: 'Blanco', color: '#fffdf1' },
];

export function canSeeNote(note, ownerId) {
  return note.scope === 'family' || note.ownerId === ownerId;
}

export function canManageNote(note, ownerId) {
  return note.scope === 'family' || note.ownerId === ownerId;
}

export function canCorrectNote(note, ownerId) {
  return note.ownerId === ownerId && !note.correctionUsed;
}

export function getVisibleNotes(records, ownerId) {
  return records.filter((note) => canSeeNote(note, ownerId) && !note.deletedAt);
}

export function getTrashedNotes(records, ownerId) {
  return records.filter((note) => canSeeNote(note, ownerId) && Boolean(note.deletedAt));
}

export function stripNoteEmoji(value) {
  return String(value || '').replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '');
}

export function createNote({
  text, color, scope, ownerId, createdAt, id, x, y, rotation,
}) {
  return {
    id,
    text,
    color: NOTES_PALETTE.some((item) => item.id === color) ? color : NOTES_PALETTE[0].id,
    scope: scope === 'family' ? 'family' : 'personal',
    ownerId,
    createdAt,
    x,
    y,
    rotation,
    correctionUsed: false,
    deletedAt: null,
  };
}

export function applyNoteCorrection(note, text, correctedAt, ownerId) {
  if (!note || !canCorrectNote(note, ownerId)) return false;
  note.correctedText = text;
  note.correctionUsed = true;
  note.correctedAt = correctedAt;
  return true;
}

export function restoreNote(note) {
  if (!note || !note.deletedAt) return false;
  note.deletedAt = null;
  note.x = Math.max(2, Math.min(78, Number(note.x) || 10));
  note.y = Math.max(2, Math.min(85, Number(note.y) || 10));
  return true;
}
