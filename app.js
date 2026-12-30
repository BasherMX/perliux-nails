/* ==========================================================================
   CONFIGURACIÓN CENTRAL DE PERLIUX NAILS ART
   Edita únicamente este bloque para actualizar datos, precios, horarios o URLs.
   ========================================================================== */
const CONFIG = {
  brandName: 'Perliux Nails Art',
  whatsappNumber: '524492059506',
  whatsappDisplay: '449 205 9506',

  // Pega aquí el atributo src del <iframe> de tu Google Calendar público.
  // mode=WEEK muestra por defecto la vista semanal; puedes cambiarlo a AGENDA o MONTH si prefieres.
  // mode=AGENDA es ideal para lectura en móvil; puedes cambiarlo a mode=WEEK si prefieres vista semanal.
  showCalendarEmbed: false,
  googleCalendarEmbedUrl: 'https://calendar.google.com/calendar/embed?src=dd6dd1c588c6312aaffb2f17ce10fd1e9a1513abb7cd546b539a7b561242d12d%40group.calendar.google.com&ctz=America%2FMexico_City&mode=AGENDA&showTitle=0&showPrint=0&showCalendars=0',

  // Opcional: enlace público .ics o JSON (Google Apps Script) para sincronizar horarios ocupados automáticamente.
  googleCalendarIcsUrl: 'https://calendar.google.com/calendar/ical/dd6dd1c588c6312aaffb2f17ce10fd1e9a1513abb7cd546b539a7b561242d12d%40group.calendar.google.com/public/basic.ics',
  googleCalendarJsonUrl: 'https://script.google.com/macros/s/AKfycbzk2Nyz_IILQLSJ18vjenngCT37haL6gH9sxqX_k34cP9ZQEtLkk06KRb1Sn1ip1eM/exec',

  // Pega aquí el src del <iframe> de Google Maps y el enlace directo para abrir la app.
  googleMapsEmbedUrl: 'https://maps.google.com/maps?q=21.853132435044216,-102.32222287143973+(Perliux+Nails+Art)&hl=es&z=17&output=embed',
  googleMapsDirectUrl: 'https://maps.app.goo.gl/BDaBxZ12sxt3kALd6',
  studioAddress: 'José María González Bocanegra 908, José López Portillo, 20206 Aguascalientes, Ags.',

  businessHours: 'Todos los días · Horario según disponibilidad',
  closedDays: [], // Todos los días habilitados; los cierres se controlan desde Google Calendar o closedDates
  closedDates: [], // Fechas específicas cerradas, ej. ['2026-12-25', '2027-01-01']

  instagramHandle: '@perliux.nails_lashes',
  instagramUrl: 'https://www.instagram.com/perliux.nails_lashes/?hl=es-la',
  facebookLabel: 'Perliux Nails & Lashes',
  facebookUrl: 'https://www.facebook.com/profile.php?id=100083179268902&sk=photos',

  quickGenericOptions: ['Uñas', 'Pestañas', 'Cejas'],

  timeSlots: [
    '10:00 AM',
    '11:00 AM',
    '12:00 PM',
    '1:00 PM',
    '2:00 PM',
    '3:00 PM',
    '4:00 PM',
    '5:00 PM',
    '6:00 PM',
    '7:00 PM'
  ],

  // Horarios personalizados por fecha ('YYYY-MM-DD': ['11:00 AM', '2:00 PM']) cuando un día tenga horario distinto.
  customDaySlots: {},

  // Respaldo visual manual de horarios ocupados por fecha ('YYYY-MM-DD': ['12:00 PM', ...]).
  occupiedSlots: {},

  services: [
    {
      id: 'unas-soft-gel',
      category: 'unas',
      name: 'Soft Gel & Arte 3D',
      description: 'Extensión ligera y natural con diseño personalizado, moños o relieves 3D.',
      duration: '1 h 45 min',
      price: 480,
      image: 'imagenesReferencia/481894406_623497460432891_6696409939188470251_n.jpg',
      pos: 'center 60%'
    },
    {
      id: 'unas-perliux-chrome',
      category: 'unas',
      name: 'Set Perliux Stars & Chrome',
      description: 'Base nude/blush con french delicado, destellos y estrellas en oro.',
      duration: '2 h',
      price: 550,
      image: 'imagenesReferencia/558265487_781885277927441_2989393235578290810_n.jpg',
      pos: 'center 55%'
    },
    {
      id: 'unas-aurora',
      category: 'unas',
      name: 'Efecto Aurora / Holográfico',
      description: 'Acabado espejo tornasol de alto brillo sobre estructura almendra o stiletto.',
      duration: '1 h 30 min',
      price: 430,
      image: 'imagenesReferencia/473725723_589922790457025_654307282964525313_n.jpg',
      pos: 'center 45%'
    },
    {
      id: 'unas-escultural-floral',
      category: 'unas',
      name: 'Acrílico Escultural Floral 3D',
      description: 'Punta cuadrada o coffin con encapsulado, french y flores en relieve cristal.',
      duration: '2 h 15 min',
      price: 580,
      image: 'imagenesReferencia/500749476_683388647777105_7176814815835145131_n.jpg',
      pos: 'center 48%'
    },
    {
      id: 'pestanas-hibrido',
      category: 'pestanas',
      name: 'Volumen Hawaiano / Híbrido',
      description: 'Efecto ligero y definido que aporta densidad manteniendo un look natural.',
      duration: '1 h 45 min',
      price: 520,
      image: 'imagenesReferencia/480493381_611632998286004_3595701856803924713_n.jpg'
    },
    {
      id: 'pestanas-mega',
      category: 'pestanas',
      name: 'Mega Volumen',
      description: 'Abanicos tupidos de curvatura profunda para una mirada intensa y glamurosa.',
      duration: '2 h 15 min',
      price: 680,
      image: 'imagenesReferencia/558142134_781885877927381_1099242896333987338_n.jpg'
    },
    {
      id: 'pestanas-wispy-color',
      category: 'pestanas',
      name: 'Diseño Wispy & Color Pop',
      description: 'Textura con picos estilizados y destellos de color opcional en comisuras.',
      duration: '2 h',
      price: 600,
      image: 'imagenesReferencia/481908116_620084710774166_7321474152837932153_n.jpg'
    },
    {
      id: 'cejas-laminado',
      category: 'cejas',
      name: 'Laminado de Cejas + Diseño',
      description: 'Alaciado y direccionamiento del vello para cejas peinadas, definidas y con volumen.',
      duration: '50 min',
      price: 350,
      image: 'imagenesReferencia/475848240_600975339351770_3640005472567269703_n.jpg'
    },
    {
      id: 'paquete-mirada-manos',
      category: 'paquetes',
      name: 'Combo Perliux (Uñas + Pestañas)',
      description: 'Set de uñas Soft Gel o Acrílico nivel 2 + extensión de pestañas híbridas.',
      duration: '3 h 30 min',
      price: 920,
      image: 'imagenesReferencia/482065425_623746333741337_8854382817606282994_n.jpg',
      pos: '80% 78%'
    },
    {
      id: 'paquete-full-glam',
      category: 'paquetes',
      name: 'Full Glam (Uñas + Pestañas + Cejas)',
      description: 'Experiencia completa: diseño de uñas, pestañas a elegir y laminado de cejas.',
      duration: '4 h',
      price: 1190,
      image: 'imagenesReferencia/480566067_611632984952672_3176735893925116333_n.jpg'
    }
  ],

  gallery: [
    { src: 'imagenesReferencia/481894406_623497460432891_6696409939188470251_n.jpg', category: 'unas', categoryLabel: 'Soft Gel & 3D', title: 'Rosa Pastel con Moños 3D', description: 'Base rosa suave con french blanco delicado, efecto mármol sutil y moños 3D hechos a mano.', duration: '1 h 45 min', price: 480, pos: 'center 60%' },
    { src: 'imagenesReferencia/558265487_781885277927441_2989393235578290810_n.jpg', category: 'unas', categoryLabel: 'Uñas Acrílicas', title: 'French Negro & Estrellas Doradas', description: 'Uñas almendra en tono blush con micro french negro, relieve dorado y destellos celestiales.', duration: '2 h', price: 550, pos: 'center 55%' },
    { src: 'imagenesReferencia/475848240_600975339351770_3640005472567269703_n.jpg', category: 'mirada', categoryLabel: 'Cejas y Pestañas', title: 'Laminado de Cejas + Volumen', description: 'Cejas peinadas y definidas con efecto natural combinadas con extensiones de pestañas tupidas.', duration: '2 h 30 min', price: 790, pos: 'center center' },
    { src: 'imagenesReferencia/500749476_683388647777105_7176814815835145131_n.jpg', category: 'unas', categoryLabel: 'Uñas Acrílicas', title: 'Azul Cielo & Flores Cristal 3D', description: 'Punta cuadrada en azul pastel con relieve orgánico y flores transparentes con centro dorado.', duration: '2 h 15 min', price: 580, pos: 'center 48%' },
    { src: 'imagenesReferencia/501790838_683389214443715_6168767669440454931_n.jpg', category: 'unas', categoryLabel: 'Soft Gel & 3D', title: 'Efecto Concha Perlado & Flor Rosa', description: 'Acabado perlado con textura concha marina, perla central y flor 3D en tono rosa.', duration: '2 h', price: 520, pos: 'center 65%' },
    { src: 'imagenesReferencia/481908116_620084710774166_7321474152837932153_n.jpg', category: 'mirada', categoryLabel: 'Pestañas', title: 'Diseño Wispy & Color Pop', description: 'Extensiones texturizadas con picos estilizados y un toque sutil en rosa pastel en comisura.', duration: '2 h', price: 600, pos: 'center center' },
    { src: 'imagenesReferencia/518418128_725901670192469_679060534421623350_n.jpg', category: 'unas', categoryLabel: 'Uñas Acrílicas', title: 'French Fucsia & Pedrería', description: 'Diseño vibrante con punta fucsia, cristales aplicados y flor 3D con centro dorado.', duration: '2 h 15 min', price: 590, pos: '68% 68%' },
    { src: 'imagenesReferencia/480879421_612538934862077_1160197417250916315_n.jpg', category: 'mirada', categoryLabel: 'Pestañas', title: 'Híbrido Natural Definido', description: 'Aporte ligero de densidad y longitud ideal para resaltar la mirada en el día a día.', duration: '1 h 45 min', price: 520, pos: 'center center' },
    { src: 'imagenesReferencia/481946076_623747267074577_7142157599734452385_n.jpg', category: 'unas', categoryLabel: 'Uñas Acrílicas', title: 'Diseño Temático Rojo & Glitter', description: 'Punta cuadrada con diseño artístico de temporada, french rojo y destellos en oro.', duration: '2 h', price: 540, pos: 'center 60%' },
    { src: 'imagenesReferencia/482065425_623746333741337_8854382817606282994_n.jpg', category: 'unas', categoryLabel: 'Soft Gel & Chrome', title: 'Relieve Dorado & Micro French', description: 'Diseño editorial con relieve metálico dorado y micro french negro con estrella.', duration: '2 h', price: 560, pos: '80% 78%' },
    { src: 'imagenesReferencia/558142134_781885877927381_1099242896333987338_n.jpg', category: 'mirada', categoryLabel: 'Pestañas', title: 'Mega Volumen Curvatura D', description: 'Abanicos tupidos de curvatura profunda para una mirada intensa y glamurosa.', duration: '2 h 15 min', price: 680, pos: 'center center' },
    { src: 'imagenesReferencia/480493381_611632998286004_3595701856803924713_n.jpg', category: 'mirada', categoryLabel: 'Pestañas', title: 'Volumen Hawaiano / Híbrido', description: 'Efecto plumoso y definido que combina suavidad con volumen equilibrado.', duration: '1 h 45 min', price: 520, pos: 'center center' },
    { src: 'imagenesReferencia/473725723_589922790457025_654307282964525313_n.jpg', category: 'unas', categoryLabel: 'Gelish / Efecto', title: 'Efecto Aurora Holográfico', description: 'Acabado espejo tornasol de alto brillo sobre estructura almendra.', duration: '1 h 30 min', price: 430, pos: 'center 45%' },
    { src: 'imagenesReferencia/480566067_611632984952672_3176735893925116333_n.jpg', category: 'mirada', categoryLabel: 'Pestañas', title: 'Efecto Wispy Glam', description: 'Picos estilizados de efecto abierto para alargar y definir la mirada.', duration: '2 h', price: 600, pos: 'center center' },
    { src: 'imagenesReferencia/556811911_781885134594122_6998921601308091213_n.jpg', category: 'unas', categoryLabel: 'Uñas Perliux', title: 'Set Perliux Perlas & Oro', description: 'Almendra nude/blush con perlas delicadas, glitter fino y detalles en oro.', duration: '2 h', price: 550, pos: 'center 50%' }
  ],

  policies: [
    {
      title: 'Tolerancia de llegada',
      content: 'Contamos con 15 minutos de tolerancia para respetar el tiempo de todas nuestras clientas. Pasado ese tiempo, la cita podrá reagendarse según disponibilidad.'
    },
    {
      title: 'Anticipo para apartar cita',
      content: 'Para confirmar tu espacio solicitamos un anticipo del 50% del costo total del servicio, el cual se descuenta del total el día de tu cita.'
    },
    {
      title: 'Cambios y cancelaciones',
      content: 'Agradecemos avisar con al menos 24 horas de anticipación si necesitas cambiar tu fecha u horario para poder conservar tu anticipo.'
    }
  ]
};

