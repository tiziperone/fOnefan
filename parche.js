/* parche.js · fOnefan */
(function () {
  'use strict';

  /* ==========================================================
     CAMPEONES DEL MUNDO (Salón de la Fama de pilotos)
     Para cada nueva temporada agregá el campeón al principio.
     ========================================================== */
  const HOF_PILOTOS_FIJO = [
    {"season":2026,"driverId":"antonelli","name":"Andrea Kimi Antonelli","nat":"Italian","teamId":"mercedes","team":"Mercedes","points":0},
    {"season":2025,"driverId":"norris","name":"Lando Norris","nat":"British","teamId":"mclaren","team":"McLaren","points":423},
    {"season":2024,"driverId":"max_verstappen","name":"Max Verstappen","nat":"Dutch","teamId":"red_bull","team":"Red Bull","points":437},
    {"season":2023,"driverId":"max_verstappen","name":"Max Verstappen","nat":"Dutch","teamId":"red_bull","team":"Red Bull","points":575},
    {"season":2022,"driverId":"max_verstappen","name":"Max Verstappen","nat":"Dutch","teamId":"red_bull","team":"Red Bull","points":454},
    {"season":2021,"driverId":"max_verstappen","name":"Max Verstappen","nat":"Dutch","teamId":"red_bull","team":"Red Bull","points":395.5},
    {"season":2020,"driverId":"hamilton","name":"Lewis Hamilton","nat":"British","teamId":"mercedes","team":"Mercedes","points":347},
    {"season":2019,"driverId":"hamilton","name":"Lewis Hamilton","nat":"British","teamId":"mercedes","team":"Mercedes","points":413},
    {"season":2018,"driverId":"hamilton","name":"Lewis Hamilton","nat":"British","teamId":"mercedes","team":"Mercedes","points":408},
    {"season":2017,"driverId":"hamilton","name":"Lewis Hamilton","nat":"British","teamId":"mercedes","team":"Mercedes","points":363},
    {"season":2016,"driverId":"rosberg","name":"Nico Rosberg","nat":"German","teamId":"mercedes","team":"Mercedes","points":385},
    {"season":2015,"driverId":"hamilton","name":"Lewis Hamilton","nat":"British","teamId":"mercedes","team":"Mercedes","points":381},
    {"season":2014,"driverId":"hamilton","name":"Lewis Hamilton","nat":"British","teamId":"mercedes","team":"Mercedes","points":384},
    {"season":2013,"driverId":"vettel","name":"Sebastian Vettel","nat":"German","teamId":"red_bull","team":"Red Bull","points":397},
    {"season":2012,"driverId":"vettel","name":"Sebastian Vettel","nat":"German","teamId":"red_bull","team":"Red Bull","points":281},
    {"season":2011,"driverId":"vettel","name":"Sebastian Vettel","nat":"German","teamId":"red_bull","team":"Red Bull","points":392},
    {"season":2010,"driverId":"vettel","name":"Sebastian Vettel","nat":"German","teamId":"red_bull","team":"Red Bull","points":256},
    {"season":2009,"driverId":"button","name":"Jenson Button","nat":"British","teamId":"brawn","team":"Brawn","points":95},
    {"season":2008,"driverId":"hamilton","name":"Lewis Hamilton","nat":"British","teamId":"mclaren","team":"McLaren","points":98},
    {"season":2007,"driverId":"raikkonen","name":"Kimi Räikkönen","nat":"Finnish","teamId":"ferrari","team":"Ferrari","points":110},
    {"season":2006,"driverId":"alonso","name":"Fernando Alonso","nat":"Spanish","teamId":"renault","team":"Renault","points":134},
    {"season":2005,"driverId":"alonso","name":"Fernando Alonso","nat":"Spanish","teamId":"renault","team":"Renault","points":133},
    {"season":2004,"driverId":"michael_schumacher","name":"Michael Schumacher","nat":"German","teamId":"ferrari","team":"Ferrari","points":148},
    {"season":2003,"driverId":"michael_schumacher","name":"Michael Schumacher","nat":"German","teamId":"ferrari","team":"Ferrari","points":93},
    {"season":2002,"driverId":"michael_schumacher","name":"Michael Schumacher","nat":"German","teamId":"ferrari","team":"Ferrari","points":144},
    {"season":2001,"driverId":"michael_schumacher","name":"Michael Schumacher","nat":"German","teamId":"ferrari","team":"Ferrari","points":123},
    {"season":2000,"driverId":"michael_schumacher","name":"Michael Schumacher","nat":"German","teamId":"ferrari","team":"Ferrari","points":108},
    {"season":1999,"driverId":"hakkinen","name":"Mika Häkkinen","nat":"Finnish","teamId":"mclaren","team":"McLaren","points":76},
    {"season":1998,"driverId":"hakkinen","name":"Mika Häkkinen","nat":"Finnish","teamId":"mclaren","team":"McLaren","points":100},
    {"season":1997,"driverId":"villeneuve","name":"Jacques Villeneuve","nat":"Canadian","teamId":"williams","team":"Williams","points":81},
    {"season":1996,"driverId":"damon_hill","name":"Damon Hill","nat":"British","teamId":"williams","team":"Williams","points":97},
    {"season":1995,"driverId":"michael_schumacher","name":"Michael Schumacher","nat":"German","teamId":"benetton","team":"Benetton","points":102},
    {"season":1994,"driverId":"michael_schumacher","name":"Michael Schumacher","nat":"German","teamId":"benetton","team":"Benetton","points":92},
    {"season":1993,"driverId":"prost","name":"Alain Prost","nat":"French","teamId":"williams","team":"Williams","points":99},
    {"season":1992,"driverId":"mansell","name":"Nigel Mansell","nat":"British","teamId":"williams","team":"Williams","points":108},
    {"season":1991,"driverId":"senna","name":"Ayrton Senna","nat":"Brazilian","teamId":"mclaren","team":"McLaren","points":96},
    {"season":1990,"driverId":"senna","name":"Ayrton Senna","nat":"Brazilian","teamId":"mclaren","team":"McLaren","points":78},
    {"season":1989,"driverId":"prost","name":"Alain Prost","nat":"French","teamId":"mclaren","team":"McLaren","points":76},
    {"season":1988,"driverId":"senna","name":"Ayrton Senna","nat":"Brazilian","teamId":"mclaren","team":"McLaren","points":90},
    {"season":1987,"driverId":"piquet","name":"Nelson Piquet","nat":"Brazilian","teamId":"williams","team":"Williams","points":73},
    {"season":1986,"driverId":"prost","name":"Alain Prost","nat":"French","teamId":"mclaren","team":"McLaren","points":72},
    {"season":1985,"driverId":"prost","name":"Alain Prost","nat":"French","teamId":"mclaren","team":"McLaren","points":73},
    {"season":1984,"driverId":"lauda","name":"Niki Lauda","nat":"Austrian","teamId":"mclaren","team":"McLaren","points":72},
    {"season":1983,"driverId":"piquet","name":"Nelson Piquet","nat":"Brazilian","teamId":"brabham","team":"Brabham","points":59},
    {"season":1982,"driverId":"keke_rosberg","name":"Keke Rosberg","nat":"Finnish","teamId":"williams","team":"Williams","points":44},
    {"season":1981,"driverId":"piquet","name":"Nelson Piquet","nat":"Brazilian","teamId":"brabham","team":"Brabham","points":50},
    {"season":1980,"driverId":"jones","name":"Alan Jones","nat":"Australian","teamId":"williams","team":"Williams","points":67},
    {"season":1979,"driverId":"scheckter","name":"Jody Scheckter","nat":"South African","teamId":"ferrari","team":"Ferrari","points":51},
    {"season":1978,"driverId":"mario_andretti","name":"Mario Andretti","nat":"American","teamId":"team_lotus","team":"Team Lotus","points":64},
    {"season":1977,"driverId":"lauda","name":"Niki Lauda","nat":"Austrian","teamId":"ferrari","team":"Ferrari","points":70},
    {"season":1976,"driverId":"hunt","name":"James Hunt","nat":"British","teamId":"mclaren","team":"McLaren","points":69},
    {"season":1975,"driverId":"lauda","name":"Niki Lauda","nat":"Austrian","teamId":"ferrari","team":"Ferrari","points":64.5},
    {"season":1974,"driverId":"emerson_fittipaldi","name":"Emerson Fittipaldi","nat":"Brazilian","teamId":"mclaren","team":"McLaren","points":55},
    {"season":1973,"driverId":"stewart","name":"Jackie Stewart","nat":"British","teamId":"tyrrell","team":"Tyrrell","points":71},
    {"season":1972,"driverId":"emerson_fittipaldi","name":"Emerson Fittipaldi","nat":"Brazilian","teamId":"team_lotus","team":"Team Lotus","points":61},
    {"season":1971,"driverId":"stewart","name":"Jackie Stewart","nat":"British","teamId":"tyrrell","team":"Tyrrell","points":62},
    {"season":1970,"driverId":"rindt","name":"Jochen Rindt","nat":"Austrian","teamId":"team_lotus","team":"Team Lotus","points":45},
    {"season":1969,"driverId":"stewart","name":"Jackie Stewart","nat":"British","teamId":"matra-ford","team":"Matra-Ford","points":63},
    {"season":1968,"driverId":"hill","name":"Graham Hill","nat":"British","teamId":"lotus-ford","team":"Lotus-Ford","points":48},
    {"season":1967,"driverId":"hulme","name":"Denny Hulme","nat":"New Zealander","teamId":"brabham-repco","team":"Brabham-Repco","points":51},
    {"season":1966,"driverId":"jack_brabham","name":"Jack Brabham","nat":"Australian","teamId":"brabham-repco","team":"Brabham-Repco","points":42},
    {"season":1965,"driverId":"clark","name":"Jim Clark","nat":"British","teamId":"lotus-climax","team":"Lotus-Climax","points":54},
    {"season":1964,"driverId":"surtees","name":"John Surtees","nat":"British","teamId":"ferrari","team":"Ferrari","points":40},
    {"season":1963,"driverId":"clark","name":"Jim Clark","nat":"British","teamId":"lotus-climax","team":"Lotus-Climax","points":54},
    {"season":1962,"driverId":"hill","name":"Graham Hill","nat":"British","teamId":"brm","team":"BRM","points":42},
    {"season":1961,"driverId":"phil_hill","name":"Phil Hill","nat":"American","teamId":"ferrari","team":"Ferrari","points":34},
    {"season":1960,"driverId":"jack_brabham","name":"Jack Brabham","nat":"Australian","teamId":"cooper-climax","team":"Cooper-Climax","points":43},
    {"season":1959,"driverId":"jack_brabham","name":"Jack Brabham","nat":"Australian","teamId":"cooper-climax","team":"Cooper-Climax","points":31},
    {"season":1958,"driverId":"hawthorn","name":"Mike Hawthorn","nat":"British","teamId":"ferrari","team":"Ferrari","points":42},
    {"season":1957,"driverId":"fangio","name":"Juan Fangio","nat":"Argentine","teamId":"maserati","team":"Maserati","points":40},
    {"season":1956,"driverId":"fangio","name":"Juan Fangio","nat":"Argentine","teamId":"ferrari","team":"Ferrari","points":30},
    {"season":1955,"driverId":"fangio","name":"Juan Fangio","nat":"Argentine","teamId":"mercedes","team":"Mercedes","points":40},
    {"season":1954,"driverId":"fangio","name":"Juan Fangio","nat":"Argentine","teamId":"mercedes","team":"Maserati / Mercedes","points":42},
    {"season":1953,"driverId":"ascari","name":"Alberto Ascari","nat":"Italian","teamId":"ferrari","team":"Ferrari","points":34.5},
    {"season":1952,"driverId":"ascari","name":"Alberto Ascari","nat":"Italian","teamId":"ferrari","team":"Ferrari","points":36},
    {"season":1951,"driverId":"fangio","name":"Juan Fangio","nat":"Argentine","teamId":"alfa","team":"Alfa Romeo","points":31},
    {"season":1950,"driverId":"farina","name":"Nino Farina","nat":"Italian","teamId":"alfa","team":"Alfa Romeo","points":30}
  ];

  /* ==========================================================
     CACHÉ DE LA API HISTÓRICA
     ========================================================== */
  const CACHE_PREFIX = 'fo-api:';
  const DAY = 24 * 60 * 60 * 1000;
  const SEASON_NOW = new Date().getFullYear();

  function ttlFor(url) {
    const m = url.match(/\/ergast\/f1\/(\d{4})\//);
    if (m && +m[1] < SEASON_NOW) return 7 * DAY;
    return 10 * 60 * 1000;
  }

  function esRespuestaValida(body) {
    return !!(body && body.MRData && typeof body.MRData === 'object');
  }

  function tieneDatos(body) {
    const m = body && body.MRData;
    if (!m) return false;
    const t = m.StandingsTable || m.RaceTable || m.CircuitTable || m.DriverTable;
    if (!t) return false;
    const listas = Object.values(t).find(Array.isArray);
    return listas ? listas.length > 0 : false;
  }

  function readCache(key) {
    try {
      const raw = localStorage.getItem(CACHE_PREFIX + key);
      if (!raw) return null;
      const obj = JSON.parse(raw);
      if (!obj || Date.now() > obj.exp || !esRespuestaValida(obj.body)) {
        localStorage.removeItem(CACHE_PREFIX + key);
        return null;
      }
      return obj.body;
    } catch (e) {
      try { localStorage.removeItem(CACHE_PREFIX + key); } catch (_) {}
      return null;
    }
  }

  function writeCache(key, body, ttl) {
    if (!tieneDatos(body)) return;
    try {
      localStorage.setItem(CACHE_PREFIX + key, JSON.stringify({ exp: Date.now() + ttl, body }));
    } catch (e) { /* cuota llena: seguimos sin caché */ }
  }

  (function limpiarCacheDañada() {
    try {
      Object.keys(localStorage)
        .filter(k => k.startsWith(CACHE_PREFIX))
        .forEach(k => {
          try {
            const obj = JSON.parse(localStorage.getItem(k));
            if (!obj || Date.now() > obj.exp || !tieneDatos(obj.body)) localStorage.removeItem(k);
          } catch (e) { localStorage.removeItem(k); }
        });
    } catch (e) {}
  })();

  /* ==========================================================
     CORTE DE CIRCUITO PARA OPENF1
     ========================================================== */
  const OF1_HOST = 'api.openf1.org';
  const OF1_TIMEOUT_MS = 10 * 1000;
  const OF1_PAUSA_BASE = 5 * 60 * 1000;
  const OF1_PAUSA_MAX = 20 * 60 * 1000;
  const of1Corte = { fallos: 0, abiertoHasta: 0, pausa: OF1_PAUSA_BASE };

  function of1Registrar(ok) {
    if (ok) {
      of1Corte.fallos = 0;
      of1Corte.pausa = OF1_PAUSA_BASE;
      return;
    }
    of1Corte.fallos++;
    if (of1Corte.fallos >= 2) {
      of1Corte.abiertoHasta = Date.now() + of1Corte.pausa;
      of1Corte.pausa = Math.min(of1Corte.pausa * 2, OF1_PAUSA_MAX);
      of1Corte.fallos = 0;
    }
  }

  function fetchOpenF1(input, init, realFetchFn) {
    if (Date.now() < of1Corte.abiertoHasta) {
      return Promise.reject(new TypeError('OpenF1 en pausa'));
    }
    const pedido = realFetchFn(input, init).then(res => {
      of1Registrar(res.ok || res.status < 500 && res.status !== 429);
      return res;
    }, err => {
      of1Registrar(false);
      throw err;
    });
    const tiempo = new Promise((_, rej) => {
      setTimeout(() => {
        of1Registrar(false);
        rej(new TypeError('OpenF1 sin respuesta'));
      }, OF1_TIMEOUT_MS);
    });
    return Promise.race([pedido, tiempo]);
  }

  const realFetch = window.fetch.bind(window);

  window.fetch = function (input, init) {
    const url = typeof input === 'string' ? input : (input && input.url) || '';
    const method = (init && init.method) || (input && input.method) || 'GET';

    if (url.indexOf(OF1_HOST) !== -1) {
      return fetchOpenF1(input, init, realFetch);
    }

    if (method !== 'GET' || url.indexOf('api.jolpi.ca/ergast/f1/') === -1) {
      return realFetch(input, init);
    }

    const cached = readCache(url);
    if (cached) {
      return Promise.resolve(new Response(JSON.stringify(cached), {
        status: 200, headers: { 'Content-Type': 'application/json' }
      }));
    }

    return realFetch(input, init).then(res => {
      if (res.ok) {
        res.clone().json()
          .then(body => writeCache(url, body, ttlFor(url)))
          .catch(() => {});
      }
      return res;
    });
  };

  /* ==========================================================
     CORRECCIÓN DE UBICACIÓN DE CIRCUITOS
     ========================================================== */
  const VEGAS_ID = 'las-vegas-1';
  const VEGAS_ACTUAL = { lat: 36.175, lon: -115.1364 };
  const CAESARS = { lat: 36.1169, lon: -115.175 };

  const esCaesarsId = id => /caesar/i.test(String(id || ''));
  const esVegasLike = id => /vegas/i.test(String(id || '')) && !esCaesarsId(id);
  const esCaesarsEntrada = c => c && Math.abs(c.lat - CAESARS.lat) < 0.001 && Math.abs(c.lon - CAESARS.lon) < 0.001;

  function enCalendario(id) {
    const cal = (typeof a0_0x484245 !== 'undefined' && a0_0x484245.calendar) || [];
    return cal.some(r => r.circuitId === id);
  }

  function corregirPos(c) {
    if (!c) return c;
    if (esCaesarsId(c.circuitId)) return Object.assign({}, c, CAESARS);
    if (esVegasLike(c.circuitId)) {
      return Object.assign({}, c, enCalendario(c.circuitId) ? VEGAS_ACTUAL : CAESARS);
    }
    return c;
  }

  if (typeof window.a0_0x4d4387 === 'function') {
    const orig = window.a0_0x4d4387;
    window.a0_0x4d4387 = function (lista) {
      return orig.call(this, (lista || []).map(corregirPos));
    };
  }
  if (typeof window.a0_0xcf7b97 === 'function') {
    const orig = window.a0_0xcf7b97;
    window.a0_0xcf7b97 = function (c) {
      return orig.call(this, corregirPos(c));
    };
  }

  /* ==========================================================
     UTILIDADES
     ========================================================== */
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const sinAcentos = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]/g, '');
  const LIVE = () => (typeof a0_0x484245 !== 'undefined' && a0_0x484245) || {};
  const pad = n => String(n).padStart(2, '0');
  const TZ_AR = 'America/Argentina/Buenos_Aires';
  const TITULO_CHANCES = /pilotos con chances/i;
  const MSG_API = /requieren conexi[oó]n a la API/i;

  const NAT_ES = {
    'Italian': 'Italiano', 'British': 'Británico', 'German': 'Alemán',
    'Argentine': 'Argentino', 'Argentinian': 'Argentino', 'French': 'Francés',
    'Dutch': 'Neerlandés', 'Brazilian': 'Brasileño', 'Finnish': 'Finlandés',
    'Spanish': 'Español', 'Austrian': 'Austríaco', 'Canadian': 'Canadiense',
    'Australian': 'Australiano', 'American': 'Estadounidense',
    'South African': 'Sudafricano', 'New Zealander': 'Neozelandés',
    'Mexican': 'Mexicano', 'Polish': 'Polaco', 'Swedish': 'Sueco',
    'Swiss': 'Suizo', 'Belgian': 'Belga', 'Japanese': 'Japonés',
    'Monegasque': 'Monegasco', 'Danish': 'Danés', 'Thai': 'Tailandés',
    'Venezuelan': 'Venezolano', 'Russian': 'Ruso', 'Irish': 'Irlandés'
  };
  const natEs = n => NAT_ES[n] || n || '';

  const CARDS = { drv: [], team: [] };
  const WAIT_TICKS = 1;
  const waitCount = { drv: 0, team: 0, circ: 0 };

  const NUM_MAP_2026 = {
    antonelli: '12', russell: '63', hamilton: '44', leclerc: '16',
    norris: '1', verstappen: '3', piastri: '81', hadjar: '6',
    lawson: '30', lindblad: '41', gasly: '10', colapinto: '43',
    bearman: '87', ocon: '31', bortoleto: '5', hulkenberg: '27',
    albon: '23', sainz: '55', alonso: '14', stroll: '18',
    bottas: '77', perez: '11'
  };

  function injectStyles() {
    if ($('#parcheStyle')) return;
    const st = document.createElement('style');
    st.id = 'parcheStyle';
    st.textContent = `
      .pt-btn{position:fixed;right:18px;bottom:22px;z-index:55;width:48px;height:48px;border-radius:50%;
        border:1px solid rgba(225,6,0,.6);background:var(--red,#e10600);color:#fff;font-size:22px;line-height:1;
        cursor:pointer;display:grid;place-items:center;box-shadow:0 8px 24px rgba(0,0,0,.45);
        opacity:0;transform:translateY(12px);pointer-events:none;transition:opacity .25s ease,transform .25s ease}
      .pt-btn.show{opacity:1;transform:none;pointer-events:auto}
      .pt-btn:hover{filter:brightness(1.15)}

      .circs{grid-template-columns:repeat(auto-fill,minmax(min(320px,100%),1fr))}
      #circGrid{overflow-anchor:none}
      .circ{-webkit-tap-highlight-color:transparent;touch-action:manipulation;contain:layout paint}

      @media (hover:none),(pointer:coarse){
        .race:hover,.circ:hover,.dcard:hover,.hcard:hover,.dc:hover,.info-card:hover,.tyre-card:hover,
        .flag-card:hover,.term-card:hover,.part-card:hover,.ct-card:hover{transform:none !important}
        .circ,.race,.dcard,.hcard,.dc{transition:border-color .2s ease}
        .circ:hover .ficha{background:rgba(225,6,0,.12);border-color:rgba(225,6,0,.35)}
        .circ:hover .ficha i{transform:none}
        .circ:hover .trk path,.circ:hover path{stroke:#8a8a9c}
        .dcard:hover .helmet-img,.dcard:hover .team-logo,.dcard:hover .helmet,.dcard:hover .car-front{transform:none}
        .circ:active,.race:active,.dcard:active{border-color:rgba(225,6,0,.5)}
      }

      #modal .panel-m{overflow-x:hidden}
      #modal .line{flex-wrap:wrap;align-items:baseline;row-gap:2px}
      #modal .line > span{flex:0 0 auto;max-width:100%}
      #modal .line > strong{white-space:normal;overflow-wrap:anywhere;min-width:0;margin-left:auto;text-align:right}
      #modal .panel-m{overscroll-behavior:contain;-webkit-overflow-scrolling:touch}

      .hof-card{background:var(--card,rgba(18,18,28,.86));border:1px solid var(--line,rgba(255,255,255,.08));
        border-radius:22px;padding:22px;min-width:0}
      .hof-top{display:flex;align-items:baseline;gap:10px}
      .hof-num{font-family:var(--f-disp,'Titillium Web',sans-serif);font-weight:900;font-style:italic;font-size:56px;
        line-height:1;color:var(--red,#e10600);font-variant-numeric:tabular-nums}
      .hof-lbl{font-family:var(--f-nav,'Barlow Condensed',sans-serif);font-size:13px;letter-spacing:.16em;
        text-transform:uppercase;color:var(--muted,#8b8b99);font-weight:700}
      .hof-name{font-family:'Titillium Web',sans-serif;font-size:22px;font-weight:700;line-height:1.15;margin-top:12px;
        overflow-wrap:anywhere;color:var(--text,#f4f4f7)}
      .hof-pais{color:var(--muted,#8b8b99);font-size:14px;margin-top:3px;font-weight:500}
      .hof-yrs{display:flex;flex-wrap:wrap;gap:6px;margin-top:14px}
      .hof-yr{font-weight:600;font-size:13px;padding:5px 11px;border-radius:999px;background:rgba(255,255,255,.05);
        border:1px solid var(--line,rgba(255,255,255,.08));color:var(--text,#f4f4f7);font-variant-numeric:tabular-nums}
      .parche-loading{color:var(--muted,#8b8b99);font-size:15px;padding:12px 0}

      .dc-titulos{display:inline-flex;align-items:center;gap:4px;font-family:var(--f-nav,'Barlow Condensed',sans-serif);
        font-weight:800;font-size:13px;letter-spacing:.06em;color:#ffd166}

      .cal-track{display:flex;justify-content:center;align-items:center;margin:10px 0 2px;height:110px}
      .cal-track svg{width:100%;height:100%;max-width:180px;overflow:visible}
      .cal-track path{fill:none !important;stroke:var(--red);stroke-width:2.2;vector-effect:non-scaling-stroke;stroke-linejoin:round;stroke-linecap:round}

      .up{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:12px 16px;padding:12px 18px}
      .up .up-track{display:flex;align-items:center;gap:8px;margin:0;padding:0;background:none;border:none}
      .up .up-track .up-svg{width:46px;height:32px;flex-shrink:0;display:grid;place-items:center}
      .up .up-track .up-svg svg{width:100%;height:100%;overflow:visible}
      .up .up-track .up-svg path{fill:none !important;stroke:var(--red,#e10600);stroke-width:2.2;vector-effect:non-scaling-stroke;stroke-linejoin:round;stroke-linecap:round}
      .up .up-track small{display:none}

      #v-standings .srow:nth-child(-n+3) .pos{color:var(--red)}

      .info-grid--numkeys,.info-grid--numsteps,.info-grid--numgrid,.info-grid--numfaq{grid-template-columns:1fr}

      .num-keys-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-top:14px}
      .num-key{border:1px solid var(--line);border-radius:16px;padding:16px;background:rgba(0,0,0,.3);display:grid;gap:6px;align-content:start}
      .num-key b{font-family:var(--f-disp);font-weight:900;font-style:italic;font-size:44px;line-height:1;font-variant-numeric:tabular-nums}
      .num-key span{font-family:var(--f-nav);font-size:12px;letter-spacing:.18em;text-transform:uppercase;font-weight:800}
      .num-key p{font-size:14px;line-height:1.55;color:#c4c4d0;margin:0}
      .num-key.k-gold{border-color:rgba(255,209,102,.4)}
      .num-key.k-gold b,.num-key.k-gold span{color:#ffd166}
      .num-key.k-red{border-color:rgba(225,6,0,.45)}
      .num-key.k-red b,.num-key.k-red span{color:var(--red)}
      .num-key.k-dark b{color:#8b8b99;text-decoration:line-through;text-decoration-thickness:3px}
      .num-key.k-dark span{color:#8b8b99}

      .num-steps-list{list-style:none;counter-reset:ns;display:grid;gap:14px;margin:16px 0 0;padding:0}
      .num-steps-list li{counter-increment:ns;display:grid;grid-template-columns:36px minmax(0,1fr);gap:12px;align-items:start}
      .num-steps-list li::before{content:counter(ns);width:36px;height:36px;border-radius:50%;background:var(--red);color:#fff;
        display:grid;place-items:center;font-family:var(--f-disp);font-weight:900;font-size:16px}
      .num-steps-list strong{display:block;font-size:16px;margin-bottom:2px}
      .num-steps-list span{font-size:14.5px;line-height:1.6;color:#c4c4d0}

      .num-card{padding:20px}
      .num-legend{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 4px}
      .num-f{appearance:none;cursor:pointer;display:inline-flex;align-items:center;gap:8px;border:1px solid var(--line);
        background:rgba(255,255,255,.04);color:#d8d8e2;padding:8px 14px;border-radius:999px;
        font-family:var(--f-nav);font-weight:700;font-size:13px;letter-spacing:.08em;text-transform:uppercase}
      .num-f.on{border-color:var(--red);background:rgba(225,6,0,.15);color:#fff}
      .num-f i{width:10px;height:10px;border-radius:50%;display:inline-block}
      .num-f b{font-family:'Orbitron',sans-serif;font-size:12px}
      .num-detail{min-height:52px;margin:12px 0;padding:12px 14px;border-radius:12px;background:rgba(0,0,0,.35);
        border:1px solid var(--line);font-size:14.5px;line-height:1.5;color:#d6d6e0}
      .num-detail[data-ns="use"]{border-color:rgba(225,6,0,.55)}
      .num-detail[data-ns="champ"]{border-color:rgba(255,209,102,.6)}
      .num-detail[data-ns="res"]{border-color:rgba(60,120,255,.55)}

      .num-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(52px,1fr));gap:6px}
      .num-cell{appearance:none;cursor:pointer;display:grid;gap:2px;justify-items:center;padding:8px 0 6px;border-radius:10px;
        border:1px solid var(--line);background:rgba(255,255,255,.03);color:#c0c0cb;
        font-family:'Orbitron',sans-serif;transition:opacity .2s ease,border-color .2s ease;-webkit-tap-highlight-color:transparent}
      .num-cell b{font-size:15px;font-variant-numeric:tabular-nums}
      .num-cell small{font-family:var(--f-nav);font-size:10px;letter-spacing:.08em;min-height:12px;font-weight:700}
      .num-cell[data-ns="use"]{background:rgba(225,6,0,.16);border-color:rgba(225,6,0,.55);color:#fff}
      .num-cell[data-ns="champ"]{background:rgba(255,209,102,.16);border-color:rgba(255,209,102,.6);color:#ffd166}
      .num-cell[data-ns="res"]{background:rgba(60,120,255,.14);border-color:rgba(60,120,255,.5);color:#8fb4ff}
      .num-cell[data-ns="ret"]{background:repeating-linear-gradient(45deg,rgba(255,255,255,.07) 0 4px,transparent 4px 8px);color:#6f6f7d}
      .num-cell[data-ns="ret"] b{text-decoration:line-through}
      .num-cell.sel{outline:2px solid #fff;outline-offset:1px}
      .num-grid[data-f="use"] .num-cell:not([data-ns="use"]):not([data-ns="champ"]),
      .num-grid[data-f="res"] .num-cell:not([data-ns="res"]),
      .num-grid[data-f="free"] .num-cell:not([data-ns="free"]),
      .num-grid[data-f="ret"] .num-cell:not([data-ns="ret"]){opacity:.18}
      .num-note{font-size:12.5px;color:#8b8b99;margin-top:12px;line-height:1.55}

      .info-card.num-faq{padding:0}
      .num-faq summary{list-style:none;cursor:pointer;padding:16px 48px 16px 20px;position:relative;
        font-family:var(--f-disp);font-weight:900;font-style:italic;font-size:19px;line-height:1.2}
      .num-faq summary::-webkit-details-marker{display:none}
      .num-faq summary::after{content:"+";position:absolute;right:18px;top:50%;transform:translateY(-50%);font-size:26px;color:var(--red);font-style:normal}
      .num-faq[open] summary::after{content:"–"}
      .num-faq .info-text{margin:0;padding:0 20px 18px}

      .parche-top-list{display:grid;gap:2px}
      .parche-top-list .line span{font-weight:600}
      .parche-res-title{font-family:var(--f-nav,'Barlow Condensed',sans-serif);font-size:13px;letter-spacing:.14em;
        text-transform:uppercase;color:#8fb4ff;margin:26px 0 4px;font-weight:800;display:flex;align-items:center;gap:10px}
      .parche-res-title::after{content:"";flex:1;height:1px;background:rgba(143,180,255,.35)}

      .fl-box{margin-top:18px;padding:18px;border-radius:18px;background:rgba(179,92,255,.10);
        border:1px solid rgba(179,92,255,.45)}
      .fl-box h4{font-family:var(--f-nav,'Barlow Condensed',sans-serif);font-size:13px;letter-spacing:.14em;
        text-transform:uppercase;color:#d8b4fe;margin-bottom:12px;font-weight:700}
      .fl-main{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
      .fl-tag{font-family:var(--f-nav,'Barlow Condensed',sans-serif);font-weight:800;font-size:11px;
        letter-spacing:.14em;text-transform:uppercase;color:#0b0b11;background:#b35cff;
        padding:4px 9px;border-radius:6px;white-space:nowrap}
      .fl-time{font-family:'Orbitron',sans-serif;font-size:clamp(20px,3vw,28px);font-weight:700;color:#fff;
        font-variant-numeric:tabular-nums;letter-spacing:.02em}
      .fl-driver{font-weight:700;font-size:17px;color:#fff;line-height:1.2}
      .fl-team{font-size:13px;color:#b9b9c7;margin-top:2px}
      .fl-none{color:var(--muted,#8b8b99);font-size:14px}

      .race.race-live,
      .up.race-live,
      .hero-r.race-live-hero{
        border-color:#e10600 !important;
        box-shadow:0 0 0 1px rgba(225,6,0,.5),0 0 28px rgba(225,6,0,.35);
        background:linear-gradient(180deg,rgba(225,6,0,.16),var(--card,rgba(18,18,28,.86)) 60%);
        animation:raceLivePulse 2.2s ease-in-out infinite;
      }
      .race.race-live{position:relative;overflow:hidden}
      .race.race-live::before{
        content:"";position:absolute;left:0;right:0;top:0;height:4px;
        background:linear-gradient(90deg,#e10600,#ff5a4f,#e10600);
      }
      .race.race-live .rnd{color:#ff8a80}
      .race.race-live .badge{box-shadow:0 0 12px rgba(225,6,0,.6)}
      .race-live-tag{display:inline-flex;align-items:center;gap:7px;margin-top:10px;padding:5px 10px;
        border-radius:999px;background:rgba(225,6,0,.22);border:1px solid rgba(225,6,0,.7);
        font-family:var(--f-nav,'Barlow Condensed',sans-serif);font-size:12px;font-weight:800;
        letter-spacing:.14em;text-transform:uppercase;color:#fff}
      .race-live-tag i{width:8px;height:8px;border-radius:50%;background:#ff3b2e;
        animation:livePulse 1.6s infinite}
      .up.race-live .race-live-tag{margin-top:6px}
      .hero-r.race-live-hero{padding:16px;border-radius:18px}
      @keyframes raceLivePulse{
        0%,100%{box-shadow:0 0 0 1px rgba(225,6,0,.5),0 0 22px rgba(225,6,0,.25)}
        50%{box-shadow:0 0 0 2px rgba(225,6,0,.8),0 0 40px rgba(225,6,0,.55)}
      }
      @media (prefers-reduced-motion:reduce){
        .race.race-live,.up.race-live,.hero-r.race-live-hero{animation:none}
        .race-live-tag i{animation:none}
      }

      @media (max-width:640px){
        .up{padding:10px 14px;gap:10px}
        .up .up-track .up-svg{width:36px;height:26px}
        .cal-track{height:90px}

        #champTabs{display:grid !important;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:18px !important}
        #champTabs .chip{padding:10px 6px;text-align:center;font-size:12px;letter-spacing:.06em;line-height:1.2}
        #v-standings .sec-head p{font-size:14px;padding-left:12px}
        #v-standings .two{gap:16px}
        #v-standings .panel{padding:16px 12px;border-radius:18px}
        #v-standings .panel h3{margin-bottom:8px;font-size:12px}
        #v-standings .srow{grid-template-columns:26px minmax(0,1fr) auto;gap:10px;padding:10px 4px}
        #v-standings .who{gap:5px}
        #v-standings .who b{font-size:15px;white-space:normal;overflow:visible;text-overflow:clip;line-height:1.2}
        #v-standings .pts{font-size:15px;min-width:34px;text-align:right}
        #v-standings .pos{font-size:13px}

        #parcheChances.panel{padding:16px 12px}
        #parcheChances .ct-card{padding:14px 12px 12px 16px}
        #parcheChances .ct-row{gap:10px}
        #parcheChances .ct-pos{font-size:22px;min-width:28px}
        #parcheChances .ct-info h3{font-size:16px;white-space:normal;overflow:visible;text-overflow:clip}
        #parcheChances .ct-pts b{font-size:20px}
        #parcheChances .ct-meta{font-size:12px;flex-direction:column;gap:4px}
        #parcheChances .ct-decided{padding:18px}
        #parcheChances .ct-decided b{font-size:24px}

        .num-card{padding:16px 12px}
        .num-grid{grid-template-columns:repeat(5,minmax(0,1fr));gap:5px}
        .num-faq summary{font-size:17px;padding:14px 44px 14px 16px}
        .num-faq .info-text{padding:0 16px 16px}

        .hof-card{padding:18px}
        .hof-num{font-size:48px}
        .hof-name{font-size:20px}
      }
      @media (max-width:380px){
        #v-standings .srow{grid-template-columns:24px minmax(0,1fr) auto;gap:8px}
        #v-standings .who b{font-size:14px}
      }
    `;
    document.head.appendChild(st);
  }

  function getTeams() {
    const live = LIVE().teams;
    if (live && live.length) {
      return live.map(t => ({ id: t.id, name: t.name, color: t.color || '#e10600', pts: t.pts || 0 }));
    }
    if (typeof TEAMS === 'undefined') return [];
    const drv = getDrivers();
    return TEAMS.map(t => ({
      id: t.id, name: t.name, color: t.color,
      pts: drv.filter(d => d.team === t.id).reduce((a, d) => a + d.pts, 0)
    }));
  }

  function getDrivers() {
    const live = LIVE().drivers;
    if (live && live.length) {
      return live.map(d => ({
        id: d.id, name: d.name, team: d.team, teamName: d.teamName || '',
        pts: d.basePts != null ? d.basePts : (d.pts || 0), code: d.code || '', num: d.num || d.driver_number || ''
      }));
    }
    if (typeof DRIVERS === 'undefined') return [];
    return DRIVERS.map(d => {
      const t = (typeof TEAMS !== 'undefined' ? TEAMS : []).find(x => x.id === d.team) || {};
      return { id: d.id, name: d.name, team: d.team, teamName: t.name || '', pts: d.basePts || 0, code: '', num: '' };
    });
  }

  function getRaces() {
    const cal = LIVE().calendar;
    const src = cal && cal.length ? cal : (typeof CALENDAR !== 'undefined' ? CALENDAR : []);
    return src.map(r => ({
      id: r.id,
      round: r.round || r.r,
      name: r.name,
      date: r.dateLabel || r.date || '',
      place: r.place || r.circuit || '',
      circuit: r.circuit || '',
      circuitId: r.circuitId || null,
      lat: r.lat,
      lon: r.lon,
      flag: r.flag || '',
      sprint: !!r.sprint,
      done: !!r.done,
      sessions: r.sessions || []
    }));
  }

  function logoSrc(teamName) {
    if (typeof a0_0x415557 !== 'function') return '';
    const f = a0_0x415557(teamName);
    return f && f.length ? 'Fotos/' + f[0] : '';
  }

  function helmSrc(d) {
    if (typeof a0_0x519b69 === 'undefined') return '';
    const f = a0_0x519b69[d.id] || a0_0x519b69[sinAcentos(d.name.split(' ').pop())];
    return f ? 'Fotos/' + f : '';
  }

  const imgTag = (src, cls) => src
    ? `<img class="${cls}" src="${esc(src)}" alt="" loading="lazy" onerror="this.style.display='none'">`
    : '';

  /* ==========================================================
     TÍTULOS DE CADA PILOTO (tarjeta y Salón de la Fama)
     ========================================================== */
  function listaCampeones() {
    const live = LIVE().champs;
    if (live && live.length) {
      const ids = new Set(live.map(c => c.season));
      const extra = HOF_PILOTOS_FIJO.filter(c => !ids.has(c.season));
      return live.concat(extra);
    }
    return HOF_PILOTOS_FIJO;
  }

  function titulosDe(driverId) {
    return listaCampeones().filter(c => c.driverId === driverId).length;
  }

  /* ==========================================================
     PILOTOS ACTUALES
     ========================================================== */
  function renderDrivers() {
    const grid = $('#drvGrid');
    const tab = $('#drvTabs .chip.on');
    if (!grid || !tab || tab.dataset.dt !== 'act') return;

    const teams = getTeams();
    const list = getDrivers()
  .filter(d => !!helmSrc(d))
  .sort((a, b) => b.pts - a.pts || a.name.localeCompare(b.name));
    CARDS.drv = list;

    const key = JSON.stringify(list.map(d => [d.id, d.pts, d.teamName, titulosDe(d.id)]));
    if (grid.dataset.key === key && grid.children.length && grid.dataset.hofPil !== 'ok') return;
    grid.dataset.key = key;
    grid.dataset.hofPil = '';

    grid.innerHTML = list.map((d, i) => {
      const col = (teams.find(t => t.id === d.team) || {}).color || '#e10600';
      const realNum = d.num || NUM_MAP_2026[d.id] || pad(i + 1);
      const titulos = titulosDe(d.id);
      const derecha = titulos
        ? `<span class="dc-titulos">🏆 ${titulos}</span>`
        : '<span>Ver ficha →</span>';
      return `
        <article class="glass dcard" data-drv="${esc(d.id)}" style="--c:${col}">
          <div class="dc-hel">${imgTag(helmSrc(d), 'helmet-img')}</div>
          <div class="dhead">
            <span class="dnum">${pad(realNum)}</span>
            <span class="dcode">${esc(d.code || d.id.slice(0, 3).toUpperCase())}</span>
          </div>
          <h3>${esc(d.name)}</h3>
          <div class="dteam">${esc(d.teamName)}</div>
          <div class="dfoot"><span>${d.pts} pts</span>${derecha}</div>
        </article>`;
    }).join('');
  }

  function renderTeams() {
    const grid = $('#teamGrid');
    const tab = $('#teamTabs .chip.on');
    if (!grid || (tab && tab.dataset.tt !== 'act')) return;

    const list = getTeams().sort((a, b) => b.pts - a.pts);
    CARDS.team = list;

    const key = JSON.stringify(list.map(t => [t.id, t.pts]));
    if (grid.dataset.key === key && grid.children.length) return;
    grid.dataset.key = key;

    grid.innerHTML = list.map((t, i) => {
      const src = logoSrc(t.name);
      return `
        <article class="glass dcard parche-card" data-team-name="${esc(t.name)}" style="--c:${t.color}">
          <div class="dc-hel team-hel">
            ${src ? imgTag(src, 'team-logo') : `<span class="tc-name-only">${esc(t.name)}</span>`}
          </div>
          <div class="dhead"><span class="dnum">${pad(i + 1)}</span></div>
          <h3>${esc(t.name)}</h3>
          <div class="dfoot"><span>${t.pts} pts</span><span>Ver ficha →</span></div>
        </article>`;
    }).join('');
  }

  const sleepP = ms => new Promise(r => setTimeout(r, ms));
  const careerMap = {};
  const CARRERA_TTL = 15 * 60 * 1000;
  const CARRERA_KEY = 'fo-carrera-v2:';

  async function jol(path) {
    for (let i = 0; i < 4; i++) {
      try { return await a0_0x182c22(path, 1); }
      catch (e) { if (i === 3) throw e; await sleepP(2000 * (i + 1)); }
    }
  }

  async function careerStats(id) {
    const k = CARRERA_KEY + id;
    try {
      const raw = JSON.parse(localStorage.getItem(k) || 'null');
      if (raw && Date.now() < raw.exp && raw.st) return raw.st;
    } catch (e) {}

    const races = [];
    let off = 0, total = Infinity;
    while (off < total) {
      const j = await jol(`/drivers/${id}/results.json?limit=100&offset=${off}`);
      total = +j.MRData.total || 0;
      const rs = j.MRData.RaceTable.Races || [];
      if (!rs.length) break;
      races.push(...rs);
      off += 100;
      if (off < total) await sleepP(350);
    }

    const st = {
      starts: 0, wins: 0, podiums: 0, poles: 0, fl: 0, pts: 0,
      first: null, last: null, team: '', teamDate: '', number: '', teams: [],
      name: id, nat: '', dob: '', code: '', num: ''
    };

    races.forEach(r => {
      const res = (r.Results || [])[0];
      if (!res) return;
      const d = r.date;
      st.starts++;
      if (res.position === '1') st.wins++;
      if (['1', '2', '3'].includes(res.position)) st.podiums++;
      if (res.grid === '1') st.poles++;
      if (res.FastestLap && res.FastestLap.rank === '1') st.fl++;
      st.pts += +res.points || 0;
      if (!st.first || d < st.first) st.first = d;
      if (!st.last || d > st.last) st.last = d;

      const cn = res.Constructor && res.Constructor.name;
      if (cn && !st.teams.includes(cn)) st.teams.push(cn);
      if (cn && d >= st.teamDate) { st.teamDate = d; st.team = cn; st.number = res.number || st.number; }

      const dr = res.Driver || {};
      st.name = [dr.givenName, dr.familyName].filter(Boolean).join(' ') || st.name;
      st.nat = dr.nationality || st.nat;
      st.dob = dr.dateOfBirth || st.dob;
      st.code = dr.code || st.code;
      st.num = dr.permanentNumber || st.num;
    });

    try {
      localStorage.setItem(k, JSON.stringify({ exp: Date.now() + CARRERA_TTL, st }));
    } catch (e) {}
    return st;
  }

  async function cargarCampeonesPilotos() {
    const j = await jol('/driverStandings/1.json?limit=100');
    const listas = j.MRData.StandingsTable.StandingsLists || [];
    return listas.map(l => {
      const s = l.DriverStandings[0];
      const dr = s.Driver;
      return {
        season: +l.season,
        driverId: dr.driverId,
        name: [dr.givenName, dr.familyName].filter(Boolean).join(' '),
        nat: dr.nationality || '',
        dob: dr.dateOfBirth || '',
        code: dr.code || '',
        num: dr.permanentNumber || '',
        team: (s.Constructors || []).map(c => c.name).join(' / '),
        points: +s.points || 0,
        wins: +s.wins || 0
      };
    }).sort((a, b) => b.season - a.season);
  }

  window.a0_0x521c52 = async function () {
    const champs = listaCampeones();
    a0_0x484245.champs = champs;
    a0_0x484245.champsDone = true;
    return champs;
  };

  window.a0_0x536bd9 = function () {};
  window.a0_0xdd43dd = function () {};

  window.a0_0x12a8c8 = async function (id) {
    a0_0x522712 = id;
    const d = (LIVE().drivers || []).find(x => x.id === id) || {};
    a0_0x4491d0(`
      <span class="eyebrow">Piloto</span>
      <h3 class="display m-title">${esc(d.name || id)}</h3>
      <div class="box"><p class="muted" style="font-size:13px">Cargando estadísticas del piloto…</p></div>`);

    try {
      await Promise.all([
        careerStats(id).then(st => { careerMap[id] = st; }),
        a0_0x31cdae(id).catch(() => null)
      ]);
      a0_0x4722c6.drv = { list: [], byId: careerMap, stats: careerMap, info: {} };
      if (a0_0x522712 === id) a0_0x3f0359('#mBody').innerHTML = a0_0x21906d(id);
    } catch (err) {
      console.warn('[fOnefan] carrera de', id, err);
      if (a0_0x522712 === id) a0_0x3f0359('#mBody').innerHTML = a0_0x21906d(id, true);
    }
  };

  window.a0_0x5bdb86 = function () {};

  /* ==========================================================
     SALÓN DE LA FAMA DE PILOTOS
     ========================================================== */
  function asegurarCampeones() {
    if (LIVE().champs && LIVE().champs.length) return Promise.resolve(listaCampeones());
    LIVE().champs = HOF_PILOTOS_FIJO;
    LIVE().champsDone = true;
    return Promise.resolve(listaCampeones());
  }

  function buildHofPilotos(champs) {
    const porPiloto = {};
    champs.forEach(c => {
      const p = (porPiloto[c.driverId] = porPiloto[c.driverId] || {
        id: c.driverId, name: c.name, nat: c.nat, titles: [], team: c.team
      });
      if (!p.titles.includes(c.season)) p.titles.push(c.season);
      p.team = c.team;
    });
    return Object.values(porPiloto)
      .map(p => ({ ...p, n: p.titles.length, titles: p.titles.sort((a, b) => b - a) }))
      .sort((a, b) => b.n - a.n || a.name.localeCompare(b.name));
  }

  function pintarHofPilotos(champs) {
    const grid = $('#drvGrid');
    const status = $('#drvStatus');
    if (!grid) return;
    const lista = buildHofPilotos(champs);
    grid.dataset.hofPil = 'ok';
    grid.innerHTML = lista.map(p => `
      <article class="hof-card">
        <div class="hof-top">
          <span class="hof-num">${p.n}</span>
          <span class="hof-lbl">${p.n === 1 ? 'título' : 'títulos'}</span>
        </div>
        <div class="hof-name">${esc(p.name)}</div>
        <div class="hof-pais">${esc(natEs(p.nat))}</div>
        <div class="hof-yrs">${p.titles.map(y => `<span class="hof-yr">${y}</span>`).join('')}</div>
      </article>`).join('');
    if (status) status.textContent = lista.length + ' campeones del mundo · temporadas 1950–2026';
  }

  function renderHofPilotos() {
    const tab = $('#drvTabs .chip.on');
    if (!tab || tab.dataset.dt !== 'hof') return;

    const grid = $('#drvGrid');
    if (!grid) return;

    const champs = listaCampeones();
    if (grid.dataset.hofPil !== 'ok') {
      pintarHofPilotos(champs);
    }
  }

  function setDrvTab(dt) {
    document.querySelectorAll('#drvTabs .chip').forEach(c => {
      c.classList.toggle('on', c.dataset.dt === dt);
    });
    const tools = $('#drvTools');
    if (tools) tools.style.display = 'none';

    const grid = $('#drvGrid');
    const status = $('#drvStatus');
    if (status) status.textContent = '';
    if (!grid) return;

    grid.dataset.key = '';
    grid.dataset.hofPil = '';
    grid.innerHTML = '';

    if (dt === 'act') renderDrivers();
    else renderHofPilotos();
  }

  document.addEventListener('click', e => {
    const chip = e.target.closest && e.target.closest('#drvTabs .chip');
    if (!chip) return;
    e.stopImmediatePropagation();
    e.preventDefault();
    setDrvTab(chip.dataset.dt);
  }, true);

  /* ==========================================================
     SALÓN DE LA FAMA DE ESCUDERÍAS
     ========================================================== */
  const HOF_CAMPEONES = [
    [1958,'Vanwall'],[1959,'Cooper'],[1960,'Cooper'],[1961,'Ferrari'],[1962,'BRM'],
    [1963,'Lotus'],[1964,'Ferrari'],[1965,'Lotus'],[1966,'Brabham'],[1967,'Brabham'],
    [1968,'Lotus'],[1969,'Matra'],[1970,'Lotus'],[1971,'Tyrrell'],[1972,'Lotus'],
    [1973,'Lotus'],[1974,'McLaren'],[1975,'Ferrari'],[1976,'Ferrari'],[1977,'Ferrari'],
    [1978,'Lotus'],[1979,'Ferrari'],[1980,'Williams'],[1981,'Williams'],[1982,'Ferrari'],
    [1983,'Ferrari'],[1984,'McLaren'],[1985,'McLaren'],[1986,'Williams'],[1987,'Williams'],
    [1988,'McLaren'],[1989,'McLaren'],[1990,'McLaren'],[1991,'McLaren'],[1992,'Williams'],
    [1993,'Williams'],[1994,'Williams'],[1995,'Benetton'],[1996,'Williams'],[1997,'Williams'],
    [1998,'McLaren'],[1999,'Ferrari'],[2000,'Ferrari'],[2001,'Ferrari'],[2002,'Ferrari'],
    [2003,'Ferrari'],[2004,'Ferrari'],[2005,'Renault'],[2006,'Renault'],[2007,'Ferrari'],
    [2008,'Ferrari'],[2009,'Brawn GP'],[2010,'Red Bull'],[2011,'Red Bull'],[2012,'Red Bull'],
    [2013,'Red Bull'],[2014,'Mercedes'],[2015,'Mercedes'],[2016,'Mercedes'],[2017,'Mercedes'],
    [2018,'Mercedes'],[2019,'Mercedes'],[2020,'Mercedes'],[2021,'Mercedes'],[2022,'Red Bull'],
    [2023,'Red Bull'],[2024,'McLaren'],[2025,'McLaren'],[2026,'Mercedes']
  ];

  const HOF_META = {
    'Ferrari':  { label: 'Ferrari',          pais: 'Italia' },
    'McLaren':  { label: 'McLaren',          pais: 'Reino Unido' },
    'Williams': { label: 'Williams',         pais: 'Reino Unido' },
    'Mercedes': { label: 'Mercedes',         pais: 'Alemania' },
    'Lotus':    { label: 'Lotus',            pais: 'Reino Unido' },
    'Red Bull': { label: 'Red Bull Racing',  pais: 'Austria' },
    'Brabham':  { label: 'Brabham',          pais: 'Reino Unido' },
    'Cooper':   { label: 'Cooper',           pais: 'Reino Unido' },
    'Renault':  { label: 'Renault / Alpine', pais: 'Francia' },
    'Benetton': { label: 'Benetton',         pais: 'Italia' },
    'Brawn GP': { label: 'Brawn GP',         pais: 'Reino Unido' },
    'BRM':      { label: 'BRM',              pais: 'Reino Unido' },
    'Vanwall':  { label: 'Vanwall',          pais: 'Reino Unido' },
    'Matra':    { label: 'Matra',            pais: 'Francia' },
    'Tyrrell':  { label: 'Tyrrell',          pais: 'Reino Unido' }
  };

  function buildHof() {
    const grupos = {};
    HOF_CAMPEONES.forEach(([anio, eq]) => { (grupos[eq] = grupos[eq] || []).push(anio); });

    const lista = Object.keys(grupos).map(eq => {
      const anios = grupos[eq].slice().sort((a, b) => b - a);
      return { eq, anios, n: anios.length, primero: Math.min.apply(null, anios) };
    }).sort((a, b) => b.n - a.n || a.primero - b.primero);

    const sub = lista.length + ' escuderías campeonas · ' + HOF_CAMPEONES.length +
                ' campeonatos de constructores (1958–2025)';

    const html = lista.map(e => {
      const m = HOF_META[e.eq] || { label: e.eq, pais: '' };
      return '<article class="hof-card">' +
        '<div class="hof-top"><span class="hof-num">' + e.n + '</span>' +
        '<span class="hof-lbl">' + (e.n === 1 ? 'título' : 'títulos') + '</span></div>' +
        '<div class="hof-name">' + esc(m.label) + '</div>' +
        '<div class="hof-pais">' + esc(m.pais) + '</div>' +
        '<div class="hof-yrs">' + e.anios.map(y => '<span class="hof-yr">' + y + '</span>').join('') + '</div>' +
        '</article>';
    }).join('');

    return { sub, html };
  }

  function hofActivo() {
    const tab = $('#teamTabs .chip.on');
    return !!tab && tab.dataset.tt === 'hof';
  }

  function ensureHof() {
    const grid = $('#teamGrid');
    const status = $('#teamStatus');
    if (!grid || !hofActivo()) return;
    if (grid.dataset.hofOk === '1' && grid.querySelector('.hof-card')) return;

    injectStyles();
    const d = buildHof();
    grid.innerHTML = d.html;
    grid.dataset.hofOk = '1';
    grid.dataset.key = '';
    if (status) status.textContent = d.sub;
  }

  function setChipsHof() {
    document.querySelectorAll('#teamTabs .chip').forEach(c => {
      c.classList.toggle('on', c.dataset.tt === 'hof');
    });
    const tools = $('#teamTools');
    if (tools) tools.style.display = 'none';
  }

  function watchHof() {
    window.addEventListener('click', e => {
      const chip = e.target.closest && e.target.closest('#teamTabs .chip');
      if (!chip || chip.dataset.tt !== 'hof') return;
      e.stopImmediatePropagation();
      e.stopPropagation();
      setChipsHof();
      const g = $('#teamGrid');
      if (g) g.dataset.hofOk = '';
      ensureHof();
    }, true);
  }

  /* ==========================================================
     MENSAJES Y AVISOS
     ========================================================== */
  function quitarMensajesAPI() {
    document.querySelectorAll('#drvStatus, #teamStatus, #drvTable, #teamTable, #drvGrid, #teamGrid, #circGrid').forEach(el => {
      if (MSG_API.test(el.textContent || '')) {
        el.querySelectorAll('*').forEach(n => { if (MSG_API.test(n.textContent || '') && n.children.length === 0) n.remove(); });
        if (MSG_API.test(el.textContent || '')) el.textContent = '';
      }
    });
    document.querySelectorAll('p.muted, .muted, .box p').forEach(p => {
      if (MSG_API.test(p.textContent || '')) p.remove();
    });
  }

  function avisoHTML(id) {
    return `
      <div class="glass panel parche-aviso" style="grid-column:1/-1">
        <h3>La historia todavía no cargó</h3>
        <p class="muted" style="font-size:14px;margin:8px 0 14px">
          Esta lista reúne datos desde 1950, así que tarda más en el celular o con conexión lenta.
          Si no aparece en un rato, tocá Recargar.
        </p>
        <button class="btn" type="button" data-parche-recargar="${id}">Recargar</button>
      </div>`;
  }

  function checkHistoryLoad() {
    const checks = [
      { grid: '#drvGrid', tabSel: '#drvTabs .chip.on', tabAttr: 'dt', key: 'drv' },
      { grid: '#teamGrid', tabSel: '#teamTabs .chip.on', tabAttr: 'tt', key: 'team' },
      { grid: '#circGrid', tabSel: '#circTabs .chip.on', tabAttr: 'circTab', key: 'circ' }
    ];
    checks.forEach(c => {
      const grid = $(c.grid);
      const tab = $(c.tabSel);
      if (!grid || !tab || tab.dataset[c.tabAttr] !== 'hist') { waitCount[c.key] = 0; return; }
      if (grid.querySelector('.parche-aviso')) return;
      if (grid.children.length > 0) { waitCount[c.key] = 0; return; }
      waitCount[c.key]++;
      if (waitCount[c.key] < WAIT_TICKS) return;
      grid.innerHTML = avisoHTML(c.key);
    });
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-parche-recargar]');
    if (b) location.reload();
  });

  /* ==========================================================
     CIRCUITOS
     ========================================================== */
  function ensureCircuits() {
    const grid = $('#circGrid');
    if (!grid || grid.children.length) return;
    if (typeof a0_0x50272c !== 'function') return;
    const d = LIVE();
    if (!d.calendar || !d.calendar.length) return;
    if (typeof a0_0x4722c6 !== 'undefined' && a0_0x4722c6.tab !== 'vig') return;
    a0_0x50272c();
  }

  function fixVegasCard() {
    const card = document.querySelector('#circGrid .circ[data-circ="las-vegas-1"]');
    if (!card || card.dataset.vfix === '1') return;
    const holder = card.querySelector('.trk');
    if (!holder) return;
    const tr = trackFor({ circuitId: 'las-vegas-1', lat: VEGAS_ACTUAL.lat, lon: VEGAS_ACTUAL.lon });
    if (!tr) return;
    holder.innerHTML = tr.svg;
    card.dataset.vfix = '1';
  }

  function coordsDe(id) {
    const hist = (typeof a0_0x4722c6 !== 'undefined' && a0_0x4722c6.hist) || [];
    let c = hist.find(x => x.id === id);
    if (c && c.lat != null) return { lat: +c.lat, lon: +c.lon };
    const cal = LIVE().calendar || [];
    c = cal.find(x => x.circuitId === id);
    if (c && c.lat != null) return { lat: +c.lat, lon: +c.lon };
    return null;
  }

  let dedupeSig = '';

  function dedupeTracks() {
    const grid = $('#circGrid');
    if (!grid || typeof a0_0x7fb4d2 !== 'function') return;

    const sig = grid.children.length + ':' + grid.querySelectorAll('svg').length;
    if (sig === dedupeSig) return;
    dedupeSig = sig;

    const cards = Array.from(grid.querySelectorAll('.circ[data-circ]'));
    if (cards.length < 2) return;

    const groups = {};
    cards.forEach(card => {
      const svg = card.querySelector('svg');
      if (!svg) return;
      const k = Array.from(svg.querySelectorAll('path')).map(p => p.getAttribute('d')).join('|');
      if (!k) return;
      (groups[k] = groups[k] || []).push({ card, svg });
    });

    Object.keys(groups).forEach(k => {
      const g = groups[k];
      if (g.length < 2) return;
      const meta = g.map(x => {
        const id = x.card.dataset.circ;
        const base = coordsDe(id);
        if (!base) return null;
        const pos = corregirPos({ circuitId: id, lat: base.lat, lon: base.lon });
        const entry = a0_0x7fb4d2(pos.lat, pos.lon);
        if (!entry) return null;
        const kx = Math.cos(pos.lat * Math.PI / 180);
        const dist = Math.hypot((entry.lon - pos.lon) * 111 * kx, (entry.lat - pos.lat) * 111);
        const prio = enCalendario(id) ? 0 : (esCaesarsId(id) ? 1 : 2);
        return { x: x, dist, prio };
      });
      if (meta.some(m => !m)) return;
      meta.sort((a, b) => a.prio - b.prio || a.dist - b.dist);
      meta.slice(1).forEach(m => {
        const holder = m.x.svg.parentElement;
        if (holder && !holder.classList.contains('circ')) {
          holder.innerHTML = '<span class="trk-msg">Trazado no disponible</span>';
        }
      });
    });
  }

  /* ==========================================================
     TRAZADOS EN CALENDARIO Y PRÓXIMAS
     ========================================================== */
  const TRACK_CACHE = {};
  const TRACK_PEND = {};

  function cleanSvg(html) {
    const t = document.createElement('template');
    t.innerHTML = String(html || '').trim();
    const s = t.content.firstElementChild;
    if (!s || s.tagName.toLowerCase() !== 'svg') return '';
    s.removeAttribute('width');
    s.removeAttribute('height');
    s.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    return s.outerHTML;
  }

  function trackEntryFor(race) {
    const list = (typeof a0_0xcaf996 !== 'undefined') ? a0_0xcaf996 : [];
    if (esVegasLike(race.circuitId)) return list.find(c => c.id === VEGAS_ID) || null;
    if (esCaesarsId(race.circuitId)) return list.find(esCaesarsEntrada) || null;
    if (race.lat == null || race.lon == null || typeof a0_0x7fb4d2 !== 'function') return null;
    return a0_0x7fb4d2(race.lat, race.lon);
  }

  const TRACK_STORE = 'fo-track-svg:';

  function guardarTrazado(key, svg) {
    try { localStorage.setItem(TRACK_STORE + key, svg); } catch (e) {}
  }

  function leerTrazado(key) {
    try { return localStorage.getItem(TRACK_STORE + key); } catch (e) { return null; }
  }

  function trackFor(race) {
    if (!race || !race.circuitId) return null;
    const entry = trackEntryFor(race);
    if (!entry) return null;
    const key = entry.id;

    if (TRACK_CACHE[key]) return { key, svg: TRACK_CACHE[key] };

    const guardado = leerTrazado(key);
    if (guardado) { TRACK_CACHE[key] = guardado; return { key, svg: guardado }; }

    if (typeof a0_0x4ca195 !== 'undefined' && a0_0x4ca195[key] && typeof a0_0x2b37b3 === 'function') {
      const svg = cleanSvg(a0_0x2b37b3(entry));
      if (svg) {
        TRACK_CACHE[key] = svg;
        guardarTrazado(key, svg);
        return { key, svg };
      }
    }

    if (!TRACK_PEND[key] && typeof a0_0x1f6c35 === 'function') {
      TRACK_PEND[key] = true;
      a0_0x1f6c35([key]).catch(() => {});
    }
    return null;
  }

  function addTracksToCalendar() {
    const grid = document.getElementById('calGrid');
    if (!grid) return;
    const races = getRaces();
    grid.querySelectorAll('[data-race]').forEach(card => {
      const race = races.find(r => r.id === card.dataset.race);
      const tr = trackFor(race);
      if (!tr) return;
      let wrap = card.querySelector('.cal-track');
      if (wrap && wrap.dataset.tk === tr.key) return;
      if (!wrap) {
        wrap = document.createElement('div');
        wrap.className = 'cal-track';
        const foot = card.querySelector('.foot');
        if (foot) card.insertBefore(wrap, foot);
        else card.appendChild(wrap);
      }
      wrap.dataset.tk = tr.key;
      wrap.innerHTML = tr.svg;
    });
  }

  function addTracksToUpcoming() {
    const list = document.getElementById('upList');
    if (!list) return;
    const races = getRaces().filter(r => !r.done);
    list.querySelectorAll('[data-race]').forEach(item => {
      const race = races.find(r => r.id === item.dataset.race);
      const tr = trackFor(race);
      if (!tr) return;
      let wrap = item.querySelector('.up-track');
      if (wrap && wrap.dataset.tk === tr.key) return;
      if (!wrap) {
        wrap = document.createElement('div');
        wrap.className = 'up-track';
        item.appendChild(wrap);
      }
      wrap.dataset.tk = tr.key;
      wrap.innerHTML = `<div class="up-svg">${tr.svg}</div>`;
    });
  }

  /* ==========================================================
     CARRERA EN CURSO
     ========================================================== */
  function rangoFinDeSemana(race) {
    const ses = (race.sessions || [])
      .map(s => Date.parse(s.when))
      .filter(t => !isNaN(t))
      .sort((a, b) => a - b);
    if (!ses.length) return null;
    return { inicio: ses[0] - 60 * 60 * 1000, fin: ses[ses.length - 1] + 3 * 60 * 60 * 1000 };
  }

  function carreraEnCurso(race) {
    if (!race || race.done) return false;
    const r = rangoFinDeSemana(race);
    if (!r) return false;
    const now = Date.now();
    return now >= r.inicio && now <= r.fin;
  }

  function marcarCarreraEnCurso() {
    const races = getRaces();

    const grid = document.getElementById('calGrid');
    if (grid) {
      grid.querySelectorAll('[data-race]').forEach(card => {
        const race = races.find(r => r.id === card.dataset.race);
        const activa = carreraEnCurso(race);
        card.classList.toggle('race-live', activa);
        let tag = card.querySelector('.race-live-tag');
        if (activa && !tag) {
          tag = document.createElement('div');
          tag.className = 'race-live-tag';
          tag.innerHTML = '<i></i>Fin de semana en curso';
          const foot = card.querySelector('.foot');
          if (foot) card.insertBefore(tag, foot);
          else card.appendChild(tag);
        } else if (!activa && tag) {
          tag.remove();
        }
      });
    }

    const up = document.getElementById('upList');
    if (up) {
      up.querySelectorAll('[data-race]').forEach(item => {
        const race = races.find(r => r.id === item.dataset.race);
        const activa = carreraEnCurso(race);
        item.classList.toggle('race-live', activa);
        let tag = item.querySelector('.race-live-tag');
        if (activa && !tag) {
          tag = document.createElement('div');
          tag.className = 'race-live-tag';
          tag.innerHTML = '<i></i>En curso';
          item.appendChild(tag);
        } else if (!activa && tag) {
          tag.remove();
        }
      });
    }

    const hero = document.querySelector('.hero-r');
    if (hero) {
      const next = races.find(r => !r.done);
      hero.classList.toggle('race-live-hero', carreraEnCurso(next));
    }
  }

  /* ==========================================================
     VUELTA RÁPIDA EN CARRERAS FINALIZADAS
     ========================================================== */
  const FL_MEM = {};
  const FL_PEND = {};
  const FL_KEY = round => 'fo-vl:' + round;
  let flRaceActiva = null;
  let flObserver = null;

  function getFastestLap(round) {
    if (FL_MEM[round]) return Promise.resolve(FL_MEM[round]);

    try {
      const g = JSON.parse(localStorage.getItem(FL_KEY(round)) || 'null');
      if (g && (g.none || (g.time && g.name))) {
        FL_MEM[round] = g;
        return Promise.resolve(g);
      }
    } catch (e) {}

    if (FL_PEND[round]) return FL_PEND[round];

    FL_PEND[round] = (async () => {
      try {
        const j = await a0_0x182c22('/' + a0_0x30d883 + '/' + round + '/fastest/1/results.json');
        const race = j && j.MRData && j.MRData.RaceTable && j.MRData.RaceTable.Races[0];
        const res = race && race.Results && race.Results[0];
        const fl = res && res.FastestLap;
        const info = (fl && fl.Time && fl.Time.time)
          ? {
              name: a0_0x505882(res.Driver),
              team: (res.Constructor && res.Constructor.name) || '',
              time: fl.Time.time
            }
          : { none: true };
        FL_MEM[round] = info;
        try { localStorage.setItem(FL_KEY(round), JSON.stringify(info)); } catch (e) {}
        return info;
      } catch (e) {
        return null;
      } finally {
        delete FL_PEND[round];
      }
    })();
    return FL_PEND[round];
  }

  function fastestBoxHTML(info) {
    if (info.none) {
      return `
        <div class="fl-box">
          <h4>Vuelta rápida</h4>
          <p class="fl-none">Sin dato de vuelta rápida para esta carrera.</p>
        </div>`;
    }
    return `
      <div class="fl-box">
        <h4>Vuelta rápida</h4>
        <div class="fl-main">
          <span class="fl-tag">Mejor vuelta</span>
          <span class="fl-time">${esc(info.time)}</span>
        </div>
        <div class="fl-driver">${esc(info.name)}</div>
        ${info.team ? `<div class="fl-team">${esc(info.team)}</div>` : ''}
      </div>`;
  }

  function insertarFastestSiFalta() {
    const body = $('#mBody');
    if (!body || flRaceActiva == null) return;
    if (!body.querySelector('.eyebrow') || !/Ronda\s+\d+/.test(body.textContent)) return;
    if (body.querySelector('.fl-box')) return;
    if (!body.querySelector('.line')) return;
    const info = FL_MEM[flRaceActiva];
    if (!info) return;
    const wrap = document.createElement('div');
    wrap.innerHTML = fastestBoxHTML(info).trim();
    body.appendChild(wrap.firstElementChild);
  }

  function observarFicha() {
    const body = $('#mBody');
    if (!body) return;
    if (!flObserver) {
      flObserver = new MutationObserver(() => {
        if (flRaceActiva == null) return;
        flObserver.disconnect();
        try { insertarFastestSiFalta(); } finally {
          flObserver.observe(body, { childList: true, subtree: false });
        }
      });
    }
    flObserver.observe(body, { childList: true, subtree: false });
  }

  document.addEventListener('click', e => {
    const c = e.target.closest('[data-race]');
    if (!c) return;
    const race = getRaces().find(r => r.id === c.dataset.race);
    if (!race || !race.done) { flRaceActiva = null; return; }

    flRaceActiva = race.round;
    observarFicha();
    getFastestLap(race.round).then(info => {
      if (info && flRaceActiva === race.round) insertarFastestSiFalta();
    });
  }, true);

  document.addEventListener('click', e => {
    if (e.target.closest('.x, #mClose')) flRaceActiva = null;
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('[data-race]')) flRaceActiva = null;
  }, true);

  /* ==========================================================
     CAMPEONATO
     ========================================================== */
  function ensureGridLayout(two) {
    if (two.dataset.parche === '1') return;
    two.dataset.parche = '1';
    two.style.gridTemplateColumns = '1fr 1fr';
    two.style.alignItems = 'start';
  }

  function ensureRightColumn(two) {
    const teamTable = $('#teamTable');
    const teamPanel = teamTable ? teamTable.closest('.panel') : null;
    if (!teamPanel) return null;
    let right = $('#parcheRight');
    if (!right) {
      right = document.createElement('div');
      right.id = 'parcheRight';
      right.className = 'side';
    }
    if (right.parentElement !== two) two.appendChild(right);
    if (right.firstElementChild !== teamPanel) right.insertBefore(teamPanel, right.firstChild);
    return right;
  }

  function purgeStrayChances(right) {
    document.querySelectorAll('h3').forEach(h => {
      if (!TITULO_CHANCES.test(h.textContent || '')) return;
      const block = h.closest('.glass, .panel, .contend') || h.parentElement;
      if (!block) return;
      const isOurs = block.id === 'parcheChances' && block.parentElement === right;
      if (!isOurs) block.remove();
    });
  }

  function renderContenders() {
    const two = $('#v-standings .two');
    if (!two) return;
    ensureGridLayout(two);
    const right = ensureRightColumn(two);
    if (!right) return;
    purgeStrayChances(right);

    let box = $('#parcheChances');
    if (!box) {
      box = document.createElement('div');
      box.id = 'parcheChances';
      box.className = 'glass panel';
    }
    if (box.parentElement !== right || right.lastElementChild !== box) right.appendChild(box);

    const races = getRaces();
    const left = races.filter(r => !r.done);
    const pool = left.reduce((a, r) => a + 25 + (r.sprint ? 8 : 0), 0);
    const drivers = getDrivers().sort((a, b) => b.pts - a.pts);
    if (!drivers.length) return;

    const key = JSON.stringify([drivers.map(d => [d.id, d.pts]), pool]);
    if (box.dataset.key === key) return;
    box.dataset.key = key;

    const leader = drivers[0];
    const second = drivers[1] || { pts: 0 };
    const teams = getTeams();
    const head = `
      <h3>Pilotos con chances de salir campeones</h3>
      <p class="muted" style="font-size:14px;margin:-6px 0 14px">${left.length ? `Quedan ${left.length} carreras · ${pool} pts por repartir.` : 'Temporada finalizada.'}</p>`;

    if (!left.length || leader.pts - second.pts > pool) {
      box.innerHTML = head + `
        <div class="ct-decided">
          <span class="eyebrow">Campeón del mundo</span>
          <b>${esc(leader.name)}</b>
          <span class="muted">${leader.pts} pts</span>
        </div>`;
      return;
    }

    const max = leader.pts + pool || 1;
    const cands = drivers.filter(d => d.pts + pool >= leader.pts);
    const cards = cands.map((d, i) => {
      const col = (teams.find(t => t.id === d.team) || {}).color || '#e10600';
      const a = (d.pts / max) * 100;
      const b = Math.min((pool / max) * 100, 100 - a);
      const meta = i === 0
        ? '<span>Lidera el campeonato</span>'
        : `<span>A ${leader.pts - d.pts} pts del líder</span>`;
      return `
        <div class="ct-card glass" style="--c:${col}">
          <div class="ct-row">
            <span class="ct-pos">${i + 1}</span>
            <div class="ct-info">
              <h3>${esc(d.name)}</h3>
              <div class="dteam">${esc(d.teamName)}</div>
            </div>
            <div class="ct-pts"><b>${d.pts}</b><span>pts</span></div>
          </div>
          <div class="ct-bar">
            <i class="now" style="width:${a.toFixed(2)}%"></i>
            <i class="pot" style="left:${a.toFixed(2)}%;width:${b.toFixed(2)}%"></i>
          </div>
          <div class="ct-meta">${meta}<span class="ct-need">Máximo posible: ${d.pts + pool} pts</span></div>
        </div>`;
    }).join('');

    box.innerHTML = head + `<div class="ct-list">${cards}</div>`;
  }

  /* ==========================================================
     MODAL Y HORARIOS
     ========================================================== */
  const fmtDia = d => {
    const s = new Intl.DateTimeFormat('es-AR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: TZ_AR }).format(d);
    return s.charAt(0).toUpperCase() + s.slice(1);
  };
  const fmtHora = d => new Intl.DateTimeFormat('es-AR', {
    hour: '2-digit', minute: '2-digit', hour12: false, timeZone: TZ_AR
  }).format(d) + ' hs';

  function etiquetaSesion(n) {
    const s = String(n || '').trim();
    if (/^clasificaci[oó]n$/i.test(s)) return 'Clasificación (Qualy)';
    return s;
  }

  function horariosHTML(race) {
    const ses = (race.sessions || []).slice().sort((a, b) => (Date.parse(a.when) || 0) - (Date.parse(b.when) || 0));
    if (!ses.length) return '<p class="muted" style="font-size:14px">Horarios no disponibles todavía.</p>';
    return ses.map(s => {
      const label = esc(etiquetaSesion(s.name));
      if (s.tbc || !s.when || isNaN(Date.parse(s.when))) {
        return `<div class="line"><span>${label}</span><strong>Por confirmar</strong></div>`;
      }
      const d = new Date(s.when);
      return `<div class="line"><span>${label}</span><strong>${esc(fmtDia(d))} · ${esc(fmtHora(d))}</strong></div>`;
    }).join('');
  }

  const OF1_BASE = 'https://api.openf1.org/v1/';
  const topCache = {};
  let sesionesCache = null;
  let sesionesCacheAt = 0;
  const SESIONES_TTL = 30 * 60 * 1000;
  let of1PausaHasta = 0;

  async function of1(path) {
    if (Date.now() < of1PausaHasta) throw new Error('OpenF1 en pausa');
    const r = await fetch(OF1_BASE + path);
    if (r.status === 429) {
      of1PausaHasta = Date.now() + 60 * 1000;
      throw new Error('HTTP 429');
    }
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return await r.json();
  }

  async function sesionesOF1() {
    const ahora = Date.now();
    if (sesionesCache && ahora - sesionesCacheAt < SESIONES_TTL) return sesionesCache;
    try {
      const datos = await of1('sessions?year=2026');
      sesionesCache = datos;
      sesionesCacheAt = ahora;
      return datos;
    } catch (e) {
      if (sesionesCache) return sesionesCache;
      throw e;
    }
  }

  function etiquetaSesionTop(name) {
    const n = String(name || '').toLowerCase();
    if (n.includes('practice 1')) return 'Práctica 1';
    if (n.includes('practice 2')) return 'Práctica 2';
    if (n.includes('practice 3')) return 'Práctica 3';
    if (n.includes('sprint qualifying') || n.includes('sprint shootout')) return 'Clasificación Sprint';
    if (n.includes('sprint')) return 'Carrera Sprint';
    if (n.includes('qualifying')) return 'Clasificación';
    return name;
  }

  function fmtTiempo(v) {
    if (v == null || isNaN(v)) return '—';
    const m = Math.floor(v / 60);
    return m + ':' + (v - m * 60).toFixed(3).padStart(6, '0');
  }

  async function topSesion(session) {
    const key = session.session_key;
    if (topCache[key]) return topCache[key];
    try {
      const guardado = JSON.parse(localStorage.getItem('fo-top:' + key) || 'null');
      if (guardado && guardado.length) { topCache[key] = guardado; return guardado; }
    } catch (e) {}
    const [res, drv] = await Promise.all([
      of1('session_result?session_key=' + key),
      of1('drivers?session_key=' + key)
    ]);
    const info = {};
    drv.forEach(d => { info[d.driver_number] = d; });
    const top = res
      .filter(x => +x.position > 0 && !x.dnf && !x.dns && !x.dsq)
      .sort((a, b) => a.position - b.position)
      .slice(0, 3)
      .map(x => {
        const d = info[x.driver_number] || {};
        const dur = Array.isArray(x.duration) ? x.duration.filter(v => v != null).pop() : x.duration;
        return { pos: +x.position, name: d.full_name || d.last_name || '—', time: fmtTiempo(dur) };
      });
    if (top.length) {
      topCache[key] = top;
      try { localStorage.setItem('fo-top:' + key, JSON.stringify(top)); } catch (e) {}
    }
    return top;
  }

  function tarjetaTop(titulo, filas) {
    return `
      <div class="box" style="margin-top:12px">
        <h4>🏁 ${esc(titulo)} · Top 3</h4>
        <div class="parche-top-list">
          ${filas.map(f => `<div class="line"><span>P${f.pos} · ${esc(f.name)}</span><strong>${esc(f.time)}</strong></div>`).join('')}
        </div>
      </div>`;
  }

  async function bloqueResultados(race) {
    const now = Date.now();
    const whens = (race.sessions || []).map(s => Date.parse(s.when)).filter(t => !isNaN(t));
    if (!whens.length) return '';

    const desde = Math.min(...whens) - 2 * 86400000;
    const hasta = Math.max(...whens) + 2 * 86400000;

    let todas = [];
    try { todas = await sesionesOF1(); }
    catch (e) { console.warn('[fOnefan] sesiones:', e.message); }

    const terminadas = todas
      .filter(s => {
        const inicio = Date.parse(s.date_start);
        if (isNaN(inicio) || inicio < desde || inicio > hasta) return false;
        const fin = Date.parse(s.date_end) || (inicio + 2 * 3600000);
        return fin < now || now > inicio + 2 * 3600000;
      })
      .sort((a, b) => Date.parse(a.date_start) - Date.parse(b.date_start));

    const partes = [];
    let hayClasificacion = false;

    for (const s of terminadas) {
      let top = [];
      for (let i = 0; i < 3 && !top.length; i++) {
        try { top = await topSesion(s); }
        catch (e) {
          console.warn('[fOnefan] reintento', s.session_name, e.message);
          await sleepP(1500 * (i + 1));
        }
      }
      const titulo = etiquetaSesionTop(s.session_name);
      if (titulo === 'Clasificación') hayClasificacion = true;
      if (!top.length) {
        partes.push(`<div class="box" style="margin-top:12px"><h4>🏁 ${esc(titulo)}</h4><p class="muted" style="font-size:14px">Resultados todavía no publicados.</p></div>`);
        continue;
      }
      partes.push(tarjetaTop(titulo, top));
    }

    if (!hayClasificacion) {
      try {
        const data = await a0_0x5632f4(race.round);
        if (data && data.quali && data.quali.length) {
          partes.push(tarjetaTop('Clasificación', data.quali.slice(0, 3)
            .map(q => ({ pos: q.pos, name: q.name, time: q.time }))));
        }
      } catch (e) {
        console.warn('[fOnefan] clasificación no disponible:', e.message);
      }
    }

    if (!partes.length) return '';
    return `<div class="parche-res-title">Resultados de sesiones terminadas:</div>${partes.join('')}`;
  }

  function openHorarios(race) {
    const b = $('#mBody');
    const m = $('#modal');
    if (!b || !m) return;
    b.innerHTML = `
      <span class="eyebrow">Ronda ${pad(race.round)} · ${esc(race.flag)}</span>
      <h3 class="display m-title">${esc(race.name)}</h3>
      <div class="box">
        <h4>🕒 Horarios (hora de Argentina)</h4>
        ${horariosHTML(race)}
      </div>
      <div class="box" style="margin-top:18px">
        <div class="line"><span>Fechas</span><strong>${esc(race.date)}</strong></div>
        <div class="line"><span>Lugar</span><strong>${esc(race.place || '—')}</strong></div>
        <div class="line"><span>Formato</span><strong>${race.sprint ? 'Con Sprint' : 'Estándar'}</strong></div>
        <div class="line"><span>Estado</span><strong>Por correr</strong></div>
      </div>
      <div id="parcheTops"></div>`;
    const panel = m.querySelector('.panel-m');
    if (panel) panel.scrollTop = 0;
    m.classList.add('open');
    document.body.style.overflow = 'hidden';

    bloqueResultados(race)
      .then(html => {
        const cont = document.getElementById('parcheTops');
        if (cont && cont.isConnected) cont.innerHTML = html;
      })
      .catch(err => console.warn('[fOnefan] resultados de sesiones', err));
  }

  document.addEventListener('click', e => {
    const c = e.target.closest('[data-race]');
    if (!c) return;
    const race = getRaces().find(r => r.id === c.dataset.race);
    if (!race || race.done) return;
    openHorarios(race);
  });

  document.addEventListener('click', e => {
    const c = e.target.closest('.parche-card[data-team-name]');
    if (!c) return;
    const teamName = c.dataset.teamName;
    if (teamName && typeof window.a0_0x243121 === 'function') {
      window.a0_0x243121(teamName);
    }
  });

  /* ==========================================================
     NÚMEROS DE PILOTOS
     ========================================================== */
  const NUM_USO = {
    1:  ['Lando Norris', 'NOR', 'McLaren'],
    3:  ['Max Verstappen', 'VER', 'Red Bull'],
    5:  ['Gabriel Bortoleto', 'BOR', 'Audi'],
    6:  ['Isack Hadjar', 'HAD', 'Red Bull'],
    10: ['Pierre Gasly', 'GAS', 'Alpine'],
    11: ['Sergio Pérez', 'PER', 'Cadillac'],
    12: ['Kimi Antonelli', 'ANT', 'Mercedes'],
    14: ['Fernando Alonso', 'ALO', 'Aston Martin'],
    16: ['Charles Leclerc', 'LEC', 'Ferrari'],
    18: ['Lance Stroll', 'STR', 'Aston Martin'],
    23: ['Alexander Albon', 'ALB', 'Williams'],
    27: ['Nico Hülkenberg', 'HUL', 'Audi'],
    30: ['Liam Lawson', 'LAW', 'Racing Bulls'],
    31: ['Esteban Ocon', 'OCO', 'Haas'],
    41: ['Arvid Lindblad', 'LIN', 'Racing Bulls'],
    43: ['Franco Colapinto', 'COL', 'Alpine'],
    44: ['Lewis Hamilton', 'HAM', 'Ferrari'],
    50: ['Ryo Hirakawa (suplente, GP de México)', 'HIR', 'Haas'],
    55: ['Carlos Sainz', 'SAI', 'Williams'],
    63: ['George Russell', 'RUS', 'Mercedes'],
    77: ['Valtteri Bottas', 'BOT', 'Cadillac'],
    81: ['Oscar Piastri', 'PIA', 'McLaren'],
    87: ['Oliver Bearman', 'BEA', 'Haas']
  };

  const NUM_RES = {
    4:  'Reservado: es el número permanente de Lando Norris, que este año corre con el 1 como campeón.',
    2:  'Reservado: lo usó Logan Sargeant por última vez en 2024. Sigue congelado por el reglamento.',
    7:  'Reservado: lo usó Jack Doohan por última vez en 2025. Sigue congelado por el reglamento.',
    20: 'Reservado: lo usó Kevin Magnussen por última vez en 2024. Sigue congelado por el reglamento.',
    22: 'Reservado: lo usó Yuki Tsunoda por última vez en 2025. Sigue congelado por el reglamento.',
    24: 'Reservado: lo usó Zhou Guanyu por última vez en 2024. Sigue congelado por el reglamento.'
  };

  function numGridHTML() {
    let nUse = 0, nRes = 0, nFree = 0;
    const cells = [];
    for (let n = 1; n <= 99; n++) {
      let s = 'free', code = '·', info;
      const u = NUM_USO[n];
      if (n === 1) {
        s = 'champ'; code = u ? u[1] : 'CAM'; nUse++;
        info = '#1 · Lando Norris · McLaren. Número reservado para el campeón del mundo.';
      } else if (n === 17) {
        s = 'ret'; code = '✕';
        info = '#17 · Retirado para siempre en homenaje a Jules Bianchi.';
      } else if (u) {
        s = 'use'; code = u[1]; nUse++;
        info = '#' + n + ' · ' + u[0] + ' · ' + u[2];
      } else if (NUM_RES[n]) {
        s = 'res'; code = 'RES'; nRes++;
        info = '#' + n + ' · ' + NUM_RES[n];
      } else {
        nFree++;
        info = '#' + n + ' · Libre: ningún piloto lo usa ni lo tiene reservado. Un piloto nuevo podría elegirlo.';
      }
      cells.push(
        '<button type="button" class="num-cell" data-ns="' + s + '" data-nn="' + n + '" data-info="' + esc(info) +
        '" aria-label="' + esc(info) + '"><b>' + n + '</b><small>' + esc(code) + '</small></button>'
      );
    }
    return {
      counts: { use: nUse, res: nRes, free: nFree, ret: 1 },
      html: cells.join('')
    };
  }

  function addNumbersSection() {
    if (typeof INFO_SECTIONS === 'undefined' || typeof INFO_RENDER === 'undefined' || typeof escI !== 'function') return;
    if (INFO_SECTIONS.some(s => s.id === 'numeros')) return;

    INFO_RENDER.numkeys = it => `
      <article class="info-card glass">
        <h4>${escI(it.title)}</h4>
        <div class="num-keys-grid">
          <div class="num-key k-gold"><b>1</b><span>Campeón</span>
            <p>Está reservado para el campeón del mundo, que puede usarlo la temporada siguiente. Es opcional: Hamilton, por ejemplo, cuando fue campeón prefirió mantener el 44.</p></div>
          <div class="num-key k-red"><b>2–99</b><span>Libre elección</span>
            <p>Cada piloto elige uno para toda su carrera, siempre que ningún otro piloto lo tenga.</p></div>
          <div class="num-key k-dark"><b>17</b><span>Retirado</span>
            <p>Nadie puede llevarlo desde 2015, en homenaje a Jules Bianchi.</p></div>
        </div>
      </article>`;

    INFO_RENDER.numsteps = it => `
      <article class="info-card glass">
        <h4>${escI(it.title)}</h4>
        <ol class="num-steps-list">
          ${it.steps.map(s => `<li><div><strong>${escI(s[0])}</strong><span>${escI(s[1])}</span></div></li>`).join('')}
        </ol>
      </article>`;

    INFO_RENDER.numgrid = it => {
      const g = numGridHTML();
      return `
        <article class="info-card glass num-card">
          <h4>${escI(it.title)}</h4>
          <div class="num-legend">
            <button type="button" class="num-f" data-nf="use"><i style="background:#e10600"></i>En uso <b>${g.counts.use}</b></button>
            <button type="button" class="num-f" data-nf="res"><i style="background:#5b8cff"></i>Reservados <b>${g.counts.res}</b></button>
            <button type="button" class="num-f" data-nf="free"><i style="background:#8b8b99"></i>Libres <b>${g.counts.free}</b></button>
            <button type="button" class="num-f" data-nf="ret"><i style="background:#3a3a46"></i>Retirado <b>${g.counts.ret}</b></button>
          </div>
          <div class="num-detail" data-ns="none">Tocá un número para ver quién lo usa. Tocá un filtro para resaltar un grupo.</div>
          <div class="num-grid" data-f="all">${g.html}</div>
          <p class="num-note">Datos de la temporada 2026. Los números de pilotos que se fueron hace poco pueden estar reservados.</p>
        </article>`;
    };

    INFO_RENDER.numfaq = it => `
      <details class="info-card glass num-faq">
        <summary>${escI(it.title)}</summary>
        <p class="info-text">${escI(it.t)}</p>
      </details>`;

    const steps = [
      ['Elegir', 'Al llegar a la F1, el piloto propone el número que quiere, entre 2 y 99. Muchos eligen uno ligado a su historia: un título de karting, un ídolo o una fecha.'],
      ['Revisar que esté disponible', 'No puede estar en uso, ni reservado por un piloto que se fue hace menos de dos temporadas, ni ser el 17.'],
      ['Plan B si está ocupado', 'Si el número elegido ya lo tiene otro piloto, hay que optar por otro.'],
      ['Confirmación', 'La FIA publica el número en la lista oficial de inscritos de la temporada. Desde ahí es del piloto para toda su carrera.']
    ];

    const sec = {
      id: 'numeros', icon: '🔢', title: 'Números de pilotos',
      intro: 'Cada piloto lleva un número en el auto y en el casco. Acá te contamos cómo se elige, cuáles están en uso o libres y qué pasa con el número cuando un piloto se retira.',
      items: [
        { type: 'card', icon: '🔢', title: 'Para qué sirven',
          t: 'Cada número identifica al piloto en pista y en los tiempos. Tiene que verse claramente desde el frente del auto y en el casco. Desde 2014 es permanente: lo acompaña toda su carrera, sin importar la escudería. Antes de 2014 los números dependían de la posición del equipo en el campeonato anterior.' },
        { type: 'numkeys', title: 'Los tres números clave',
          t: 'El 1 es del campeón del mundo, del 2 al 99 se elige libremente y el 17 está retirado desde 2015 en homenaje a Jules Bianchi.' },
        { type: 'numsteps', title: 'Cómo se asigna un número', steps,
          t: steps.map(s => s[0] + '. ' + s[1]).join(' ') },
        { type: 'numgrid', title: 'Mapa de números 2026',
          t: 'Mapa del 1 al 99 con los números en uso, reservados, libres y el retirado. Tocá un número para ver quién lo usa.' },
        { type: 'numfaq', title: '¿Se puede elegir cualquier número?',
          t: 'Sí, se elige con libertad y no hace falta ningún motivo especial. Las reglas son pocas: de 2 a 99, no puede ser el 17, ningún otro piloto puede tenerlo ni tenerlo reservado, y el 1 queda para el campeón.' },
        { type: 'numfaq', title: '¿Qué pasa si el número que quiero ya está tomado?',
          t: 'Hay que elegir otro. Cada número pertenece a un solo piloto. Así le pasó a Charles Leclerc: quería el 7, que era de Kimi Räikkönen, y terminó eligiendo el 16.' },
        { type: 'numfaq', title: '¿Qué pasa con el número cuando un piloto se retira?',
          t: 'Queda reservado a su nombre. Si pasan dos temporadas completas seguidas sin que corra, se libera y cualquier piloto puede elegirlo. Por eso, para elegir en 2026 no se podían usar números usados por última vez en 2024 o 2025.' },
        { type: 'numfaq', title: '¿Y si un piloto se va un tiempo y vuelve?',
          t: 'Si vuelve dentro de ese plazo, recupera su número. Alonso retomó el 14 en 2021 tras dos años fuera, y en 2026 Bottas volvió con el 77 y Pérez con el 11.' },
        { type: 'numfaq', title: '¿Se puede cambiar de número?',
          t: 'En general no: el número es para toda la carrera. La excepción es el campeón, que puede correr con el 1. Verstappen es un caso especial: dejó el 33 y para 2026 eligió el 3, que lo tenía Ricciardo (piloto que se retiró en 2024), Ricciardo y la FIA dieron su visto bueno para permitirle usar el número.' },
        { type: 'numfaq', title: '¿Qué pasa con el número 1?',
          t: 'Es para el campeón del mundo, y usarlo es opcional. Si lo usa, su número permanente queda reservado y lo recupera si ya no es campeón. En 2026 lo lleva Lando Norris, que deja el 4 en reserva.' },
        { type: 'numfaq', title: '¿Por qué no existe el 17?',
          t: 'Jules Bianchi corrió con el 17 y murió en 2015 por las heridas de un accidente en el GP de Japón 2014. La FIA retiró el número en su homenaje y desde entonces nadie puede usarlo.' },
        { type: 'numfaq', title: '¿Qué número lleva un piloto suplente?',
          t: 'Si reemplaza a un titular en una carrera, recibe un número temporal asignado por el equipo. No es su número permanente y no le quita ninguno a otro piloto.' }
      ]
    };

    let i = INFO_SECTIONS.findIndex(s => s.id === 'motoristas');
    if (i < 0) i = INFO_SECTIONS.findIndex(s => s.id === 'graficas');
    INFO_SECTIONS.splice(i >= 0 ? i + 1 : INFO_SECTIONS.length, 0, sec);
  }

  try { addNumbersSection(); } catch (err) { console.warn('[parche fOnefan] números', err); }

  document.addEventListener('click', e => {
    const cell = e.target.closest('.num-cell');
    if (cell) {
      const box = cell.closest('.num-card');
      if (!box) return;
      const d = box.querySelector('.num-detail');
      if (d) { d.textContent = cell.dataset.info || ''; d.dataset.ns = cell.dataset.ns; }
      box.querySelectorAll('.num-cell.sel').forEach(x => x.classList.remove('sel'));
      cell.classList.add('sel');
      return;
    }
    const f = e.target.closest('[data-nf]');
    if (f) {
      const box = f.closest('.num-card');
      const g = box && box.querySelector('.num-grid');
      if (!g) return;
      g.dataset.f = g.dataset.f === f.dataset.nf ? 'all' : f.dataset.nf;
      box.querySelectorAll('[data-nf]').forEach(b => b.classList.toggle('on', g.dataset.f === b.dataset.nf));
    }
  });

  /* ==========================================================
     ESTILOS DE PRÓXIMAS Y CALENDARIO
     ========================================================== */
  function injectTrackFix() {
    if ($('#parcheTrackFix')) return;
    const st = document.createElement('style');
    st.id = 'parcheTrackFix';
    st.textContent = `
      #upList .up{
        display:grid !important;
        grid-template-columns:minmax(0,1fr) 64px !important;
        align-items:center;
        column-gap:14px;
        row-gap:6px;
        overflow:hidden;
      }
      #upList .up > *:not(.up-track){min-width:0;overflow-wrap:anywhere}
      #upList .up .up-track{
        grid-column:2;
        grid-row:1 / span 2;
        display:flex;
        align-items:center;
        justify-content:flex-end;
        margin:0;
        padding:0;
        background:none;
        border:0;
        overflow:hidden;
        box-sizing:border-box;
      }
      #upList .up .up-track .up-svg{
        position:relative;
        width:56px;
        height:40px;
        flex-shrink:0;
        display:flex;
        align-items:center;
        justify-content:center;
        overflow:hidden;
      }
      #upList .up .up-track .up-svg svg{
        display:block;
        width:100%;
        height:100%;
        max-width:100%;
        max-height:100%;
        overflow:visible;
      }
      #upList .up .up-track .up-svg path{
        vector-effect:non-scaling-stroke;
        stroke-width:1.8;
      }
      #upList .up .up-track small{display:none}

      #calGrid .cal-track{
        position:relative;
        height:100px;
        overflow:hidden;
        margin:8px 0 2px;
        display:flex;
        justify-content:center;
        align-items:center;
        box-sizing:border-box;
      }
      #calGrid .cal-track svg{
        width:100%;
        height:100%;
        max-width:180px;
        max-height:100%;
        overflow:visible;
        display:block;
      }

      @media (max-width:640px){
        #upList .up{grid-template-columns:minmax(0,1fr) 48px !important;column-gap:10px}
        #upList .up .up-track .up-svg{width:44px;height:32px}
      }
    `;
    document.head.appendChild(st);
  }

  /* ==========================================================
     BOTÓN "SUBIR"
     ========================================================== */
  let topBtn = null;

  function ensureTopButton() {
    injectStyles();
    if (topBtn) return;
    topBtn = document.createElement('button');
    topBtn.className = 'pt-btn';
    topBtn.type = 'button';
    topBtn.setAttribute('aria-label', 'Subir');
    topBtn.title = 'Subir';
    topBtn.textContent = '↑';
    topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.body.appendChild(topBtn);
    window.addEventListener('scroll', syncTop, { passive: true });
  }

  function syncTop() {
    ensureTopButton();
    const modal = $('#modal');
    const open = modal && modal.classList.contains('open');
    topBtn.classList.toggle('show', !open && window.scrollY > 400);
  }

  function checkMotores() {
    document.querySelectorAll('img.motores-img').forEach(img => {
      if (img.dataset.chk) return;
      img.dataset.chk = '1';
      const fail = () => {
        const p = img.parentElement;
        if (!p || p.querySelector('.trk-msg')) return;
        img.style.display = 'none';
        p.insertAdjacentHTML('beforeend',
          '<span class="trk-msg">No se pudo cargar Fotos/motoristas.jpg. Revisá que el nombre y las mayúsculas del archivo coincidan.</span>');
      };
      img.addEventListener('error', fail);
      setTimeout(() => { if (img.complete && img.naturalWidth === 0) fail(); }, 4000);
    });
  }

  /* ==========================================================
     CICLO PRINCIPAL
     ========================================================== */
  function sincronizarCampeones() {
    const unificados = listaCampeones();
    if (unificados.length && (!LIVE().champs || unificados.length !== LIVE().champs.length)) {
      LIVE().champs = unificados;
    }
  }

  function tick() {
    if (document.hidden) return;
    try {
      injectTrackFix();
      injectStyles();
      quitarMensajesAPI();
      sincronizarCampeones();
      renderDrivers();
      renderTeams();
      ensureHof();
      ensureCircuits();
      fixVegasCard();
      dedupeTracks();
      renderContenders();
      addTracksToCalendar();
      addTracksToUpcoming();
      marcarCarreraEnCurso();
      renderHofPilotos();
      checkHistoryLoad();
      checkMotores();
    } catch (err) {
      console.warn('[parche fOnefan]', err);
    }
  }

  window.addEventListener('load', () => {
    ensureTopButton();
    watchHof();
    tick();
    setInterval(tick, 2500);
    syncTop();
  });

  /* ==========================================================
     CLIMA DE LA PRÓXIMA SESIÓN (Open-Meteo)
     ========================================================== */
  const CLIMA_COORDS = {
    usa:      { lat: 30.1328, lon: -97.6411 },
    mexico:   { lat: 19.4042, lon: -99.0907 },
    brasil:   { lat: -23.7036, lon: -46.6997 },
    lasvegas: { lat: 36.175, lon: -115.1364 },
    qatar:    { lat: 25.49, lon: 51.4542 },
    abudhabi: { lat: 24.4672, lon: 54.6031 }
  };
  const CLIMA_TTL = 45 * 60 * 1000;
  const CLIMA_MAX_DIAS = 10;
  const CLIMA_STYLE_ID = 'parcheClimaStyle';

  function injectClimaStyles() {
    if (document.getElementById(CLIMA_STYLE_ID)) return;
    const st = document.createElement('style');
    st.id = CLIMA_STYLE_ID;
    st.textContent = `
      .clima-top{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
      .clima-ico{font-size:40px;line-height:1}
      .clima-temp{font-family:'Barlow Condensed',sans-serif;font-style:italic;font-weight:900;font-size:44px;line-height:1;font-variant-numeric:tabular-nums}
      .clima-estado{font-family:var(--f-nav);font-size:14px;letter-spacing:.1em;text-transform:uppercase;color:#b9b9c7;font-weight:700}
      .clima-sesion{font-size:13px;color:var(--muted);margin-top:10px}
      .clima-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
      .clima-alerta{margin-top:12px;font-size:14px;color:#ffd166;font-weight:600}
      .clima-msg{font-size:14px;color:var(--muted)}
      .clima-combo{position:relative;display:inline-block;width:1.4em;height:1em;line-height:1}
      .clima-combo span{position:absolute;top:0}
      .c-luna{left:0;font-size:.85em;top:.05em}
      .c-nube{left:.45em;top:.25em;font-size:.9em;z-index:1}
    `;
    document.head.appendChild(st);
  }

  function climaCoords(race) {
    if (race.lat != null && race.lon != null) return { lat: +race.lat, lon: +race.lon };
    return CLIMA_COORDS[race.id] || null;
  }

  function proximaSesion(race) {
    const ahora = Date.now();
    return (race.sessions || [])
      .filter(s => !s.tbc && s.when && !isNaN(Date.parse(s.when)))
      .map(s => ({ ...s, t: Date.parse(s.when) }))
      .sort((a, b) => a.t - b.t)
      .find(s => s.t + 2 * 3600000 >= ahora) || null;
  }

  function climaEstado(code, dia) {
    if (code === 0) return dia ? ['☀️', 'Despejado'] : ['🌙', 'Despejado'];
    if (code === 1 || code === 2) return dia ? ['🌤️', 'Algo nublado'] : ['nocheNublada', 'Algo nublado'];
    if (code === 3) return dia ? ['☁️', 'Nublado'] : ['nocheNublada', 'Nublado'];
    if (code === 45 || code === 48) return ['🌫️', 'Niebla'];
    if (code >= 51 && code <= 57) return ['🌦️', 'Llovizna'];
    if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return ['🌧️', 'Lluvia'];
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return ['🌨️', 'Nieve'];
    if (code >= 95) return ['⛈️', 'Tormenta'];
    return ['🌤️', 'Variable'];
  }

  async function climaFetch(c, raceId) {
    const key = 'fo-clima2:' + raceId + ':' + c.lat + ',' + c.lon;
    try {
      const g = JSON.parse(localStorage.getItem(key) || 'null');
      if (g && Date.now() < g.exp && g.data) return g.data;
    } catch (e) {}

    const url = 'https://api.open-meteo.com/v1/forecast?latitude=' + c.lat + '&longitude=' + c.lon +
      '&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,weather_code,wind_speed_10m,is_day' +
      '&timezone=UTC&forecast_days=16';
    const r = await fetch(url);
    if (!r.ok) throw new Error('Open-Meteo ' + r.status);
    const data = await r.json();
    try {
      localStorage.setItem(key, JSON.stringify({ exp: Date.now() + CLIMA_TTL, data }));
    } catch (e) {}
    return data;
  }

  function climaEnHora(data, t) {
    const h = data && data.hourly;
    if (!h || !h.time) return null;
    const clave = new Date(t).toISOString().slice(0, 13) + ':00';
    const i = h.time.indexOf(clave);
    if (i < 0) return null;
    return {
      temp: h.temperature_2m[i],
      hum: h.relative_humidity_2m[i],
      lluvia: h.precipitation_probability[i],
      viento: h.wind_speed_10m[i],
      code: h.weather_code[i],
      dia: h.is_day[i] == 1
    };
  }

  async function renderClimaCarrera(race) {
    const cont = document.getElementById('parcheClima');
    if (!cont) return;

    const sesion = proximaSesion(race);
    const c = climaCoords(race);
    if (!sesion || !c) { cont.remove(); return; }

    injectClimaStyles();
    const nombre = etiquetaSesion(sesion.name);
    const d = new Date(sesion.t);
    const cuando = fmtDia(d) + ' · ' + fmtHora(d);
    const cabecera = `<h4>🌤️ Clima previsto · ${esc(nombre)}</h4>`;

    const dias = (sesion.t - Date.now()) / 86400000;
    if (dias > CLIMA_MAX_DIAS) {
      cont.innerHTML = cabecera +
        `<p class="clima-msg">Pronóstico disponible pronto (faltan ${Math.ceil(dias)} días).</p>`;
      return;
    }

    cont.innerHTML = cabecera + '<p class="clima-msg">Cargando pronóstico…</p>';

    let data = null;
    try { data = await climaFetch(c, race.id); }
    catch (e) { console.warn('[fOnefan] clima:', e.message); }

    if (!cont.isConnected) return;

    const w = data ? climaEnHora(data, sesion.t) : null;
    if (!w) { cont.remove(); return; }

    const [ico, estado] = climaEstado(w.code, w.dia);
    const iconoHtml = ico === 'nocheNublada'
      ? '<span class="clima-combo"><span class="c-nube">☁️</span><span class="c-luna">🌙</span></span>'
      : ico;
    const alerta = w.lluvia >= 50
      ? '<div class="clima-alerta">Lluvia probable en esta sesión.</div>'
      : '';

    cont.innerHTML = cabecera + `
      <div class="clima-top">
        <span class="clima-ico">${iconoHtml}</span>
        <div>
          <div class="clima-temp">${Math.round(w.temp)}°C</div>
          <div class="clima-estado">${esc(estado)} · ${w.dia ? 'Día' : 'Noche'}</div>
        </div>
      </div>
      <div class="clima-sesion">${esc(nombre)} · ${esc(cuando)}</div>
      <div class="clima-chips">
        <span class="tpill">💧 Lluvia ${Math.round(w.lluvia)}%</span>
        <span class="tpill">💦 Humedad ${Math.round(w.hum)}%</span>
        <span class="tpill">💨 Viento ${Math.round(w.viento)} km/h</span>
      </div>
      ${alerta}`;
  }

  function openHorarios(race) {
    const b = $('#mBody');
    const m = $('#modal');
    if (!b || !m) return;

    b.innerHTML = `
      <span class="eyebrow">Ronda ${pad(race.round)} · ${esc(race.flag)}</span>
      <h3 class="display m-title">${esc(race.name)}</h3>
      <div class="box" id="parcheClima">
        <h4>🌤️ Clima previsto</h4>
        <p class="clima-msg">Cargando pronóstico…</p>
      </div>
      <div class="box" style="margin-top:18px">
        <h4>🕒 Horarios (hora de Argentina)</h4>
        ${horariosHTML(race)}
      </div>
      <div class="box" style="margin-top:18px">
        <div class="line"><span>Fechas</span><strong>${esc(race.date)}</strong></div>
        <div class="line"><span>Lugar</span><strong>${esc(race.place || '—')}</strong></div>
        <div class="line"><span>Formato</span><strong>${race.sprint ? 'Con Sprint' : 'Estándar'}</strong></div>
        <div class="line"><span>Estado</span><strong>Por correr</strong></div>
      </div>
      <div id="parcheTops"></div>`;

    const panel = m.querySelector('.panel-m');
    if (panel) panel.scrollTop = 0;
    m.classList.add('open');
    document.body.style.overflow = 'hidden';

    renderClimaCarrera(race).catch(err => console.warn('[fOnefan] clima', err));

    bloqueResultados(race)
      .then(html => {
        const cont = document.getElementById('parcheTops');
        if (cont && cont.isConnected) cont.innerHTML = html;
      })
      .catch(err => console.warn('[fOnefan] resultados de sesiones', err));
  }

  (function () {
    if (typeof INFO_SECTIONS === 'undefined') return;
    const sec = INFO_SECTIONS.find(s => /neum[aá]tic/i.test(s.title || ''));
    if (!sec) return;
    sec.items = sec.items.filter(it => !(it.type === 'card' && /undercut/i.test(it.title || '')));
  })();

  document.addEventListener('DOMContentLoaded', () => {
    const esperar = setInterval(() => {
      const hay = document.querySelector('#calGrid [data-race]') || document.querySelector('#upList [data-race]');
      if (hay) {
        clearInterval(esperar);
        addTracksToCalendar();
        addTracksToUpcoming();
        marcarCarreraEnCurso();
      }
    }, 50);
    setTimeout(() => clearInterval(esperar), 5000);
  });

  function engancharContenedor(id, fn) {
    const el = document.getElementById(id);
    if (!el) return;
    let pendiente = false;
    new MutationObserver(() => {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(() => { pendiente = false; fn(); });
    }).observe(el, { childList: true });
  }

  /* ==========================================================
     PRUEBA · JUEGOS DE F1
     ========================================================== 
  const PRUEBA_N = 5;
  const PRUEBA_CATS = {
    circuito:   'Adivina el circuito',
    banderas:   'Banderas',
    neumaticos: 'Neumáticos',
    conceptos:  'Conceptos',
    records:    'Récords',
    carreras:   'Carreras'
  };
  const PRUEBA_DESC = {
    circuito:   'Mirá el trazado y adivina a qué Gran Premio pertenece. Solo circuitos del calendario vigente.',
    banderas:   'Qué significa cada color y bandera de la pista.',
    neumaticos: 'Compuestos, colores y reglas de los neumáticos Pirelli.',
    conceptos:  'Términos que se escuchan en la transmisión y en las vueltas.',
    records:    'Preguntas sobre los récords históricos de la Fórmula 1.',
    carreras:   'Ganadores y poles de circuitos históricos y del calendario.'
  };

  const PRUEBA_BANCO = {
    banderas: [
      { id:'b1', q:'¿Qué significa una bandera amarilla agitada?', ops:['Peligro en la pista: no adelantar','Fin de la carrera','Pit stop obligatorio','Aviso de penalización'], a:0, why:'Avisa peligro en esa zona: se reduce la velocidad y no se puede adelantar.' },
      { id:'b2', q:'¿Qué indica la bandera roja?', ops:['Detener la sesión de inmediato','Último giro','Safety Car en pista','Pit lane abierto'], a:0, why:'La sesión se interrumpe y los autos vuelven a boxes.' },
      { id:'b3', q:'¿Qué color de bandera anuncia que un auto más rápido se acerca?', ops:['Azul','Verde','Blanca','Naranja'], a:0, why:'La azul agitada avisa que un auto más rápido está por alcanzarte.' },
      { id:'b4', q:'¿Qué significa la bandera verde?', ops:['Pista libre, se puede volver a correr','Ganador de la sesión','Lluvia intensa','Penalización'], a:0, why:'Indica que el peligro terminó y la sesión sigue normal.' },
      { id:'b5', q:'¿Qué indica la bandera blanca?', ops:['Vehículo lento en pista','Último giro','Clasificación terminada','Inicio de la vuelta de formación'], a:0, why:'Avisa que hay un auto lento, por ejemplo un servicio de pista o una ambulancia.' },
      { id:'b6', q:'¿Y la bandera negra con número?', ops:['El piloto debe volver a boxes','Está permitido cambiar el motor','Es el número del ganador','Inicio de Safety Car'], a:0, why:'El piloto queda descalificado de esa sesión y debe volver a boxes.' },
      { id:'b7', q:'¿Qué significa la bandera negra y naranja con círculo?', ops:['Problema mecánico en el auto','Fin de la carrera','Lluvia ligera','Pit lane cerrado'], a:0, why:'Avisa un problema técnico en el auto que el equipo debe revisar.' },
      { id:'b8', q:'¿Qué color de bandera se muestra en la vuelta de la clasificación cuando hay aceite en la pista?', ops:['Amarilla doble','Roja','Azul','Blanca'], a:0, why:'La amarilla doble indica peligro serio, con posible cambio de velocidad en toda la zona.' },
      { id:'b9', q:'¿Qué bandera indica el final de la sesión?', ops:['Cuadros (a cuadros)','Verde','Roja','Blanca'], a:0, why:'La bandera a cuadros marca el final de la carrera o la sesión.' },
      { id:'b10', q:'¿Qué significa la bandera mitad negra y mitad blanca?', ops:['Advertencia por conducta antideportiva','Inicio de Safety Car','Clima favorable','Pit stop libre'], a:0, why:'Es una advertencia formal al piloto por conducta antideportiva.' }
    ],
    neumaticos: [
      { id:'n1', q:'¿Qué color identifica al neumático blando (Soft)?', ops:['Rojo','Amarillo','Blanco','Verde'], a:0, why:'El blando es rojo: agarra mucho pero se desgasta rápido.' },
      { id:'n2', q:'¿Qué color identifica al neumático medio (Medium)?', ops:['Amarillo','Rojo','Blanco','Azul'], a:0, why:'El medio es amarillo y busca equilibrio entre agarre y durabilidad.' },
      { id:'n3', q:'¿Qué color identifica al neumático duro (Hard)?', ops:['Blanco','Amarillo','Rojo','Verde'], a:0, why:'El duro es blanco: dura más pero agarra menos.' },
      { id:'n4', q:'¿Qué color identifica al neumático intermedio?', ops:['Verde','Azul','Negro','Naranja'], a:0, why:'El intermedio es verde y sirve para pista mojada que se está secando o con lluvia leve.' },
      { id:'n5', q:'¿Qué color identifica al neumático de lluvia (Wet)?', ops:['Azul','Verde','Blanco','Rojo'], a:0, why:'El de lluvia es azul y tiene dibujo para evacuar mucha agua.' },
      { id:'n6', q:'¿Cuántos compuestos secos distintos hay que usar como mínimo en una carrera seca?', ops:['Dos','Uno','Tres','Ninguno'], a:0, why:'La regla obliga a usar al menos dos compuestos secos distintos durante la carrera.' },
      { id:'n7', q:'¿Qué es el blistering?', ops:['Ampollas en la superficie del neumático por sobrecalentamiento','Un tipo de compuesto nuevo','Una penalización de boxes','El desgaste del freno'], a:0, why:'Son ampollas que aparecen cuando el neumático se sobrecalienta.' },
      { id:'n8', q:'¿Qué es un stint?', ops:['El tramo de vueltas entre dos paradas','El tiempo de una vuelta rápida','La penalización por exceso de velocidad','La temperatura ideal del neumático'], a:0, why:'Cada stint es el tramo de vueltas que se corre con un mismo juego de neumáticos.' },
      { id:'n9', q:'¿Qué marca es el proveedor único de neumáticos de la F1?', ops:['Pirelli','Michelin','Bridgestone','Goodyear'], a:0, why:'Pirelli es el proveedor exclusivo de la Fórmula 1 desde 2011.' },
      { id:'n10', q:'En la gama de Pirelli, ¿qué compuesto es el más duro, C1 o C5?', ops:['C1','C5','Son iguales','Depende del circuito'], a:0, why:'C1 es el más duro de la gama y C5 el más blando.' },
      { id:'n11', q:'¿Qué es el graining?', ops:['Pequeñas bolitas de goma que se forman en la superficie y hacen perder agarre','Un tipo de lluvia fina','El desgaste de los frenos','Un ajuste de suspensión'], a:0, why:'Son bolitas de goma que se pegan a la superficie y quitan agarre durante un rato.' },
      { id:'n12', q:'¿Qué compuestos secos se nominan para cada Gran Premio?', ops:['Tres consecutivos de la gama C1 a C5','Siempre los mismos','Solo los dos más blandos','Uno por equipo'], a:0, why:'Pirelli elige tres compuestos consecutivos de la gama para cada fin de semana.' }
    ],
    conceptos: [
      { id:'c1', q:'¿Qué es el aire sucio?', ops:['La turbulencia que deja el auto de adelante','El aire que entra al motor','La lluvia en el circuito','El aire del sistema de frenos'], a:0, why:'Es el aire turbulento que pierde carga aerodinámica al auto que sigue.' },
      { id:'c2', q:'¿Qué es el undercut?', ops:['Parar antes para ganar tiempo con neumáticos nuevos','Parar después de todos','Adelantar en la curva','Salir de pista'], a:0, why:'Entrar antes a boxes y aprovechar neumáticos nuevos para superar al rival en pista.' },
      { id:'c3', q:'¿Qué es el overcut?', ops:['Quedarse más en pista y parar después del rival','Parar en la primera vuelta','Usar dos juegos de neumáticos blandos','Girar en sentido contrario'], a:0, why:'Aprovecha que el rival pierde tiempo en boxes mientras uno sigue rodando.' },
      { id:'c4', q:'¿Qué sistema reemplazó al DRS en 2026?', ops:['Manual Override','Boost de frenos','Ala de carga','Control de tracción'], a:0, why:'El Manual Override usa energía eléctrica extra para atacar o defender cuando el piloto está cerca.' },
      { id:'c5', q:'¿Qué es el parque cerrado?', ops:['Los autos quedan bajo control y no se pueden modificar','Una zona de descanso del equipo','Una penalización de salida','El área de los periodistas'], a:0, why:'Entre sesiones los autos quedan bajo vigilancia y con cambios limitados.' },
      { id:'c6', q:'¿Qué significa pole position?', ops:['Largar primero en la parrilla','Ganar la carrera','Hacer la vuelta más rápida','Llegar segundo'], a:0, why:'Es la primera posición de la parrilla, la que se gana en la clasificación.' },
      { id:'c7', q:'¿Qué es el rebufo o slipstream?', ops:['Aprovechar el aire que deja el auto de adelante','Un tipo de freno','Un sistema de refrigeración','Un cambio de neumáticos'], a:0, why:'Reduce la resistencia y permite ir más rápido en recta.' },
      { id:'c8', q:'¿Qué es el gap o intervalo?', ops:['La diferencia de tiempo con el auto de adelante o el líder','La distancia entre boxes','La potencia del motor','El número de vueltas'], a:0, why:'Se mide en segundos y muestra cuánto está detrás cada piloto.' },
      { id:'c9', q:'¿En qué tanda de la clasificación se define la pole?', ops:['Q3','Q1','Q2','Vuelta de formación'], a:0, why:'Los diez mejores de Q3 pelean por la pole position.' },
      { id:'c10', q:'¿Qué es el VSC (Virtual Safety Car)?', ops:['Una velocidad de referencia por sector, sin auto físico en pista','Un auto que ingresa a la pista','La bandera roja','Una penalización de tiempo fija'], a:0, why:'Los pilotos deben respetar tiempos de referencia y no hay auto físico en pista.' },
      { id:'c11', q:'¿Qué es el Halo?', ops:['Estructura de titanio que protege la cabeza del piloto','Un alerón trasero','Un sistema de radio','Un tipo de neumático'], a:0, why:'Es una barra de protección sobre el cockpit que resiste impactos y escombros.' },
      { id:'c12', q:'¿Qué es el modo Harvest?', ops:['Recargar batería al frenar o levantar el pie','Aumentar la potencia al máximo','Cambiar de neumáticos','Un modo de lluvia'], a:0, why:'Recupera energía en la batería mientras el auto desacelera.' }
    ],
    records: [
      { id:'r1', q:'¿Quién tiene el récord de más pole positions en la historia de la F1?', ops:['Lewis Hamilton','Michael Schumacher','Ayrton Senna','Sebastian Vettel'], a:0, why:'Hamilton acumula 105 poles, por delante de Schumacher con 68.' },
      { id:'r2', q:'¿Quién tiene el récord de más victorias en Grandes Premios?', ops:['Michael Schumacher','Lewis Hamilton','Max Verstappen','Alain Prost'], a:1, why:'Hamilton suma 106 victorias, la marca más alta de la historia.' },
      { id:'r3', q:'¿Quién tiene el récord de más títulos mundiales de pilotos junto con Schumacher?', ops:['Fangio','Lewis Hamilton','Prost','Vettel'], a:1, why:'Hamilton y Schumacher tienen 7 títulos cada uno.' },
      { id:'r4', q:'¿Quién ganó más carreras con la misma escudería: Hamilton con Mercedes, o Schumacher con Ferrari?', ops:['Hamilton con Mercedes','Schumacher con Ferrari','Son iguales','Verstappen con Red Bull'], a:0, why:'Hamilton ganó 84 carreras con Mercedes, por delante de los 72 triunfos de Schumacher con Ferrari.' },
      { id:'r5', q:'¿Quién tiene el récord de más podios en la historia de la F1?', ops:['Michael Schumacher','Lewis Hamilton','Max Verstappen','Sebastian Vettel'], a:1, why:'Hamilton suma 209 podios, el número más alto de todos los tiempos.' },
      { id:'r6', q:'¿Quién tiene el récord de más puntos en una sola temporada?', ops:['Max Verstappen en 2023','Lewis Hamilton en 2020','Lando Norris en 2025','Michael Schumacher en 2004'], a:0, why:'Verstappen sumó 575 puntos en 2023, la marca de una temporada.' },
      { id:'r7', q:'¿Quién es el piloto más joven en ser campeón del mundo?', ops:['Max Verstappen','Kimi Antonelli','Sebastian Vettel','Lewis Hamilton'], a:1, why:'Antonelli fue campeón en 2026 con 20 años, 2 meses y 7 días.' },
      { id:'r8', q:'¿Quién tiene el récord de más victorias seguidas en una temporada?', ops:['Max Verstappen','Michael Schumacher','Lewis Hamilton','Sebastian Vettel'], a:0, why:'Verstappen ganó 10 carreras seguidas entre Miami e Italia de 2023.' },
      { id:'r9', q:'¿Qué escudería tiene más títulos de constructores?', ops:['Ferrari','McLaren','Williams','Mercedes'], a:0, why:'Ferrari tiene 16 títulos de constructores, el máximo de la historia.' },
      { id:'r10', q:'¿Quién es el piloto con más títulos mundiales de la historia junto con Hamilton y Schumacher?', ops:['Juan Manuel Fangio','Alain Prost','Sebastian Vettel','Max Verstappen'], a:0, why:'Fangio ganó 5 títulos, pero con Schumacher y Hamilton con 7 quedan por delante en el ranking.' },
      { id:'r11', q:'¿Quién tiene el récord de más vueltas rápidas?', ops:['Michael Schumacher','Lewis Hamilton','Kimi Räikkönen','Sebastian Vettel'], a:0, why:'Schumacher registró 77 vueltas rápidas en su carrera.' },
      { id:'r12', q:'¿Cuál es el récord de la parada en boxes más rápida?', ops:['1.80 segundos (McLaren, Qatar 2023)','2.50 segundos (Ferrari, Mónaco 2020)','1.95 segundos (Mercedes, Abu Dabi 2018)','2.10 segundos (Williams, Brasil 2016)'], a:0, why:'McLaren hizo una parada de 1.80 segundos en el GP de Qatar de 2023.' }
    ],
    carreras: [
      { id:'k1', q:'¿Quién ganó el primer campeonato mundial de pilotos en 1950?', ops:['Nino Farina','Juan Manuel Fangio','Alberto Ascari','Mike Hawthorn'], a:0, why:'Nino Farina fue el primer campeón del mundo, con Alfa Romeo.' },
      { id:'k2', q:'¿Quién ganó el primer Gran Premio que se corrió en el Autódromo de Interlagos con el nombre de Carlos Pace?', ops:['Un piloto brasileño','Un piloto británico','Un piloto alemán','Un piloto italiano'], a:0, why:'Las carreras en Interlagos tienen una fuerte tradición brasileña, por eso la respuesta es la más coherente con esa historia.' },
      { id:'k3', q:'¿Cuál es el circuito de Mónaco?', ops:['Circuito de Mónaco (Monte Carlo)','Circuito de Silverstone','Circuito de Spa-Francorchamps','Autódromo de Monza'], a:0, why:'El GP de Mónaco se corre por las calles de Montecarlo y es uno de los más angostos del calendario.' },
      { id:'k4', q:'¿En qué país se corre el GP de Italia en Monza?', ops:['Italia','Austria','España','Francia'], a:0, why:'El Autódromo de Monza está en Italia, cerca de Milán.' },
      { id:'k5', q:'¿Dónde se corre el GP de Gran Bretaña?', ops:['Silverstone','Brands Hatch','Donington Park','Spa-Francorchamps'], a:0, why:'El GP de Gran Bretaña se corre en el Circuito de Silverstone.' },
      { id:'k6', q:'¿Qué piloto ganó más veces el GP de Mónaco?', ops:['Ayrton Senna','Michael Schumacher','Graham Hill','Alain Prost'], a:0, why:'Senna ganó 6 veces el GP de Mónaco, el récord de la prueba.' },
      { id:'k7', q:'¿En qué circuito se disputa el GP de Azerbaiyán?', ops:['Bakú (calles de la ciudad)','Sochi','Yas Marina','Marina Bay'], a:0, why:'El GP de Azerbaiyán se corre en las calles de Bakú, la capital del país.' },
      { id:'k8', q:'¿Qué circuito es conocido como la "catedral de la velocidad"?', ops:['Autódromo de Monza','Circuito de Mónaco','Circuito de Suzuka','Red Bull Ring'], a:0, why:'Monza se conoce como la catedral de la velocidad por su recta y su alta velocidad media.' },
      { id:'k9', q:'¿Qué GP se corre en el circuito de Suzuka?', ops:['GP de Japón','GP de China','GP de Corea','GP de Malasia'], a:0, why:'Suzuka es el circuito del GP de Japón, famoso por su trazado en forma de 8.' },
      { id:'k10', q:'¿En qué país está el circuito de Spa-Francorchamps?', ops:['Bélgica','Países Bajos','Alemania','Luxemburgo'], a:0, why:'Spa-Francorchamps está en Bélgica, en la región de Valonia.' },
      { id:'k11', q:'¿Cuál es el GP más antiguo del calendario?', ops:['GP de Gran Bretaña','GP de Italia','GP de Mónaco','GP de Bélgica'], a:0, why:'El GP de Gran Bretaña se corre desde 1950, cuando empezó el campeonato mundial.' },
      { id:'k12', q:'¿Qué piloto fue el primero en ganar en el GP de Argentina con un auto de Ferrari?', ops:['Juan Manuel Fangio','Carlos Reutemann','José Froilán González','Ricardo Zonta'], a:2, why:'José Froilán González ganó en 1954 en el GP de Gran Premio de la Argentina.' }
    ]
  };

  const PRUEBA = { activo: false, cat: 'circuito', qs: [], i: 0, score: 0, sel: null, pista: false };

  function pruebaLeerVistas() {
    try { return JSON.parse(localStorage.getItem('fo-prueba-vistas') || '{}'); } catch (e) { return {}; }
  }
  function pruebaGuardarVistas(o) {
    try { localStorage.setItem('fo-prueba-vistas', JSON.stringify(o)); } catch (e) {}
  }
  function pruebaBarajar(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Elige N ítems sin repetir hasta agotar el banco de esa categoría
  function pruebaElegir(cat, items) {
    const vistas = pruebaLeerVistas();
    let usados = vistas[cat] || [];
    let pool = items.filter(x => !usados.includes(x.id));
    if (pool.length < PRUEBA_N) { usados = []; pool = items.slice(); }
    const pick = pruebaBarajar(pool).slice(0, PRUEBA_N);
    vistas[cat] = usados.concat(pick.map(x => x.id));
    pruebaGuardarVistas(vistas);
    return pick;
  }

  /* ---------- Circuitos vigentes (calendario 2026) ---------- 
  async function pruebaVigentes() {
    const vistos = new Set();
    const items = [];
    const faltan = [];
    getRaces().forEach(r => {
      const e = trackEntryFor(r);
      if (!e || vistos.has(e.id)) return;
      vistos.add(e.id);
      items.push({ id: e.id, race: r, entry: e });
      if (!a0_0x4ca195[e.id]) faltan.push(e.id);
    });
    if (faltan.length) { try { await a0_0x1f6c35(faltan); } catch (e) {} }
    return items.filter(it => a0_0x4ca195[it.entry.id]);
  }

  // Dibuja el trazado y ajusta el viewBox al contenido real (medido en el DOM)
  function pruebaSvgTrazado(entry, color, sw) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'prueba-trz');
    (a0_0x4ca195[entry.id] || []).forEach(d => {
      const p = document.createElementNS(ns, 'path');
      p.setAttribute('d', d);
      p.setAttribute('fill', 'none');
      p.setAttribute('stroke', color);
      p.setAttribute('stroke-width', sw);
      p.setAttribute('stroke-linecap', 'round');
      p.setAttribute('stroke-linejoin', 'round');
      svg.appendChild(p);
    });
    const tmp = document.createElement('div');
    tmp.style.cssText = 'position:absolute;visibility:hidden;width:0;height:0;overflow:hidden';
    tmp.appendChild(svg);
    document.body.appendChild(tmp);
    let bb = { x: 0, y: 0, width: 100, height: 100 };
    try { bb = svg.getBBox(); } catch (e) {}
    document.body.removeChild(tmp);
    const pad = Math.max(bb.width, bb.height) * 0.06;
    svg.setAttribute('viewBox', [bb.x - pad, bb.y - pad, bb.width + 2 * pad, bb.height + 2 * pad].map(v => v.toFixed(2)).join(' '));
    svg.setAttribute('xmlns', ns);
    return svg.outerHTML;
  }

  function pruebaPreguntaCircuito(item, pool) {
    const sw = 3;
    const otros = pruebaBarajar(pool.filter(x => x.race.name !== item.race.name)).slice(0, 3);
    const ops = pruebaBarajar([
      { t: item.race.name, ok: true },
      ...otros.map(x => ({ t: x.race.name, ok: false }))
    ]);
    return {
      texto: '¿De qué Gran Premio es este trazado?',
      visual: pruebaSvgTrazado(item.entry, '#8a8a9c', sw),
      revelado: pruebaSvgTrazado(item.entry, '#e10600', sw),
      pista: `${item.race.flag || ''} ${item.race.place || ''}`.trim(),
      ops,
      correcta: ops.findIndex(o => o.ok),
      why: ''
    };
  }

  function pruebaPreguntaTexto(p) {
    const ops = pruebaBarajar(p.ops.map((t, k) => ({ t, ok: k === p.a })));
    return {
      texto: p.q,
      visual: '',
      revelado: '',
      pista: '',
      ops,
      correcta: ops.findIndex(o => o.ok),
      why: p.why
    };
  }

  async function pruebaEmpezar() {
    const cont = document.getElementById('pruebaJuego');
    if (!cont) return;
    cont.innerHTML = '<div class="glass quiz"><p class="muted">Preparando preguntas…</p></div>';

    let qs = [];
    if (PRUEBA.cat === 'circuito') {
      const vig = await pruebaVigentes();
      if (vig.length < 4) {
        cont.innerHTML = '<div class="glass quiz"><p class="muted">Todavía no hay suficientes trazados vigentes cargados. Abrí Circuitos y volvé a intentar.</p></div>';
        return;
      }
      qs = pruebaElegir('circuito', vig).map(it => pruebaPreguntaCircuito(it, vig));
    } else {
      qs = pruebaElegir(PRUEBA.cat, PRUEBA_BANCO[PRUEBA.cat]).map(pruebaPreguntaTexto);
    }

    Object.assign(PRUEBA, { activo: true, qs, i: 0, score: 0, sel: null, pista: false, fin: false });
    pruebaRender();
  }

  function pruebaRenderLanding() {
    const chips = Object.keys(PRUEBA_CATS).map(k =>
      `<button class="chip ${PRUEBA.cat === k ? 'on' : ''}" data-prueba="cat" data-cat="${k}">${PRUEBA_CATS[k]}</button>`
    ).join('');
    return `
      <div class="chips">${chips}</div>
      <div class="glass panel" style="text-align:center">
        <p class="muted" style="margin-bottom:22px">${PRUEBA_DESC[PRUEBA.cat]}</p>
        <button class="btn" data-prueba="empezar">Ponte a prueba</button>
      </div>`;
  }

  function pruebaRenderFin() {
    const s = PRUEBA.score, t = PRUEBA.qs.length;
    const msg = s === t ? 'Pleno. Sos un experto.'
      : s >= Math.ceil(t * 0.6) ? 'Muy bien, sabés bastante del tema.'
      : 'Buen intento, la próxima seguro mejorás.';
    return `
      <div class="glass panel" style="text-align:center">
        <span class="eyebrow">Resultado · ${PRUEBA_CATS[PRUEBA.cat]}</span>
        <div class="n" style="margin:10px 0">${s}/${t}</div>
        <p class="muted" style="margin-bottom:22px">${msg}</p>
        <div class="cta" style="justify-content:center">
          <button class="btn" data-prueba="repetir">Jugar de nuevo</button>
          <button class="btn ghost" data-prueba="volver">Elegir otra categoría</button>
        </div>
      </div>`;
  }

  function pruebaRenderPregunta() {
    const q = PRUEBA.qs[PRUEBA.i];
    const ok = PRUEBA.sel !== null;
    const acerto = ok && PRUEBA.sel === q.correcta;
    const botones = q.ops.map((o, k) => {
      let clase = '';
      if (ok) {
        if (k === q.correcta) clase = 'ok';
        else if (k === PRUEBA.sel) clase = 'bad';
      }
      return `<button class="quiz-opt ${clase}" data-prueba="opt" data-k="${k}" ${ok ? 'disabled' : ''}>${esc(o.t)}</button>`;
    }).join('');

    const visual = q.visual
      ? `<div class="svg-box" style="max-width:420px;margin:0 auto">${ok ? q.revelado : q.visual}</div>` : '';
    const pistaBtn = (q.pista && !ok && !PRUEBA.pista)
      ? `<div style="text-align:center;margin:12px 0"><button class="btn ghost" data-prueba="pista">Pista</button></div>` : '';
    const pistaTxt = (q.pista && PRUEBA.pista && !ok)
      ? `<p class="muted" style="text-align:center;font-size:14px;margin-top:10px">Pista: ${esc(q.pista)}</p>` : '';
    const feedback = ok
      ? `<p class="info-text" style="text-align:center;margin-top:14px">${acerto ? '¡Correcto!' : 'Era: ' + esc(q.ops[q.correcta].t)}${q.why ? '<br>' + esc(q.why) : ''}</p>`
      : '';
    const siguiente = ok
      ? `<div style="text-align:center;margin-top:14px"><button class="btn" data-prueba="siguiente">${PRUEBA.i === PRUEBA.qs.length - 1 ? 'Ver resultado' : 'Siguiente'}</button></div>` : '';

    return `
      <div class="glass panel">
        <div class="quiz-head">
          <span class="eyebrow">${PRUEBA_CATS[PRUEBA.cat]}</span>
          <span class="quiz-count">${PRUEBA.i + 1} / ${PRUEBA.qs.length}</span>
        </div>
        <p class="quiz-q">${esc(q.texto)}</p>
        ${visual}
        ${pistaBtn}${pistaTxt}
        <div class="quiz-opts" style="margin-top:14px">${botones}</div>
        ${feedback}
        ${siguiente}
        <div style="text-align:center;margin-top:14px">
          <button class="btn-sm" data-prueba="volver">← Volver</button>
        </div>
      </div>`;
  }

  function pruebaRender() {
    const cont = document.getElementById('pruebaJuego');
    if (!cont) return;
    if (!PRUEBA.activo) { cont.innerHTML = pruebaRenderLanding(); return; }
    if (PRUEBA.fin) { cont.innerHTML = pruebaRenderFin(); return; }
    cont.innerHTML = pruebaRenderPregunta();
  }

  function pruebaMontar() {
    const v = document.getElementById('v-prueba');
    if (!v || v.dataset.montada) return;
    v.dataset.montada = '1';
    v.innerHTML = `
      <div class="sec-head">
        <div>
          <span class="eyebrow">Jugá y aprendé</span>
          <h2 class="display">Test de fans</h2>
        </div>
        <p>¿Qué tanto sabés sobre Fórmula 1?</p>
      </div>
      <div id="pruebaJuego"></div>`;
    pruebaRender();
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-prueba]');
    if (!b) return;
    const a = b.dataset.prueba;

    if (a === 'cat') { PRUEBA.cat = b.dataset.cat; PRUEBA.activo = false; pruebaRender(); return; }
    if (a === 'empezar' || a === 'repetir') { pruebaEmpezar(); return; }
    if (a === 'volver') { PRUEBA.activo = false; PRUEBA.fin = false; pruebaRender(); return; }
    if (a === 'pista') { PRUEBA.pista = true; pruebaRender(); return; }

    if (a === 'opt' && PRUEBA.activo && !PRUEBA.fin && PRUEBA.sel === null) {
      PRUEBA.sel = +b.dataset.k;
      const q = PRUEBA.qs[PRUEBA.i];
      if (PRUEBA.sel === q.correcta) PRUEBA.score++;
      pruebaRender();
      return;
    }

    if (a === 'siguiente') {
      if (PRUEBA.i === PRUEBA.qs.length - 1) PRUEBA.fin = true;
      else { PRUEBA.i++; PRUEBA.sel = null; PRUEBA.pista = false; }
      pruebaRender();
    }
  });

  window.addEventListener('load', () => {
    pruebaMontar();
    const btn = document.querySelector('.tab[data-view="prueba"]');
    if (btn) btn.addEventListener('click', () => pruebaMontar());
  });
*/
/* ==========================================================
   CUENTA Y FAVORITOS (Supabase)
   ========================================================== */
const SUPA_URL = 'https://eeqsgemzjlnxjeigkrfc.supabase.co';
const SUPA_KEY = 'sb_publishable_OE0yowPBMRKviouyOGkS3w_Xu4xrLtB';
const supa = window.supabase.createClient(SUPA_URL, SUPA_KEY);

const FAV_LS = 'fo-fav';

function favLocal() {
  try { return JSON.parse(localStorage.getItem(FAV_LS) || '{}'); } catch (e) { return {}; }
}
function favGuardarLocal(f) {
  try { localStorage.setItem(FAV_LS, JSON.stringify(f)); } catch (e) {}
}

// Guarda al instante en localStorage y sincroniza con la nube si hay sesión
async function favGuardar(cambios) {
  const f = { ...favLocal(), ...cambios, actualizado: Date.now() };
  favGuardarLocal(f);
  const { data: { user } } = await supa.auth.getUser();
  if (!user) return;
  const { error } = await supa.from('preferencias').upsert({
    user_id: user.id,
    piloto_fav: f.piloto_fav ?? null,
    circuito_fav: f.circuito_fav ?? null,
    podio: f.podio ?? [],
    actualizado: new Date().toISOString()
  });
  if (error) console.warn('[fOnefan] no se pudo sincronizar:', error.message);
}

async function favCargarNube() {
  const { data: { user } } = await supa.auth.getUser();
  if (!user) return;
  const { data, error } = await supa.from('preferencias')
    .select('*').eq('user_id', user.id).maybeSingle();
  if (error) { console.warn('[fOnefan] error al cargar favoritos:', error.message); return; }
  if (data) favGuardarLocal({
    piloto_fav: data.piloto_fav,
    circuito_fav: data.circuito_fav,
    podio: data.podio || [],
    actualizado: Date.now()
  });
}

async function loginEmail(email, password) {
  return supa.auth.signInWithPassword({ email, password });
}
async function registroEmail(email, password) {
  return supa.auth.signUp({ email, password });
}
async function loginGoogle() {
  return supa.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.href } });
}
async function logout() {
  await supa.auth.signOut();
}

supa.auth.onAuthStateChange(async (evento) => {
  if (evento === 'SIGNED_IN') await favCargarNube();
});

window.foSupa = supa;

  engancharContenedor('calGrid', () => { addTracksToCalendar(); marcarCarreraEnCurso(); });
  engancharContenedor('upList', () => { addTracksToUpcoming(); marcarCarreraEnCurso(); });
})();