import './ui/notes.css';
import { createLocalNotesRepository } from './data/local-notes-repository.js';
import { createNotesUseCases } from './application/notes-use-cases.js';
import { createNotesUI } from './ui/render-notes.js';

export function createNotasModule(screen, escapeHTML, showWindowNotice) {
  const repository = createLocalNotesRepository(globalThis.localStorage);
  const useCases = createNotesUseCases(repository);

  return createNotesUI(useCases, screen, escapeHTML, showWindowNotice);
}