/* ==========================================================================
   ESTADO DE LA APLICACIÓN
   ========================================================================== */
const STORAGE_KEY = 'perliux_booking_state_v1';

const state = {
  activeCategory: 'all',
  galleryFilter: 'all',
  galleryExpanded: false,
  selectedServiceIds: [],
  selectedQuickTopics: [],
  selectedDate: '',
  selectedTime: '',
  clientName: '',
  icsOccupiedMap: {},
  availableSlotsByDate: {},
  lightboxIndex: 0,
  filteredGallery: []
};

/* ==========================================================================
   UTILIDADES
   ========================================================================== */
function formatMXN(amount) {
  return `$${Number(amount).toLocaleString('es-MX')} MXN`;
}

function toISODateLocal(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseISODateLocal(isoStr) {
  if (!isoStr) return null;
  const [y, m, d] = isoStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function formatReadableDate(isoStr) {
  const date = parseISODateLocal(isoStr);
  if (!date) return 'Por definir';
  return date.toLocaleDateString('es-MX', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  });
}

function getNextAvailableDates(count = 7) {
  const dates = [];
  const cursor = new Date();
  let guard = 0;
  while (dates.length < count && guard < 45) {
    const iso = toISODateLocal(cursor);
    if (!CONFIG.closedDays.includes(cursor.getDay()) && !CONFIG.closedDates.includes(iso)) {
      dates.push(new Date(cursor));
    }
    cursor.setDate(cursor.getDate() + 1);
    guard += 1;
  }
  return dates;
}

function getSelectedServices() {
  return CONFIG.services.filter((s) => state.selectedServiceIds.includes(s.id));
}

function isSlotPast(isoDate, timeLabel) {
  const now = new Date();
  const todayISO = toISODateLocal(now);
  if (isoDate < todayISO) return true;
  if (isoDate > todayISO) return false;
  const slotHour = slotLabelTo24Hour(timeLabel);
  if (slotHour === null) return false;
  return slotHour <= now.getHours();
}

function isSlotOccupied(isoDate, timeLabel) {
  const manual = CONFIG.occupiedSlots[isoDate] || [];
  const fromIcs = state.icsOccupiedMap[isoDate] || [];
  return manual.includes(timeLabel) || fromIcs.includes(timeLabel);
}

function buildWhatsAppUrl(customText) {
  const text = encodeURIComponent(customText);
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${text}`;
}

function saveState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        selectedServiceIds: state.selectedServiceIds,
        selectedQuickTopics: state.selectedQuickTopics,
        selectedDate: state.selectedDate,
        selectedTime: state.selectedTime,
        clientName: state.clientName
      })
    );
  } catch {
    // Ignore storage quota/privacy errors
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.selectedServiceIds)) {
      const validIds = new Set(CONFIG.services.map((s) => s.id));
      state.selectedServiceIds = parsed.selectedServiceIds.filter((id) => validIds.has(id));
    }
    if (Array.isArray(parsed.selectedQuickTopics)) {
      state.selectedQuickTopics = parsed.selectedQuickTopics.filter((t) => CONFIG.quickGenericOptions.includes(t));
    }
    if (typeof parsed.selectedDate === 'string') {
      const todayISO = toISODateLocal(new Date());
      state.selectedDate = parsed.selectedDate >= todayISO ? parsed.selectedDate : '';
    }
    if (typeof parsed.selectedTime === 'string' && state.selectedDate) {
      state.selectedTime = isSlotPast(state.selectedDate, parsed.selectedTime) ? '' : parsed.selectedTime;
    }
    if (typeof parsed.clientName === 'string') state.clientName = parsed.clientName;
  } catch {
    // Ignore malformed storage
  }
}

/* ==========================================================================
   LECTURA OPCIONAL DE GOOGLE CALENDAR (.ICS PÚBLICO)
   ========================================================================== */
function slotLabelTo24Hour(label) {
  const match = label.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return null;
  let hour = parseInt(match[1], 10);
  const period = match[3].toUpperCase();
  if (period === 'PM' && hour !== 12) hour += 12;
  if (period === 'AM' && hour === 12) hour = 0;
  return hour;
}

function parseIcsToOccupiedMap(icsText) {
  const map = {};
  const blocks = icsText.split('BEGIN:VEVENT').slice(1);
  blocks.forEach((block) => {
    const startMatch = block.match(/DTSTART(?:;[^:]*)?:(\d{8})T?(\d{4})?/);
    if (!startMatch) return;
    const rawDate = startMatch[1];
    const isoDate = `${rawDate.slice(0, 4)}-${rawDate.slice(4, 6)}-${rawDate.slice(6, 8)}`;
    const rawTime = startMatch[2];
    if (!rawTime) return;
    const eventHour = parseInt(rawTime.slice(0, 2), 10);
    const matchingSlot = CONFIG.timeSlots.find((slot) => slotLabelTo24Hour(slot) === eventHour);
    if (matchingSlot) {
      if (!map[isoDate]) map[isoDate] = [];
      if (!map[isoDate].includes(matchingSlot)) map[isoDate].push(matchingSlot);
    }
  });
  return map;
}

async function syncPublicIcsIfConfigured() {
  if (CONFIG.googleCalendarJsonUrl) {
    try {
      const res = await fetch(CONFIG.googleCalendarJsonUrl);
      if (res.ok) {
        const data = await res.json();
        if (data && typeof data.occupiedSlots === 'object') {
          state.icsOccupiedMap = data.occupiedSlots;
          if (data.availableSlotsByDate && typeof data.availableSlotsByDate === 'object') {
            state.availableSlotsByDate = data.availableSlotsByDate;
          }
          if (Array.isArray(data.closedDates)) {
            CONFIG.closedDates = [...new Set([...CONFIG.closedDates, ...data.closedDates])];
            renderQuickDates();
          }
          renderTimeSlots();
          return;
        }
      }
    } catch {
      // Fallback to ICS or manual occupiedSlots
    }
  }

  if (!CONFIG.googleCalendarIcsUrl) return;
  try {
    const res = await fetch(CONFIG.googleCalendarIcsUrl);
    if (!res.ok) return;
    const text = await res.text();
    state.icsOccupiedMap = parseIcsToOccupiedMap(text);
    renderTimeSlots();
  } catch {
    // Graceful fallback to manual CONFIG.occupiedSlots when CORS or network blocks ICS
  }
}

/* ==========================================================================
   RENDERIZADO DE SECCIONES
   ========================================================================== */
function renderServices() {
  const grid = document.getElementById('services-grid');
  const items =
    state.activeCategory === 'all'
      ? CONFIG.services
      : CONFIG.services.filter((s) => s.category === state.activeCategory);

  grid.innerHTML = items
    .map((service, idx) => {
      const isSelected = state.selectedServiceIds.includes(service.id);
      return `
        <article class="service-card reveal ${isSelected ? 'is-selected' : ''}" style="--reveal-delay: ${idx * 70}ms">
          <div class="service-media">
            <img
              src="${service.image}"
              alt="${service.name} en Perliux Nails Art"
              class="service-img"
              style="object-position: ${service.pos || 'center center'}"
              loading="lazy"
            >
            <span class="service-duration-pill">${service.duration}</span>
          </div>
          <div class="service-body">
            <h3 class="service-title">${service.name}</h3>
            <p class="service-desc">${service.description}</p>
            <div class="service-footer">
              <div class="service-price">
                ${formatMXN(service.price)} <small>aprox.</small>
              </div>
              <button
                type="button"
                class="btn-select-service ${isSelected ? 'selected' : ''}"
                data-service-id="${service.id}"
                aria-pressed="${isSelected}"
              >
                ${isSelected ? '\u2713 Seleccionado' : 'Seleccionar'}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  renderSelectionBar();
  observeReveals();
}

function renderSelectionBar() {
  const floatingBtn = document.getElementById('floating-book-btn');
  const floatingCount = document.getElementById('floating-book-count');
  const selected = getSelectedServices();

  if (!floatingBtn || !floatingCount) return;

  if (selected.length === 0) {
    floatingBtn.classList.add('hidden');
    return;
  }

  floatingCount.textContent = String(selected.length);
  floatingBtn.classList.remove('hidden');
}

function renderSelectedServicesInBooking() {
  const box = document.getElementById('selected-services-box');
  const selected = getSelectedServices();

  if (selected.length === 0) {
    box.innerHTML = `
      <div class="quick-generic-wrap">
        <p class="quick-generic-hint">Elige una opción rápida o selecciona del <a href="#servicios">menú de servicios</a>:</p>
        <div class="quick-generic-pills">
          ${CONFIG.quickGenericOptions
            .map((topic) => {
              const active = state.selectedQuickTopics.includes(topic);
              return `
                <button
                  type="button"
                  class="quick-generic-btn ${active ? 'active' : ''}"
                  data-quick-topic="${topic}"
                  aria-pressed="${active}"
                >
                  ${active ? '\u2713 ' : ''}${topic}
                </button>
              `;
            })
            .join('')}
        </div>
      </div>
    `;
    return;
  }

  box.innerHTML = selected
    .map(
      (s) => `
      <span class="selected-chip">
        <span>${s.name} · ${formatMXN(s.price)}</span>
        <button type="button" data-remove-service="${s.id}" aria-label="Quitar ${s.name}">&times;</button>
      </span>
    `
    )
    .join('');
}

function renderQuickDates() {
  const row = document.getElementById('quick-dates-row');
  const dates = getNextAvailableDates(5);
  const dateInput = document.getElementById('booking-date-input');

  if (!state.selectedDate) {
    state.selectedDate = toISODateLocal(dates[0]);
  }
  dateInput.min = toISODateLocal(new Date());
  dateInput.value = state.selectedDate;

  row.innerHTML = dates
    .map((d) => {
      const iso = toISODateLocal(d);
      const dayShort = d.toLocaleDateString('es-MX', { weekday: 'short' }).replace('.', '');
      const dayNum = d.getDate();
      const active = iso === state.selectedDate;
      return `
        <button type="button" class="quick-date-pill ${active ? 'active' : ''}" data-quick-date="${iso}">
          <span>${dayShort}</span>
          <strong>${dayNum}</strong>
        </button>
      `;
    })
    .join('');
}

function renderTimeSlots() {
  const grid = document.getElementById('time-slots-grid');
  const selectedDateObj = parseISODateLocal(state.selectedDate);
  const todayISO = toISODateLocal(new Date());
  const isPastDate = Boolean(state.selectedDate && state.selectedDate < todayISO);
  const isClosed =
    isPastDate ||
    (selectedDateObj && CONFIG.closedDays.includes(selectedDateObj.getDay())) ||
    CONFIG.closedDates.includes(state.selectedDate);
  const feedback = document.getElementById('date-feedback');

  if (isClosed) {
    feedback.textContent = isPastDate
      ? 'No es posible agendar en fechas pasadas. Por favor elige hoy o una fecha próxima.'
      : 'Este día el estudio permanece cerrado. Por favor elige otro día.';
    feedback.classList.remove('hidden');
    grid.innerHTML = '';
    state.selectedTime = '';
    updateBookingPreviewAndCta();
    return;
  }

  feedback.classList.add('hidden');

  const availableOverride = state.availableSlotsByDate[state.selectedDate];
  const daySlots = Array.isArray(availableOverride) && availableOverride.length > 0
    ? availableOverride
    : (CONFIG.customDaySlots[state.selectedDate] || CONFIG.timeSlots);

  if (
    state.selectedTime &&
    (isSlotOccupied(state.selectedDate, state.selectedTime) ||
      isSlotPast(state.selectedDate, state.selectedTime) ||
      !daySlots.includes(state.selectedTime))
  ) {
    state.selectedTime = '';
  }

  grid.innerHTML = daySlots
    .map((slot) => {
      const occupied = isSlotOccupied(state.selectedDate, slot);
      const past = isSlotPast(state.selectedDate, slot);
      const disabled = occupied || past;
      const active = state.selectedTime === slot && !disabled;
      const label = occupied ? `${slot} \u00B7 Ocupado` : (past ? `${slot} \u00B7 Pasado` : slot);
      return `
        <button
          type="button"
          class="time-pill ${active ? 'active' : ''}"
          data-time-slot="${slot}"
          ${disabled ? `disabled title="${occupied ? 'Horario ocupado' : 'Horario pasado'}"` : ''}
        >
          ${label}
        </button>
      `;
    })
    .join('');

  updateBookingPreviewAndCta();
}

function updateBookingPreviewAndCta() {
  const preview = document.getElementById('booking-preview-card');
  const cta = document.getElementById('booking-wa-cta');
  const selected = getSelectedServices();

  const hasService = selected.length > 0 || state.selectedQuickTopics.length > 0;
  const nameText = state.clientName.trim();
  const hasName = nameText.length > 0;
  const isReady = hasService && hasName;

  const total = selected.reduce((sum, s) => sum + s.price, 0);
  const deposit = Math.round(total * 0.5);

  const quickTopicsText = state.selectedQuickTopics.join(', ');
  const servicesText =
    selected.length > 0
      ? selected.map((s) => `${s.name} (${formatMXN(s.price)})`).join(', ')
      : (quickTopicsText || 'Por seleccionar');
  const dateText = formatReadableDate(state.selectedDate);
  const timeText = state.selectedTime || 'Por definir';

  preview.innerHTML = `
    <p><strong>Servicios:</strong> ${servicesText}</p>
    ${selected.length > 0 ? `<p><strong>Anticipo (50%):</strong> ${formatMXN(deposit)} <small>(total est. ${formatMXN(total)})</small></p>` : ''}
    <p><strong>Fecha:</strong> ${dateText}</p>
    <p><strong>Horario:</strong> ${timeText}</p>
    ${nameText ? `<p><strong>Nombre:</strong> ${nameText}</p>` : ''}
  `;

  if (!isReady) {
    let tooltipMsg = '\u26A0\uFE0F Escribe tu nombre y elige al menos un servicio para agendar';
    if (!hasService && hasName) tooltipMsg = '\u26A0\uFE0F Selecciona al menos un servicio (U\u00F1as, Pesta\u00F1as o Cejas) para continuar';
    if (hasService && !hasName) tooltipMsg = '\u26A0\uFE0F Escribe tu nombre en el paso 4 para continuar';

    cta.classList.add('is-disabled');
    cta.setAttribute('aria-disabled', 'true');
    cta.setAttribute('data-tooltip', tooltipMsg);
    cta.setAttribute('title', tooltipMsg);
    cta.setAttribute('href', '#citas');
    return;
  }

  cta.classList.remove('is-disabled', 'show-tooltip');
  cta.setAttribute('aria-disabled', 'false');
  cta.removeAttribute('data-tooltip');
  cta.removeAttribute('title');

  const waServices =
    selected.length > 0
      ? selected.map((s) => s.name).join(', ')
      : (quickTopicsText || 'Por seleccionar');

  const lines = [
    '\u00A1Hola Perliux Nails Art! Me gustar\u00EDa agendar una cita \u2728',
    `\u2022 Nombre: ${nameText}`,
    `\u2022 Servicio(s): ${waServices}`,
    selected.length > 0 ? `\u2022 Anticipo (50%): ${formatMXN(deposit)}` : null,
    `\u2022 Fecha deseada: ${dateText}`,
    `\u2022 Horario deseado: ${timeText}`
  ].filter(Boolean);

  cta.href = buildWhatsAppUrl(lines.join('\n'));
}

function renderGallery() {
  const track = document.getElementById('gallery-track');
  const INITIAL_COUNT = window.matchMedia('(min-width: 640px)').matches ? 6 : 5;

  state.filteredGallery =
    state.galleryFilter === 'all'
      ? CONFIG.gallery
      : CONFIG.gallery.filter((item) => item.category === state.galleryFilter);

  const hasHidden = !state.galleryExpanded && state.filteredGallery.length > INITIAL_COUNT;
  const visibleItems = hasHidden
    ? state.filteredGallery.slice(0, INITIAL_COUNT)
    : state.filteredGallery;

  const photoCards = visibleItems
    .map(
      (item, index) => `
      <button
        type="button"
        class="gallery-item reveal"
        style="--reveal-delay: ${(index % 4) * 70}ms"
        data-gallery-index="${index}"
        aria-label="Ver detalle: ${item.title}"
      >
        <img src="${item.src}" alt="${item.title}" style="object-position: ${item.pos || 'center center'}" loading="lazy">
        <span class="gallery-hover-overlay" aria-hidden="true">
          <strong>${item.title}</strong>
          <span>Ver detalle &#8594;</span>
        </span>
      </button>
    `
    )
    .join('');

  const moreCard = hasHidden
    ? `
      <button
        type="button"
        id="gallery-more-card"
        class="gallery-more-card reveal"
        aria-label="Ver más diseños"
      >
        <span class="gallery-more-plus" aria-hidden="true">+</span>
        <span class="gallery-more-label">Ver más diseños</span>
      </button>
    `
    : '';

  track.innerHTML = photoCards + moreCard;
  observeReveals();
}

function renderEmbedsAndLocation() {
  const gcalCard = document.querySelector('.booking-calendar-card');
  const bookingLayout = document.querySelector('.booking-layout');
  const gcalBox = document.getElementById('gcal-embed-container');

  if (!CONFIG.showCalendarEmbed) {
    gcalCard.classList.add('hidden');
    bookingLayout.classList.add('single-column');
  } else {
    gcalCard.classList.remove('hidden');
    bookingLayout.classList.remove('single-column');
    if (CONFIG.googleCalendarEmbedUrl) {
      gcalBox.innerHTML = `<iframe src="${CONFIG.googleCalendarEmbedUrl}" title="Calendario público de Perliux Nails Art" loading="lazy"></iframe>`;
    } else {
      gcalBox.innerHTML = `
        <div class="embed-placeholder">
          <strong>Espacio listo para Google Calendar</strong>
          <p>Pega el enlace público de tu calendario en <code>CONFIG.googleCalendarEmbedUrl</code> dentro de <code>app.js</code> para mostrar tus espacios ocupados en tiempo real.</p>
        </div>
      `;
    }
  }

  const gmapsBox = document.getElementById('gmaps-embed-container');
  if (CONFIG.googleMapsEmbedUrl) {
    gmapsBox.innerHTML = `<iframe src="${CONFIG.googleMapsEmbedUrl}" title="Ubicación de Perliux Nails Art en Google Maps" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>`;
  } else {
    gmapsBox.innerHTML = `
      <div class="embed-placeholder">
        <strong>Mapa de ubicación del estudio</strong>
        <p>Pega la URL de inserción de Google Maps en <code>CONFIG.googleMapsEmbedUrl</code> dentro de <code>app.js</code>.</p>
      </div>
    `;
  }

  document.getElementById('studio-address-text').textContent = CONFIG.studioAddress;
  document.getElementById('gmaps-direct-btn').href = CONFIG.googleMapsDirectUrl;
  document.getElementById('studio-hours-text').textContent = CONFIG.businessHours;

  const igLink = document.getElementById('info-ig-link');
  igLink.textContent = CONFIG.instagramHandle;
  igLink.href = CONFIG.instagramUrl;

  const fbLink = document.getElementById('info-fb-link');
  if (fbLink) {
    fbLink.textContent = CONFIG.facebookLabel;
    fbLink.href = CONFIG.facebookUrl;
  }

  const generalWa = buildWhatsAppUrl('\u00A1Hola Perliux Nails Art! Me gustar\u00EDa pedir informes sobre sus servicios \u2728');
  const headerWa = document.getElementById('header-wa-btn');
  if (headerWa) headerWa.href = generalWa;
  const infoWa = document.getElementById('info-wa-link');
  infoWa.textContent = CONFIG.whatsappDisplay;
  infoWa.href = generalWa;
}

function renderPolicies() {
  const container = document.getElementById('policies-accordion');
  container.innerHTML = CONFIG.policies
    .map(
      (policy, idx) => `
      <div class="accordion-item ${idx === 0 ? 'open' : ''}">
        <button type="button" class="accordion-trigger" aria-expanded="${idx === 0}">
          <span>${policy.title}</span>
          <span class="accordion-icon" aria-hidden="true">+</span>
        </button>
        <div class="accordion-panel" style="${idx === 0 ? 'max-height: 220px;' : ''}">
          <p>${policy.content}</p>
        </div>
      </div>
    `
    )
    .join('');
}

/* ==========================================================================
   LIGHTBOX DE GALERÍA
   ========================================================================== */
function setThemeColor(color) {
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.setAttribute('content', color);
  });
}

