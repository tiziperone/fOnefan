/* carrusel-home.js · carrusel dentro de la tarjeta de bienvenida.
Vista 1: la portada de siempre (.fdc-v0). Vista 2: sesiones del fin de semana vigente (el próximo, si ya terminó el actual).
   Vista 3: votación del piloto del día y podios al terminar la carrera. */
(function () {
  'use strict';

  const MOSTRAR = true;  // true para mostrar el carrusel en la portada, false para ocultarlo
  if (!MOSTRAR) return;

  const VOTO_ACTIVO = false; // false: el panel de votación queda oculto en el carrusel (se reactiva con true)
  const NUM_PANELES = VOTO_ACTIVO ? 3 : 2;

  const TEMPORADA = 2027;          // temporada que muestra el carrusel
  const OF1 = 'https://api.openf1.org/v1/';
  const TZ = 'America/Argentina/Buenos_Aires';
  const DIA_MS = 86400e3;
  const HORA_MS = 3600e3;
  const RELEVO_HORAS = 6;          // horas después de la carrera para pasar al siguiente fin de semana
  const VOTO_DEMORA_MIN = 40;      // minutos después del inicio de la carrera en que se habilita el voto

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtDia = ms => new Intl.DateTimeFormat('es-AR', { weekday: 'short', day: 'numeric', month: 'short', timeZone: TZ }).format(new Date(ms));
  const fmtHora = ms => new Intl.DateTimeFormat('es-AR', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: TZ }).format(new Date(ms)) + ' hs';

  function etiqueta(n) {
    const s = String(n || '').toLowerCase();
    if (s.includes('practice 1')) return 'Práctica 1';
    if (s.includes('practice 2')) return 'Práctica 2';
    if (s.includes('practice 3')) return 'Práctica 3';
    if (s.includes('sprint qualifying') || s.includes('sprint shootout')) return 'Clasificación Sprint';
    if (s.includes('sprint')) return 'Carrera Sprint';
    if (s.includes('qualifying')) return 'Clasificación';
    if (s === 'race') return 'Carrera';
    return n;
  }

  const esRace = s => /^race$/i.test(s.session_name);

  async function of1(ruta) {
    const r = await fetch(OF1 + ruta);
    if (!r.ok) throw new Error('OpenF1 ' + r.status);
    return r.json();
  }

  function inicioFin(s) {
    const ini = Date.parse(s.date_start);
    const fin = Date.parse(s.date_end) || ini + 2 * HORA_MS;
    return { ini, fin };
  }

  /* Fuente 1: el calendario de la app (horarios de la temporada cargada en app.js).
     Se normalizan los nombres en español al formato de OpenF1 que usa el resto del carrusel. */
  function nombreSesionLocal(n) {
    const s = String(n || '').toLowerCase();
    if (/pr[aá]ctica libre 1|pr[aá]ctica 1/.test(s)) return 'Practice 1';
    if (/pr[aá]ctica libre 2|pr[aá]ctica 2/.test(s)) return 'Practice 2';
    if (/pr[aá]ctica libre 3|pr[aá]ctica 3/.test(s)) return 'Practice 3';
    if (/clasificaci[oó]n sprint/.test(s)) return 'Sprint Qualifying';
    if (/sprint/.test(s)) return 'Sprint';
    if (/clasificaci[oó]n/.test(s)) return 'Qualifying';
    if (/^carrera$|^race$/.test(s)) return 'Race';
    return n;
  }

  function fdsDesdeCalendario() {
    const cal = (typeof a0_0x484245 !== 'undefined' && a0_0x484245.calendar) || [];
    return cal
      .filter(c => Array.isArray(c.sessions) && c.sessions.length)
      .map(c => {
        const sesiones = c.sessions
          .map((s, i) => {
            const ini = Date.parse(s.when);
            if (isNaN(ini)) return null;
            return {
              session_key: c.id + '-' + i,
              session_name: nombreSesionLocal(s.name),
              date_start: new Date(ini).toISOString(),
              date_end: new Date(ini + 2 * HORA_MS).toISOString(),
              local: true
            };
          })
          .filter(Boolean)
          .sort((a, b) => Date.parse(a.date_start) - Date.parse(b.date_start));
        if (!sesiones.length) return null;
        return {
          meeting: String(c.id),
          calId: c.id,
          pais: c.country || c.name || '',
          sesiones,
          fin: Math.max(...sesiones.map(s => inicioFin(s).fin))
        };
      })
      .filter(Boolean)
      .sort((a, b) => Date.parse(a.sesiones[0].date_start) - Date.parse(b.sesiones[0].date_start));
  }

  /* Fuente 2: OpenF1 para la temporada indicada */
  async function fdsDesdeOpenF1() {
    const sesiones = await of1('sessions?year=' + TEMPORADA);
    const grupos = {};
    sesiones.forEach(s => { (grupos[s.meeting_key] = grupos[s.meeting_key] || []).push(s); });
    return Object.keys(grupos).map(k => {
      const lista = grupos[k].sort((a, b) => Date.parse(a.date_start) - Date.parse(b.date_start));
      return {
        meeting: String(k),
        pais: lista[0].country_name || '',
        sesiones: lista,
        fin: Math.max(...lista.map(s => inicioFin(s).fin))
      };
    }).sort((a, b) => Date.parse(a.sesiones[0].date_start) - Date.parse(b.sesiones[0].date_start));
  }

  // Prefiere el calendario de la app (tiene las sesiones futuras aunque OpenF1 aún no las publique)
  async function cargarFinesDeSemana() {
    for (let i = 0; i < 16 && !fdsDesdeCalendario().length; i++) await sleep(500);
    const local = fdsDesdeCalendario();
    if (local.length) return local;
    return fdsDesdeOpenF1();
  }

  // Fin de semana vigente: el primero cuya carrera todavía no terminó (+ el relevo de horas)
  function elegirFds(lista) {
    const ahora = Date.now();
    const f = lista.find(x => {
      const r = x.sesiones.find(esRace);
      const finMs = r ? inicioFin(r).fin : x.fin;
      return ahora <= finMs + RELEVO_HORAS * HORA_MS;
    });
    return f || lista[lista.length - 1] || null;
  }

  const sleep = ms => new Promise(r => setTimeout(r, ms));

  function fmtTiempo(v) {
    if (v == null || isNaN(v)) return '—';
    const m = Math.floor(v / 60);
    return m + ':' + (v - m * 60).toFixed(3).padStart(6, '0');
  }

  async function topCrudo(s) {
    const res = await of1('session_result?session_key=' + s.session_key);
    const drv = await of1('drivers?session_key=' + s.session_key);
    const info = {};
    drv.forEach(d => { info[d.driver_number] = d; });
    return res
      .filter(x => +x.position > 0 && !x.dnf && !x.dns && !x.dsq)
      .sort((a, b) => a.position - b.position)
      .slice(0, 3)
      .map(x => {
        const d = info[x.driver_number] || {};
        const dur = Array.isArray(x.duration) ? x.duration.filter(v => v != null).pop() : x.duration;
        return { pos: +x.position, nombre: d.full_name || d.last_name || '—', time: fmtTiempo(dur) };
      });
  }

  async function top3(s) {
    const clave = 'fo-top:' + s.session_key;
    try {
      const g = JSON.parse(localStorage.getItem(clave) || 'null');
      if (g && g.length) return g.map(x => ({ pos: x.pos, nombre: x.name }));
    } catch (e) {}

    let filas = [];
    let ultimoError = null;
    for (let i = 0; i < 3; i++) {
      try {
        filas = await topCrudo(s);
        ultimoError = null;
        break;
      } catch (e) {
        ultimoError = e;
        await sleep(2000 * (i + 1));
      }
    }
    if (ultimoError) throw ultimoError;

    if (filas.length) {
      try {
        localStorage.setItem(clave, JSON.stringify(filas.map(f => ({ pos: f.pos, name: f.nombre, time: f.time }))));
      } catch (e) {}
    }
    return filas;
  }

  /* ---------- Clima ---------- */
  const CODIGO = c => {
    if (c === 0) return '☀️';
    if (c <= 2) return '🌤️';
    if (c === 3) return '☁️';
    if (c === 45 || c === 48) return '🌫️';
    if ((c >= 51 && c <= 67) || (c >= 80 && c <= 82)) return '🌧️';
    if ((c >= 71 && c <= 77) || c === 85 || c === 86) return '🌨️';
    if (c >= 95) return '⛈️';
    return '🌤️';
  };

  function coordsFds(fds) {
    const cal = (typeof a0_0x484245 !== 'undefined' && a0_0x484245.calendar) || [];
    const porId = cal.find(x => x.id === fds.calId && x.lat != null);
    if (porId) return { lat: +porId.lat, lon: +porId.lon };
    const t0 = Date.parse(fds.sesiones[0].date_start);
    const r = cal.find(x => x.lat != null && (x.start || x.date) &&
      Math.abs(Date.parse(x.start || x.date) - t0) < 4 * DIA_MS);
    return r ? { lat: +r.lat, lon: +r.lon } : null;
  }

  async function climaFds(fds) {
    const c = coordsFds(fds);
    if (!c) return null;
    const key = 'fdc-clima:' + fds.meeting;
    try {
      const g = JSON.parse(localStorage.getItem(key) || 'null');
      if (g && Date.now() < g.exp) return g.data;
    } catch (e) {}
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lon}` +
      '&hourly=temperature_2m,precipitation_probability,weather_code,is_day&timezone=UTC&forecast_days=16';
    const r = await fetch(url);
    if (!r.ok) return null;
    const data = await r.json();
    try { localStorage.setItem(key, JSON.stringify({ exp: Date.now() + 45 * 60e3, data })); } catch (e) {}
    return data;
  }

  function climaEnHora(data, ms) {
    const h = data && data.hourly;
    if (!h || !h.time) return null;
    const i = h.time.indexOf(new Date(ms).toISOString().slice(0, 13) + ':00');
    if (i < 0) return null;
    return { temp: h.temperature_2m[i], lluvia: h.precipitation_probability[i], code: h.weather_code[i] };
  }

  function textoClima(data, s) {
    const { ini } = inicioFin(s);
    if (!data) return '<span class="muted">Clima no disponible</span>';
    const w = climaEnHora(data, ini);
    if (!w) return '<span class="muted">Pronóstico disponible pronto</span>';
    return `${CODIGO(w.code)} ${Math.round(w.temp)}°C · 💧 ${Math.round(w.lluvia)}%`;
  }

  /* ---------- Estilos ---------- */
  function estilos() {
    if (document.getElementById('fdcStyle')) return;
    const st = document.createElement('style');
    st.id = 'fdcStyle';
    st.textContent = `
      #fdCarrusel{margin-top:22px}
      .fdc-panel h3{font-family:var(--f-disp);font-weight:900;font-style:italic;font-size:26px;margin:8px 0 12px;line-height:1}
      .fdc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px}
      .fdc-ses{padding:12px 14px;border-radius:14px;background:rgba(0,0,0,.35);border:1px solid var(--line);display:grid;gap:6px;align-content:start}
      .fdc-ses-top{display:flex;justify-content:space-between;align-items:center;gap:8px}
      .fdc-hora{font-size:14px;color:#c4c4d0}
      .fdc-clima,.fdc-top{font-size:14px;line-height:1.5}
      .fdc-row{display:flex;justify-content:space-between;gap:12px;padding:9px 12px;border-radius:12px;background:rgba(0,0,0,.35);border:1px solid var(--line);margin-top:8px;font-size:15px}
      .fdc-row b{font-weight:700}
      .fdc-sub{display:block;margin-top:16px}
      .voto-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:12px 0}
      .fdc-nav{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:18px}
      .fdc-nav button{appearance:none;border:1px solid var(--line);background:rgba(255,255,255,.05);color:#fff;width:38px;height:38px;border-radius:50%;cursor:pointer;font-size:20px}
      .fdc-nav button:hover{background:var(--red)}
      .fdc-dots{display:flex;gap:8px;align-items:center}
      .fdc-dots i{width:9px;height:9px;border-radius:50%;background:rgba(255,255,255,.2);cursor:pointer}
      .fdc-dots i.on{background:var(--red)}
    `;
    document.head.appendChild(st);
  }

  /* ---------- Vistas ---------- */
  let cont = null;
  let v0 = null;
  let paneles = [];
  let actual = 0;
  let fdsActual = null;
  let todas = [];
  let votoEl = null;
  let sesEl = null;
  let faseActual = null;
  let authRegistrado = false;

  function irA(i) {
    actual = (i + NUM_PANELES) % NUM_PANELES;
    paneles.forEach((el, k) => { el.hidden = k !== actual; });
    cont.querySelectorAll('.fdc-dots i').forEach((d, k) => d.classList.toggle('on', k === actual));
  }

  function bloque(html) {
    const el = document.createElement('div');
    el.className = 'fdc-panel';
    el.innerHTML = html;
    return el;
  }

  /* Vista 2: sesiones del fin de semana vigente */
  function cardSesion(s, clima) {
    const ahora = Date.now();
    const { ini, fin } = inicioFin(s);
    let badge, cuerpo;
    if (ahora < ini) {
      badge = '<span class="badge b-soon">Próxima</span>';
      cuerpo = `<div class="fdc-clima">${textoClima(clima, s)}</div>`;
    } else if (ahora <= fin) {
      badge = '<span class="race-live-tag"><i></i>En vivo</span>';
      cuerpo = '<div class="fdc-clima muted">Sesión en curso</div>';
    } else {
      badge = '<span class="badge b-done">Finalizada</span>';
      cuerpo = '<div class="fdc-top muted">Cargando resultados…</div>';
    }
    return `
      <article class="fdc-ses" data-sk="${esc(s.session_key)}">
        <div class="fdc-ses-top"><b>${esc(etiqueta(s.session_name))}</b>${badge}</div>
        <div class="fdc-hora">${esc(fmtDia(ini))} · ${esc(fmtHora(ini))}</div>
        ${cuerpo}
      </article>`;
  }

  function panelSesiones(fds, clima) {
    const el = bloque(`
      <span class="eyebrow">Fin de semana · ${esc(fds.pais)}</span>
      <h3>Sesiones</h3>
      <div class="fdc-grid">${fds.sesiones.map(s => cardSesion(s, clima)).join('')}</div>`);

    // Una sesión por vez, para no saturar OpenF1
    let cola = Promise.resolve();
    fds.sesiones.forEach(s => {
      if (Date.now() <= inicioFin(s).fin) return;
      const bloqueTop = el.querySelector(`[data-sk="${s.session_key}"] .fdc-top`);
      if (!bloqueTop) return;
      // Sesiones del calendario local no tienen clave de OpenF1: no hay resultados que pedir
      if (s.local) {
        bloqueTop.classList.remove('muted');
        bloqueTop.innerHTML = '<span class="muted">Resultados todavía no disponibles</span>';
        return;
      }
      cola = cola.then(() => top3(s).then(filas => {
        bloqueTop.classList.remove('muted');
        bloqueTop.innerHTML = filas.length
          ? filas.map(f => `<div>P${f.pos} · <b>${esc(f.nombre)}</b></div>`).join('')
          : '<span class="muted">Resultados todavía no publicados</span>';
      }).catch(() => {
        bloqueTop.innerHTML = '<span class="muted">No se pudieron cargar los resultados</span>';
      }));
    });
    return el;
  }

  /* Vista 3: votación y podios */
  function faseVoto(fds) {
    const race = fds.sesiones.find(esRace);
    if (!race) return 'sin';
    const { ini, fin } = inicioFin(race);
    const ahora = Date.now();
    if (ahora < ini + VOTO_DEMORA_MIN * 60e3) return 'antes';
    if (ahora <= fin) return 'abierta';
    return 'final';
  }

  function nombreDe(id) {
    const d = (typeof DRIVERS !== 'undefined' ? DRIVERS : []).find(x => x.id === id);
    return d ? d.name : id;
  }

  async function renderVoto(fds, el, fase) {
    const zona = el.querySelector('.fdc-estado');
    const race = fds.sesiones.find(esRace);

    if (fase === 'sin') {
      zona.innerHTML = '<p class="muted">Esta temporada no tiene carrera programada.</p>';
      return;
    }
    if (fase === 'antes') {
      const abre = inicioFin(race).ini + VOTO_DEMORA_MIN * 60e3;
      zona.innerHTML = `<p class="muted">La votación se habilita ${esc(fmtDia(abre))} a las ${esc(fmtHora(abre))}, ${VOTO_DEMORA_MIN} minutos después del inicio de la carrera.</p>`;
      return;
    }
    if (fase === 'abierta') {
      if (window.iniciarVotoPiloto && window.foSupa) window.iniciarVotoPiloto(window.foSupa, zona, fds.meeting);
      return;
    }

    // Final: podio de la votación y podio de la carrera
    zona.innerHTML = '<p class="muted">Cargando podios…</p>';
    let votos = [];
    let carrera = [];
    try {
      const { data } = await window.foSupa.rpc('conteo_votos', { c: fds.meeting });
      votos = (data || []).slice(0, 3);
    } catch (e) { console.warn('[carrusel] votos:', e.message); }
    try { carrera = await top3(race); } catch (e) { console.warn('[carrusel] carrera:', e.message); }

    zona.innerHTML = `
      <span class="eyebrow">Podio piloto del día</span>
      ${votos.length
        ? votos.map((v, i) => `<div class="fdc-row"><span>${i + 1}°</span><b>${esc(nombreDe(v.piloto))}</b><span>${v.votos} votos</span></div>`).join('')
        : '<p class="muted">Nadie votó en esta carrera.</p>'}
      <span class="eyebrow fdc-sub">Podio de la carrera</span>
      ${carrera.length
        ? carrera.map(f => `<div class="fdc-row"><span>P${f.pos}</span><b>${esc(f.nombre)}</b></div>`).join('')
        : '<p class="muted">Resultados todavía no publicados.</p>'}`;
  }

  function panelVoto(fds) {
    const el = bloque(`
      <span class="eyebrow">Votación</span>
      <h3>Piloto del día</h3>
      <div class="fdc-estado"></div>`);
    return el;
  }

  /* ---------- Armado ---------- */
  async function montar() {
    fdsActual = elegirFds(todas);
    if (!fdsActual) { cont.hidden = true; return; }

    let clima = null;
    try { clima = await climaFds(fdsActual); }
    catch (e) { console.warn('[carrusel] clima:', e.message); }

    sesEl = panelSesiones(fdsActual, clima);
    votoEl = VOTO_ACTIVO ? panelVoto(fdsActual) : null;

    const nav = document.createElement('div');
    nav.className = 'fdc-nav';
    const puntos = Array.from({ length: NUM_PANELES }, (_, k) => `<i data-i="${k}"></i>`).join('');
    nav.innerHTML = `
      <button type="button" data-d="-1" aria-label="Anterior">‹</button>
      <div class="fdc-dots">${puntos}</div>
      <button type="button" data-d="1" aria-label="Siguiente">›</button>`;

    cont.innerHTML = '';
    cont.append(sesEl, ...(votoEl ? [votoEl] : []), nav);
    paneles = votoEl ? [v0, sesEl, votoEl] : [v0, sesEl];

    if (votoEl) {
      faseActual = faseVoto(fdsActual);
      renderVoto(fdsActual, votoEl, faseActual);
    }

    if (votoEl && window.foSupa && !authRegistrado) {
      authRegistrado = true;
      window.foSupa.auth.onAuthStateChange(() => {
        if (votoEl && votoEl.isConnected && faseActual === 'abierta') renderVoto(fdsActual, votoEl, 'abierta');
      });
    }

    cont.hidden = false;
    irA(actual);
  }

  function engancharEventos() {
    cont.addEventListener('click', e => {
      const flecha = e.target.closest('[data-d]');
      if (flecha) { irA(actual + Number(flecha.dataset.d)); return; }
      const punto = e.target.closest('.fdc-dots i');
      if (punto) irA(Number(punto.dataset.i));
    });
  }

  // Cada minuto: cambia de fin de semana al relevo, o cambia la fase de la votación
  function vigilar() {
    setInterval(async () => {
      if (!fdsActual) return;
      const nuevo = elegirFds(todas);
      if (nuevo && nuevo.meeting !== fdsActual.meeting) {
        const esta = actual;
        await montar();
        irA(esta);
        return;
      }
      if (!votoEl) return;
      const fase = faseVoto(fdsActual);
      if (fase !== faseActual) {
        faseActual = fase;
        renderVoto(fdsActual, votoEl, fase);
      }
    }, 60e3);
  }

  async function iniciar() {
    cont = document.getElementById('fdCarrusel');
    v0 = document.querySelector('.hero-r .fdc-v0');
    if (!cont || !v0) return;
    estilos();
    try { todas = await cargarFinesDeSemana(); }
    catch (e) { console.warn('[carrusel] calendario:', e.message); return; }
    if (!todas.length) return;

    await montar();
    if (!fdsActual) return;
    engancharEventos();
    vigilar();
  }

  window.addEventListener('load', iniciar);
})();