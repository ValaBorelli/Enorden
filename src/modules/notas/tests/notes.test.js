import test from 'node:test';
import assert from 'node:assert/strict';

import {
  NOTES_PALETTE,
  canSeeNote,
  canManageNote,
  canCorrectNote,
  getVisibleNotes,
  getTrashedNotes,
  stripNoteEmoji,
  createNote,
  applyNoteCorrection,
  restoreNote,
} from '../domain/notes.js';

const ownerId = 'owner-1';

function sampleNote(overrides = {}) {
  return {
    id: 'note-1',
    text: 'Recordatorio',
    color: 'note-yellow',
    scope: 'personal',
    ownerId,
    createdAt: '2026-12-01T10:00:00.000Z',
    x: 10,
    y: 20,
    rotation: 0,
    correctionUsed: false,
    deletedAt: null,
    ...overrides,
  };
}

test('la paleta contiene seis colores', () => {
  assert.equal(NOTES_PALETTE.length, 6);
});

test('las notas personales solo son visibles para su creador', () => {
  const note = sampleNote();
  assert.equal(canSeeNote(note, ownerId), true);
  assert.equal(canSeeNote(note, 'owner-2'), false);
});

test('las notas familiares son visibles y administrables por todos', () => {
  const note = sampleNote({ scope: 'family' });
  assert.equal(canSeeNote(note, 'owner-2'), true);
  assert.equal(canManageNote(note, 'owner-2'), true);
});

test('solo el creador puede corregir y una sola vez', () => {
  const note = sampleNote();
  assert.equal(canCorrectNote(note, ownerId), true);
  assert.equal(canCorrectNote(note, 'owner-2'), false);
  assert.equal(applyNoteCorrection(note, 'Texto corregido', '2026-12-02', ownerId), true);
  assert.equal(canCorrectNote(note, ownerId), false);
});

test('separación de notas activas y papelera', () => {
  const active = sampleNote();
  const trashed = sampleNote({ id: 'note-2', deletedAt: '2026-12-02' });
  const records = [active, trashed];

  assert.deepEqual(getVisibleNotes(records, ownerId), [active]);
  assert.deepEqual(getTrashedNotes(records, ownerId), [trashed]);
});

test('se eliminan emojis del texto', () => {
  assert.equal(stripNoteEmoji('Hola 😀 mundo'), 'Hola  mundo');
});

test('crear una nota normaliza color y ámbito', () => {
  const note = createNote({
    id: 'note-3',
    text: 'Nueva',
    color: 'inexistente',
    scope: 'otro',
    ownerId,
    createdAt: '2026-12-03',
    x: 10,
    y: 20,
    rotation: 0,
  });

  assert.equal(note.color, NOTES_PALETTE[0].id);
  assert.equal(note.scope, 'personal');
  assert.equal(note.correctionUsed, false);
  assert.equal(note.deletedAt, null);
});

test('restaurar una nota elimina su fecha de papelera', () => {
  const note = sampleNote({ deletedAt: '2026-12-02' });
  assert.equal(restoreNote(note), true);
  assert.equal(note.deletedAt, null);
});