function openLightbox(index) {
  const modal = document.getElementById('lightbox-modal');
  state.lightboxIndex = index;
  updateLightboxView();
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  setThemeColor('#1A1513');
}

function closeLightbox() {
  const modal = document.getElementById('lightbox-modal');
  modal.classList.add('hidden');
  document.body.style.overflow = '';
  setThemeColor('#FAF7F2');
}

function updateLightboxView() {
  const items = state.filteredGallery;
  if (!items.length) return;
  const item = items[state.lightboxIndex];
  const img = document.getElementById('lightbox-img');
  img.src = item.src;
  img.alt = item.title;
  img.style.objectPosition = item.pos || 'center center';

  document.getElementById('lightbox-category').textContent = item.categoryLabel;
  document.getElementById('lightbox-title').textContent = item.title;
  document.getElementById('lightbox-desc').textContent = item.description;
  document.getElementById('lightbox-meta').innerHTML = `
    <span>Duración: ${item.duration}</span>
    <span>Precio est.: ${formatMXN(item.price)}</span>
  `;

  const waMsg = `\u00A1Hola Perliux Nails Art! Me encant\u00F3 el dise\u00F1o "${item.title}" (${item.categoryLabel}) y me gustar\u00EDa agendar una cita \u2728`;
  document.getElementById('lightbox-wa-cta').href = buildWhatsAppUrl(waMsg);
}

