/* Pleroma : bâtiments des banques centrales en hologramme (silhouettes détaillées, sans logo ni marque), utilisés par bc-globe.js sur ordinateur. */
window.PleromaHolo = (() => {
  /* bâtiments en hologramme : silhouettes détaillées reconnaissables (sans logo ni marque). Unités : largeur ~2,4, hauteur jusqu'à ~1,9 */
  const MODELS = {};
  function model(id) {
    if (MODELS[id]) return MODELS[id];
    const S = [], F = [], seg = (a, b) => S.push([a, b]), poly = (pts, close) => { for (let i = 0; i < pts.length - (close ? 0 : 1); i++) seg(pts[i], pts[(i + 1) % pts.length]); };
    const face = q => F.push(q);
    const box = (x0, x1, y0, y1, z0, z1, f) => { const c = [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]];
      [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(([i, j]) => seg(c[i], c[j]));
      if (f !== false) { face([c[0], c[1], c[5], c[4]]); face([c[1], c[2], c[6], c[5]]); face([c[2], c[3], c[7], c[6]]); face([c[3], c[0], c[4], c[7]]); face([c[4], c[5], c[6], c[7]]); } };
    /* fenêtres d'une façade : plan z = cste (fz) ou x = cste (fx) */
    const winZ = (z, x0, x1, y0, y1, nc, nr, fw, fh) => { const cw = (x1 - x0) / nc, rh = (y1 - y0) / nr; for (let i = 0; i < nc; i++) for (let j = 0; j < nr; j++) {
      const cx = x0 + cw * (i + .5), cy = y0 + rh * (j + .5), w = cw * (fw || .5) / 2, h = rh * (fh || .6) / 2; poly([[cx - w, cy - h, z], [cx + w, cy - h, z], [cx + w, cy + h, z], [cx - w, cy + h, z]], true); } };
    const winX = (x, z0, z1, y0, y1, nc, nr, fw, fh) => { const cw = (z1 - z0) / nc, rh = (y1 - y0) / nr; for (let i = 0; i < nc; i++) for (let j = 0; j < nr; j++) {
      const cz = z0 + cw * (i + .5), cy = y0 + rh * (j + .5), w = cw * (fw || .5) / 2, h = rh * (fh || .6) / 2; poly([[x, cy - h, cz - w], [x, cy - h, cz + w], [x, cy + h, cz + w], [x, cy + h, cz - w]], true); } };
    const arcWin = (cx, y0, y1, z, w) => { const r = w / 2, p = [[cx - r, y0, z], [cx - r, y1 - r, z]]; for (let k = 0; k <= 8; k++) { const a = Math.PI - k * Math.PI / 8; p.push([cx + r * Math.cos(a), y1 - r + r * Math.sin(a), z]); } p.push([cx + r, y0, z]); poly(p); };
    /* colonne ronde (fût, base, chapiteau) */
    const col = (x, z, y0, y1, r) => { const ring = (y, rr) => { const p = []; for (let k = 0; k <= 8; k++) { const a = k * Math.PI / 4; p.push([x + rr * Math.cos(a), y, z + rr * Math.sin(a)]); } poly(p); };
      ring(y0, r * 1.4); ring(y0 + .015, r); ring(y1 - .015, r); ring(y1, r * 1.5); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4; seg([x + r * Math.cos(a), y0 + .015, z + r * Math.sin(a)], [x + r * Math.cos(a), y1 - .015, z + r * Math.sin(a)]); } };
    const steps = (x0, x1, z, n, d, h) => { for (let k = 0; k < n; k++) box(x0 - k * .02, x1 + k * .02, h * (n - 1 - k) / n, h * (n - k) / n, z - (k + 1) * d, z - k * d, false); };
    const dome = (cx, y, cz, r, ribs) => {
      for (let k = 0; k < ribs; k++) { const a = k * 2 * Math.PI / ribs; const p = []; for (let j = 0; j <= 8; j++) { const e = j * Math.PI / 16; p.push([cx + r * Math.cos(e) * Math.cos(a), y + r * Math.sin(e), cz + r * Math.cos(e) * Math.sin(a)]); } poly(p); }
      [0, .3, .55, .78].forEach(f => { const rr = r * Math.cos(f * Math.PI / 2), yy = y + r * Math.sin(f * Math.PI / 2), p = []; for (let k = 0; k <= 24; k++) { const a = k * Math.PI / 12; p.push([cx + rr * Math.cos(a), yy, cz + rr * Math.sin(a)]); } poly(p); }); };
    const drum = (cx, y0, y1, cz, r, n) => { [y0, y1].forEach(y => { const p = []; for (let k = 0; k <= 24; k++) { const a = k * Math.PI / 12; p.push([cx + r * Math.cos(a), y, cz + r * Math.sin(a)]); } poly(p); });
      for (let k = 0; k < n; k++) { const a = k * 2 * Math.PI / n; seg([cx + r * Math.cos(a), y0, cz + r * Math.sin(a)], [cx + r * Math.cos(a), y1, cz + r * Math.sin(a)]); } };
    /* tour à étages, base polygonale, avec torsion (tw, en radians sur la hauteur) */
    const tower = (cx, cz, pts, y0, y1, n, tw, every) => {
      const ring = y => { const a = tw * (y - y0) / (y1 - y0), c = Math.cos(a), s = Math.sin(a); return pts.map(([x, z]) => [cx + x * c - z * s, y, cz + x * s + z * c]); };
      const R0 = ring(y0), R1 = ring(y1);
      for (let k = 0; k <= n; k++) { const y = y0 + (y1 - y0) * k / n; if (k === 0 || k === n || k % (every || 1) === 0) poly(ring(y), true); }
      for (let i = 0; i < pts.length; i++) { const p = []; for (let k = 0; k <= n; k++) p.push(ring(y0 + (y1 - y0) * k / n)[i]); poly(p); }
      for (let i = 0; i < pts.length; i++) { const j = (i + 1) % pts.length; face([R0[i], R0[j], R1[j], R1[i]]); for (let m = 1; m < 4; m++) { const u = m / 4, p = []; for (let k = 0; k <= n; k += 2) { const r = ring(y0 + (y1 - y0) * k / n); p.push([r[i][0] + (r[j][0] - r[i][0]) * u, r[i][1], r[i][2] + (r[j][2] - r[i][2]) * u]); } poly(p); } } };
    if (id === 'fed') {   /* Washington : long bâtiment de marbre, pavillon central à piliers, aigle au-dessus de l'entrée */
      box(-1.15, 1.15, 0, .42, -.45, .45); box(-1.18, 1.18, .42, .45, -.48, .48, false);
      winZ(-.45, -1.1, -.42, .05, .38, 6, 3, .42, .62); winZ(-.45, .42, 1.1, .05, .38, 6, 3, .42, .62); winX(-1.15, -.4, .4, .05, .38, 6, 3, .42, .62); winX(1.15, -.4, .4, .05, .38, 6, 3, .42, .62);
      box(-.38, .38, 0, .56, -.58, -.45); box(-.41, .41, .56, .59, -.61, -.42, false);
      [-.27, -.09, .09, .27].forEach(x => box(x - .035, x + .035, .04, .5, -.6, -.56, false));
      [-.18, 0, .18].forEach(x => { poly([[x - .045, .04, -.585], [x + .045, .04, -.585], [x + .045, .34, -.585], [x - .045, .34, -.585]], true); poly([[x - .045, .38, -.585], [x + .045, .38, -.585], [x + .045, .46, -.585], [x - .045, .46, -.585]], true); });
      poly([[-.13, .515, -.6], [-.05, .53, -.6], [0, .545, -.6], [.05, .53, -.6], [.13, .515, -.6]]); seg([0, .5, -.6], [0, .555, -.6]);
      steps(-.42, .42, -.58, 4, .04, .04); }
    else if (id === 'bce') {   /* Francfort : deux tours vitrées torsadées de hauteurs différentes, atrium, grande halle à voûtes */
      const hall = [-1.35, 1.35, 0, .2, .3, .72]; box(...hall); box(-1.37, 1.37, .2, .22, .28, .74, false);
      for (let k = 0; k < 15; k++) { const x0 = -1.35 + k * 2.7 / 15, x1 = x0 + 2.7 / 15; [.3, .72].forEach(z => { const p = []; for (let j = 0; j <= 8; j++) { const a = Math.PI - j * Math.PI / 8; p.push([(x0 + x1) / 2 + (x1 - x0) / 2 * Math.cos(a), .22 + .07 * Math.sin(a), z]); } poly(p); }); seg([(x0 + x1) / 2, .29, .3], [(x0 + x1) / 2, .29, .72]); }
      winZ(.3, -1.35, 1.35, .03, .17, 30, 1, .5, .7);
      const ang = .5, cA = Math.cos(ang), sA = Math.sin(ang), rb = (x, z) => [x * cA - z * sA + .25, z * cA + x * sA + .5];
      const e1 = [[-.12, -.16], [.12, -.16], [.12, .3], [-.12, .3]].map(([x, z]) => rb(x, z)); [0, .34].forEach(y => poly(e1.map(([x, z]) => [x, y, z]), true)); e1.forEach(([x, z]) => seg([x, 0, z], [x, .34, z]));
      tower(-.36, -.12, [[-.26, -.11], [.22, -.13], [.26, .11], [-.22, .13]], 0, 1.9, 30, .3, 2);
      tower(.36, -.12, [[-.22, -.13], [.26, -.11], [.22, .13], [-.26, .11]], 0, 1.68, 26, -.3, 2);
      [.48, 1.02, 1.5].forEach(y => { box(-.12, .12, y, y + .05, -.24, 0, false); }); for (let y = .1; y < 1.6; y += .12) seg([-.11, y, -.24], [.11, y, -.24]); }
    else if (id === 'boe') {   /* Londres : grand mur aveugle à niches, angle arrondi à colonnes, immeuble supérieur à grand portique */
      box(-1.2, .95, 0, .26, -.7, -.69, false); box(1.19, 1.2, 0, .26, -.45, .7, false); box(-1.2, -1.19, 0, .26, -.7, .7, false); box(-1.2, 1.2, 0, .26, .69, .7, false);
      seg([-1.2, .26, -.7], [.95, .26, -.7]); seg([-1.2, 0, -.7], [.95, 0, -.7]);
      for (let x = -1.1; x < .9; x += .2) { arcWin(x, .06, .2, -.705, .07); seg([x + .1, 0, -.705], [x + .1, .26, -.705]); }
      const cc = [.95, -.45], cr = .25; [0, .26, .28].forEach(y => { const p = []; for (let k = 0; k <= 12; k++) { const a = -Math.PI / 2 + k * Math.PI / 24; p.push([cc[0] + cr * Math.cos(a), y, cc[1] + cr * Math.sin(a)]); } poly(p); });
      for (let k = 0; k <= 6; k++) { const a = -Math.PI / 2 + k * Math.PI / 12; col(cc[0] + (cr + .02) * Math.cos(a), cc[1] + (cr + .02) * Math.sin(a), 0, .24, .016); }
      box(-.85, .75, .26, .86, -.48, .45); box(-.88, .78, .86, .89, -.51, .48, false); box(-.6, .5, .89, .98, -.3, .3);
      winZ(-.48, -.85, -.42, .3, .84, 4, 5, .45, .55); winZ(-.48, .32, .75, .3, .84, 4, 5, .45, .55); winX(-.85, -.45, .42, .3, .84, 7, 5, .45, .55); winX(.75, -.45, .42, .3, .84, 7, 5, .45, .55);
      for (let k = 0; k < 6; k++) col(-.34 + k * .136, -.5, .4, .78, .022); box(-.4, .3, .78, .83, -.53, -.47, false); box(-.4, .3, .36, .4, -.53, -.47, false); }
    else if (id === 'bns') {   /* Berne : palais en pierre sur la place fédérale, arcades au rez-de-chaussée, colonnes centrales, grand toit */
      box(-.95, .95, 0, .52, -.42, .42); box(-.98, .98, .52, .55, -.45, .45, false);
      for (let k = 0; k < 9; k++) arcWin(-.84 + k * .21, .03, .19, -.425, .11);
      seg([-.95, .2, -.425], [.95, .2, -.425]); winZ(-.425, -.95, -.32, .22, .5, 3, 2, .4, .55); winZ(-.425, .32, .95, .22, .5, 3, 2, .4, .55); winX(-.95, -.42, .42, .05, .5, 5, 3, .4, .55); winX(.95, -.42, .42, .05, .5, 5, 3, .4, .55);
      for (let k = 0; k < 4; k++) col(-.24 + k * .16, -.45, .21, .5, .022); box(-.32, .32, .5, .53, -.47, -.43, false);
      winZ(-.43, -.24, .24, .24, .48, 3, 2, .35, .55);
      const ry = .86, rz = .1; poly([[-.98, .55, -.45], [-.6, ry, -rz], [.6, ry, -rz], [.98, .55, -.45]]); poly([[-.98, .55, .45], [-.6, ry, rz], [.6, ry, rz], [.98, .55, .45]]); seg([-.6, ry, -rz], [-.6, ry, rz]); seg([.6, ry, -rz], [.6, ry, rz]);
      face([[-.98, .55, -.45], [.98, .55, -.45], [.6, ry, -rz], [-.6, ry, -rz]]);
      for (let k = 0; k < 5; k++) { const x = -.5 + k * .25; poly([[x - .05, .62, -.33], [x, .7, -.27], [x + .05, .62, -.33]]); }
      poly([[-.2, .55, -.45], [0, .68, -.45], [.2, .55, -.45]]); }
    else if (id === 'boj') {   /* Tokyo : bâtiment néo-baroque en forme d'U autour d'une cour, colonnes jumelées, dôme vert */
      box(-.85, .85, 0, .46, -.05, .5); box(-.85, -.52, 0, .46, -.62, -.05); box(.52, .85, 0, .46, -.62, -.05);
      [[-.88, -.49], [.49, .88]].forEach(([a, b]) => box(a, b, .46, .49, -.65, .53, false)); box(-.88, .88, .46, .49, -.08, .53, false);
      winZ(-.62, -.85, -.52, .06, .42, 2, 3, .45, .55); winZ(-.62, .52, .85, .06, .42, 2, 3, .45, .55); winX(-.85, -.62, .5, .06, .42, 8, 3, .45, .55); winX(.85, -.62, .5, .06, .42, 8, 3, .45, .55);
      winZ(-.05, -.52, -.24, .06, .42, 2, 3, .45, .55); winZ(-.05, .24, .52, .06, .42, 2, 3, .45, .55);
      [-.2, -.14, .14, .2, -.06, .06].forEach(x => col(x, -.1, .03, .4, .018)); box(-.26, .26, .4, .45, -.13, -.07, false);
      poly([[-.26, .46, -.1], [0, .55, -.1], [.26, .46, -.1]]);
      box(-.6, -.54, 0, .16, -.9, -.84, false); box(.54, .6, 0, .16, -.9, -.84, false); seg([-.54, .14, -.87], [.54, .14, -.87]); seg([-.85, .08, -.87], [-.6, .08, -.87]); seg([.6, .08, -.87], [.85, .08, -.87]);
      drum(0, .49, .62, .22, .2, 16); dome(0, .62, .22, .2, 16); drum(0, .82, .9, .22, .04, 6); poly([[0, .9, .22], [0, .97, .22]]); }
    else if (id === 'boc') {   /* Ottawa : bâtiment en pierre encadré de deux tours de verre, reliées par un atrium vitré */
      box(-.44, .44, 0, .36, -.32, .3); box(-.46, .46, .36, .39, -.34, .32, false);
      for (let k = 0; k < 6; k++) col(-.25 + k * .1, -.34, .06, .32, .018); steps(-.3, .3, -.34, 3, .03, .05);
      winZ(-.32, -.44, -.3, .06, .32, 1, 3, .4, .5); winZ(-.32, .3, .44, .06, .32, 1, 3, .4, .5);
      [[-1.02, -.5], [.5, 1.02]].forEach(([a, b]) => { box(a, b, 0, 1.12, -.28, .5); box(a + .02, b - .02, 1.12, 1.18, -.25, .47, false);
        for (let y = .07; y < 1.12; y += .07) { seg([a, y, -.28], [b, y, -.28]); seg([a, y, .5], [b, y, .5]); seg([a, y, -.28], [a, y, .5]); seg([b, y, -.28], [b, y, .5]); }
        for (let k = 1; k < 8; k++) { const x = a + (b - a) * k / 8; seg([x, 0, -.28], [x, 1.12, -.28]); } for (let k = 1; k < 10; k++) { const z = -.28 + .78 * k / 10; seg([a, 0, z], [a, 1.12, z]); seg([b, 0, z], [b, 1.12, z]); } });
      for (let k = 0; k <= 10; k++) { const x = -.5 + k / 10; seg([x, 1.12, .3], [x, .39, -.05]); } seg([-.5, 1.12, .3], [.5, 1.12, .3]); seg([-.5, .39, -.05], [.5, .39, -.05]);
      for (let y = .5; y < 1.12; y += .1) { const z = -.05 + (y - .39) / (1.12 - .39) * .35; seg([-.5, y, z], [.5, y, z]); } }
    else if (id === 'rba') {   /* Sydney : tour moderniste de 20 étages à lames verticales sur un socle */
      box(-.72, .72, 0, .16, -.58, .58); box(-.74, .74, .16, .18, -.6, .6, false); winZ(-.58, -.72, .72, .03, .13, 12, 1, .7, .7);
      box(-.38, .38, .18, 1.72, -.3, .3); box(-.22, .22, 1.72, 1.86, -.16, .16);
      for (let y = .25; y < 1.72; y += .07) { seg([-.38, y, -.3], [.38, y, -.3]); seg([-.38, y, .3], [.38, y, .3]); seg([-.38, y, -.3], [-.38, y, .3]); seg([.38, y, -.3], [.38, y, .3]); }
      for (let k = 1; k < 10; k++) { const x = -.38 + .76 * k / 10; seg([x, .18, -.31], [x, 1.72, -.31]); seg([x, .18, .31], [x, 1.72, .31]); }
      for (let k = 1; k < 8; k++) { const z = -.3 + .6 * k / 8; seg([-.39, .18, z], [-.39, 1.72, z]); seg([.39, .18, z], [.39, 1.72, z]); } }
    else {   /* Pékin : grand bâtiment au toit incurvé évoquant un lingot, colonnade d'entrée */
      box(-1.1, 1.1, 0, .14, -.55, .55); box(-1, 1, .14, .5, -.45, .45);
      winZ(-.45, -1, -.3, .18, .46, 7, 4, .45, .5); winZ(-.45, .3, 1, .18, .46, 7, 4, .45, .5); winX(-1, -.45, .45, .18, .46, 9, 4, .45, .5); winX(1, -.45, .45, .18, .46, 9, 4, .45, .5);
      for (let k = 0; k < 6; k++) col(-.25 + k * .1, -.47, .14, .46, .016); box(-.3, .3, .46, .5, -.5, -.45, false); steps(-.32, .32, -.55, 3, .03, .14);
      const roof = (x, z) => [x, .5 + .05 + .22 * Math.pow(Math.abs(x), 2.2) * (1 - .3 * Math.abs(z / .45)), z];
      [-.45, -.22, 0, .22, .45].forEach(z => { const p = []; for (let k = 0; k <= 24; k++) p.push(roof(-1 + k / 12, z)); poly(p); });
      for (let k = 0; k <= 12; k++) { const x = -1 + k / 6, p = []; for (let j = 0; j <= 4; j++) p.push(roof(x, -.45 + j * .225)); poly(p); }
      [-1, 1].forEach(x => { seg([x, .5, -.45], roof(x, -.45)); seg([x, .5, .45], roof(x, .45)); });
      const p = []; for (let k = 0; k <= 16; k++) { const a = Math.PI - k * Math.PI / 16; p.push([.32 * Math.cos(a), .55 + .16 * Math.sin(a), 0]); } poly(p); seg([-.32, .55, 0], [.32, .55, 0]); }
    let h = 0, w = 0; S.forEach(([a, b]) => { h = Math.max(h, a[1], b[1]); w = Math.max(w, Math.abs(a[0]), Math.abs(b[0]), Math.abs(a[2]) * .8, Math.abs(b[2]) * .8); });
    return MODELS[id] = {s: S, f: F, h, w};
  }

  return {model};
})();
