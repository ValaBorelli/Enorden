import { NOTES_PALETTE, stripNoteEmoji } from '../domain/notes.js';

export function createNotesUI(useCases, screen, escapeHTML, showWindowNotice) {
  let modalState = null;
  let trashOpen = false;
  let trashConfirm = false;
  let dragState = null;

  function noteDiffMarkup(original, corrected) {
    const tokenize = (value) => String(value || '').match(/\s+|[\p{L}\p{N}_]+|[^\s\p{L}\p{N}]/gu) || [];
    const a = tokenize(original);
    const b = tokenize(corrected);
    const dp = Array.from({ length: a.length + 1 }, () => new Uint16Array(b.length + 1));

    for (let i = a.length - 1; i >= 0; i--) {
      for (let j = b.length - 1; j >= 0; j--) {
        dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }

    let i = 0;
    let j = 0;
    let markup = '';

    while (i < a.length || j < b.length) {
      if (i < a.length && j < b.length && a[i] === b[j]) {
        markup += escapeHTML(a[i]);
        i++;
        j++;
      } else if (j < b.length && (i === a.length || dp[i][j + 1] > dp[i + 1][j])) {
        markup += `<ins style="text-decoration:none;color:#332b22;font-weight:700">${escapeHTML(b[j])}</ins>`;
        j++;
      } else {
        markup += `<del>${escapeHTML(a[i])}</del>`;
        i++;
      }
    }

    return markup;
  }

  function renderNoteContent(note) {
    if (note.correctionUsed) return `<div class="notes-paper-correction">${noteDiffMarkup(note.text, note.correctedText || '')}</div>`;
    return `<div class="notes-paper-text">${escapeHTML(note.text).replace(/\n/g, '<br>')}</div>`;
  }

  function render() {
    const visible = useCases.getVisible();
    const trashed = useCases.getTrash();
    const noteMarkup = visible.map((note) => {
      const color = NOTES_PALETTE.find((item) => item.id === note.color) || NOTES_PALETTE[0];
      return `<article class="notes-paper" data-note-id="${escapeHTML(String(note.id))}"
        style="left:${Math.max(0, Math.min(82, Number(note.x) || 0))}%;top:${Math.max(0, Math.min(90, Number(note.y) || 0))}%;background:${color.color};--paper-rotation:${Number(note.rotation || 0)}deg">
        <button type="button" class="notes-paper-pin" aria-label="Mantener presionado para mover la nota" title="Mantén presionado para mover" onpointerdown="enordenNotas.startNoteDrag(event,this)"></button>
        ${renderNoteContent(note)}
        ${useCases.canCorrect(note.id) ? `<button type="button" class="notes-paper-correct-button" onclick="enordenNotas.openNoteCorrection('${escapeHTML(String(note.id))}')">Corregir una vez</button>` : ''}
      </article>`;
    }).join('');

    screen.innerHTML = `<main class="notes-page">
      <div class="notes-heading">
        <div><h1>Notas</h1><p>Deja tus recordatorios a la vista.</p></div>
        <button type="button" class="notes-add-button" onclick="enordenNotas.openNoteEditor()">＋ Crear nota</button>
      </div>
      <section class="notes-board" id="notesBoard" aria-label="Pizarra de corcho">
        ${noteMarkup || '<div class="notes-empty">Tu pizarra está vacía.<br>Presiona «Crear nota» para colocar el primer papel.</div>'}
      </section>
    </main>
    <button type="button" class="notes-trash-button" id="notesTrashButton"
      aria-label="Abrir papelera (${trashed.length} notas)" title="Papelera (${trashed.length})"
      onclick="enordenNotas.openNotesTrash()">${renderNotesTrashIllustration(trashed.length)}</button>`;

    if (trashOpen) renderTrash();
  }

  function openNoteEditor() {
    modalState = { mode: 'create', text: '', color: 'note-yellow', scope: 'personal' };
    renderEditor();
  }

  function openNoteCorrection(id) {
    const note = useCases.getAll().find((item) => item.id === id);
    if (!note || !useCases.canCorrect(id)) return;
    modalState = { mode: 'correction', id, text: note.text, color: note.color };
    renderEditor();
  }

  function renderEditor() {
    if (!modalState) return;
    const correcting = modalState.mode === 'correction';
    const colors = NOTES_PALETTE.map((color) => `
      <button type="button" class="notes-color-choice"
        style="background:${color.color}" title="${color.name}"
        aria-label="${color.name}" aria-checked="${modalState.color === color.id}"
        role="radio" onclick="enordenNotas.selectColor('${color.id}')"></button>
    `).join('');
    const scope = correcting ? '' : `
      <span class="notes-field-label">¿Quién podrá verla?</span>
      <div class="notes-scope-options" role="radiogroup">
        <label class="notes-scope-choice"><input type="radio" name="notesScope" value="personal" ${modalState.scope === 'personal' ? 'checked' : ''}> Personal</label>
        <label class="notes-scope-choice"><input type="radio" name="notesScope" value="family" ${modalState.scope === 'family' ? 'checked' : ''}> Familiar</label>
      </div>`;

    const layer = document.createElement('div');
    layer.className = 'notes-modal-layer';
    layer.id = 'notesEditorLayer';
    layer.innerHTML = `
      <section class="notes-modal" role="dialog" aria-modal="true" aria-labelledby="notesEditorTitle">
        <button type="button" class="notes-modal-close" aria-label="Cerrar" onclick="enordenNotas.closeNoteEditor()">×</button>
        <h2 id="notesEditorTitle">${correcting ? 'Corregir nota' : 'Nueva nota'}</h2>
        <label class="notes-field-label" for="notesEditorText">${correcting ? 'Escribe el texto corregido' : 'Escribe tu nota'}</label>
        <textarea class="notes-editor" id="notesEditorText" maxlength="500" placeholder="Escribe aquí..."></textarea>
        <span class="notes-field-label">Color del papel</span>
        <div class="notes-color-options" role="radiogroup">${colors}</div>
        ${scope}
        <div class="notes-modal-actions">
          <button type="button" class="notes-cancel" onclick="enordenNotas.closeNoteEditor()">Cancelar</button>
          <button type="button" class="notes-save" onclick="enordenNotas.saveNoteEditor()">${correcting ? 'Guardar corrección' : 'Pegar en la pizarra'}</button>
        </div>
      </section>`;
    document.body.appendChild(layer);

    const input = layer.querySelector('#notesEditorText');
    input.value = modalState.text;
    input.addEventListener('input', () => {
      const clean = stripNoteEmoji(input.value);
      if (clean !== input.value) {
        const pos = input.selectionStart;
        input.value = clean;
        input.setSelectionRange(Math.max(0, pos - 1), Math.max(0, pos - 1));
      }
    });
  }

  function selectColor(color) {
    const selected = NOTES_PALETTE.find((item) => item.id === color);
    if (!selected || !modalState) return;
    modalState.color = color;
    document.querySelectorAll('#notesEditorLayer .notes-color-choice').forEach((button) => {
      button.setAttribute('aria-checked', String(button.getAttribute('aria-label') === selected.name));
    });
  }

  function selectScope(scope) {
    if (modalState) modalState.scope = scope === 'family' ? 'family' : 'personal';
  }

  function updateText(value) {
    if (modalState) modalState.text = stripNoteEmoji(value).slice(0, 500);
  }

  function closeNoteEditor() {
    document.getElementById('notesEditorLayer')?.remove();
    modalState = null;
  }

  function saveNoteEditor() {
    const draft = modalState;
    const input = document.getElementById('notesEditorText');
    if (!draft || !input) return;
    const text = stripNoteEmoji(input.value).trim();

    if (!text) {
      showWindowNotice('La nota está vacía', 'Escribe algo antes de guardar.');
      return;
    }

    if (draft.mode === 'correction') {
      if (!useCases.correct(draft.id, text)) {
        showWindowNotice('No se puede corregir', 'Esta nota ya fue corregida o no eres su creador.');
        return;
      }
    } else {
      const scope = document.querySelector('input[name="notesScope"]:checked')?.value === 'family' ? 'family' : 'personal';
      const board = document.getElementById('notesBoard');
      const bw = board?.clientWidth || 600;
      const bh = board?.clientHeight || 620;
      const maxX = Math.max(0, bw - 195);
      const maxY = Math.max(0, bh - 150);

      useCases.add({
        text,
        color: draft.color,
        scope,
        x: Math.round(Math.random() * maxX / bw * 100),
        y: Math.round(Math.random() * maxY / bh * 100),
        rotation: Number((Math.random() * 2.4 - 1.2).toFixed(2)),
      });
    }

    closeNoteEditor();
    render();
  }

  function startNoteDrag(event, pin) {
    if (event.button !== undefined && event.button !== 0) return;
    const paper = pin.closest('.notes-paper');
    const board = document.getElementById('notesBoard');
    const id = paper?.dataset.noteId;
    if (!paper || !board || !useCases.canManage(id)) return;

    event.preventDefault();
    dragState = { id, pointerId: event.pointerId, paper, board, moved: false };
    paper.classList.add('is-dragging');
    pin.setPointerCapture?.(event.pointerId);
    pin.addEventListener('pointermove', moveNoteDrag);
    pin.addEventListener('pointerup', endNoteDrag, { once: true });
    pin.addEventListener('pointercancel', endNoteDrag, { once: true });
  }

  function moveNoteDrag(event) {
    const drag = dragState;
    if (!drag || event.pointerId !== drag.pointerId) return;
    event.preventDefault();

    if (event.clientY > window.innerHeight - 65) window.scrollBy(0, 18);
    else if (event.clientY < 45) window.scrollBy(0, -18);

    const rect = drag.board.getBoundingClientRect();
    const paperRect = drag.paper.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width - paperRect.width, event.clientX - rect.left - paperRect.width / 2));
    const y = Math.max(0, Math.min(rect.height - paperRect.height, event.clientY - rect.top - 12));

    drag.paper.style.left = `${x / Math.max(1, rect.width) * 100}%`;
    drag.paper.style.top = `${y / Math.max(1, rect.height) * 100}%`;
    drag.moved = true;

    const trash = document.getElementById('notesTrashButton');
    const trashRect = trash?.getBoundingClientRect();
    trash?.classList.toggle('is-drag-target', !!trashRect &&
      event.clientX >= trashRect.left && event.clientX <= trashRect.right &&
      event.clientY >= trashRect.top && event.clientY <= trashRect.bottom);
  }

  function endNoteDrag(event) {
    const drag = dragState;
    if (!drag || event.pointerId !== drag.pointerId) return;

    const trash = document.getElementById('notesTrashButton');
    const rect = trash?.getBoundingClientRect();
    const overTrash = !!rect && event.clientX >= rect.left && event.clientX <= rect.right &&
      event.clientY >= rect.top && event.clientY <= rect.bottom;

    drag.paper.classList.remove('is-dragging');
    trash?.classList.remove('is-drag-target');

    if (overTrash) {
      useCases.remove(drag.id);
    } else if (drag.moved) {
      const x = Math.max(0, Math.min(100, parseFloat(drag.paper.style.left) || 0));
      const y = Math.max(0, Math.min(100, parseFloat(drag.paper.style.top) || 0));
      useCases.move(drag.id, x, y);
    }

    dragState = null;
    if (overTrash || drag.moved) render();
  }

  function openNotesTrash() {
    trashOpen = true;
    trashConfirm = false;
    renderTrash();
  }

  function closeNotesTrash() {
    document.getElementById('notesTrashLayer')?.remove();
    trashOpen = false;
    trashConfirm = false;
  }

  function renderTrash() {
    document.getElementById('notesTrashLayer')?.remove();
    const trashed = useCases.getTrash();
    const layer = document.createElement('div');
    layer.className = 'notes-modal-layer';
    layer.id = 'notesTrashLayer';

    const rows = trashed.map((note) => {
      const color = NOTES_PALETTE.find((item) => item.id === note.color) || NOTES_PALETTE[0];
      const preview = note.correctionUsed
        ? renderNoteContent(note)
        : escapeHTML(note.text).replace(/\n/g, '<br>');

      return `<div class="notes-trash-row">
        <div class="notes-trash-preview" style="background:${color.color}">${preview}</div>
        <button type="button" class="notes-restore-button"
          onclick="enordenNotas.restoreNote('${escapeHTML(String(note.id))}')">Devolver</button>
      </div>`;
    }).join('');

    layer.innerHTML = `
      <section class="notes-modal" role="dialog" aria-modal="true" aria-labelledby="notesTrashTitle">
        <button type="button" class="notes-modal-close" aria-label="Cerrar" onclick="enordenNotas.closeNotesTrash()">×</button>
        <h2 id="notesTrashTitle">Papelera</h2>
        <div class="notes-trash-list">${rows || '<div class="notes-trash-empty">La papelera está vacía.</div>'}</div>
        ${trashConfirm ? `
          <div class="notes-confirm-inline">
            <strong>¿Vaciar toda la papelera?</strong>
            <p>Se eliminarán definitivamente las notas que contiene y no podrán recuperarse.</p>
            <div class="notes-modal-actions">
              <button type="button" class="notes-cancel" onclick="enordenNotas.cancelEmptyNotesTrash()">Cancelar</button>
              <button type="button" class="notes-save" style="background:#b83b32" onclick="enordenNotas.confirmEmptyNotesTrash()">Vaciar papelera</button>
            </div>
          </div>` : ''}
        <div class="notes-modal-actions">
          <button type="button" class="notes-cancel" onclick="enordenNotas.closeNotesTrash()">Cerrar</button>
          ${trashed.length && !trashConfirm ? `
            <button type="button" class="notes-save" style="background:#b83b32"
              onclick="enordenNotas.requestEmptyNotesTrash()">Vaciar papelera</button>` : ''}
        </div>
      </section>`;
    document.body.appendChild(layer);
  }

  function restoreNote(id) {
    if (!useCases.restore(id)) return;
    render();
    renderTrash();
  }

  function requestEmptyNotesTrash() {
    trashConfirm = true;
    renderTrash();
  }

  function cancelEmptyNotesTrash() {
    trashConfirm = false;
    renderTrash();
  }

  function confirmEmptyNotesTrash() {
    useCases.emptyTrash();
    trashConfirm = false;
    render();
    renderTrash();
  }

  function persist() {
    useCases.persist();
  }

  return {
    render,
    openNoteEditor,
    openNoteCorrection,
    closeNoteEditor,
    saveNoteEditor,
    selectColor,
    selectScope,
    updateText,
    startNoteDrag,
    moveNoteDrag,
    endNoteDrag,
    openNotesTrash,
    closeNotesTrash,
    restoreNote,
    requestEmptyNotesTrash,
    cancelEmptyNotesTrash,
    confirmEmptyNotesTrash,
    persist,
  };
}
function renderNotesTrashIllustration(count){
 const positions=[[40,61,-10],[29,58,13],[49,55,-5],[35,52,8],[45,49,17],[27,46,-15],[38,43,9],[47,39,-7],[31,35,14],[39,31,-12]];
 const papers=positions.slice(0,Math.min(10,Math.max(0,count))).map(([x,y,r],i)=>'<g transform="translate('+x+' '+y+') rotate('+r+')"><g class="notes-trash-paper-drop" style="animation-delay:'+(i*.055)+'s"><path d="M-6 -3 Q-8 -7 -3 -6 L1 -7 L6 -3 L5 1 L7 4 L1 7 L-5 5 L-7 1 Z" fill="'+(i%3===0?'#f5f0e5':'#d9d6cc')+'" stroke="#77736a" stroke-width=".8"/><path d="M-5 -2 L-1 1 L-3 5 M1 -6 L-1 -1 L4 2 M-6 1 L0 -2 L5 -2" fill="none" stroke="#a8a398" stroke-width=".8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-3 -5 L2 -3 M1 3 L4 5" fill="none" stroke="#fff" stroke-width=".9" opacity=".85" stroke-linecap="round"/></g></g>').join('');
 return '<svg class="notes-trash-illustration" viewBox="0 0 80 80" role="img" aria-label="'+(count?'Papelera con '+count+' notas':'Papelera vacía')+'" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="notesBinMetal" x1="0" y1="0" x2="1" y2="0.15"><stop stop-color="#555b5d"/><stop offset=".2" stop-color="#171a1b"/><stop offset=".52" stop-color="#303536"/><stop offset=".78" stop-color="#111415"/><stop offset="1" stop-color="#555a5b"/></linearGradient><linearGradient id="notesBinRim" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8b9294"/><stop offset=".35" stop-color="#33393a"/><stop offset=".7" stop-color="#111415"/><stop offset="1" stop-color="#687072"/></linearGradient><linearGradient id="notesBinBase" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#555c5e"/><stop offset=".5" stop-color="#171a1b"/><stop offset="1" stop-color="#080a0a"/></linearGradient><pattern id="notesBinMesh" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 0L7 7 M7 0L0 7" fill="none" stroke="#a5abad" stroke-width=".8" opacity=".78"/></pattern><clipPath id="notesBinInside"><path d="M17 20 C17 29 22 57 25 66 Q40 73 55 66 C58 57 63 29 63 20 Z"/></clipPath></defs><ellipse cx="40" cy="72" rx="19" ry="3.5" fill="#000" opacity=".3"/><path d="M17 20 C17 29 22 57 25 66 Q40 73 55 66 C58 57 63 29 63 20 Z" fill="url(#notesBinMetal)" stroke="#090b0c" stroke-width="1.5"/><g clip-path="url(#notesBinInside)"><path d="M17 20 C17 29 22 57 25 66 Q40 73 55 66 C58 57 63 29 63 20 Z" fill="#111516"/>'+papers+'<path d="M15 17 H65 V70 H15 Z" fill="url(#notesBinMesh)" opacity=".84"/><path d="M20 24 Q24 46 27 63 M29 26 Q32 50 33 68 M40 27 L40 69 M51 25 Q48 51 47 68 M60 23 Q56 47 53 63" fill="none" stroke="#858d8f" stroke-width="1.1" opacity=".55"/><path d="M18 29 Q40 35 62 29 M19 39 Q40 45 61 39 M21 50 Q40 56 59 50 M23 60 Q40 66 57 60" fill="none" stroke="#080a0b" stroke-width="1" opacity=".7"/></g><path d="M17 20 C17 29 22 57 25 66 Q40 73 55 66 C58 57 63 29 63 20" fill="none" stroke="#798183" stroke-width="1.3" opacity=".9"/><path d="M24 65 Q40 71 56 65" fill="none" stroke="url(#notesBinBase)" stroke-width="4" stroke-linecap="round"/><path d="M25 65 Q40 70 55 65" fill="none" stroke="#959c9e" stroke-width="1" opacity=".7"/><ellipse cx="40" cy="20" rx="24.5" ry="7.6" fill="url(#notesBinRim)" stroke="#080a0b" stroke-width="1.4"/><ellipse cx="40" cy="20" rx="19.2" ry="4.35" fill="#090b0c" stroke="#92999b" stroke-width="1"/><path d="M18 18.8 Q40 11.9 62 18.8" fill="none" stroke="#c0c5c6" stroke-width="1" opacity=".6"/><path d="M18 22 Q40 28 62 22" fill="none" stroke="#050606" stroke-width="1" opacity=".85"/></svg>';
}