function stepLightbox(delta) {
  const total = state.filteredGallery.length;
  if (!total) return;
  state.lightboxIndex = (state.lightboxIndex + delta + total) % total;
  updateLightboxView();
}

/* ==========================================================================
   OBSERVADORES DE SCROLL (REVEAL & NAVEGACIÓN MÓVIL)
   ========================================================================== */
let revealObserverInstance = null;

function observeReveals() {
  const revealEls = document.querySelectorAll('.reveal:not(.is-visible)');
  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  if (!revealObserverInstance) {
    revealObserverInstance = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
  }
  revealEls.forEach((el) => revealObserverInstance.observe(el));
}

function initScrollObservers() {
  const galleryMediaQuery = window.matchMedia('(min-width: 640px)');
  if (galleryMediaQuery.addEventListener) {
    galleryMediaQuery.addEventListener('change', () => {
      if (!state.galleryExpanded) renderGallery();
    });
  }

  observeReveals();

  if ('IntersectionObserver' in window) {
    const navTargets = ['inicio', 'servicios', 'citas', 'ubicacion'];
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          document.querySelectorAll('.bottom-nav-item').forEach((link) => {
            link.classList.toggle('active', link.dataset.navTarget === id);
          });
        });
      },
      { rootMargin: '-40% 0px -45% 0px' }
    );
    navTargets.forEach((id) => {
      const section = document.getElementById(id);
      if (section) navObserver.observe(section);
    });
  }
}

