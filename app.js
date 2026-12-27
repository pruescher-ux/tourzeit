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
      tempo: 'Tempo', tFast: 'Zügig', tUsual: 'Wie üblich', tEasy: 'Locker',
      tempoNote: { fast: 'Dein schnellstes Drittel vergleichbarer Touren.', usual: 'Alle vergleichbaren Touren.', easy: 'Dein langsamstes Drittel vergleichbarer Touren.' },
      breaks: 'Pausen', bOpen: 'Noch offen', bShort: 'Kurz', bUsual: 'Üblich', bLong: 'Lang', bOwn: 'Eigene', bOwnLabel: 'Pause in Minuten', min: 'min',
      breaksOpen: 'Plane die Pause ein, dann wird die Spanne deutlich enger.', breaksSet: 'Eingeplant: {p}. Die Spanne zeigt nur noch dein Tempo.',
      startAt: 'Start', arrive: 'Ankunft gegen {t}, am ehesten {a} bis {b}.', nextDay: ' (+{n} Tag)',
      sureTitle: 'So genau lässt es sich sagen', halfLbl: 'Jede zweite Tour', mostLbl: 'Acht von zehn Touren', midLbl: 'Prognose',
      cloudNote: 'Jeder Punkt ist eine deiner Touren, umgerechnet auf {km} km und {hm} hm.', cloudOne: '{name}, {date}: {km} km, {hm} hm. Umgerechnet {t}.', to: 'bis',
      splitTitle: 'Woraus sich die Zeit ergibt', spDist: 'Strecke', spClimb: 'Zuschlag für den Anstieg', spPause: 'Pausen', spMove: 'Bewegung',
      factTitle: 'Deine Werte für diese Tour', fNet: 'Ø in Bewegung', fGross: 'Ø mit Pausen', f10: '10 km mehr kosten', f100: '100 hm mehr kosten', fUp: 'Höhenmeter pro Stunde',
      hitTitle: 'Treffsicherheit', hitRide: 'Bei deinen letzten {n} Touren mit dieser Auswahl lag die Prognose im Mittel {a} % neben der Fahrzeit und {b} % neben der Gesamtzeit. Mit bekannter Pause wären es {c} % gewesen.',
      hitRun: 'Bei deinen letzten {n} Läufen lag die Prognose im Mittel {a} % neben der Laufzeit und {b} % neben der Gesamtzeit.',
      hitFoot: 'Bei deinen letzten {n} Touren mit dieser Auswahl lag die Prognose im Mittel {b} % neben der Gesamtzeit.',
      with: 'Unterwegs mit', thScaled: 'Umgerechnet',
      prompt: 'Gib Distanz und Höhenmeter ein.',
      wBeyond: 'Die Tour ist länger oder höher als alles, was du mit dieser Auswahl bisher gemacht hast. Die Zeit ist hochgerechnet und unsicherer.',
      wThin: 'Es gibt kaum vergleichbare Touren in deinen Daten. Die Zeit ist hochgerechnet und unsicherer.',
      footPause: 'Pausenanteil an der Gesamtzeit', footNote: 'Strava erkennt langsames Gehen oft als Pause. Darum wird hier die Gesamtzeit prognostiziert und dein Pausenanteil abgezogen.',
      simTitle: 'Ähnliche Touren von dir', thTour: 'Tour', thDate: 'Datum', thGross: 'Gesamt', thRide: 'Fahrzeit', thRun: 'Laufzeit',
      dataTitle: 'Deine Daten', used: '{a} von {b} Aktivitäten fließen in die Prognosen ein. Nicht verwendet werden:',
      s_other: 'andere Sportarten', s_short: 'zu kurz', s_climb: 'ohne Höhenmeter', s_manual: 'manuelle Einträge', s_speed: 'unmögliche Geschwindigkeit',
      keep: 'Auf diesem Gerät merken', keepNote: 'Dann ist beim nächsten Besuch alles da. Gespeichert wird nur in diesem Browser.', keepFail: 'Der Browser lässt das Speichern nicht zu.',
      reset: 'Daten entfernen, neue Datei wählen',
      methodTitle: 'So wird gerechnet',
      method1: 'Aus deinen Touren wird ermittelt, wie viel Zeit dich ein Kilometer und ein Höhenmeter kosten. Touren, die der geplanten ähneln oder noch nicht lange her sind, zählen mehr. Ausreißer zählen kaum. Wetter und Jahreszeit bleiben außen vor.',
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
      tempo: 'Pace', tFast: 'Brisk', tUsual: 'As usual', tEasy: 'Easy',
      tempoNote: { fast: 'Your fastest third of comparable activities.', usual: 'All comparable activities.', easy: 'Your slowest third of comparable activities.' },
      breaks: 'Breaks', bOpen: 'Not decided', bShort: 'Short', bUsual: 'Usual', bLong: 'Long', bOwn: 'Custom', bOwnLabel: 'Breaks in minutes', min: 'min',
      breaksOpen: 'Plan your breaks and the range gets much narrower.', breaksSet: 'Planned: {p}. The range now only reflects your pace.',
      startAt: 'Start', arrive: 'Arrival around {t}, most likely {a} to {b}.', nextDay: ' (+{n} day)',
      sureTitle: 'How precise is this?', halfLbl: 'Every second activity', mostLbl: 'Eight in ten activities', midLbl: 'Forecast',
      cloudNote: 'Each dot is one of your activities, converted to {km} km and {hm} m.', cloudOne: '{name}, {date}: {km} km, {hm} m. Converted: {t}.', to: 'to',
      splitTitle: 'Where the time goes', spDist: 'Distance', spClimb: 'Extra for climbing', spPause: 'Breaks', spMove: 'Moving',
      factTitle: 'Your figures for this tour', fNet: 'Average moving', fGross: 'Average with breaks', f10: '10 km more cost', f100: '100 m more climbing cost', fUp: 'Climbing per hour',
      hitTitle: 'Track record', hitRide: 'For your last {n} activities with this selection, the forecast was off by {a}% on riding time and {b}% on total time (median). With breaks known it would have been {c}%.',
      hitRun: 'For your last {n} runs, the forecast was off by {a}% on running time and {b}% on total time (median).',
      hitFoot: 'For your last {n} activities with this selection, the forecast was off by {b}% on total time (median).',
      with: 'Going with', thScaled: 'Converted',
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
      method1: 'Your activities show how much time a kilometre and a metre of climbing cost you. Activities that resemble the planned one, or are recent, count for more. Outliers hardly count. Weather and season are not considered.',
      method2: 'Breaks for cycling and running use the middle value of comparable activities. A single ride with an eight-hour stop doesn’t change it.',
      method3: 'For hiking and ski touring, total time is the basis, and walking time follows from your share of breaks. These forecasts are rougher than those for cycling. All times are rounded to five minutes, or to one minute below an hour.',
      footer: 'Tourzeit is a private project and is not affiliated with Strava.'
    }
  };

  var lang = 'de', data = null, pick = null, pending = null, footPause = 15, statusKey = null;
  var tempo = 'usual', brk = 'open', ownMin = 30, hits = {}, cloud = [];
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
    try { localStorage.setItem(STORE, JSON.stringify({ data: data, pick: pick, footPause: footPause, tempo: tempo, brk: brk, ownMin: ownMin, start: $('startAt').value, km: $('km').value, hm: $('hm').value })); return true; }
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
    data = built; hits = {}; pending = null; status(null);
    choose(ok[0].id, true);
    $('keep').checked = false;
    show('planner'); render(); window.scrollTo(0, 0);
  }

  function show(id) { document.body.dataset.view = id; ['start', 'mapping', 'planner'].forEach(function (s) { $(s).hidden = s !== id; }); }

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
    var sel = $('pick'), all = T.choices(data.tours); sel.textContent = '';
    [['bike', function (c) { return c.sport === 'ride'; }], ['sport', function (c) { return c.sport !== 'ride'; }]].forEach(function (g) {
      var list = all.filter(function (c) { return c.ok && g[1](c); });
      if (!list.length) return;
      var og = el('optgroup'); og.label = t(g[0]);
      list.forEach(function (c) { option(og, c.id, nameOf(c) + ' (' + fmt(c.n) + ' ' + t('tours') + ')', c.id === pick); });
      sel.appendChild(og);
    });
    var few = all.filter(function (c) { return !c.ok; }).map(function (c) { return nameOf(c) + ' (' + c.n + ')'; });
    $('few').textContent = few.length ? t('few', { list: few.join(', ') }) : '';
  }

  // Auswahl als Knopfleiste; items: [Wert, Beschriftung, Zusatz]
  function segment(box, name, items, value, onpick) {
    var had = box.contains(document.activeElement);
    box.textContent = '';
    items.forEach(function (it) {
      var l = el('label', 'seg'), i = el('input'); i.type = 'radio'; i.name = name; i.value = it[0]; i.checked = it[0] === value;
      i.onchange = function () { onpick(it[0]); };
      l.append(i, el('span', 'seg-in')); l.lastChild.append(el('span', '', it[1])); if (it[2]) l.lastChild.append(el('small', '', it[2]));
      box.appendChild(l); if (had && i.checked) i.focus();
    });
  }
  function five(h) { return Math.max(0, Math.round(h * 12) * 5); } // Stunden auf 5 Minuten gerundet
  function span(m) { return m < 60 ? m + ' ' + t('min') : clock(m) + ' h'; }

  function breakMinutes(p) {
    return brk === 'open' ? null : brk === 'own' ? ownMin : five(p.breaks[brk]);
  }

  function renderResult() {
    var d = T.select(data.tours, pick), sport = d[0].sport, foot = sport === 'hike' || sport === 'ski';
    var km = T.num($('km').value), hm = parseGain($('hm').value), ready = km > 0 && hm >= 0;
    var opt = { footPause: footPause / 100, tempo: tempo }, p = ready ? T.predict(d, km, hm, opt) : null, brkMin = null;
    if (p && !foot && brk !== 'open') { brkMin = breakMinutes(p); opt.pauseHours = brkMin / 60; p = T.predict(d, km, hm, opt); }
    if (ready) ridge(km, hm, foot);

    $('lblGross').textContent = t('gross'); $('lblNet').textContent = t(foot ? 'netFoot' : sport === 'run' ? 'netRun' : 'netRide');
    $('footBox').hidden = !foot; $('brkBox').hidden = foot; $('footPause').value = footPause; $('footOut').textContent = footPause + ' %';
    segment($('tempoSeg'), 'tempo', [['fast', t('tFast')], ['usual', t('tUsual')], ['easy', t('tEasy')]], tempo, function (v) { tempo = v; renderResult(); });
    $('tempoNote').textContent = TEXT[lang].tempoNote[tempo];
    if (p && !foot) {
      var list = [['open', t('bOpen')], ['short', t('bShort'), span(five(p.breaks.short))], ['usual', t('bUsual'), span(five(p.breaks.usual))], ['long', t('bLong'), span(five(p.breaks.long))], ['own', t('bOwn')]];
      segment($('brkSeg'), 'brk', list, brk, function (v) { brk = v; renderResult(); if (v === 'own') $('ownMin').focus(); });
      $('brkNote').textContent = brk === 'open' ? t('breaksOpen') : t('breaksSet', { p: span(brkMin) });
    }
    $('ownBox').hidden = foot || brk !== 'own';
    ['details', 'similar'].forEach(function (id) { $(id).hidden = !p; });

    if (!p) {
      ['gross', 'net', 'pause'].forEach(function (k) { $(k).textContent = '–'; });
      $('arrive').textContent = t('prompt'); $('warn').hidden = true;
    } else {
      var g = toMin(p.gross), n = brkMin == null ? Math.min(g, toMin(p.net)) : Math.max(0, g - brkMin);
      $('gross').textContent = clock(g) + ' h'; $('net').textContent = clock(n) + ' h'; $('pause').textContent = clock(g - n) + ' h';
      var w = p.beyond ? 'wBeyond' : p.support < 3 ? 'wThin' : null;
      $('warn').hidden = !w; $('warn').textContent = w ? t(w) : '';
      renderArrival(p, g); renderChart(p, g, km, hm); renderSplit(p, g, n, foot); renderFacts(p, g, n, km, hm, foot); renderHits(d, sport, foot); renderSimilar(p, foot, sport);
    }
    if ($('keep').checked) write();
  }

  function renderArrival(p, g) {
    var m = /^(\d\d):(\d\d)$/.exec($('startAt').value);
    if (!m) { $('arrive').textContent = ''; return; }
    var s = +m[1] * 60 + +m[2];
    function at(min) { var x = s + min, day = Math.floor(x / 1440); return String(Math.floor(x % 1440 / 60)).padStart(2, '0') + ':' + String(x % 60).padStart(2, '0') + (day ? t('nextDay', { n: day }) : ''); }
    $('arrive').textContent = t('arrive', { t: at(g), a: at(toMin(p.half[0])), b: at(toMin(p.half[1])) });
  }

  /* Spanne auf einer Zeitachse: Balken für 50 und 80 Prozent, Punkte für die umgerechneten Touren */
  function renderChart(p, g, km, hm) {
    var lo = toMin(p.most[0]), hi = toMin(p.most[1]), a = toMin(p.half[0]), b = toMin(p.half[1]);
    $('halfTxt').textContent = clock(a) + ' ' + t('to') + ' ' + clock(b) + ' h';
    $('mostTxt').textContent = clock(lo) + ' ' + t('to') + ' ' + clock(hi) + ' h';
    $('midTxt').textContent = clock(g) + ' h';
    var pad = Math.max((hi - lo) * 0.18, 4), from = lo - pad, to = hi + pad, len = to - from;
    var step = [5, 10, 15, 30, 60, 120, 240, 480].find(function (s) { return len / s <= 6; }) || 960;
    function x(min) { return (min - from) / len * 100; }
    function place(e, l, r) { e.style.left = x(l) + '%'; if (r != null) e.style.width = x(r) - x(l) + '%'; }
    place($('bandMost'), lo, hi); place($('bandHalf'), a, b); place($('mid'), g);
    var ax = $('axis'); ax.textContent = '';
    for (var k = Math.ceil(from / step) * step; k <= to; k += step) if (x(k) > 2 && x(k) < 98) { var tick = el('span', 'tick', clock(k)); place(tick, k); ax.appendChild(tick); }
    var dots = $('dots'); dots.textContent = ''; cloud = [];
    // Punkte stapeln, damit sich nichts überdeckt
    var width = dots.clientWidth || 600, rowEnd = [];
    p.cloud.filter(function (o) { var m = o.scaled * 60; return o.used && m >= from && m <= to; }).sort(function (u, v) { return u.scaled - v.scaled; }).forEach(function (o) {
      var px = x(o.scaled * 60) / 100 * width, row = 0;
      while (rowEnd[row] != null && px - rowEnd[row] < 11) row++;
      rowEnd[row] = px;
      var e = el('i', 'dot'); e.style.left = px + 'px'; e.style.bottom = row * 11 + 'px'; dots.appendChild(e); cloud.push({ px: px, py: row * 11, o: o, e: e });
    });
    dots.style.height = Math.max(1, rowEnd.length) * 11 + 6 + 'px';
    var idle = t('cloudNote', { km: fmt(km, km % 1 ? 1 : 0), hm: fmt(hm) }); $('readout').textContent = idle;
    var active = null;
    function off() { if (active) active.e.classList.remove('on'); active = null; $('readout').textContent = idle; }
    $('plot').onpointermove = $('plot').onpointerdown = function (ev) {
      var r = dots.getBoundingClientRect(), mx = ev.clientX - r.left, my = r.bottom - ev.clientY, best = null, bd = 900;
      cloud.forEach(function (c) { var q = Math.pow(c.px - mx, 2) + Math.pow(c.py + 5 - my, 2); if (q < bd) { bd = q; best = c; } });
      if (best === active) return;
      off(); if (!best) return;
      active = best; best.e.classList.add('on');
      var u = best.o.tour; $('readout').textContent = t('cloudOne', { name: u.name, date: day(u.t), km: fmt(u.km), hm: fmt(u.hm), t: exact(best.o.scaled) + ' h' });
    };
    $('plot').onpointerleave = off;
  }
  function day(ms) { return isNaN(ms) || ms == null ? '' : new Date(ms).toLocaleDateString(lang === 'de' ? 'de-AT' : 'en-GB', { timeZone: 'UTC' }); }

  function renderSplit(p, g, n, foot) {
    var parts = [], pause = g - n;
    if (p.split) { var c = Math.min(n, toMin(p.split.climb)); parts.push(['dist', t('spDist'), n - c], ['climb', t('spClimb'), c]); }
    else parts.push(['dist', t('spMove'), n]);
    parts.push(['brk', t('spPause'), pause]);
    var bar = $('splitBar'), key = $('splitKey'); bar.textContent = ''; key.textContent = '';
    parts.forEach(function (q) {
      if (q[2] > 0) { var s = el('span', 'part ' + q[0]); s.style.flexGrow = q[2]; bar.appendChild(s); }
      var li = el('li'); li.append(el('i', 'sw ' + q[0]), el('span', '', q[1]), el('b', '', clock(q[2]) + ' h'), el('span', 'pct', Math.round(q[2] / g * 100) + ' %')); key.appendChild(li);
    });
  }

  function renderFacts(p, g, n, km, hm, foot) {
    var dl = $('facts'); dl.textContent = '';
    function minutes(h) { var m = h * 60; return '+' + fmt(m, m < 10 ? 1 : 0) + ' ' + t('min'); }
    var rows = [[t('fNet'), fmt(km / (n / 60), 1) + ' km/h'], [t('fGross'), fmt(km / (g / 60), 1) + ' km/h']];
    if (p.split) rows.push([t('f10'), minutes(p.per10km)], [t('f100'), minutes(p.per100hm)]);
    rows.forEach(function (r) { var d = el('div'); d.append(el('dt', '', r[0]), el('dd', '', r[1])); dl.appendChild(d); });
  }

  function renderHits(d, sport, foot) {
    if (!(pick in hits)) hits[pick] = T.backtest(d, 40);
    var h = hits[pick]; $('hitBox').hidden = !h; if (!h) return;
    $('hit').textContent = t(foot ? 'hitFoot' : sport === 'run' ? 'hitRun' : 'hitRide', { n: h.n, a: fmt(h.net * 100, 1), b: fmt(h.gross * 100, 1), c: fmt(h.known * 100, 1) });
  }

  function renderSimilar(p, foot, sport) {
    $('thNet').textContent = foot ? '' : t(sport === 'run' ? 'thRun' : 'thRide'); $('thNet').hidden = foot;
    var body = $('simBody'); body.textContent = '';
    p.similar.forEach(function (s) {
      var a = s.tour, tr = el('tr');
      tr.append(el('td', '', a.name), el('td', '', day(a.t)), el('td', 'r', fmt(a.km, 1)), el('td', 'r', fmt(a.hm)));
      if (!foot) tr.append(el('td', 'r', exact(a.moving)));
      tr.append(el('td', 'r', exact(a.elapsed)), el('td', 'r strong', exact(s.scaled))); body.appendChild(tr);
    });
  }

  /* ---------- Bergkulisse: Der vordere Hang wird steiler, je mehr Höhenmeter pro Kilometer ---------- */
  var shape = null, running = 0;
  function outline(k) { // k = 0 flach … 1 steil; Höhen von 0 bis 1
    var pts = [];
    for (var i = 0; i <= 48; i++) {
      var u = i / 48;
      pts.push(0.16 + k * (0.42 * Math.exp(-Math.pow((u - 0.16) / 0.13, 2)) + 0.3 * Math.exp(-Math.pow((u - 0.44) / 0.1, 2)) + 0.62 * Math.exp(-Math.pow((u - 0.8) / 0.15, 2)))
        + (0.02 + 0.045 * k) * (Math.sin(i * 1.7) + Math.sin(i * 0.9 + 2)) * 0.5);
    }
    return pts;
  }
  function draw(pts) { $('ridgeFront').setAttribute('d', 'M0 300' + pts.map(function (h, i) { return 'L' + (i * 1200 / 48).toFixed(1) + ' ' + (300 - h * 260).toFixed(1); }).join('') + 'L1200 300Z'); }
  function ridge(km, hm, foot) {
    var goal = outline(Math.min(1, hm / km / (foot ? 120 : 38)));
    if (!shape || matchMedia('(prefers-reduced-motion: reduce)').matches) { shape = goal; return draw(goal); }
    var from = shape.slice(), id = ++running, t0 = performance.now();
    requestAnimationFrame(function step(now) {
      if (id !== running) return;
      var q = Math.min(1, Math.max(0, (now - t0) / 450)), e = 1 - Math.pow(1 - q, 3);
      shape = goal.map(function (h, i) { return from[i] + (h - from[i]) * e; }); draw(shape);
      if (q < 1) requestAnimationFrame(step);
    });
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
  $('pick').onchange = function () { var old = sportOf(pick); choose(this.value, old !== sportOf(this.value)); renderResult(); };
  $('startAt').oninput = function () { renderResult(); };
  $('ownMin').oninput = function () { var v = T.num(this.value); if (v >= 0 && v <= 1440) { ownMin = Math.round(v); renderResult(); } };
  addEventListener('resize', function () { if (data && !$('planner').hidden) renderResult(); });
  $('footPause').oninput = function () { footPause = +this.value; renderResult(); };
  $('mapGo').onclick = function () { finish(pending.rows, pending.map, pending.types); };
  $('keep').onchange = function () { if (!this.checked) forget(); else if (!write()) { this.checked = false; $('used').textContent = t('keepFail'); } };
  $('reset').onclick = function () { forget(); data = null; pick = null; $('keep').checked = false; ridge(60, 1300); show('start'); window.scrollTo(0, 0); };

  ridge(60, 1300); show('start');
  var first = null;
  try { first = localStorage.getItem('tourzeit.lang'); } catch (e) { /* ohne Speicher */ }
  setLang(first === 'en' || first === 'de' ? first : /^de/i.test(navigator.language) ? 'de' : 'en');
  var saved = read();
  if (saved && saved.data && saved.data.tours && saved.data.tours.length && T.select(saved.data.tours, saved.pick).length) {
    data = saved.data; pick = saved.pick; footPause = saved.footPause;
    tempo = saved.tempo || tempo; brk = saved.brk || brk; if (saved.ownMin != null) ownMin = saved.ownMin; $('ownMin').value = ownMin; if (saved.start != null) $('startAt').value = saved.start; $('km').value = saved.km; $('hm').value = saved.hm;
    $('keep').checked = true; show('planner'); render();
  }
})();
