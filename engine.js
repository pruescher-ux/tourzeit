/* Tourzeit – Einlesen und Prognose. Läuft im Browser und in Node, ohne Abhängigkeiten. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Tourzeit = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var DAY = 86400000;
  var MIN_TOURS = 10; // so viele brauchbare Touren braucht eine Prognose

  /* ---------- CSV ---------- */

  function parseCsv(text) {
    if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
    var firstLine = text.slice(0, text.indexOf('\n') < 0 ? text.length : text.indexOf('\n'));
    var sep = firstLine.split(';').length > firstLine.split(',').length ? ';' : ',';
    var rows = [], row = [], cell = '', quoted = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (quoted) {
        if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else quoted = false; }
        else cell += c;
      } else if (c === '"') quoted = true;
      else if (c === sep) { row.push(cell); cell = ''; }
      else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
      else if (c !== '\r') cell += c;
    }
    if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
    return rows.filter(function (r) { return r.length > 1; });
  }

  function num(s) {
    if (s == null) return NaN;
    s = String(s).trim();
    if (!s) return NaN;
    var comma = s.lastIndexOf(','), dot = s.lastIndexOf('.');
    if (comma >= 0 && dot >= 0) s = comma > dot ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, '');
    else if (comma >= 0) s = s.replace(',', '.');
    return parseFloat(s);
  }

  /* ---------- Spalten ---------- */

  // nth: 'last' = letzte gleichnamige Spalte (Strava liefert Distanz und Zeit doppelt, hinten in Metern/Sekunden)
  var COLUMNS = {
    date: { names: ['Aktivitätsdatum', 'Activity Date'], pos: 1 },
    name: { names: ['Name der Aktivität', 'Activity Name'], pos: 2 },
    type: { names: ['Aktivitätsart', 'Activity Type'], pos: 3 },
    elapsed: { names: ['Verstrichene Zeit', 'Elapsed Time'], pos: 5 },
    gear: { names: ['Aktivitätsausrüstung', 'Activity Gear'], pos: 11 },
    file: { names: ['Dateiname', 'Filename'], pos: 12 },
    moving: { names: ['Bewegungszeit', 'Moving Time'], pos: 16 },
    distance: { names: ['Distanz', 'Distance'], pos: 17, nth: 'last' },
    climb: { names: ['Höhenzunahme', 'Elevation Gain'], pos: 20 }
  };
  var REQUIRED = ['date', 'type', 'elapsed', 'moving', 'distance', 'climb'];

  function detectColumns(header) {
    var map = {}, missing = [];
    Object.keys(COLUMNS).forEach(function (key) {
      var def = COLUMNS[key], found = -1;
      header.forEach(function (h, i) {
        if (def.names.indexOf(h.trim()) >= 0 && (found < 0 || def.nth === 'last')) found = i;
      });
      if (found >= 0) map[key] = found; else missing.push(key);
    });
    var known = REQUIRED.every(function (k) { return map[k] != null; });
    // Andere Sprache: Strava behält die Reihenfolge bei, daher ist die Position ein guter Vorschlag.
    if (!known) missing.forEach(function (k) { if (COLUMNS[k].pos < header.length) map[k] = COLUMNS[k].pos; });
    return { map: map, known: known };
  }

  /* ---------- Sportarten ---------- */

  var TYPES = {
    ride: ['radfahrt', 'ride', 'mountainbike-fahrt', 'mountainbikefahrt', 'mountainbiken', 'mountain bike ride', 'gravel-fahrt', 'gravelfahrt', 'gravelbiken', 'gravel ride',
      'e-bike-fahrt', 'e-bike ride', 'e-mountainbike-fahrt', 'e-mountain bike ride'],
    run: ['lauf', 'run', 'traillauf', 'trailrun', 'trail run'],
    hike: ['wandern', 'wanderung', 'hike'],
    ski: ['skitouren', 'skitour', 'backcountry ski']
  };
  function classify(type) {
    var t = String(type || '').trim().toLowerCase();
    for (var k in TYPES) if (TYPES[k].indexOf(t) >= 0) return k;
    return null;
  }

  function parseDate(s) {
    s = String(s || '').trim();
    var m = s.match(/^(\d{1,2})[./](\d{1,2})[./](\d{4})/);
    if (m) return Date.UTC(+m[3], +m[2] - 1, +m[1]);
    var t = Date.parse(s);
    if (!isNaN(t)) return t;
    var y = s.match(/\b(20\d\d)\b/);
    return y ? Date.UTC(+y[1], 6, 1) : NaN;
  }

  /* ---------- Aufbereiten ---------- */

  // Grenzen in km/h (Bewegung), dazu Mindestlänge in km
  var LIMITS = {
    ride: { vmin: 5, vmax: 45, km: 5 },
    run: { vmin: 4, vmax: 22, km: 2 },
    hike: { vmin: 0.7, vmax: 7, km: 2 },
    ski: { vmin: 0.7, vmax: 9, km: 2 }
  };
  function onFoot(sport) { return sport === 'hike' || sport === 'ski'; }

  function build(rows, map, typeMap) {
    var tours = [], skipped = { manual: 0, climb: 0, short: 0, speed: 0, other: 0 }, total = 0;
    for (var i = 1; i < rows.length; i++) {
      var r = rows[i]; total++;
      var raw = r[map.type], sport = typeMap && typeMap[raw] !== undefined ? typeMap[raw] : classify(raw);
      if (!sport) { skipped.other++; continue; }
      var km = num(r[map.distance]) / 1000, hm = num(r[map.climb]);
      var moving = num(r[map.moving]) / 3600, elapsed = num(r[map.elapsed]) / 3600, lim = LIMITS[sport];
      if (map.file != null && !String(r[map.file] || '').trim()) { skipped.manual++; continue; }
      if (!(km >= lim.km)) { skipped.short++; continue; }
      if (!(hm > 0)) { skipped.climb++; continue; }
      // Beim Gehen ist Stravas Bewegungszeit unbrauchbar, dort zählt nur die Gesamtzeit.
      var v = km / (onFoot(sport) ? elapsed : moving);
      if (!(v >= lim.vmin && v <= lim.vmax) || !(elapsed >= moving - 0.01)) { skipped.speed++; continue; }
      tours.push({
        t: parseDate(r[map.date]), name: r[map.name] || '', sport: sport,
        gear: sport === 'ride' ? String(r[map.gear] || '').trim() : '',
        km: km, hm: hm, moving: moving, elapsed: elapsed
      });
    }
    return { tours: tours, skipped: skipped, total: total };
  }

  // Auswahl für die Oberfläche: jedes Rad einzeln, dazu die anderen Sportarten
  function choices(tours) {
    var by = {};
    tours.forEach(function (a) {
      var id = a.sport === 'ride' ? 'ride:' + a.gear : a.sport;
      var g = by[id] || (by[id] = { id: id, sport: a.sport, gear: a.gear, n: 0, last: 0 });
      g.n++; if (a.t > g.last) g.last = a.t;
    });
    var order = { ride: 0, hike: 1, ski: 2, run: 3 };
    return Object.keys(by).map(function (k) { by[k].ok = by[k].n >= MIN_TOURS; return by[k]; })
      .sort(function (a, b) { return order[a.sport] - order[b.sport] || (a.gear === '') - (b.gear === '') || b.n - a.n; });
  }
  function select(tours, id) {
    return tours.filter(function (a) { return (a.sport === 'ride' ? 'ride:' + a.gear : a.sport) === id; });
  }

  /* ---------- Statistik ---------- */

  function quantile(values, weights, q) {
    var idx = values.map(function (_, i) { return i; }).sort(function (a, b) { return values[a] - values[b]; });
    var sum = 0, c = 0;
    idx.forEach(function (i) { sum += weights[i]; });
    for (var k = 0; k < idx.length; k++) { c += weights[idx[k]]; if (c >= q * sum) return values[idx[k]]; }
    return values[idx[idx.length - 1]];
  }

  // Zeit = a·km + b·hm, beide Kosten nie negativ
  function solve(d, y, w) {
    var xx = 0, xh = 0, hh = 0, xy = 0, hy = 0;
    for (var i = 0; i < d.length; i++) {
      var x = d[i].km, h = d[i].hm / 1000, k = w[i];
      xx += k * x * x; xh += k * x * h; hh += k * h * h; xy += k * x * y[i]; hy += k * h * y[i];
    }
    var det = xx * hh - xh * xh, a, b;
    if (Math.abs(det) > 1e-12 * xx * hh) { a = (xy * hh - hy * xh) / det; b = (hy * xx - xy * xh) / det; }
    else { a = xy / xx; b = 0; }
    if (a < 0) { a = 0; b = hy / hh; }
    if (b < 0) { b = 0; a = xy / xx; }
    return { a: a, b: b };
  }

  // Ausreißer (Panne, lange Einkehr, Defekt am Gerät) verlieren schrittweise an Gewicht
  function fit(d, y, w) {
    var f, ww = w.slice();
    for (var n = 0; n < 10; n++) {
      f = solve(d, y, ww);
      var e = d.map(function (t, i) { var p = f.a * t.km + f.b * t.hm / 1000; return (y[i] - p) / Math.max(p, 1e-6); });
      var s = 1.4826 * quantile(e.map(Math.abs), w, 0.5) + 1e-6;
      ww = w.map(function (k, i) { var a = Math.abs(e[i]); return a <= 1.5 * s ? k : k * 1.5 * s / a; });
    }
    return f;
  }

  /* ---------- Prognose ---------- */

  var DEFAULTS = { halfLife: 270, pauseHalfLife: 730, footPause: 0.15, floor: 0.02 };

  // opt.tempo: 'fast' | 'usual' | 'easy' – schnellstes Drittel, alle oder langsamstes Drittel vergleichbarer Touren
  // opt.pauseHours: geplante Pause in Stunden (nur Rad/Laufen); ohne Angabe steckt die Streuung der Pausen in der Spanne
  function predict(tours, km, hm, opt) {
    opt = Object.assign({}, DEFAULTS, opt || {});
    if (tours.length < MIN_TOURS) return null;
    var foot = onFoot(tours[0].sport), now = opt.now || Date.now();
    var y = tours.map(function (t) { return foot ? t.elapsed : t.moving; });
    var sim = tours.map(function (t) {
      var dl = Math.log(t.km / km) / 0.5, dg = (t.hm / t.km - hm / km) / (foot ? 40 : 8);
      return Math.exp(-(dl * dl + dg * dg) / 2);
    });
    var age = tours.map(function (t) { return isNaN(t.t) || t.t == null ? 730 : Math.max(0, (now - t.t) / DAY); });
    var near = sim.map(function (s, i) { return (s + opt.floor) * Math.pow(0.5, age[i] / opt.halfLife); });
    var f = fit(tours, y, near.map(function (w, i) { return w / (y[i] * y[i]); }));
    function model(t) { return f.a * t.km + f.b * t.hm / 1000; }
    var base = f.a * km + f.b * hm / 1000;

    // Jede Tour auf die geplante umgerechnet: gleiche Form und Pausen, andere Strecke
    var main = tours.map(function (t, i) { return y[i] / model(t) * base; });
    var total = tours.map(function (t) { return t.elapsed / model(t) * base; });

    var w = near;
    if (opt.tempo === 'fast' || opt.tempo === 'easy') {
      var cut = quantile(main, near, opt.tempo === 'fast' ? 1 / 3 : 2 / 3);
      w = near.map(function (k, i) { return (opt.tempo === 'fast' ? main[i] <= cut : main[i] >= cut) ? k : 0; });
    }
    var mid = quantile(main, w, 0.5), net, gross, spread, add = 0, breaks = null, share = null;
    if (foot) {
      gross = mid; net = gross * (1 - opt.footPause); spread = main; share = 1 - opt.footPause;
    } else {
      var wp = sim.map(function (s, i) { return (s + opt.floor) * Math.pow(0.5, age[i] / opt.pauseHalfLife); });
      var q = tours.map(function (t) { return t.elapsed / t.moving - 1; });
      breaks = { short: mid * quantile(q, wp, 0.25), usual: mid * quantile(q, wp, 0.5), long: mid * quantile(q, wp, 0.75) };
      net = mid; share = 1;
      if (opt.pauseHours != null) { add = opt.pauseHours; gross = net + add; spread = main; }
      else {
        // Offene Pause: Ihre Streuung überwiegt, daher zählen alle Touren, nur auf das gewählte Tempo verschoben
        var shift = mid / quantile(main, near, 0.5);
        gross = net + breaks.usual; band.w = near; spread = total.map(function (v) { return v * shift; });
      }
    }
    function band(lo, hi) { return [Math.min(gross, quantile(spread, band.w || w, lo) + add), Math.max(gross, quantile(spread, band.w || w, hi) + add)]; }

    var order = tours.map(function (t, i) {
      return { tour: t, scaled: spread[i] + add, rank: sim[i] * Math.pow(0.5, age[i] / 1460), sim: sim[i], used: (band.w || w)[i] > 0 };
    }).sort(function (a, b) { return b.rank - a.rank; });
    var kmMax = Math.max.apply(null, tours.map(function (t) { return t.km; }));
    var hmMax = Math.max.apply(null, tours.map(function (t) { return t.hm; }));
    var k = mid / base * share;
    return {
      net: net, gross: gross, pause: gross - net, breaks: breaks, half: band(0.25, 0.75), most: band(0.1, 0.9),
      netMost: [quantile(main, w, 0.1) * share, quantile(main, w, 0.9) * share],
      // Aufteilung der Bewegungszeit; ohne trennbare Kosten bleibt sie leer
      split: f.a > 0 && f.b > 0 ? { distance: f.a * km * k, climb: f.b * hm / 1000 * k } : null,
      per10km: f.a * 10 * mid / base, per100hm: f.b * 0.1 * mid / base,
      foot: foot, n: tours.length, support: sim.reduce(function (a, b) { return a + b; }, 0),
      similar: order.slice(0, 5), cloud: order.filter(function (o) { return o.sim > 0.15; }).slice(0, 40),
      beyond: km > kmMax * 1.1 || hm > hmMax * 1.1
    };
  }

  // Treffsicherheit: die letzten Touren nachträglich prognostizieren, jeweils nur mit den Touren davor
  function backtest(tours, count) {
    var d = tours.filter(function (t) { return t.t != null && !isNaN(t.t); }).sort(function (a, b) { return a.t - b.t; });
    var net = [], gross = [], known = [];
    for (var i = Math.max(2 * MIN_TOURS, d.length - (count || 40)); i < d.length; i++) {
      var t = d[i], p = predict(d.slice(0, i), t.km, t.hm, { now: t.t });
      net.push(Math.abs(p.net / t.moving - 1)); gross.push(Math.abs(p.gross / t.elapsed - 1));
      known.push(Math.abs((p.net + t.elapsed - t.moving) / t.elapsed - 1));
    }
    if (net.length < 10) return null;
    var one = net.map(function () { return 1; });
    return { n: net.length, net: quantile(net, one, 0.5), gross: quantile(gross, one, 0.5), known: quantile(known, one, 0.5) };
  }

  return { parseCsv: parseCsv, num: num, detectColumns: detectColumns, classify: classify, build: build, choices: choices,
    select: select, predict: predict, backtest: backtest, COLUMNS: COLUMNS, REQUIRED: REQUIRED, MIN_TOURS: MIN_TOURS, DEFAULTS: DEFAULTS };
});
