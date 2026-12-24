const NOTES_KEY = 'enorden_notes_v1';
const OWNER_KEY = 'enorden_notes_owner_id';

export function createLocalNotesRepository(
  storage = globalThis.localStorage,
  legacyState = globalThis.enordenNotesLegacyState,
) {
  function readRecords() {
    if (legacyState && typeof legacyState.getRecords === 'function') {
      return legacyState.getRecords();
    }

    try {
      const records = JSON.parse(storage.getItem(NOTES_KEY) || '[]');
      return Array.isArray(records) ? records : [];
    } catch {
      return [];
    }
  }

  function saveAll(records) {
    storage.setItem(NOTES_KEY, JSON.stringify(records));

    if (legacyState && typeof legacyState.replaceAll === 'function') {
      legacyState.replaceAll(records);
    }
  }

  function getOwnerId() {
    let ownerId = storage.getItem(OWNER_KEY);

    if (!ownerId) {
      ownerId = `notes-owner-${Math.random().toString(36).slice(2, 11)}`;
      storage.setItem(OWNER_KEY, ownerId);
    }

    return ownerId;
  }

  return {
    getAll: readRecords,
    saveAll,
    getOwnerId,
  };
}
