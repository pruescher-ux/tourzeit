/* Tourzeit – Oberfläche. Alles passiert im Browser, es gibt keinen Server. */
(function () {
  'use strict';
  var T = window.Tourzeit, STORE = 'tourzeit.v1';
  var $ = function (id) { return document.getElementById(id); };

  var TEXT = {
    de: {
      h1: 'Wie lange dauert deine nächste Tour?',
      lead: 'Tourzeit rechnet mit deinen eigenen Strava-Aktivitäten: Distanz und Höhenmeter eingeben, Rad oder Sportart wählen, Zeit ablesen.',
      dropTitle: 'Strava-Export auswählen', dropText: 'ZIP-Datei oder activities.csv, auch per Drag-and-drop',
      private: 'Deine Datei bleibt auf deinem Gerät. Sie wird im Browser ausgewertet und nirgendwohin übertragen.',
      howTitle: 'So kommst du zu deinem Export',
      how1: 'Auf strava.com im Browser anmelden und die Einstellungen öffnen.',
      how2: 'Unter „Mein Konto“ den Download deiner Daten anfordern. Nur den Download, nicht die Kontolöschung.',
      how3: 'Auf die E-Mail mit dem Link warten. Das kann ein paar Stunden dauern. Die ZIP-Datei dann hier auswählen.',
      reading: 'Datei wird gelesen …',
      eNoCsv: 'In dieser ZIP-Datei gibt es keine activities.csv. Bitte den kompletten Strava-Export auswählen.',
      eZip: 'Diese ZIP-Datei lässt sich hier nicht öffnen. Entpacke sie und wähle die activities.csv daraus.',
      eFormat: 'Das ist kein Strava-Export. Gebraucht wird die ZIP-Datei von Strava oder die activities.csv daraus.',
      eEmpty: 'In der Datei sind keine Touren mit Distanz, Höhenmetern und Zeit, mit denen sich rechnen lässt.',
      eFew: 'Für eine Prognose braucht es mindestens {n} Touren mit demselben Rad oder derselben Sportart.',
      mapTitle: 'Spalten kurz prüfen', mapLead: 'Dein Export ist in einer anderen Sprache. Die Vorschläge stimmen meistens, die Beispielwerte helfen beim Prüfen.',
      mapCols: 'Welche Spalte enthält was?', mapTypes: 'Welche Aktivität gehört wozu?', mapGo: 'Übernehmen und rechnen', none: 'nicht verwenden', example: 'Beispiel: ',
      c_date: 'Datum', c_name: 'Name', c_type: 'Aktivitätsart', c_elapsed: 'Gesamtzeit in Sekunden', c_gear: 'Ausrüstung (Rad)', c_file: 'Dateiname', c_moving: 'Bewegungszeit in Sekunden', c_distance: 'Distanz in Metern', c_climb: 'Höhenmeter bergauf',
      planTitle: 'Deine geplante Tour', dist: 'Distanz', climb: 'Höhenmeter', hmUnit: 'hm',
      bike: 'Rad', sport: 'Andere Sportarten', noGear: 'Radfahrten ohne Rad-Angabe', onlyRide: 'Radfahren', hike: 'Wandern', ski: 'Skitour', run: 'Laufen', tours: 'Touren',
      few: 'Zu wenige Touren für eine Prognose: {list}.',
      gross: 'Gesamt (brutto)', pause: 'Pause', netRide: 'Fahrzeit (netto)', netFoot: 'Gehzeit (netto)', netRun: 'Laufzeit (netto)',
      range: 'Rechne mit {a} bis {b} brutto. In diesem Bereich lagen etwa acht von zehn vergleichbaren Touren.',
      rangeFar: 'Rechne mit {a} bis {b} brutto.',
      prompt: 'Gib Distanz und Höhenmeter ein.',
      wBeyond: 'Die Tour ist länger oder höher als alles, was du mit dieser Auswahl bisher gemacht hast. Die Zeit ist hochgerechnet und unsicherer.',
      wThin: 'Es gibt kaum vergleichbare Touren in deinen Daten. Die Zeit ist hochgerechnet und unsicherer.',
      footPause: 'Pausenanteil an der Gesamtzeit', footNote: 'Strava erkennt langsames Gehen oft als Pause. Darum wird hier die Gesamtzeit prognostiziert und dein Pausenanteil abgezogen.',
      simTitle: 'Ähnliche Touren von dir', thTour: 'Tour', thDate: 'Datum', thGross: 'Gesamt', thRide: 'Fahrzeit', thRun: 'Laufzeit',
      dataTitle: 'Deine Daten', used: '{a} von {b} Aktivitäten fließen in die Prognosen ein. Nicht verwendet:',
      s_other: 'andere Sportarten', s_short: 'zu kurz', s_climb: 'ohne Höhenmeter', s_manual: 'manuelle Einträge', s_speed: 'unmögliche Geschwindigkeit',
      keep: 'Auf diesem Gerät merken', keepNote: 'Dann ist beim nächsten Besuch alles da. Gespeichert wird nur in diesem Browser.', keepFail: 'Der Browser lässt das Speichern nicht zu.',
      reset: 'Daten entfernen, neue Datei wählen',
      methodTitle: 'So wird gerechnet',
      method1: 'Aus deinen Touren wird ermittelt, wie viel Zeit dich ein Kilometer und ein Höhenmeter kosten. Touren, die der geplanten ähneln oder noch nicht lange her sind, zählen mehr. Ausreißer zählen kaum.',
      method2: 'Für die Pausen beim Radfahren und Laufen zählt der mittlere Wert vergleichbarer Touren. Eine einzelne Fahrt mit acht Stunden Unterbrechung verändert ihn nicht.',
      method3: 'Beim Wandern und auf Skitour ist die Gesamtzeit die Grundlage, die Gehzeit ergibt sich aus deinem Pausenanteil. Diese Prognosen sind gröber als die fürs Rad. Alle Zeiten sind auf fünf Minuten gerundet, unter einer Stunde auf eine Minute.',
      footer: 'Tourzeit ist ein privates Projekt und gehört nicht zu Strava.'
    },
    en: {
      h1: 'How long will your next tour take?',
      lead: 'Tourzeit works from your own Strava activities: enter distance and elevation gain, pick a bike or sport, read off the time.',
      dropTitle: 'Choose your Strava export', dropText: 'ZIP file or activities.csv, or drop it here',
      private: 'Your file stays on your device. It is processed in the browser and never sent anywhere.',
      howTitle: 'How to get your export',
      how1: 'Log in to strava.com in a browser and open Settings.',
      how2: 'Under “My Account”, request a download of your data. Only the download, not the account deletion.',
      how3: 'Wait for the email with the link. It may take a few hours. Then choose the ZIP file here.',
      reading: 'Reading file…',
      eNoCsv: 'This ZIP file has no activities.csv in it. Choose the complete Strava export.',
      eZip: 'This ZIP file can’t be opened here. Unpack it and choose the activities.csv inside.',
      eFormat: 'This isn’t a Strava export. You need the ZIP file from Strava or the activities.csv inside it.',
      eEmpty: 'The file has no activities with distance, elevation gain and time to work from.',
      eFew: 'A forecast needs at least {n} activities with the same bike or in the same sport.',
      mapTitle: 'Check the columns', mapLead: 'Your export is in another language. The suggestions are usually right, and the sample values help you check.',
      mapCols: 'Which column holds what?', mapTypes: 'Which activity belongs where?', mapGo: 'Apply and calculate', none: 'don’t use', example: 'Example: ',
      c_date: 'Date', c_name: 'Name', c_type: 'Activity type', c_elapsed: 'Elapsed time in seconds', c_gear: 'Gear (bike)', c_file: 'File name', c_moving: 'Moving time in seconds', c_distance: 'Distance in metres', c_climb: 'Elevation gain in metres',
      planTitle: 'Your planned tour', dist: 'Distance', climb: 'Elevation gain', hmUnit: 'm',
      bike: 'Bike', sport: 'Other sports', noGear: 'Rides with no bike set', onlyRide: 'Cycling', hike: 'Hiking', ski: 'Ski touring', run: 'Running', tours: 'activities',
      few: 'Too few activities for a forecast: {list}.',
      gross: 'Total (gross)', pause: 'Breaks', netRide: 'Riding (net)', netFoot: 'Walking (net)', netRun: 'Running (net)',
      range: 'Allow {a} to {b} in total. About eight in ten comparable activities fell in this range.',
      rangeFar: 'Allow {a} to {b} in total.',
      prompt: 'Enter distance and elevation gain.',
      wBeyond: 'This is longer or higher than anything you’ve done with this selection. The time is extrapolated and less certain.',
      wThin: 'Your data has hardly any comparable activities. The time is extrapolated and less certain.',
      footPause: 'Breaks as a share of total time', footNote: 'Strava often counts slow walking as a break. So the total time is forecast here, and your share of breaks is taken off.',
      simTitle: 'Similar tours of yours', thTour: 'Tour', thDate: 'Date', thGross: 'Total', thRide: 'Riding', thRun: 'Running',
      dataTitle: 'Your data', used: '{a} of {b} activities are used for forecasts. Not used:',
      s_other: 'other sports', s_short: 'too short', s_climb: 'no elevation gain', s_manual: 'manual entries', s_speed: 'impossible speed',
      keep: 'Remember on this device', keepNote: 'Everything will be here on your next visit. It is stored in this browser only.', keepFail: 'The browser doesn’t allow saving.',
      reset: 'Remove data, choose a new file',
      methodTitle: 'How it’s calculated',
      method1: 'Your activities show how much time a kilometre and a metre of climbing cost you. Activities that resemble the planned one, or are recent, count for more. Outliers hardly count.',
      method2: 'Breaks for cycling and running use the middle value of comparable activities. A single ride with an eight-hour stop doesn’t change it.',
      method3: 'For hiking and ski touring, total time is the basis, and walking time follows from your share of breaks. These forecasts are rougher than those for cycling. All times are rounded to five minutes, or to one minute below an hour.',
      footer: 'Tourzeit is a private project and is not affiliated with Strava.'
    }
  };

  var lang = 'de', data = null, pick = null, pending = null, footPause = 15, statusKey = null;
  function t(k, v) {
    return TEXT[lang][k].replace(/\{(\w+)\}/g, function (_, n) { return v[n]; });
  }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function fmt(n, d) { return n.toLocaleString(lang === 'de' ? 'de-AT' : 'en-GB', { maximumFractionDigits: d || 0, minimumFractionDigits: d || 0 }); }
  function toMin(h) { var m = h * 60; return m < 60 ? Math.round(m) : Math.round(m / 5) * 5; }
  function clock(min) { return Math.floor(min / 60) + ':' + String(min % 60).padStart(2, '0'); }
  function exact(h) { return clock(Math.round(h * 60)); }

  /* ---------- Speicher (nur auf Wunsch, nur in diesem Browser) ---------- */
  function read() { try { return JSON.parse(localStorage.getItem(STORE)); } catch (e) { return null; } }
  function write() {
    try { localStorage.setItem(STORE, JSON.stringify({ data: data, pick: pick, footPause: footPause, km: $('km').value, hm: $('hm').value })); return true; }
    catch (e) { return false; }
  }
  function forget() { try { localStorage.removeItem(STORE); } catch (e) { /* nichts gespeichert */ } }

  /* ---------- Datei lesen ---------- */
  function fail(key) { var e = new Error(key); e.key = key; return e; }

  // Liest nur activities.csv aus der ZIP-Datei; der Rest des oft sehr großen Exports bleibt unberührt.
  async function csvFromZip(file) {
    var tailSize = Math.min(file.size, 65557), tail = new DataView(await file.slice(file.size - tailSize).arrayBuffer()), end = -1;
    for (var i = tail.byteLength - 22; i >= 0; i--) if (tail.getUint32(i, true) === 0x06054b50) { end = i; break; }
    if (end < 0) throw fail('eZip');
    var size = tail.getUint32(end + 12, true), start = tail.getUint32(end + 16, true);
    if (start === 0xffffffff || size === 0xffffffff) throw fail('eZip');
    var buf = await file.slice(start, start + size).arrayBuffer(), dir = new DataView(buf), dec = new TextDecoder(), p = 0;
    while (p + 46 <= dir.byteLength && dir.getUint32(p, true) === 0x02014b50) {
      var method = dir.getUint16(p + 10, true), packed = dir.getUint32(p + 20, true);
      var nameLen = dir.getUint16(p + 28, true), extra = dir.getUint16(p + 30, true), comment = dir.getUint16(p + 32, true), at = dir.getUint32(p + 42, true);
      var name = dec.decode(new Uint8Array(buf, p + 46, nameLen));
      if (/(^|\/)activities\.csv$/i.test(name) && !/__MACOSX/.test(name)) {
        var head = new DataView(await file.slice(at, at + 30).arrayBuffer());
        var from = at + 30 + head.getUint16(26, true) + head.getUint16(28, true), body = file.slice(from, from + packed);
        if (method === 0) return body.text();
        if (method !== 8 || typeof DecompressionStream === 'undefined') throw fail('eZip');
        return new Response(body.stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
      }
      p += 46 + nameLen + extra + comment;
    }
    throw fail('eNoCsv');
  }

  function status(key, isErr, vars) {
    statusKey = key ? [key, isErr, vars] : null;
    $('status').textContent = key ? t(key, vars || {}) : '';
    $('status').className = 'status' + (isErr ? ' err' : '');
  }

  async function load(file) {
    if (!file) return;
    status('reading');
    try {
      var sig = new Uint8Array(await file.slice(0, 2).arrayBuffer());
      var text = sig[0] === 0x50 && sig[1] === 0x4b ? await csvFromZip(file) : await file.text();
      var rows = T.parseCsv(text);
      if (rows.length < 2 || rows[0].length < 10) throw fail('eFormat');
      var cols = T.detectColumns(rows[0]);
      if (cols.known) finish(rows, cols.map, null);
      else { pending = { rows: rows, map: cols.map, types: {} }; status(null); renderMapping(); show('mapping'); }
    } catch (e) { status(e.key || 'eFormat', true); }
    $('file').value = '';
  }

  function finish(rows, map, types) {
    var built = T.build(rows, map, types);
    if (!built.tours.length) { show('start'); return status('eEmpty', true); }
    var ok = T.choices(built.tours).filter(function (c) { return c.ok; });
    if (!ok.length) { show('start'); return status('eFew', true, { n: T.MIN_TOURS }); }
    data = built; pending = null; status(null);
    choose(ok[0].id, true);
    $('keep').checked = false;
    render(); show('planner'); window.scrollTo(0, 0);
  }

  function show(id) { ['start', 'mapping', 'planner'].forEach(function (s) { $(s).hidden = s !== id; }); }

  /* ---------- Zuordnung bei anderer Sprache ---------- */
  function option(sel, value, text, on) { var o = el('option', '', text); o.value = value; o.selected = on; sel.appendChild(o); }
  function mapRow(box, label, id, sample) {
    var row = el('div', 'maprow'), l = el('label', '', label), s = el('select');
    s.id = id; l.htmlFor = id; row.append(l, s); box.appendChild(row);
    if (sample) row.appendChild(sample);
    return s;
  }
  function renderMapping() {
    if (!pending) return;
    var rows = pending.rows, cols = $('mapCols'), types = $('mapTypes');
    cols.textContent = ''; types.textContent = '';
    Object.keys(T.COLUMNS).forEach(function (k) {
      var hint = el('small'), s = mapRow(cols, t('c_' + k), 'col-' + k, hint);
      if (T.REQUIRED.indexOf(k) < 0) option(s, '', t('none'), pending.map[k] == null);
      rows[0].forEach(function (h, i) { option(s, i, (i + 1) + ': ' + h, pending.map[k] === i); });
      function sample() {
        var i = s.value === '' ? -1 : +s.value, r = rows.slice(1).find(function (x) { return x[i]; });
        hint.textContent = r ? t('example') + String(r[i]).slice(0, 60) : '';
      }
      s.onchange = function () { pending.map[k] = s.value === '' ? null : +s.value; sample(); if (k === 'type') { pending.types = {}; renderTypes(); } };
      sample();
    });
    function renderTypes() {
      types.textContent = '';
      var count = {};
      rows.slice(1).forEach(function (r) { var v = r[pending.map.type]; if (v) count[v] = (count[v] || 0) + 1; });
      Object.keys(count).sort(function (a, b) { return count[b] - count[a]; }).slice(0, 25).forEach(function (v, i) {
        var s = mapRow(types, v + ' (' + count[v] + ')', 'type-' + i);
        if (pending.types[v] === undefined) pending.types[v] = T.classify(v);
        option(s, '', t('none'), !pending.types[v]);
        [['ride', 'onlyRide'], ['hike', 'hike'], ['ski', 'ski'], ['run', 'run']].forEach(function (o) { option(s, o[0], t(o[1]), pending.types[v] === o[0]); });
        s.onchange = function () { pending.types[v] = s.value || null; };
      });
    }
    renderTypes();
  }

  /* ---------- Planer ---------- */
  function nameOf(c) {
    if (c.sport !== 'ride') return t(c.sport);
    if (c.gear) return c.gear;
    return data.tours.some(function (a) { return a.gear; }) ? t('noGear') : t('onlyRide');
  }
  function median(a) { a = a.slice().sort(function (x, y) { return x - y; }); return a[Math.floor(a.length / 2)]; }

  function choose(id, prefill) {
    pick = id;
    if (prefill) {
      var d = T.select(data.tours, id);
      $('km').value = Math.round(median(d.map(function (a) { return a.km; })));
      $('hm').value = Math.round(median(d.map(function (a) { return a.hm; })) / 10) * 10;
    }
  }

  function sportOf(id) { return id.split(':')[0]; }

  function renderPicks() {
    var box = $('picks'), all = T.choices(data.tours); box.textContent = '';
    [['bike', function (c) { return c.sport === 'ride'; }], ['sport', function (c) { return c.sport !== 'ride'; }]].forEach(function (g) {
      var list = all.filter(function (c) { return c.ok && g[1](c); });
      if (!list.length) return;
      var fs = el('fieldset'); fs.appendChild(el('legend', '', t(g[0])));
      list.forEach(function (c) {
        var l = el('label', 'pick'), i = el('input'); i.type = 'radio'; i.name = 'pick'; i.checked = c.id === pick;
        i.onchange = function () { choose(c.id, sportOf(pick) !== c.sport); renderResult(); };
        l.append(i, el('span', '', nameOf(c)), el('span', 'cnt', fmt(c.n) + ' ' + t('tours'))); fs.appendChild(l);
      });
      box.appendChild(fs);
    });
    var few = all.filter(function (c) { return !c.ok; }).map(function (c) { return nameOf(c) + ' (' + c.n + ')'; });
    $('few').textContent = few.length ? t('few', { list: few.join(', ') }) : '';
  }

  function renderResult() {
    var d = T.select(data.tours, pick), sport = d[0].sport, foot = sport === 'hike' || sport === 'ski';
    var km = T.num($('km').value), hm = parseGain($('hm').value);
    var p = km > 0 && hm >= 0 ? T.predict(d, km, hm, { footPause: footPause / 100 }) : null;
    var netKey = foot ? 'netFoot' : sport === 'run' ? 'netRun' : 'netRide';
    $('lblGross').textContent = t('gross'); $('lblNet').textContent = t(netKey);
    $('footBox').hidden = !foot; $('footPause').value = footPause; $('footOut').textContent = footPause + ' %';
    document.querySelector('.similar').hidden = !p;
    if (!p) {
      ['gross', 'net', 'pause'].forEach(function (k) { $(k).textContent = '–'; });
      $('range').textContent = t('prompt'); $('warn').hidden = true;
    } else {
      var g = toMin(p.gross), n = Math.min(g, toMin(p.net));
      $('gross').textContent = clock(g) + ' h'; $('net').textContent = clock(n) + ' h'; $('pause').textContent = clock(g - n) + ' h';
      var w = p.beyond ? 'wBeyond' : p.support < 3 ? 'wThin' : null;
      $('range').textContent = t(w ? 'rangeFar' : 'range', { a: clock(toMin(p.low)) + ' h', b: clock(toMin(p.high)) + ' h' });
      $('warn').hidden = !w; $('warn').textContent = w ? t(w) : '';
      $('thNet').textContent = foot ? '' : t(sport === 'run' ? 'thRun' : 'thRide'); $('thNet').hidden = foot;
      var body = $('simBody'); body.textContent = '';
      p.similar.forEach(function (s) {
        var a = s.tour, tr = el('tr');
        tr.append(el('td', '', a.name), el('td', '', isNaN(a.t) || a.t == null ? '' : new Date(a.t).toLocaleDateString(lang === 'de' ? 'de-AT' : 'en-GB', { timeZone: 'UTC' })),
          el('td', 'r', fmt(a.km, 1)), el('td', 'r', fmt(a.hm)));
        if (!foot) tr.append(el('td', 'r', exact(a.moving)));
        tr.append(el('td', 'r', exact(a.elapsed))); body.appendChild(tr);
      });
    }
    if ($('keep').checked) write();
  }
  // Höhenmeter: "1.200" und "1,200" sind Tausendertrennung, keine Dezimalzahl
  function parseGain(s) { return T.num(String(s).replace(/[.,\s](?=\d{3}\b)/g, '')); }

  function renderData() {
    $('used').textContent = t('used', { a: fmt(data.tours.length), b: fmt(data.total) });
    var ul = $('skipped'); ul.textContent = '';
    ['other', 'short', 'climb', 'manual', 'speed'].forEach(function (k) {
      if (data.skipped[k]) ul.appendChild(el('li', '', fmt(data.skipped[k]) + ' ' + t('s_' + k)));
    });
  }
  function render() { renderPicks(); renderData(); renderResult(); }

  function setLang(l) {
    lang = l; document.documentElement.lang = l;
    try { localStorage.setItem('tourzeit.lang', l); } catch (e) { /* ohne Speicher */ }
    document.querySelectorAll('[data-t]').forEach(function (e) { e.textContent = t(e.dataset.t); });
    document.querySelectorAll('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === l); });
    if (statusKey) status.apply(null, statusKey);
    if (pending) renderMapping();
    if (data) render();
  }

  /* ---------- Ereignisse ---------- */
  document.querySelectorAll('[data-lang]').forEach(function (b) { b.onclick = function () { setLang(b.dataset.lang); }; });
  $('file').onchange = function () { load(this.files[0]); };
  ['dragenter', 'dragover'].forEach(function (n) { document.addEventListener(n, function (e) { e.preventDefault(); $('drop').classList.add('over'); }); });
  document.addEventListener('dragleave', function (e) { if (!e.relatedTarget) $('drop').classList.remove('over'); });
  document.addEventListener('drop', function (e) { e.preventDefault(); $('drop').classList.remove('over'); if (!$('start').hidden) load(e.dataTransfer.files[0]); });
  $('form').onsubmit = function (e) { e.preventDefault(); };
  $('km').oninput = $('hm').oninput = function () { renderResult(); };
  $('footPause').oninput = function () { footPause = +this.value; renderResult(); };
  $('mapGo').onclick = function () { finish(pending.rows, pending.map, pending.types); };
  $('keep').onchange = function () { if (!this.checked) forget(); else if (!write()) { this.checked = false; $('used').textContent = t('keepFail'); } };
  $('reset').onclick = function () { forget(); data = null; pick = null; $('keep').checked = false; show('start'); window.scrollTo(0, 0); };

  var first = null;
  try { first = localStorage.getItem('tourzeit.lang'); } catch (e) { /* ohne Speicher */ }
  setLang(first === 'en' || first === 'de' ? first : /^de/i.test(navigator.language) ? 'de' : 'en');
  var saved = read();
  if (saved && saved.data && saved.data.tours && saved.data.tours.length && T.select(saved.data.tours, saved.pick).length) {
    data = saved.data; pick = saved.pick; footPause = saved.footPause; $('km').value = saved.km; $('hm').value = saved.hm;
    $('keep').checked = true; render(); show('planner');
  }
})();
