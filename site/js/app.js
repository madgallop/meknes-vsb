/* ============================================================
   Slide engine + map
   ============================================================ */
(function () {
  'use strict';

  // Trial layout: ?layout=split puts the text in a fixed panel on the left and the map on the right.
  // Show working tools (georeference button) only when running locally or with ?dev
if (['localhost', '127.0.0.1', ''].includes(location.hostname) || new URLSearchParams(location.search).has('dev')) document.body.classList.add('dev');
if (new URLSearchParams(location.search).get('layout') === 'split') document.body.classList.add('split', 'dark-cards');
  const SPLIT = document.body.classList.contains('split');

  // Dim only the raster imagery, not the whole map container. A CSS filter on
  // #map would also desaturate the VSB vector markers and their amber glow.
  const dimMapStyle = document.createElement('style');
  dimMapStyle.textContent = 'body.dim #map { filter: none !important; }';
  document.head.appendChild(dimMapStyle);

  const COLORS = {
    informal: '#B6DB00',
    resettle: '#6338EE',
    cleared: '#B6DB00',
    upgraded: '#E293CD',
    perimeter: '#FFFFFF',
    other: '#F2F2EE',
  };

  // Shown only until your own data is in /data. Locations read from
  // Mechkouri et al. 2011, carte 8 (Lambert Nord Maroc grid), approximate.
  const DEMO_POINTS = {
    type: 'FeatureCollection',
    features: [
      { type: 'Feature', geometry: { type: 'Point', coordinates: [-5.5038, 33.8857] },
        properties: { id: 'el_bassatine', name: 'El Bassatine', role: 'resettlement', outcome: 'resettlement_site', households: '1703', demo: true } },
      { type: 'Feature', geometry: { type: 'Point', coordinates: [-5.4938, 33.9211] },
        properties: { id: 'al_amal', name: 'Al Amal', role: 'resettlement', outcome: 'resettlement_site', demo: true } },
    ],
  };
  const EMPTY = { type: 'FeatureCollection', features: [] };

  // Traced by eye from Esri imagery; approximate. Refine against the Prost plan / 1952 map.
  const CONTEXT = {"type": "FeatureCollection", "features": [{"type": "Feature", "properties": {"k": "river", "name": "Oued Bou Fekrane", "g": "city"}, "geometry": {"type": "LineString", "coordinates": [[-5.56859, 33.91556], [-5.56802, 33.91086], [-5.56717, 33.90663], [-5.56576, 33.90381], [-5.56378, 33.90146], [-5.56123, 33.89911], [-5.5584, 33.89723], [-5.55596, 33.89505], [-5.55483, 33.89364], [-5.55228, 33.892], [-5.55143, 33.88988], [-5.55087, 33.88753], [-5.54973, 33.88565], [-5.54747, 33.88506], [-5.54464, 33.88565], [-5.54266, 33.88565], [-5.54124, 33.88471], [-5.54067, 33.88283], [-5.53926, 33.88142], [-5.53699, 33.88001], [-5.53501, 33.87907], [-5.53246, 33.87883]]}}, {"type": "Feature", "properties": {"k": "medina", "name": "Medina", "g": "city"}, "geometry": {"type": "Polygon", "coordinates": [[[-5.56887, 33.9024], [-5.56565, 33.9024], [-5.56338, 33.90029], [-5.56078, 33.89808], [-5.55942, 33.89535], [-5.55998, 33.89182], [-5.56406, 33.89229], [-5.56802, 33.89253], [-5.57086, 33.89441], [-5.57171, 33.89864], [-5.56887, 33.9024]]]}}, {"type": "Feature", "properties": {"k": "vn", "name": "Ville nouvelle", "g": "city"}, "geometry": {"type": "Polygon", "coordinates": [[[-5.555, 33.90569], [-5.53745, 33.90569], [-5.53745, 33.89441], [-5.5482, 33.89441], [-5.55273, 33.89629], [-5.555, 33.90099], [-5.555, 33.90569]]]}}, {"type": "Feature", "properties": {"k": "saiss", "g": "region", "name": "Saïss plain (approx.)"}, "geometry": {"type": "Polygon", "coordinates": [[[-5.68, 33.93], [-5.56, 34.0], [-5.35, 34.03], [-5.12, 34.07], [-4.95, 34.08], [-4.86, 34.02], [-4.89, 33.93], [-5.0, 33.83], [-5.16, 33.75], [-5.35, 33.7], [-5.52, 33.7], [-5.65, 33.78], [-5.68, 33.93]]]}}, {"type": "Feature", "properties": {"k": "city", "g": "country", "name": "Meknès", "main": true}, "geometry": {"type": "Point", "coordinates": [-5.547, 33.893]}}, {"type": "Feature", "properties": {"k": "city", "g": "region", "name": "Meknès", "main": true}, "geometry": {"type": "Point", "coordinates": [-5.547, 33.893]}}, {"type": "Feature", "properties": {"k": "city", "g": "country", "name": "Fès", "main": false}, "geometry": {"type": "Point", "coordinates": [-5.0078, 34.0181]}}, {"type": "Feature", "properties": {"k": "city", "g": "region", "name": "Fès", "main": false}, "geometry": {"type": "Point", "coordinates": [-5.0078, 34.0181]}}, {"type": "Feature", "properties": {"k": "city", "g": "country", "name": "Rabat", "main": false}, "geometry": {"type": "Point", "coordinates": [-6.8498, 34.0209]}}, {"type": "Feature", "properties": {"k": "city", "g": "country", "name": "Casablanca", "main": false}, "geometry": {"type": "Point", "coordinates": [-7.5898, 33.5731]}}, {"type": "Feature", "properties": {"k": "city", "g": "country", "name": "Tangier", "main": false}, "geometry": {"type": "Point", "coordinates": [-5.834, 35.7595]}}, {"type": "Feature", "properties": {"k": "city", "g": "country", "name": "Marrakech", "main": false}, "geometry": {"type": "Point", "coordinates": [-7.9811, 31.6295]}}, {"type": "Feature", "properties": {"k": "border", "g": "country", "name": "Morocco–Algeria border"}, "geometry": {"type": "MultiLineString", "coordinates": [[[-2.223, 35.089], [-2.219, 35.05], [-2.212, 35.023], [-2.194, 35.003], [-2.162, 34.995], [-2.126, 34.973], [-2.093, 34.947], [-2.061, 34.93], [-2.018, 34.925], [-2.003, 34.919], [-2.0, 34.907], [-2.0, 34.893], [-1.993, 34.878], [-1.978, 34.865], [-1.928, 34.838], [-1.892, 34.812], [-1.787, 34.757], [-1.769, 34.741], [-1.773, 34.735], [-1.787, 34.726], [-1.809, 34.681], [-1.863, 34.613], [-1.87, 34.596], [-1.751, 34.495], [-1.715, 34.485], [-1.705, 34.48], [-1.809, 34.373], [-1.773, 34.334], [-1.748, 34.29], [-1.676, 34.106], [-1.672, 34.091], [-1.669, 34.079], [-1.672, 34.059], [-1.719, 33.899], [-1.723, 33.851], [-1.712, 33.802], [-1.701, 33.772], [-1.705, 33.762], [-1.712, 33.747], [-1.723, 33.737], [-1.733, 33.728], [-1.741, 33.718], [-1.748, 33.703], [-1.741, 33.686], [-1.726, 33.678], [-1.69, 33.667], [-1.672, 33.657], [-1.661, 33.645], [-1.618, 33.554], [-1.611, 33.522], [-1.625, 33.493], [-1.64, 33.475], [-1.658, 33.419], [-1.672, 33.394], [-1.683, 33.369], [-1.683, 33.271], [-1.676, 33.239], [-1.622, 33.196], [-1.604, 33.168], [-1.593, 33.137], [-1.571, 33.112], [-1.546, 33.092], [-1.517, 33.075], [-1.499, 33.06], [-1.492, 33.039], [-1.492, 33.016], [-1.496, 32.994], [-1.499, 32.984], [-1.503, 32.975], [-1.51, 32.967], [-1.517, 32.96], [-1.557, 32.933], [-1.424, 32.742], [-1.391, 32.718], [-1.327, 32.698], [-1.046, 32.517], [-1.031, 32.494], [-1.089, 32.44], [-1.121, 32.418], [-1.161, 32.404], [-1.201, 32.399], [-1.219, 32.393], [-1.233, 32.374], [-1.244, 32.357], [-1.258, 32.322], [-1.273, 32.229], [-1.276, 32.217], [-1.276, 32.208], [-1.276, 32.2], [-1.283, 32.19], [-1.291, 32.185], [-1.305, 32.173], [-1.309, 32.168], [-1.305, 32.151], [-1.291, 32.151], [-1.251, 32.163], [-1.233, 32.163], [-1.211, 32.158], [-1.197, 32.146], [-1.19, 32.126], [-1.211, 32.09], [-1.251, 32.082], [-1.327, 32.085], [-1.334, 32.085], [-1.359, 32.085], [-1.395, 32.087], [-1.445, 32.09], [-1.507, 32.092], [-1.575, 32.095], [-1.651, 32.097], [-1.733, 32.1], [-1.82, 32.104], [-1.906, 32.107], [-1.996, 32.112], [-2.083, 32.116], [-2.165, 32.119], [-2.245, 32.121], [-2.317, 32.124], [-2.378, 32.127], [-2.515, 32.132], [-2.695, 32.09], [-2.882, 32.077], [-2.939, 32.048], [-2.871, 31.893], [-2.828, 31.795], [-3.004, 31.773], [-3.22, 31.717], [-3.512, 31.673], [-3.548, 31.67], [-3.591, 31.678], [-3.659, 31.648], [-3.674, 31.39], [-3.746, 31.384], [-3.803, 31.351], [-3.814, 31.337], [-3.818, 31.319], [-3.814, 31.243], [-3.814, 31.221], [-3.836, 31.19], [-3.843, 31.17], [-3.839, 31.153], [-3.829, 31.145], [-3.811, 31.143], [-3.793, 31.15], [-3.764, 31.173], [-3.749, 31.18], [-3.731, 31.177], [-3.717, 31.163], [-3.688, 31.126], [-3.67, 31.111], [-3.634, 31.096], [-3.623, 31.087], [-3.616, 31.069], [-3.609, 31.05], [-3.609, 31.032], [-3.555, 30.956], [-3.609, 30.88], [-3.659, 30.837], [-3.652, 30.775], [-3.645, 30.711], [-3.836, 30.628], [-4.001, 30.593], [-4.156, 30.586], [-4.275, 30.557], [-4.372, 30.508], [-4.484, 30.383], [-4.624, 30.285], [-4.772, 30.229], [-4.876, 30.18], [-4.959, 30.125], [-5.071, 30.04], [-5.175, 29.978], [-5.272, 29.887], [-5.344, 29.768], [-5.434, 29.642], [-5.539, 29.524], [-5.636, 29.495], [-5.722, 29.524], [-5.755, 29.615], [-5.881, 29.6], [-5.999, 29.579], [-6.125, 29.579], [-6.273, 29.579], [-6.413, 29.566], [-6.561, 29.53], [-6.698, 29.517], [-6.784, 29.446], [-6.957, 29.508], [-7.069, 29.517], [-7.148, 29.508], [-7.259, 29.468], [-7.349, 29.383], [-7.465, 29.389], [-7.483, 29.382], [-7.508, 29.38], [-7.529, 29.38], [-7.573, 29.387], [-7.619, 29.39], [-7.652, 29.377], [-7.713, 29.321], [-7.731, 29.311], [-7.778, 29.289], [-7.839, 29.238], [-7.943, 29.176], [-8.037, 29.1], [-8.069, 29.08], [-8.181, 29.036], [-8.249, 28.995], [-8.318, 28.939], [-8.332, 28.931], [-8.368, 28.916], [-8.383, 28.906], [-8.419, 28.852], [-8.429, 28.841], [-8.476, 28.82], [-8.519, 28.787], [-8.649, 28.727], [-8.667, 28.711], [-8.678, 28.693], [-8.681, 28.666], [-8.681, 28.62], [-8.681, 28.559], [-8.681, 28.5], [-8.681, 28.441], [-8.681, 28.38], [-8.681, 28.321], [-8.681, 28.261], [-8.681, 28.201], [-8.681, 28.141], [-8.681, 28.082], [-8.681, 28.021], [-8.681, 27.962], [-8.681, 27.901], [-8.681, 27.842], [-8.681, 27.781], [-8.681, 27.722], [-8.681, 27.661]]]}}, {"type": "Feature", "properties": {"k": "saiss", "g": "country", "name": "Saïss plain (approx.)"}, "geometry": {"type": "Polygon", "coordinates": [[[-5.68, 33.93], [-5.56, 34.0], [-5.35, 34.03], [-5.12, 34.07], [-4.95, 34.08], [-4.86, 34.02], [-4.89, 33.93], [-5.0, 33.83], [-5.16, 33.75], [-5.35, 33.7], [-5.52, 33.7], [-5.65, 33.78], [-5.68, 33.93]]]}}]};
  // Labels per context group: 'city' (dual-city slide), 'region' (Saïss), 'country' (Morocco)
  const CONTEXT_LABELS = [
    { g: 'city', key: 'medina', text: 'Medina', sub: 'historic city', at: [-5.5655, 33.8912], anchor: 'top' },
    { g: 'city', key: 'vn', text: 'Ville nouvelle', sub: 'French plan', at: [-5.53716, 33.90546], anchor: 'bottom-left' },
    { g: 'city', text: 'Oued Bou Fekrane', sub: '', at: [-5.54934, 33.88548], anchor: 'left', river: true },
    { g: 'region', text: 'Meknès', sub: '', at: [-5.547, 33.893], anchor: 'right', offset: [-10, 0], city: true },
    { g: 'region', text: 'Fès', sub: '', at: [-5.0078, 34.0181], anchor: 'left', offset: [10, 0], city: true },
    { g: 'region', text: 'Saïss plain', sub: 'fertile plateau, ~500 m', at: [-5.27, 33.87], anchor: 'center', terrain: true },
    { g: 'region', text: 'Middle Atlas', sub: '', at: [-5.2, 33.55], anchor: 'center', terrain: true },
    { g: 'region', text: 'Pre-Rif hills', sub: '', at: [-5.3, 34.2], anchor: 'center', terrain: true },
    { g: 'country', text: 'Meknès', sub: '', at: [-5.547, 33.893], anchor: 'right', offset: [-10, 0], city: true },
    { g: 'country', text: 'Saïss plain', sub: '', at: [-5.25, 33.66], anchor: 'top', terrain: true, small: true },
    { g: 'country', text: 'Middle Atlas', sub: '', at: [-4.9, 32.9], anchor: 'center', terrain: true, small: true },
    { g: 'country', text: 'ALGERIA', sub: '', at: [-0.6, 33.0], anchor: 'center', minor: true },
    { g: 'country', text: 'MOROCCO', sub: '', at: [-6.4, 32.25], anchor: 'center', country: true },
    { g: 'country', text: 'SPAIN', sub: '', at: [-4.6, 36.75], anchor: 'center', minor: true },
    { g: 'country', text: 'Atlantic Ocean', sub: '', at: [-11.4, 30.8], anchor: 'center', terrain: true },
    { g: 'country', text: 'Fès', sub: '', at: [-5.0078, 34.0181], anchor: 'bottom-left', offset: [8, -6], minor: true },
    { g: 'country', text: 'Rabat', sub: '', at: [-6.8498, 34.0209], anchor: 'right', offset: [7, 0], minor: true, star: true },
    { g: 'country', text: 'Casablanca', sub: '', at: [-7.5898, 33.5731], anchor: 'right', offset: [-10, 0], minor: true },
    { g: 'country', text: 'Tangier', sub: '', at: [-5.834, 35.7595], anchor: 'left', offset: [10, 0], minor: true },
    { g: 'country', text: 'Marrakech', sub: '', at: [-7.9811, 31.6295], anchor: 'left', offset: [10, 0], minor: true },
  ];
  // Georeferenced historic maps (affine fit to 4-5 ground control points against Esri imagery; residuals ~10-50 m).
  // Corners: top-left, top-right, bottom-right, bottom-left. See ../archive/georef/README.md.
  const HISTORIC = {
    '1912':  { url: 'img/historic/meknes_1912.png',  coords: [[-5.577886, 33.912722], [-5.524736, 33.909169], [-5.517685, 33.859989], [-5.570835, 33.863544]] },
    'prost': { url: 'img/historic/meknes_prost.png', coords: [[-5.576456, 33.910777], [-5.522870, 33.912689], [-5.523007, 33.869683], [-5.576593, 33.867769]] },
    '1918':  { url: 'img/historic/meknes_1918.jpg', coords: [[-5.570955, 33.922891], [-5.529828, 33.918951], [-5.536816, 33.868297], [-5.577943, 33.872237]] },
    '1982':  { url: 'img/historic/meknes_1982.jpg', coords: [[-5.597664, 33.920299], [-5.489592, 33.920038], [-5.489828, 33.852357], [-5.597899, 33.852618]] },
    '1942':  { url: 'img/historic/meknes_1942.jpg', coords: [[-5.58076, 33.912907], [-5.530802, 33.912957], [-5.530531, 33.859023], [-5.580489, 33.858973]] },
    'ge2026': { url: 'img/bougraa_ge_2026.jpg', gray: true, coords: [[-5.520916, 33.892213], [-5.491307, 33.892188], [-5.491326, 33.876815], [-5.520935, 33.87684]] },
  };
  const contextMarkers = [];
  const vsbMarkers = [];
  let vsbOn = false;
  // Place every VSB city label so that none overlaps a dot, another label or a map label.
  function declutterVsb() {
    if (!map) return;
    vsbMarkers.forEach((v) => { v.el.style.display = vsbOn ? '' : 'none'; });
    if (!vsbOn) return;
    const mapR = map.getContainer().getBoundingClientRect();
    const obstacles = [];
    contextMarkers.forEach((c) => {
      if (c.el.style.display === 'none' || !c.el.isConnected) return;
      const r = c.el.getBoundingClientRect(); if (r.width) obstacles.push([r.left - 3, r.top - 2, r.right + 3, r.bottom + 2]);
    });
    const P = vsbMarkers.map((v) => { const q = map.project(v.ll); return { x: q.x + mapR.left, y: q.y + mapR.top }; });
    P.forEach((q) => obstacles.push([q.x - 9, q.y - 9, q.x + 9, q.y + 9]));
    const hit = (b) => obstacles.some((o) => !(b[2] < o[0] || b[0] > o[2] || b[3] < o[1] || b[1] > o[3]));
    const inside = (b) => b[0] >= mapR.left + 4 && b[2] <= mapR.right - 4 && b[1] >= mapR.top + 4 && b[3] <= mapR.bottom - 4;
    // crowded cities first, so they get the best positions
    const order = vsbMarkers.map((v, i) => i).sort((a, b) => {
      const crowd = (i) => P.filter((q, j) => j !== i && Math.hypot(q.x - P[i].x, q.y - P[i].y) < 60).length;
      return crowd(b) - crowd(a);
    });
    order.forEach((i) => {
      const v = vsbMarkers[i], w = v.el.offsetWidth, h = v.el.offsetHeight, q = P[i];
      let best = null;
      for (let d = 14; d <= 120 && !best; d += 10) {
        const dirs = [[1, 0], [-1, 0], [0, -1], [0, 1], [1, -1], [1, 1], [-1, -1], [-1, 1], [0.5, -1], [-0.5, -1], [0.5, 1], [-0.5, 1], [1, -0.5], [-1, -0.5], [1, 0.5], [-1, 0.5]];
        for (const [ux, uy] of dirs) {
          const dx = ux * (d + (ux ? w / 2 : 0)), dy = uy * (d * 0.6 + (uy ? h / 2 : 0));
          const b = [q.x + dx - w / 2 - 2, q.y + dy - h / 2 - 1, q.x + dx + w / 2 + 2, q.y + dy + h / 2 + 1];
          if (inside(b) && !hit(b)) { best = { dx, dy, b }; break; }
        }
      }
      if (!best) best = { dx: w / 2 + 14, dy: 0, b: [q.x + 14, q.y - h / 2, q.x + 14 + w, q.y + h / 2] };
      v.marker.setOffset([best.dx, best.dy]);
      obstacles.push(best.b);
    });
  }
  const hazardMarkers = [];
  const perimMarkers = [];
  const PERIM_LABELS = [
    { year: 0, text: 'Dkhissa (rural commune)', at: [-5.5705, 33.9235], rural: true },
    { year: 2026, text: 'Meknès commune', at: [-5.556, 33.918] },
  ];

  let current = 0;
  let map = null;
  let mapReady = false;
  let catColorExpr = null, ptsStrokeExpr = null;
  const labelMarkers = [];

  /* ---------- Data helpers ---------- */
  // QGIS joins add a prefix such as "sites_attributes_"; KML stores the id in "Name".
  function normalize(fc) {
    (fc.features || []).forEach((f) => {
      const p = {};
      Object.entries(f.properties || {}).forEach(([k, v]) => {
        p[k.replace(/^sites_attributes_/, '')] = v;
      });
      if (!p.id && p.Name) p.id = p.Name;
      if (!p.name) p.name = p.Name || p.id;
      p._cat = category(p);
      f.properties = p;
    });
    return fc;
  }

  function category(p) {
    const role = (p.role || '').toLowerCase();
    const out = (p.outcome || '').toLowerCase();
    if (out === 'cleared' || out === 'partly_cleared') return 'cleared';
    if (role.startsWith('resettlement')) return 'resettle';
    if (role === 'upgraded_in_situ' || out === 'upgraded') return 'upgraded';
    if (role === 'informal_growth' || out === 'still_informal' || role === 'bidonville') return 'informal';
    return 'other';
  }

  async function loadJSON(url) {
    try {
      const r = await fetch(url, { cache: 'no-store' });
      if (!r.ok) return null;
      return await r.json();
    } catch (e) { return null; }
  }

  const GEO = [];
  const OVERLAYS = [];
  let POLYDATA = null;
  let HAZDATA = null;
  /* ---------- Build slides ---------- */
  const stage = document.getElementById('stage');
  SLIDES.forEach((s, i) => {
    const el = document.createElement('section');
    el.className = 'slide slide-' + s.type;
    el.id = 'slide-' + s.id;
    el.innerHTML = s.html + (s.compare ? compareHTML(s.compare) : '');
    if (s.timeline) {
      el.innerHTML = `
      <div class="card tl-card">
        <div class="tl-scroll">
          <h2>A brief history of a divided city</h2>
          <p class="cap">Scroll through Meknes’s history. Each period brings up a map of the city at the time.</p>
          ${s.timeline.map((e, k) => `
          <section class="tl-era" data-k="${k}">
            <p class="tl-yrs">${e.yrs}</p>
            <h3 class="tl-name">${e.name}</h3>
            <p>${e.text}</p>
            ${e.map.historic ? `<label class="hist-control">${e.label} <input type="range" class="hist-op" data-map="${e.map.historic}" min="0" max="100" value="0"> Today</label><p class="src">${e.src}</p>` : ''}
            ${e.pending ? `<p class="tl-pending-note">Map to come: ${e.pending}</p>` : ''}
          </section>`).join('')}
          <div class="tl-end"></div>
        </div>
        <div class="tl-periods">${s.timeline.map((e, k) => `<button data-k="${k}"><i></i><span>${e.short || e.yrs}</span></button>`).join('')}</div>
      </div>
      <div class="tl-maplabel"></div>`;
    }
    if (s.video) {
      const v = s.video;
      el.insertAdjacentHTML('beforeend', `
      <figure class="vid">
        <div class="vid-frame">
          <video src="${v.src}" poster="${v.poster || ''}" loop playsinline preload="none"></video>
          <button class="vid-sound" type="button" aria-label="Turn sound off">Sound on</button>
          <div class="vid-sub" aria-live="off"></div>
        </div>
        <figcaption>${v.credit || ''}</figcaption>
      </figure>`);
    }
    if (s.cap) {
      const cap = `<p class="cap">${s.cap}</p>`;
      const h2 = el.querySelector('.card h2, .full h2');
      const capCard = el.querySelector('.card.caption');
      if (h2) h2.insertAdjacentHTML('afterend', cap);
      else if (capCard) capCard.querySelector('.kicker').insertAdjacentHTML('afterend', cap);
      else el.insertAdjacentHTML('beforeend', `<div class="card cap-card">${cap}</div>`);
    }
    stage.appendChild(el);
    if (s.compare) {
      wireCompare(el, s.compare);
    }
    if (s.timeline) wireTimeline(el, s);
    if (s.video) {
      const vid = el.querySelector('video'), sub = el.querySelector('.vid-sub');
      vid.addEventListener('timeupdate', () => {
        const t = vid.currentTime, c = s.video.cues.find((q) => t >= q[0] && t < q[1]);
        const txt = c ? c[2] : '';
        if (sub.dataset.t !== txt) { sub.dataset.t = txt; sub.innerHTML = txt ? `<span>${txt}</span>` : ''; }
      });
    }
  });

  function compareHTML(c) {
    return `
      <div class="compare">
        <div class="img before"><div class="ph">${c.l}<br>Drop image at <b>${c.before}</b></div></div>
        <div class="img after"><div class="ph">${c.r}<br>Drop image at <b>${c.after}</b></div></div>
        <div class="handle"></div>
        <span class="tag l">${c.l}</span>${c.alts ? `<span class="tag r alts">${c.alts.map((a, i) => `<button type="button" data-i="${i}" class="${i ? '' : 'on'}">${a.label}</button>`).join('')}</span>` : `<span class="tag r">${c.r}</span>`}
        <span class="credit">${c.credit || ''}</span>
        <input type="range" min="0" max="100" value="50" aria-label="Compare ${c.l} and ${c.r}">
      </div>`;
  }

  // Vertical timeline: the era nearest the top of the panel decides which map is shown.
  function wireTimeline(el, s) {
    const sc = el.querySelector('.tl-scroll'), eras = [...el.querySelectorAll('.tl-era')];
    const btns = [...el.querySelectorAll('.tl-periods button')], lab = el.querySelector('.tl-maplabel');
    s._era = -1;
    s.setEra = (k, force) => {
      if (k === s._era && !force) return;
      s._era = k;
      eras.forEach((x, j) => x.classList.toggle('on', j === k));
      btns.forEach((b, j) => { b.classList.toggle('on', j === k); b.classList.toggle('past', j < k); });
      const e = s.timeline[k];
      lab.innerHTML = e.pending ? `<span>${e.yrs}</span>Map to come: ${e.pending}` : (e.label ? `<span>${e.label}</span>` : '');
      lab.classList.toggle('pending', !!e.pending);
      el.classList.toggle('tl-pending', !!e.pending);
      if (el.classList.contains('active')) document.body.classList.toggle('dim', !!e.pending);
      if (el.classList.contains('active')) {
        const mm = Object.assign({}, s.map, e.map);
        applyMap({ id: s.id, map: mm });
        document.body.classList.toggle('no-labels', !!mm.noLabels);
        document.getElementById('legend').classList.toggle('hidden', mm.legend === false && mm.context !== true);
      }
    };
    const pick = () => {
      const top = sc.getBoundingClientRect().top + sc.clientHeight * 0.35;
      let k = 0;
      eras.forEach((x, j) => { if (x.getBoundingClientRect().top <= top) k = j; });
      s.setEra(k);
    };
    sc.addEventListener('scroll', () => requestAnimationFrame(pick), { passive: true });
    btns.forEach((b) => b.addEventListener('click', () => {
      const x = eras[+b.dataset.k];
      sc.scrollTo({ top: x.offsetTop - eras[0].offsetTop + (+b.dataset.k ? 40 : 0), behavior: 'smooth' });
    }));
    sc.addEventListener('keydown', (e) => { if (['ArrowUp', 'ArrowDown'].includes(e.key)) e.stopPropagation(); });
  }

  // "A note on terms" overlay (replaces the old terms slide)
  const termsBox = document.createElement('div');
  termsBox.id = 'terms-overlay'; termsBox.className = 'hidden';
  termsBox.innerHTML = `<div class="terms-pop" role="dialog" aria-label="A note on terms"><button class="terms-close" type="button" aria-label="Close">×</button><p class="kicker">A note on terms</p>${typeof TERMS_HTML !== 'undefined' ? TERMS_HTML : ''}</div>`;
  document.body.appendChild(termsBox);
  document.addEventListener('click', (e) => {
    if (e.target.closest('.terms-link')) { termsBox.classList.remove('hidden'); return; }
    if (e.target.closest('.terms-close') || e.target === termsBox) termsBox.classList.add('hidden');
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') termsBox.classList.add('hidden'); });

  function setSoundBtn(v) {
    const b = v.parentElement.querySelector('.vid-sound'); if (!b) return;
    b.textContent = v.muted ? 'Sound off' : 'Sound on';
    b.classList.toggle('off', v.muted);
    b.setAttribute('aria-label', v.muted ? 'Turn sound on' : 'Turn sound off');
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.vid-sound'); if (!b) return;
    const v = b.parentElement.querySelector('video');
    v.muted = !v.muted; window.__muted = v.muted; if (v.paused) v.play().catch(() => {});
    setSoundBtn(v);
  });

  function wireCompare(el, c) {
    const box = el.querySelector('.compare');
    const after = box.querySelector('.after');
    const handle = box.querySelector('.handle');
    const range = box.querySelector('input');
    const set = (v) => { after.style.clipPath = `inset(0 0 0 ${v}%)`; handle.style.left = v + '%'; };
    range.addEventListener('input', () => set(range.value));
    range.tabIndex = -1;
    range.addEventListener('keydown', (e) => e.preventDefault());  // sliders are mouse/touch only; arrow keys still change slides
    set(50);
    if (c.corners) { box.classList.add('geo'); GEO.push({ box, c }); }
    if (c.alts) {
      c.alts.forEach((a) => { const im = new Image(); im.src = a.src; });
      box.querySelectorAll('.alts button').forEach((b) => b.addEventListener('click', (e) => {
        e.stopPropagation();
        const a = c.alts[+b.dataset.i];
        box.querySelector('.after').style.backgroundImage = `url("${a.src}")`;
        box.querySelectorAll('.alts button').forEach((x) => x.classList.toggle('on', x === b));
      }));
    }
    if (c.overlay) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'geo-overlay'); el.appendChild(svg);
      OVERLAYS.push({ svg, ids: c.overlay, prefs: c.labelPrefs || {} });
    }
    [['before', c.before], ['after', c.after]].forEach(([cls, src]) => {
      const img = new Image();
      img.onload = () => {
        if (cls === 'before' && !c.corners) fitCompare(box, img.naturalWidth / img.naturalHeight);
        const d = box.querySelector('.' + cls);
        d.style.backgroundImage = `url("${src}")`;
        d.querySelector('.ph').remove();
      };
      img.src = src;
    });
  }

  // Place site labels so they don't overlap each other, the site dots or other map labels.
  function declutter() {
    if (!map) return;
    const vis = labelMarkers.filter((l) => l.el.style.display !== 'none');
    const pts = vis.map((l) => map.project(l.ll));
    const hz = [];
    hazardMarkers.forEach((el) => {
      el.style.marginTop = '0px';
      if (el.style.display === 'none') return;
      let r = el.getBoundingClientRect(), shift = 0;
      while (hz.some((o) => !(r.right < o[0] || r.left > o[2] || r.bottom + shift < o[1] || r.top + shift > o[3])) && shift > -80) shift -= 4;
      el.style.marginTop = shift + 'px';
      hz.push([r.left, r.top + shift, r.right, r.bottom + shift]);
    });
    const obstacles = [];
    [...hazardMarkers, ...contextMarkers.map((c) => c.el), ...perimMarkers.map((p) => p.el)].forEach((el) => {
      if (el.style.display === 'none' || !el.isConnected) return;
      const r = el.getBoundingClientRect(); if (r.width) obstacles.push([r.left, r.top, r.right, r.bottom]);
    });
    const mapR = map.getContainer().getBoundingClientRect();
    pts.forEach((q) => obstacles.push([q.x + mapR.left - 7, q.y + mapR.top - 7, q.x + mapR.left + 7, q.y + mapR.top + 7]));
    const hit = (b) => obstacles.some((o) => !(b[2] < o[0] || b[0] > o[2] || b[3] < o[1] || b[1] > o[3]));
    vis.forEach((l, i) => {
      const w = l.el.offsetWidth, h = l.el.offsetHeight, g = 9;
      const cand = [[g + w / 2, 0], [-(g + w / 2), 0], [0, -(h / 2 + g)], [0, h / 2 + g],
        [g + w / 2, -(h * 0.8)], [g + w / 2, h * 0.8], [-(g + w / 2), -(h * 0.8)], [-(g + w / 2), h * 0.8],
        [0, -(h * 1.5 + g)], [0, h * 1.5 + g]];
      const cx = pts[i].x + mapR.left, cy = pts[i].y + mapR.top;
      const box = (o) => [cx + o[0] - w / 2 - 2, cy + o[1] - h / 2 - 1, cx + o[0] + w / 2 + 2, cy + o[1] + h / 2 + 1];
      const pick = cand.find((o) => !hit(box(o))) || cand[0];
      l.marker.setOffset(pick);
      obstacles.push(box(pick));
    });
  }

  function updateGeo() {
    if (!map) return;
    if (POLYDATA) OVERLAYS.forEach(({ svg, ids, prefs }) => {
      const col = { hazard: '#D67854', informal: COLORS.informal, cleared: COLORS.cleared, resettle: '#8C6BFF', upgraded: COLORS.upgraded, other: '#F2F2EE' };
      let out = '';
      const labels = [];
      const feats = POLYDATA.features.filter((f) => ids.includes(f.properties.id))
        .concat(((HAZDATA && HAZDATA.features) || []).filter((f) => ids.includes(f.properties.id) && /Polygon/.test(f.geometry.type)).map((f) => ({ geometry: f.geometry, properties: { id: f.properties.id, name: ({ meknes_landfill: 'Landfill', lafarge_meknes: 'Cement plant', nzala_quarry_plant: 'Quarry' })[f.properties.id] || 'Hazard', _cat: 'hazard' } })));
      feats.forEach((f) => {
        const p = f.properties, cat = p._cat;
        const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
        let best = null, bestA = 0;
        polys.forEach((rings) => rings.forEach((ring, ri) => {
          const pts = ring.map((ll) => map.project(ll));
          out += `<path d="M${pts.map((q) => q.x.toFixed(1) + ',' + q.y.toFixed(1)).join('L')}Z" stroke="${col[cat] || col.other}" ${cat === 'cleared' ? 'stroke-dasharray="7 5"' : ''} ${p.uncertain ? 'stroke-dasharray="2 4"' : ''}/>`;
          if (ri === 0) {
            const a = Math.abs(pts.reduce((s2, q, i) => (i ? s2 + (pts[i - 1].x * q.y - q.x * pts[i - 1].y) : 0), 0));
            if (a > bestA) { bestA = a; best = pts; }
          }
        }));
        if (best) labels.push({ id: p.id, name: (p.name || p.id).replace(/ \((Ouislane|unconfirmed)\)$/, ''), pts: best });
      });
      // Place each label just outside its polygon, avoiding every polygon and earlier labels.
      const allRings = labels.map((l) => l.pts);
      const inside = (x, y, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const a = r[i], b = r[j]; if ((a.y > y) !== (b.y > y) && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) c = !c; } return c; };
      const placed = [];
      labels.forEach((l) => {
        const xs = l.pts.map((q) => q.x), ys = l.pts.map((q) => q.y);
        const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
        const w = l.name.length * 7.6 + 6, h = 18, g = 7;
        // where a horizontal / vertical line crosses this polygon's edge
        const rowX = (y) => { const c = []; l.pts.forEach((p, i) => { const q = l.pts[(i + 1) % l.pts.length]; if ((p.y > y) !== (q.y > y)) c.push(p.x + ((y - p.y) * (q.x - p.x)) / (q.y - p.y)); }); return c; };
        const colY = (x) => { const c = []; l.pts.forEach((p, i) => { const q = l.pts[(i + 1) % l.pts.length]; if ((p.x > x) !== (q.x > x)) c.push(p.y + ((x - p.x) * (q.y - p.y)) / (q.x - p.x)); }); return c; };
        const cands = [];
        const pref = prefs[l.id];
        if (pref) {
          const y = y0 + (y1 - y0) * (pref.f ?? 0.5), c = rowX(y);
          if (c.length) cands.push(pref.side === 'left' ? [Math.min(...c) - g - w / 2, y] : [Math.max(...c) + g + w / 2, y]);
        }
        [0.5, 0.35, 0.65, 0.2, 0.8].forEach((f) => {
          const y = y0 + (y1 - y0) * f, c = rowX(y);
          if (c.length) { cands.push([Math.max(...c) + g + w / 2, y]); cands.push([Math.min(...c) - g - w / 2, y]); }
        });
        [0.5, 0.35, 0.65].forEach((f) => {
          const x = x0 + (x1 - x0) * f, c = colY(x);
          if (c.length) { cands.push([x, Math.min(...c) - g - h / 2]); cands.push([x, Math.max(...c) + g + h / 2]); }
        });
        const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
        cands.push([cx, y0 - g - h / 2], [cx, y1 + g + h / 2], [x1 + g + w / 2, cy], [x0 - g - w / 2, cy]);
        const ok = ([x, y]) => {
          const bx = [x - w / 2, x + w / 2], by = [y - h / 2, y + h / 2];
          if (bx[0] < 4 || by[0] < 4 || bx[1] > window.innerWidth - 4 || by[1] > window.innerHeight - 80) return false;
          const samples = [[bx[0], by[0]], [bx[1], by[0]], [bx[0], by[1]], [bx[1], by[1]], [x, y], [bx[0], y], [bx[1], y], [x, by[0]], [x, by[1]]];
          if (samples.some(([sx, sy]) => allRings.some((r) => inside(sx, sy, r)))) return false;
          return !placed.some((b) => !(bx[1] < b[0] || bx[0] > b[2] || by[1] < b[1] || by[0] > b[3]));
        };
        const pos = (pref && cands.length && ok(cands[0]) ? cands[0] : null) || cands.find(ok) || cands[0];
        placed.push([pos[0] - w / 2, pos[1] - h / 2, pos[0] + w / 2, pos[1] + h / 2]);
        out += `<text x="${pos[0].toFixed(1)}" y="${pos[1].toFixed(1)}">${l.name}</text>`;
      });
      svg.innerHTML = out;
    });
    GEO.forEach(({ box, c }) => {
      const [tl, tr, br, bl] = c.corners.map((ll) => map.project(ll));
      const w = Math.hypot(tr.x - tl.x, tr.y - tl.y), h = Math.hypot(bl.x - tl.x, bl.y - tl.y);
      const ang = Math.atan2(tr.y - tl.y, tr.x - tl.x);
      const cx = (tl.x + br.x) / 2, cy = (tl.y + br.y) / 2;
      Object.assign(box.style, { left: (cx - w / 2) + 'px', top: (cy - h / 2) + 'px', width: w + 'px', height: h + 'px',
        right: 'auto', bottom: 'auto', transform: `rotate(${ang}rad)` });
    });
  }

  function fitCompare(box, ar) {
    const size = () => {
      const host = box.parentElement.getBoundingClientRect();
      const maxW = Math.min(window.innerWidth * 0.56, 900), maxH = host.height - 96;
      let w = maxW, h = w / ar;
      if (h > maxH) { h = maxH; w = h * ar; }
      Object.assign(box.style, { width: w + 'px', height: h + 'px', bottom: 'auto', top: ((host.height - h) / 2) + 'px' });
    };
    size();
    window.addEventListener('resize', size);
  }

  /* ---------- Bottom timeline ---------- */
  const ticksEl = document.getElementById('nav-ticks');
  const cursor = document.getElementById('nav-cursor');
  const pos = (i) => (TICKS.length === 1 ? 50 : 2 + (i / (TICKS.length - 1)) * 96);
  TICKS.forEach((t, i) => {
    const d = document.createElement('div');
    d.className = 'tick' + (VSB_TICKS.includes(i) ? ' vsb' : '');
    d.style.left = pos(i) + '%';
    d.innerHTML = `<i></i><span>${t}</span>`;
    d.addEventListener('click', () => {
      const j = SLIDES.findIndex((s) => s.tick === i);
      if (j >= 0) go(j);
    });
    ticksEl.appendChild(d);
  });

  /* ---------- Chapter dots (grouped by chapter, name on hover) ---------- */
  const dotsEl = document.createElement('div');
  dotsEl.id = 'nav-dots';
  document.getElementById('nav-timeline').appendChild(dotsEl);
  const DOT_GROUP = (c) => (c === 'Meknes in context' ? 'Introduction' : c);
  const dots = [];
  let grp = null, gName = null;
  SLIDES.forEach((s, i) => {
    const name = DOT_GROUP(s.chapter);
    if (name !== gName) {
      grp = document.createElement('div');
      grp.className = 'grp';
      grp.dataset.title = name;
      dotsEl.appendChild(grp);
      gName = name;
    }
    const d = document.createElement('i');
    d.title = '';
    d.addEventListener('click', () => go(i));
    grp.appendChild(d);
    dots.push(d);
  });

  /* ---------- Navigation ---------- */
  function go(i) {
    current = Math.max(0, Math.min(SLIDES.length - 1, i));
    const s = SLIDES[current];
    document.querySelectorAll('.slide').forEach((el, j) => el.classList.toggle('active', j === current));
    document.getElementById('nav-chapter').textContent = s.chapter;
    document.getElementById('nav-count').textContent =
      String(current + 1).padStart(2, '0') + ' / ' + String(SLIDES.length).padStart(2, '0');
    cursor.style.left = pos(s.tick) + '%';
    dots.forEach((d, k) => { d.classList.toggle('on', k === current); d.classList.toggle('past', k < current); });
    [...dotsEl.children].forEach((g) => g.classList.toggle('here', g.contains(dots[current])));
    document.getElementById('nav-count').textContent =
      (TICKS[s.tick] ? TICKS[s.tick] + '  ·  ' : '') + String(current + 1).padStart(2, '0') + ' / ' + String(SLIDES.length).padStart(2, '0');
    document.body.classList.toggle('dim', !!(s.map && s.map.dim));
    document.body.classList.toggle('on-refs', s.id === 'sources');
    document.body.classList.toggle('on-last', current === SLIDES.length - 1);
    document.getElementById('next').innerHTML = current === SLIDES.length - 1 ? 'Start over \u21BA' : '&rarr;';
    document.body.classList.toggle('no-labels', !!(s.map && s.map.noLabels));
    document.querySelectorAll('.slide video').forEach((v) => {
      if (v.closest('.slide').classList.contains('active')) {
        v.preload = 'auto'; v.currentTime = 0; v.muted = !!window.__muted;
        const p = v.play();
        // Browsers can refuse sound before the reader has clicked anything: fall back to muted, with the button to turn sound on.
        if (p) p.catch(() => { v.muted = true; v.play().catch(() => {}); }).finally(() => setSoundBtn(v));
        setSoundBtn(v);
      } else v.pause();
    });
    [...ticksEl.children].forEach((t, k) => t.classList.toggle('past', k <= s.tick));
    document.getElementById('legend').classList.toggle('hidden', s.type !== 'map' || (s.map && s.map.legend === false && s.map.context !== true));
    document.body.classList.toggle('shade-off', s.map && s.map.shade === false);
    document.getElementById('notes-body').textContent = s.notes || '';
    try { history.replaceState(null, '', '#' + (current + 1)); } catch (e) { /* file:// in some browsers */ }
    applyMap(s);
    if (s.timeline) s.setEra(Math.max(0, s._era), true);
  }

  document.getElementById('prev').addEventListener('click', () => go(current - 1));
  document.getElementById('next').addEventListener('click', () => go(current === SLIDES.length - 1 ? 0 : current + 1));
  document.addEventListener('keydown', (e) => {
    if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); go(current + 1); }
    else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); go(current - 1); }
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(SLIDES.length - 1);
    else if (e.key === 'f' || e.key === 'F') {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
      else document.exitFullscreen();
    }
    else if (e.key === 'n' || e.key === 'N') document.getElementById('notes').classList.toggle('hidden');
    else if (e.key === '?') document.getElementById('help').classList.toggle('hidden');
  });

  /* ---------- Map ---------- */
  function initMap() {
    if (typeof maplibregl === 'undefined') { console.warn('MapLibre not loaded (offline?)'); return; }
    map = new maplibregl.Map({
      container: 'map',
      style: {
        version: 8,
        sources: {
          imagery: {
            type: 'raster', tileSize: 256, maxzoom: 19,
            tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
            attribution: 'Imagery: Esri, Maxar, Earthstar Geographics · Railway: © OpenStreetMap contributors',
          },
        },
        layers: [{ id: 'imagery', type: 'raster', source: 'imagery',
          paint: { 'raster-saturation': -1, 'raster-contrast': 0.05, 'raster-brightness-min': 0.12, 'raster-saturation-transition': { duration: 800 } } }],
      },
      center: SLIDES[0].map.center, zoom: SLIDES[0].map.zoom,
      attributionControl: { compact: false },
      keyboard: false, scrollZoom: false, dragRotate: false,
    });

    map.on('load', async () => {
      const [polys, pts, perim, vsbContracts, historicConfig, preMarjaneSites] = await Promise.all([
        loadJSON('data/sites_polygons.geojson'),
        loadJSON('data/sites_points.geojson'),
        loadJSON('data/perimeter.geojson'),
        loadJSON('data/vsb_contracts_2004.geojson'),
        loadJSON('data/historic_maps.json'),
        loadJSON('data/bidonvilles_pre_marjane.geojson'),
      ]);
      // The georeferencing tool exports this small config file. It can add or update
      // historic overlays without editing the code in this file.
      if (historicConfig && historicConfig.maps) Object.assign(HISTORIC, historicConfig.maps);
      const hazards = await loadJSON('data/hazards.geojson');
      // Hidden for now (data kept in /data): air base, Riad Ouislane new town, Hay Zitoune district
      const HIDDEN = ['air_base', 'riad_ouislane_new', 'hay_zitoune'];
      [polys, pts, hazards].forEach((fc) => { if (fc && fc.features) fc.features = fc.features.filter((f) => !HIDDEN.includes((f.properties || {}).id)); });
      HAZDATA = hazards;
      // City-context outlines traced in the review tool (medina, ville nouvelle, quartier militaire)
      // replace the rough built-in ones and are kept out of the site layers.
      const CTX_IDS = { medina: 'medina', ville_nouvelle: 'vn', quartier_militaire: 'qm', imperial_city: 'imp' };
      if (polys && polys.features) {
        const mine = polys.features.filter((f) => CTX_IDS[f.properties.id]);
        polys.features = polys.features.filter((f) => !CTX_IDS[f.properties.id]);
        const keys = new Set(mine.map((f) => CTX_IDS[f.properties.id]));
        CONTEXT.features = CONTEXT.features.filter((c) => !(c.properties.g === 'city' && keys.has(c.properties.k)));
        mine.forEach((f) => CONTEXT.features.push({ type: 'Feature', properties: { k: CTX_IDS[f.properties.id], g: 'city', name: f.properties.name }, geometry: f.geometry }));
        // Traced outlines are unlabelled; the legend explains them
        for (let i = CONTEXT_LABELS.length - 1; i >= 0; i--) if (CONTEXT_LABELS[i].g === 'city' && keys.has(CONTEXT_LABELS[i].key)) CONTEXT_LABELS.splice(i, 1);
        // One label per part, at the centroid of its largest piece (shown on the dual-city slide only)
        const PART_NAMES = { medina: 'Medina', vn: 'Ville nouvelle', qm: 'Quartier militaire', imp: 'Imperial city' };
        const areaOf = (r) => Math.abs(r.reduce((a, p, i) => (i ? a + (r[i - 1][0] * p[1] - p[0] * r[i - 1][1]) : 0), 0));
        keys.forEach((k) => {
          const rings = mine.filter((f) => CTX_IDS[f.properties.id] === k).map((f) => f.geometry.coordinates[0]);
          const big = rings.sort((a, b) => areaOf(b) - areaOf(a))[0]; const pts = big.slice(0, -1);
          const c = [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length];
          CONTEXT_LABELS.push({ g: 'city', key: k, text: PART_NAMES[k], sub: '', at: c, anchor: 'center', part: true });
        });
        if (pts && pts.features) pts.features = pts.features.filter((f) => !CTX_IDS[f.properties.id]);
      }
      const pointData = normalize(pts || DEMO_POINTS);
      map.getSource('context') && map.getSource('context').setData(CONTEXT);
      Object.entries(HISTORIC).forEach(([k, h]) => {
        map.addSource('hist-' + k, { type: 'image', url: h.url, coordinates: h.coords });
        map.addLayer({ id: 'hist-' + k, type: 'raster', source: 'hist-' + k,
          layout: { visibility: 'none' }, paint: Object.assign({ 'raster-opacity': 1, 'raster-fade-duration': 0 }, h.gray ? { 'raster-saturation': -1, 'raster-brightness-min': 0.12 } : {}) });
      });
      map.addSource('cone', { type: 'geojson', data: EMPTY });
      map.addLayer({ id: 'cone-fill', type: 'fill', source: 'cone', paint: { 'fill-color': '#FFFFFF', 'fill-opacity': 0.08 } });
      map.addLayer({ id: 'cone-line', type: 'line', source: 'cone', paint: { 'line-color': '#FFFFFF', 'line-width': 1.4, 'line-dasharray': [3, 2] } });
      POLYDATA = normalize(polys || EMPTY);
      map.addSource('polys', { type: 'geojson', data: POLYDATA });
      map.addSource('points', { type: 'geojson', data: pointData });
      map.addSource('pre-marjane-sites', { type: 'geojson', data: preMarjaneSites || EMPTY });
      map.addSource('perimeter', { type: 'geojson', data: perim || EMPTY });

      const catColor = ['match', ['get', '_cat'],
        'informal', COLORS.informal, 'resettle', COLORS.resettle, 'cleared', COLORS.cleared,
        'upgraded', COLORS.upgraded, COLORS.other];

      // Perimeter (dotted). Feature property "year" picks which line shows.
      // year 2011 = urban perimeter c. 2010 (Mechkouri carte 8), dotted
      // year 2026 = urban commune boundaries today (OSM), solid
      // year 0    = rural commune (Dkhissa), grey dashed
      map.addLayer({ id: 'perimeter-rural', type: 'line', source: 'perimeter', filter: ['==', ['get', 'year'], -1],
        layout: { 'line-join': 'round' }, paint: { 'line-color': '#C9CBD0', 'line-width': 1.4, 'line-dasharray': [3, 2], 'line-opacity': 0.85 } });
      map.addLayer({ id: 'perimeter-today', type: 'line', source: 'perimeter', filter: ['==', ['get', 'year'], -1],
        layout: { 'line-join': 'round' }, paint: { 'line-color': COLORS.perimeter, 'line-width': 1.6, 'line-opacity': 0.9 } });
      map.addLayer({ id: 'perimeter', type: 'line', source: 'perimeter', filter: ['==', ['get', 'year'], -1],
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': COLORS.perimeter, 'line-width': 3, 'line-dasharray': [0.1, 2.2] } });
      PERIM_LABELS.forEach((l) => {
        const el = document.createElement('div'); el.className = 'ctx-label perim' + (l.rural ? ' rural' : '');
        el.textContent = l.text; el.style.display = 'none';
        new maplibregl.Marker({ element: el, anchor: 'center' }).setLngLat(l.at).addTo(map);
        perimMarkers.push({ year: l.year, el });
      });

      // Hazards: hatched polygons (landfill, cement plant, quarries…). Shown on slides with map.hazards = true.
      const hz = 16, hzData = new Uint8Array(hz * hz * 4);
      for (let y = 0; y < hz; y++) for (let x = 0; x < hz; x++) {
        const on = ((x + y) % 8) < 2, i = (y * hz + x) * 4;
        hzData.set(on ? [214, 120, 84, 140] : [214, 120, 84, 12], i);
      }
      map.addImage('hatch', { width: hz, height: hz, data: hzData });
      const mz = 12, mzData = new Uint8Array(mz * mz * 4);   // cross-hatch for military land
      for (let y = 0; y < mz; y++) for (let x = 0; x < mz; x++) {
        const on = (x % 12 < 1.5) || (y % 12 < 1.5), i = (y * mz + x) * 4;
        mzData.set(on ? [214, 120, 84, 120] : [214, 120, 84, 10], i);
      }
      map.addImage('crosshatch', { width: mz, height: mz, data: mzData });
      map.addSource('hazards', { type: 'geojson', data: hazards || EMPTY });
      map.addLayer({ id: 'hz-fill', type: 'fill', source: 'hazards', filter: ['==', ['geometry-type'], 'Polygon'], layout: { visibility: 'none' }, paint: { 'fill-pattern': ['match', ['get', 'type'], 'military', 'crosshatch', 'hatch'] } });
      map.addLayer({ id: 'hz-line', type: 'line', source: 'hazards', layout: { visibility: 'none', 'line-join': 'round', 'line-cap': 'round' },
        paint: { 'line-color': '#D67854', 'line-opacity': 0.7, 'line-width': ['case', ['==', ['geometry-type'], 'LineString'], 1.8, 1.2] } });
      ((hazards && hazards.features) || []).forEach((f) => {
        const ring = f.geometry.type === 'Polygon' ? f.geometry.coordinates[0] : null;
        const top = f.properties.label_at || (ring && ring.reduce((a, p) => (p[1] > a[1] ? p : a), ring[0]));
        if (!top) return;
        const el = document.createElement('div');
        el.className = 'ctx-label hazard'; el.textContent = f.properties.short || f.properties.name; el.style.display = 'none';
        new maplibregl.Marker({ element: el, anchor: 'bottom', offset: [0, -4] }).setLngLat(top).addTo(map);
        hazardMarkers.push(el);
      });

      // Context: river + historic medina + French ville nouvelle (context slides only)
      map.addSource('context', { type: 'geojson', data: CONTEXT });
      map.addLayer({ id: 'ctx-river-halo', type: 'line', source: 'context', filter: ['==', ['get', 'k'], 'river'],
        layout: { 'line-cap': 'round', 'line-join': 'round', visibility: 'none' },
        paint: { 'line-color': '#111214', 'line-width': 6, 'line-opacity': 0.5, 'line-dasharray': [0, 1.17] } });
      map.addLayer({ id: 'ctx-river', type: 'line', source: 'context', filter: ['==', ['get', 'k'], 'river'],
        layout: { 'line-cap': 'round', 'line-join': 'round', visibility: 'none' },
        paint: { 'line-color': '#274DEA', 'line-width': 3.5, 'line-dasharray': [0, 2] } });
      map.addLayer({ id: 'ctx-border', type: 'line', source: 'context', filter: ['==', ['get', 'k'], 'border'],
        layout: { 'line-join': 'round', visibility: 'none' },
        paint: { 'line-color': '#FFFFFF', 'line-width': 2.2, 'line-opacity': 1, 'line-dasharray': [3, 1.5] } });
      map.addLayer({ id: 'ctx-zones-fill', type: 'fill', source: 'context', filter: ['==', ['geometry-type'], 'Polygon'],
        layout: { visibility: 'none' }, paint: { 'fill-color': ['case', ['==', ['get', 'g'], 'city'], '#C2A36B', '#E293CD'], 'fill-opacity': 0.07 } });
      map.addLayer({ id: 'ctx-zones', type: 'line', source: 'context', filter: ['==', ['geometry-type'], 'Polygon'],
        layout: { 'line-join': 'round', visibility: 'none' },
        paint: { 'line-color': ['case', ['==', ['get', 'g'], 'city'], '#C2A36B', '#E293CD'], 'line-width': 2 } });
      map.addLayer({ id: 'ctx-cities', type: 'circle', source: 'context', filter: ['all', ['==', ['get', 'k'], 'city'], ['!=', ['get', 'name'], 'Rabat']],
        layout: { visibility: 'none' },
        paint: { 'circle-radius': ['case', ['get', 'main'], 6, 3.5], 'circle-color': ['case', ['get', 'main'], '#FFFFFF', '#C9CBD0'],
                 'circle-stroke-color': '#1F2023', 'circle-stroke-width': 1.5 } });

      // 2004 VSB contract locations: separate from the lime settlement layer.
      // Points are approximate city / administrative-area centers, not contract boundaries.
      map.addSource('vsb-contracts', { type: 'geojson', data: vsbContracts || EMPTY });
      map.addLayer({ id: 'vsb-contract-glow', type: 'circle', source: 'vsb-contracts',
        layout: { visibility: 'none' },
        paint: { 'circle-radius': 24, 'circle-color': '#E8B978', 'circle-opacity': 0.42, 'circle-blur': 0.75 } });
      map.addLayer({ id: 'vsb-contract-ring', type: 'circle', source: 'vsb-contracts',
        layout: { visibility: 'none' },
        paint: { 'circle-radius': 8, 'circle-color': '#E8B978', 'circle-opacity': 0.88,
          'circle-stroke-color': '#FFE2B2', 'circle-stroke-width': 1.4 } });
      map.addLayer({ id: 'vsb-contract-core', type: 'circle', source: 'vsb-contracts',
        layout: { visibility: 'none' },
        paint: { 'circle-radius': 2.7, 'circle-color': '#FFF1D8',
          'circle-stroke-color': '#342D24', 'circle-stroke-width': 1 } });
      // City names for the contract points; placed without overlaps by declutterVsb()
      ((vsbContracts && vsbContracts.features) || []).forEach((f) => {
        const el = document.createElement('div');
        el.className = 'ctx-label minor vsb-name';
        el.textContent = f.properties.name; el.style.display = 'none';
        const marker = new maplibregl.Marker({ element: el, anchor: 'center' }).setLngLat(f.geometry.coordinates).addTo(map);
        vsbMarkers.push({ el, marker, ll: f.geometry.coordinates, name: f.properties.name });
      });

      CONTEXT_LABELS.forEach((l) => {
        const el = document.createElement('div');
        el.className = 'ctx-label' + (l.g === 'city' && !l.river ? ' historic' : '') + (l.part ? ' part' : '') + (l.river ? ' river' : '') + (l.city ? ' city' : '') + (l.minor ? ' minor' : '') + (l.terrain ? ' terrain' : '') + (l.country ? ' country' : '') + (l.small ? ' small' : '');
        el.innerHTML = l.star ? `${l.text} <span class="star" title="Capital">★</span>` : l.text + (l.sub ? `<small>${l.sub}</small>` : '');
        el.style.display = 'none';
        const m = new maplibregl.Marker({ element: el, anchor: l.anchor, offset: l.offset || [0, 0] }).setLngLat(l.at).addTo(map);
        contextMarkers.push({ g: l.g, el, key: l.key, part: !!l.part });
      });

      // Polygons: halo + outline; cleared sites dashed.
      map.addLayer({ id: 'poly-fill', type: 'fill', source: 'polys',
        paint: { 'fill-color': catColor, 'fill-opacity': 0.08 } });
      map.addLayer({ id: 'poly-halo', type: 'line', source: 'polys',
        paint: { 'line-color': '#111214', 'line-width': 4, 'line-opacity': 0.6 } });
      map.addLayer({ id: 'poly-line', type: 'line', source: 'polys', filter: ['!=', ['get', '_cat'], 'cleared'],
        paint: { 'line-color': catColor, 'line-width': ['case', ['==', ['get', '_cat'], 'upgraded'], 1, 2] } });
      map.addLayer({ id: 'poly-cleared', type: 'line', source: 'polys', filter: ['==', ['get', '_cat'], 'cleared'],
        paint: { 'line-color': COLORS.cleared, 'line-width': 2, 'line-dasharray': [2, 2] } });
      // Unconfirmed sites (feature property uncertain = true): dotted outline, no confirmation implied
      map.addLayer({ id: 'poly-uncertain', type: 'line', source: 'polys', filter: ['==', ['get', 'uncertain'], true],
        layout: { 'line-cap': 'round' }, paint: { 'line-color': catColor, 'line-width': 2.2, 'line-dasharray': [0.1, 2] } });

      // Points
      catColorExpr = catColor;
      ptsStrokeExpr = ['case', ['==', ['get', '_cat'], 'resettle'], 'rgba(255,255,255,.7)', '#111214'];
      map.addLayer({ id: 'pts', type: 'circle', source: 'points',
        paint: { 'circle-radius': 6, 'circle-color': catColor,
          'circle-stroke-color': ptsStrokeExpr,
          'circle-stroke-width': 1.5 } });

      // Historical bidonville locations digitized from the pre-Marjane scan.
      // All locations use one shared symbol: approximate points, not settlement boundaries.
      // Soft outer glow + brighter inner halo + crisp core. All points share one lime style.
      map.addLayer({ id: 'pre-marjane-glow', type: 'circle', source: 'pre-marjane-sites',
        layout: { visibility: 'none' },
        paint: { 'circle-radius': 9, 'circle-color': '#B6DB00', 'circle-opacity': 0.3, 'circle-blur': 0.8 } });
      map.addLayer({ id: 'pre-marjane-halo', type: 'circle', source: 'pre-marjane-sites',
        layout: { visibility: 'none' },
        paint: { 'circle-radius': 4.5, 'circle-color': '#DFFF55', 'circle-opacity': 0.4, 'circle-blur': 0.4 } });
      map.addLayer({ id: 'pre-marjane-points', type: 'circle', source: 'pre-marjane-sites',
        layout: { visibility: 'none' },
        paint: { 'circle-radius': 2.6, 'circle-color': '#B6DB00', 'circle-opacity': 1,
          'circle-stroke-color': '#F1FFAF', 'circle-stroke-width': 0.8 } });

      // Labels as HTML markers (no font server needed)
      pointData.features.forEach((f) => {
        const el = document.createElement('div');
        el.className = 'map-label';
        el.textContent = f.properties.name + (f.properties.demo ? ' (approx.)' : '');
        const m = new maplibregl.Marker({ element: el, anchor: 'center', offset: [60, 0] })
          .setLngLat(f.geometry.coordinates).addTo(map);
        labelMarkers.push({ id: f.properties.id, marker: m, el, ll: f.geometry.coordinates });
      });

      map.on('click', 'pre-marjane-points', (e) => {
        const p = e.features[0].properties;
        new maplibregl.Popup({ closeButton: false })
          .setLngLat(e.lngLat)
          .setHTML(`<b>${p.name || 'Bidonville'}</b>`)
          .addTo(map);
      });
      map.on('mouseenter', 'pre-marjane-points', () => (map.getCanvas().style.cursor = 'pointer'));
      map.on('mouseleave', 'pre-marjane-points', () => (map.getCanvas().style.cursor = ''));
      ['pts', 'poly-fill'].forEach((layer) => {
        map.on('click', layer, (e) => {
          const p = e.features[0].properties;
          new maplibregl.Popup({ closeButton: false })
            .setLngLat(e.lngLat)
            .setHTML(`<b>${p.name || p.id}</b>`)
            .addTo(map);
        });
        map.on('mouseenter', layer, () => (map.getCanvas().style.cursor = 'pointer'));
        map.on('mouseleave', layer, () => (map.getCanvas().style.cursor = ''));
      });

      mapReady = true;
      map.on('move', updateGeo); map.on('resize', updateGeo); updateGeo();
      map.on('moveend', declutter); map.on('resize', declutter);
      map.on('moveend', declutterVsb); map.on('resize', declutterVsb);
      applyMap(SLIDES[current]);
    });
  }

  function applyMap(s) {
    if (!map || !mapReady || !s.map) return;
    const m = s.map;
    if (m.bounds) {
      const cEl = document.querySelector('#slide-' + s.id + ' .card');
      const card = (cEl && cEl.offsetWidth) || Math.min(400, window.innerWidth * 0.30);
      map.fitBounds(m.bounds, { padding: Object.assign(SPLIT ? { left: 50, top: 50, right: 190, bottom: 50 } : { left: card + 48 + 50, top: 30, right: 150, bottom: 30 }, m.pad || {}), speed: 0.8, curve: 1.4, essential: true, ...(m.instant ? { duration: 0, animate: false } : {}) });
    } else {
      if (m.instant) map.jumpTo({ center: m.center, zoom: m.zoom });
      else map.flyTo({ center: m.center, zoom: m.zoom, speed: 0.8, curve: 1.4, essential: true });
    }
    // Preserve the subdued grayscale look on summary slides, but apply it to
    // the raster tiles only. Vector evidence (including the amber VSB glow)
    // stays crisp and in color above the imagery.
    const dimRaster = !!m.dim;
    map.setPaintProperty('imagery', 'raster-saturation', dimRaster ? -0.85 : (m.color ? 0 : -1));
    if (map.getSource('cone')) map.getSource('cone').setData(m.cone ? { type: 'FeatureCollection', features: [{ type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [m.cone] } }] } : EMPTY);
    map.setPaintProperty('imagery', 'raster-brightness-min', dimRaster ? 0.12 : (m.color ? 0 : 0.12));
    map.setPaintProperty('imagery', 'raster-brightness-max', dimRaster ? 0.62 : 1);
    Object.keys(HISTORIC).forEach((k) => {
      const on = m.historic === k;
      map.setLayoutProperty('hist-' + k, 'visibility', on ? 'visible' : 'none');
      if (on) map.setPaintProperty('hist-' + k, 'raster-opacity', m.histOpacity ?? 1);
    });
    document.querySelectorAll('.hist-op').forEach((el) => { el.value = Math.round((1 - (m.histOpacity ?? 1)) * 100); el.style.setProperty('--p', el.value + '%'); });

    const show = m.show === 'all' ? null : (m.show || []);
    const idFilter = show ? ['in', ['get', 'id'], ['literal', show]] : null;
    const withIds = (f) => (idFilter ? ['all', f, idFilter] : f);
    map.setFilter('pts', idFilter);
    map.setFilter('poly-fill', idFilter);
    const sure = ['!=', ['get', 'uncertain'], true];
    map.setFilter('poly-halo', withIds(sure));
    // map.solid: ids drawn with a solid outline even if cleared (e.g. before clearance)
    const solidF = ['in', ['get', 'id'], ['literal', m.solid || []]];
    map.setFilter('poly-line', withIds(['all', sure, ['any', ['!=', ['get', '_cat'], 'cleared'], solidF]]));
    map.setFilter('poly-cleared', withIds(['all', sure, ['==', ['get', '_cat'], 'cleared'], ['!', solidF]]));
    map.setFilter('poly-uncertain', withIds(['==', ['get', 'uncertain'], true]));
    // map.noPolys: hide polygon outlines, keep the site dots; map.smallDots: draw those dots like the pre-Marjane points
    ['poly-fill', 'poly-halo', 'poly-line', 'poly-cleared', 'poly-uncertain'].forEach((id) => map.setLayoutProperty(id, 'visibility', m.noPolys ? 'none' : 'visible'));
    const sd = !!m.smallDots;
    map.setPaintProperty('pts', 'circle-radius', sd ? 2.6 : 6);
    map.setPaintProperty('pts', 'circle-color', sd ? '#B6DB00' : catColorExpr);
    map.setPaintProperty('pts', 'circle-stroke-color', sd ? '#F1FFAF' : ptsStrokeExpr);
    map.setPaintProperty('pts', 'circle-stroke-width', sd ? 0.8 : 1.5);
    const py = m.perimeter || [];
    map.setFilter('perimeter', ['all', ['==', ['get', 'year'], 2011], ['in', 2011, ['literal', py]]]);
    map.setFilter('perimeter-today', ['all', ['==', ['get', 'year'], 2026], ['in', 2026, ['literal', py]]]);
    map.setFilter('perimeter-rural', ['all', ['==', ['get', 'year'], 0], ['in', 0, ['literal', py]]]);
    perimMarkers.forEach(({ year, el }) => (el.style.display = py.includes(year) ? '' : 'none'));
    document.querySelectorAll('.legend-perim').forEach((r) => (r.style.display = py.includes(+r.dataset.year) ? '' : 'none'));
    const hzVis = m.hazards ? 'visible' : 'none';
    ['hz-fill', 'hz-line'].forEach((id) => map.getLayer(id) && map.setLayoutProperty(id, 'visibility', hzVis));
    // map.hazards: true (all) or an array of hazard ids to show
    const hzIds = Array.isArray(m.hazards) ? m.hazards : null;
    const hzF = hzIds ? ['in', ['get', 'id'], ['literal', hzIds]] : null;
    if (map.getLayer('hz-fill')) map.setFilter('hz-fill', hzF ? ['all', ['==', ['geometry-type'], 'Polygon'], hzF] : ['==', ['geometry-type'], 'Polygon']);
    if (map.getLayer('hz-line')) map.setFilter('hz-line', hzF);
    hazardMarkers.forEach((el) => (el.style.display = m.hazards && !m.hideHazardLabels ? '' : 'none'));
    const lh = document.getElementById('legend-hazard'); if (lh) lh.style.display = m.hazards ? '' : 'none';
    const lm = document.getElementById('legend-military'); if (lm) lm.style.display = m.hazards ? '' : 'none';
    // context: true | 'city' | 'region' | 'country'
    // After the dual-city slide, keep the medina / ville nouvelle / river faintly visible on every map slide
    const ctxIdx = SLIDES.findIndex((x) => x.id === 'timeline');
    const faint = !m.context && ctxIdx >= 0 && SLIDES.indexOf(s) > ctxIdx;
    const ctx = m.context === true || faint ? 'city' : (m.context || null);
    map.setPaintProperty('ctx-river', 'line-opacity', faint ? 0.15 : 1);
    map.setPaintProperty('ctx-river-halo', 'line-opacity', faint ? 0 : 0.5);
    map.setPaintProperty('ctx-zones', 'line-opacity', faint ? 0 : 1);
    map.setPaintProperty('ctx-zones', 'line-color', ['case', ['==', ['get', 'g'], 'city'], faint ? '#C2A36B' : '#EFCB86', '#E293CD']);
    map.setPaintProperty('ctx-zones', 'line-width', faint ? 2 : 2.6);
    map.setPaintProperty('ctx-zones-fill', 'fill-opacity', faint ? 0.24 : 0.14);
    document.body.classList.toggle('ctx-faint', faint);
    const lc = document.getElementById('legend-core'); if (lc) lc.style.display = ctx === 'city' ? '' : 'none';
    document.body.classList.toggle('legend-core-only', m.context === true);
    // map.legendOnly: show exactly these legend rows (by data-k)
    // map.legendLabels: per-slide legend text, e.g. { informal: 'Bidonville' }
    document.querySelectorAll('#legend .legend-row').forEach((r) => {
      const sw = r.querySelector('.sw'); if (!sw) return;
      if (r.dataset.orig === undefined) r.dataset.orig = r.lastChild.textContent;
      r.lastChild.textContent = (m.legendLabels && m.legendLabels[r.dataset.k]) || r.dataset.orig;
    });
    document.querySelectorAll('#legend .legend-row').forEach((r) => {
      if (r.dataset.k === 'railway') r.style.display = 'none';
      if (m.legendOnly) r.style.display = m.legendOnly.includes(r.dataset.k) ? '' : 'none';
    });
    const ctxVis = ctx ? 'visible' : 'none';
    const vsbVis = m.vsbCities ? 'visible' : 'none';
    ['vsb-contract-glow', 'vsb-contract-ring', 'vsb-contract-core'].forEach((id) => {
      if (map.getLayer(id)) map.setLayoutProperty(id, 'visibility', vsbVis);
    });
    const preMarjaneVis = m.preMarjane ? 'visible' : 'none';
    ['pre-marjane-glow', 'pre-marjane-halo', 'pre-marjane-points'].forEach((id) => {
      if (map.getLayer(id)) map.setLayoutProperty(id, 'visibility', preMarjaneVis);
    });
    let gFilter = m.noSaiss ? ['all', ['==', ['get', 'g'], ctx || '__none'], ['!=', ['get', 'k'], 'saiss']] : ['==', ['get', 'g'], ctx || '__none'];
    // map.ctxKeys: only these traced context shapes (e.g. ['medina', 'imp']); map.noCtxLabels hides their names
    if (m.ctxKeys) gFilter = ['all', gFilter, ['in', ['get', 'k'], ['literal', m.ctxKeys]]];
    ['ctx-river-halo', 'ctx-river', 'ctx-border', 'ctx-zones-fill', 'ctx-zones', 'ctx-cities'].forEach((id) => {
      map.setLayoutProperty(id, 'visibility', ctxVis);
    });
    if (!map.__ctxBase) map.__ctxBase = Object.fromEntries(['ctx-river-halo', 'ctx-river', 'ctx-border', 'ctx-zones-fill', 'ctx-zones', 'ctx-cities'].map((id) => [id, map.getFilter(id)]));
    Object.entries(map.__ctxBase).forEach(([id, base]) => map.setFilter(id, ['all', base, gFilter]));
    vsbOn = !!m.vsbCities;
    contextMarkers.forEach(({ g, el, key, part }) => (el.style.display = g === ctx && !m.noCtxLabels && !(m.vsbCities && vsbMarkers.some((v) => el.textContent.trim().startsWith(v.name)) && !/^Casablanca/.test(el.textContent.trim())) && !(m.ctxKeys && !(part && m.ctxKeys.includes(key))) && !(m.noSaiss && /Sa\u00efss|Saïss/.test(el.textContent)) ? '' : 'none'));
    labelMarkers.forEach(({ id, el }) => {
      el.style.display = !show || show.includes(id) ? '' : 'none';
    });
    setTimeout(declutter, 0);
    setTimeout(declutterVsb, 50);
    setTimeout(declutterVsb, 900);
  }

  // Historic-map opacity slider (on historic slides)
  document.addEventListener('input', (e) => {
    if (!e.target.classList.contains('hist-op') || !map) return;
    map.setPaintProperty('hist-' + e.target.dataset.map, 'raster-opacity', 1 - e.target.value / 100);
    e.target.style.setProperty('--p', e.target.value + '%');
  });
  document.addEventListener('keydown', (e) => { if (e.target.classList && e.target.classList.contains('hist-op')) e.preventDefault(); }, true);
  document.addEventListener('pointerup', (e) => { if (e.target.matches && e.target.matches('input[type=range]')) e.target.blur(); });

  window.addEventListener('hashchange', () => {
    const n = parseInt(location.hash.replace('#', ''), 10);
    if (Number.isFinite(n) && n - 1 !== current) go(n - 1);
  });

  /* ---------- Start ---------- */
  const fromHash = parseInt((location.hash || '').replace('#', ''), 10);
  initMap();
  go(Number.isFinite(fromHash) ? fromHash - 1 : 0);
})();