/* ==========================================================================
   EVENTOS E INICIALIZACIÓN
   ========================================================================== */
function bindEvents() {
  // Service category tabs
  document.querySelector('.tabs-scroll').addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    state.activeCategory = btn.dataset.category;
    document.querySelectorAll('.tab-btn').forEach((t) => {
      const isActive = t === btn;
      t.classList.toggle('active', isActive);
      t.setAttribute('aria-selected', String(isActive));
    });
    renderServices();
    document.getElementById('services-grid').scrollTo({ left: 0, behavior: 'smooth' });
  });

  // Select / deselect service
  document.getElementById('services-grid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-service-id]');
    if (!btn) return;
    const id = btn.dataset.serviceId;
    const idx = state.selectedServiceIds.indexOf(id);
    if (idx >= 0) {
      state.selectedServiceIds.splice(idx, 1);
    } else {
      state.selectedServiceIds.push(id);
    }
    saveState();
    renderServices();
    renderSelectedServicesInBooking();
    updateBookingPreviewAndCta();
  });

  // Remove service chip or toggle quick generic topic in booking
  document.getElementById('selected-services-box').addEventListener('click', (e) => {
    const quickBtn = e.target.closest('[data-quick-topic]');
    if (quickBtn) {
      const topic = quickBtn.dataset.quickTopic;
      const idx = state.selectedQuickTopics.indexOf(topic);
      if (idx >= 0) {
        state.selectedQuickTopics.splice(idx, 1);
      } else {
        state.selectedQuickTopics.push(topic);
      }
      saveState();
      renderSelectedServicesInBooking();
      updateBookingPreviewAndCta();
      return;
    }

    const btn = e.target.closest('[data-remove-service]');
    if (!btn) return;
    const id = btn.dataset.removeService;
    state.selectedServiceIds = state.selectedServiceIds.filter((item) => item !== id);
    saveState();
    renderServices();
    renderSelectedServicesInBooking();
    updateBookingPreviewAndCta();
  });

  // Quick date pills
  document.getElementById('quick-dates-row').addEventListener('click', (e) => {
    const pill = e.target.closest('[data-quick-date]');
    if (!pill) return;
    state.selectedDate = pill.dataset.quickDate;
    saveState();
    renderQuickDates();
    renderTimeSlots();
  });

  // Native date input
  document.getElementById('booking-date-input').addEventListener('change', (e) => {
    if (!e.target.value) return;
    const todayISO = toISODateLocal(new Date());
    if (e.target.value < todayISO) {
      e.target.value = todayISO;
      state.selectedDate = todayISO;
    } else {
      state.selectedDate = e.target.value;
    }
    saveState();
    renderQuickDates();
    renderTimeSlots();
  });

  // Time slot pills
  document.getElementById('time-slots-grid').addEventListener('click', (e) => {
    const pill = e.target.closest('[data-time-slot]');
    if (!pill || pill.disabled) return;
    state.selectedTime = pill.dataset.timeSlot;
    saveState();
    renderTimeSlots();
  });

  // Client name input
  const nameInput = document.getElementById('client-name-input');
  nameInput.value = state.clientName;
  nameInput.addEventListener('input', (e) => {
    state.clientName = e.target.value;
    saveState();
    updateBookingPreviewAndCta();
  });

  // Guard WhatsApp CTA when name or service is missing
  document.getElementById('booking-wa-cta').addEventListener('click', (e) => {
    const cta = e.currentTarget;
    if (!cta.classList.contains('is-disabled')) return;
    e.preventDefault();
    cta.classList.add('show-tooltip');
    setTimeout(() => cta.classList.remove('show-tooltip'), 2400);
    if (!state.clientName.trim()) {
      nameInput.focus();
    }
  });

  // Gallery filters
  document.querySelector('.gallery-filters').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-gallery-filter]');
    if (!chip) return;
    state.galleryFilter = chip.dataset.galleryFilter;
    state.galleryExpanded = false;
    document.querySelectorAll('.filter-chip').forEach((c) => c.classList.toggle('active', c === chip));
    renderGallery();
  });

  // Gallery item or inline "+" card click
  document.getElementById('gallery-track').addEventListener('click', (e) => {
    const moreCard = e.target.closest('#gallery-more-card');
    if (moreCard) {
      state.galleryExpanded = true;
      renderGallery();
      return;
    }

    const item = e.target.closest('[data-gallery-index]');
    if (!item) return;
    openLightbox(Number(item.dataset.galleryIndex));
  });

  // Lightbox controls
  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev').addEventListener('click', () => stepLightbox(-1));
  document.getElementById('lightbox-next').addEventListener('click', () => stepLightbox(1));
  document.getElementById('lightbox-modal').addEventListener('click', (e) => {
    if (e.target.id === 'lightbox-modal') closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('lightbox-modal');
    if (modal.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });

  // Policies accordion
  document.getElementById('policies-accordion').addEventListener('click', (e) => {
    const trigger = e.target.closest('.accordion-trigger');
    if (!trigger) return;
    const item = trigger.parentElement;
    const panel = item.querySelector('.accordion-panel');
    const isOpen = item.classList.toggle('open');
    trigger.setAttribute('aria-expanded', String(isOpen));
    panel.style.maxHeight = isOpen ? `${panel.scrollHeight}px` : '0px';
  });
}

