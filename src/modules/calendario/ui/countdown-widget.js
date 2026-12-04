export function renderCountdownWidgets(countdowns) {
  if (!countdowns.length) return '';

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return '<section class="section" aria-label="Cuentas regresivas">'
    + countdowns.map((countdown) => {
      const target = new Date(countdown.date + 'T00:00:00');
      const days = Math.max(0, Math.ceil((target - today) / 86400000));
      return '<button type="button" class="countdown-card" onclick="openEventDetails('
        + countdown.eventId
        + ')" style="display:block;width:100%;text-align:left;cursor:pointer;color:inherit">'
        + '<div class="muted" style="font-size:11px">CUENTA REGRESIVA</div>'
        + '<strong>' + escapeHtml(countdown.title) + '</strong>'
        + '<div class="countdown-number">'
        + (days === 0 ? '¡Es hoy!' : days + ' ' + (days === 1 ? 'día' : 'días'))
        + '</div>'
        + '<div class="countdown-caption">'
        + target.toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' })
        + '</div></button>';
    }).join('')
    + '</section>';
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}