function setupCarouselAutoplay(sectionSelector, trackId, prevId, nextId, intervalMs = 20000) {
  const section = document.querySelector(sectionSelector);
  const track = document.getElementById(trackId);
  const prevBtn = document.getElementById(prevId);
  const nextBtn = document.getElementById(nextId);
  if (!section || !track) return;

  let isPaused = false;
  let timerId = null;

  function updateArrowStates() {
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const canScroll = maxScroll > 6;
    if (prevBtn) prevBtn.disabled = !canScroll || track.scrollLeft <= 4;
    if (nextBtn) nextBtn.disabled = !canScroll || track.scrollLeft >= maxScroll - 4;
  }

  function getStepWidth() {
    const firstCard = track.firstElementChild;
    if (!firstCard) return 280;
    const style = window.getComputedStyle(track);
    const gap = parseFloat(style.columnGap || style.gap || '14') || 14;
    return firstCard.getBoundingClientRect().width + gap;
  }

  function stepCarousel(direction) {
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 4) return;
    const step = getStepWidth();
    if (direction > 0 && track.scrollLeft >= maxScroll - 8) {
      track.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (direction < 0 && track.scrollLeft <= 8) {
      track.scrollTo({ left: maxScroll, behavior: 'smooth' });
    } else {
      track.scrollBy({ left: direction * step, behavior: 'smooth' });
    }
  }

  function restartTimer() {
    if (timerId) clearInterval(timerId);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timerId = setInterval(() => {
      const lightbox = document.getElementById('lightbox-modal');
      const lightboxOpen = lightbox && !lightbox.classList.contains('hidden');
      if (!isPaused && !lightboxOpen && !document.hidden) {
        stepCarousel(1);
      }
    }, intervalMs);
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      stepCarousel(-1);
      restartTimer();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      stepCarousel(1);
      restartTimer();
    });
  }

  section.addEventListener('pointerenter', () => { isPaused = true; });
  section.addEventListener('pointerleave', () => {
    if (!section.contains(document.activeElement)) isPaused = false;
  });
  let touchResumeTimer = null;
  section.addEventListener('touchstart', () => {
    isPaused = true;
    if (touchResumeTimer) clearTimeout(touchResumeTimer);
  }, { passive: true });
  section.addEventListener('touchend', () => {
    touchResumeTimer = setTimeout(() => {
      if (!section.contains(document.activeElement)) isPaused = false;
    }, 3000);
  }, { passive: true });
  section.addEventListener('focusin', () => { isPaused = true; });
  section.addEventListener('focusout', (e) => {
    if (!section.contains(e.relatedTarget)) isPaused = false;
  });

  track.addEventListener('scroll', updateArrowStates, { passive: true });
  window.addEventListener('resize', updateArrowStates, { passive: true });
  if ('MutationObserver' in window) {
    new MutationObserver(() => requestAnimationFrame(updateArrowStates)).observe(track, { childList: true });
  }
  requestAnimationFrame(updateArrowStates);
  restartTimer();
  const galleryMediaQuery = window.matchMedia('(min-width: 640px)');
  if (galleryMediaQuery.addEventListener) {
    galleryMediaQuery.addEventListener('change', () => {
      if (!state.galleryExpanded) renderGallery();
    });
  }
}

function init() {
  loadState();
  renderEmbedsAndLocation();
  renderServices();
  renderGallery();
  renderSelectedServicesInBooking();
  renderQuickDates();
  renderTimeSlots();
  renderPolicies();
  bindEvents();
  setupCarouselAutoplay('#servicios', 'services-grid', 'services-prev', 'services-next', 20000);
  initScrollObservers();
  syncPublicIcsIfConfigured();
}

document.addEventListener('DOMContentLoaded', init);
