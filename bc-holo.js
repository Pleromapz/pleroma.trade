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
    /* aides détaillées */
    const winZd = (z, x0, x1, y0, y1, nc, nr, fw, fh, cross) => { const cw = (x1 - x0) / nc, rh = (y1 - y0) / nr; for (let i = 0; i < nc; i++) for (let j = 0; j < nr; j++) {
      const cx = x0 + cw * (i + .5), cy = y0 + rh * (j + .5), w = cw * fw / 2, h = rh * fh / 2; poly([[cx - w, cy - h, z], [cx + w, cy - h, z], [cx + w, cy + h, z], [cx - w, cy + h, z]], true);
      seg([cx - w - .006, cy - h - .006, z], [cx + w + .006, cy - h - .006, z]); if (cross) { seg([cx, cy - h, z], [cx, cy + h, z]); seg([cx - w, cy + h * .3, z], [cx + w, cy + h * .3, z]); } } };
    const winXd = (x, z0, z1, y0, y1, nc, nr, fw, fh, cross) => { const cw = (z1 - z0) / nc, rh = (y1 - y0) / nr; for (let i = 0; i < nc; i++) for (let j = 0; j < nr; j++) {
      const cz = z0 + cw * (i + .5), cy = y0 + rh * (j + .5), w = cw * fw / 2, h = rh * fh / 2; poly([[x, cy - h, cz - w], [x, cy - h, cz + w], [x, cy + h, cz + w], [x, cy + h, cz - w]], true);
      seg([x, cy - h - .006, cz - w - .006], [x, cy - h - .006, cz + w + .006]); if (cross) { seg([x, cy - h, cz], [x, cy + h, cz]); seg([x, cy + h * .3, cz - w], [x, cy + h * .3, cz + w]); } } };
    const band = (x0, x1, y, z0, z1, o) => box(x0 - o, x1 + o, y, y + .018, z0 - o, z1 + o, false);   /* corniche ou bandeau */
    const rust = (x0, x1, y0, y1, z0, z1, n) => { for (let k = 1; k < n; k++) { const y = y0 + (y1 - y0) * k / n; seg([x0, y, z0], [x1, y, z0]); seg([x1, y, z0], [x1, y, z1]); seg([x0, y, z0], [x0, y, z1]); } };
    const pil = (x0, x1, y0, y1, z, n) => { for (let k = 0; k < n; k++) { const x = x0 + (x1 - x0) * k / (n - 1); box(x - .012, x + .012, y0, y1, z - .012, z, false); } };
    const mansard = (x0, x1, z0, z1, y, h, ins) => { const t = [[x0 + ins, y + h, z0 + ins], [x1 - ins, y + h, z0 + ins], [x1 - ins, y + h, z1 - ins], [x0 + ins, y + h, z1 - ins]], bt = [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]];
      poly(t, true); for (let i = 0; i < 4; i++) seg(bt[i], t[i]); face([bt[0], bt[1], t[1], t[0]]); face([bt[1], bt[2], t[2], t[1]]); face([bt[3], bt[0], t[0], t[3]]); };
    const dormer = (x, y, z, w, h) => { poly([[x - w, y, z], [x - w, y + h * .6, z], [x, y + h, z], [x + w, y + h * .6, z], [x + w, y, z]]); poly([[x - w * .55, y + .01, z], [x - w * .55, y + h * .5, z], [x + w * .55, y + h * .5, z], [x + w * .55, y + .01, z]]); };

    if (id === 'fed') {   /* Washington, Eccles Building : marbre blanc, 4 niveaux, pavillon central en saillie à hauts piliers, aigle, ailes symétriques */
      box(-1.2, 1.2, 0, .4, -.42, .42); band(-1.2, 1.2, .4, -.42, .42, .025); box(-1.12, 1.12, .418, .47, -.36, .36);   /* attique */
      rust(-1.2, 1.2, 0, .08, -.42, .42, 3); band(-1.2, 1.2, .08, -.42, .42, .01);
      [[-1.15, -.46], [.46, 1.15]].forEach(([a, b2]) => { winZd(-.42, a, b2, .1, .38, 7, 3, .42, .66, true); winZd(.42, a, b2, .1, .38, 7, 3, .42, .66, true); winZd(-.42, a, b2, .015, .07, 7, 1, .42, .55); });
      winXd(-1.2, -.38, .38, .1, .38, 5, 3, .42, .66, true); winXd(1.2, -.38, .38, .1, .38, 5, 3, .42, .66, true);
      box(-.42, .42, 0, .5, -.56, -.42); band(-.42, .42, .5, -.56, -.42, .02); box(-.36, .36, .518, .56, -.52, -.42);
      [-.3, -.18, -.06, .06, .18, .3].forEach(x => box(x - .028, x + .028, .02, .47, -.585, -.556, false));
      [-.24, -.12, 0, .12, .24].forEach(x => { poly([[x - .04, .03, -.57], [x + .04, .03, -.57], [x + .04, .36, -.57], [x - .04, .36, -.57]], true); seg([x, .03, -.57], [x, .36, -.57]); poly([[x - .04, .39, -.57], [x + .04, .39, -.57], [x + .04, .45, -.57], [x - .04, .45, -.57]], true); });
      poly([[-.17, .5, -.59], [-.1, .515, -.59], [-.04, .53, -.59], [0, .545, -.59], [.04, .53, -.59], [.1, .515, -.59], [.17, .5, -.59]]); poly([[-.02, .54, -.59], [0, .57, -.59], [.02, .54, -.59]]); seg([0, .49, -.59], [0, .545, -.59]);
      steps(-.46, .46, -.56, 5, .035, .05); [-.7, .7].forEach(x => { const p = []; for (let k = 0; k <= 16; k++) { const a2 = k * Math.PI / 8; p.push([x + .09 * Math.cos(a2), .01, -.75 + .05 * Math.sin(a2)]); } poly(p); }); }
    else if (id === 'bce') {   /* Francfort : tours nord (185 m) et sud (165 m) torsadées, atrium à plateformes et contreventements, Grossmarkthalle à 15 voûtes, bâtiment d'entrée en biais */
      box(-1.4, 1.4, 0, .2, .3, .74); band(-1.4, 1.4, .2, .3, .74, .01);
      for (let k = 0; k < 15; k++) { const x0 = -1.4 + k * 2.8 / 15, x1 = x0 + 2.8 / 15, xm = (x0 + x1) / 2; [.3, .52, .74].forEach(z => { const p = []; for (let j = 0; j <= 10; j++) { const a2 = Math.PI - j * Math.PI / 10; p.push([xm + (x1 - x0) / 2 * Math.cos(a2), .218 + .075 * Math.sin(a2), z]); } poly(p); }); seg([xm, .293, .3], [xm, .293, .74]); }
      winZd(.3, -1.4, 1.4, .025, .18, 30, 2, .55, .7); [-1.4, 1.4].forEach(x => { box(x - .06, x + .06, 0, .34, .4, .64); winXd(x + (x < 0 ? -.06 : .06), .4, .64, .03, .32, 3, 4, .5, .6); });
      const ang = .55, cA = Math.cos(ang), sA = Math.sin(ang), rb = (x, z) => [x * cA - z * sA + .3, z * cA + x * sA + .45];
      const e1 = [[-.13, -.3], [.13, -.3], [.13, .38], [-.13, .38]].map(([x, z]) => rb(x, z)); [0, .36].forEach(y => poly(e1.map(([x, z]) => [x, y, z]), true)); e1.forEach(([x, z]) => seg([x, 0, z], [x, .36, z]));
      for (let k = 1; k < 8; k++) { const u = k / 8, A = e1[0], B2 = e1[1]; seg([A[0] + (B2[0] - A[0]) * u, 0, A[1] + (B2[1] - A[1]) * u], [A[0] + (B2[0] - A[0]) * u, .36, A[1] + (B2[1] - A[1]) * u]); }
      const tn = [[-.3, -.1], [.24, -.13], [.3, .1], [-.24, .13]], ts = [[-.24, -.13], [.3, -.1], [.24, .13], [-.3, .1]];
      tower(-.38, -.12, tn, 0, 1.95, 44, .34, 2); tower(.38, -.12, ts, 0, 1.74, 40, -.34, 2);
      const topN = [[-.68, 1.95, -.22], [-.08, 1.95, -.25], [-.08, 2.02, -.1], [-.68, 1.98, -.02]]; poly(topN, true);
      [.42, .9, 1.38].forEach(y => { box(-.1, .1, y, y + .045, -.26, .02, false); });
      for (let y = .1; y < 1.7; y += .24) { seg([-.1, y, -.26], [.1, y + .24, -.26]); seg([.1, y, -.26], [-.1, y + .24, -.26]); }
      for (let y = .06; y < 1.72; y += .06) seg([-.1, y, -.26], [.1, y, -.26]); }
    else if (id === 'boe') {   /* Londres : mur aveugle de Soane (niches, colonnes engagées), angle « Tivoli » arrondi à colonnes corinthiennes, immeuble de Baker à 7 niveaux et grande colonnade */
      const H0 = .3;
      box(-1.25, .95, 0, H0, -.72, -.7, false); box(1.18, 1.2, 0, H0, -.47, .72, false); box(-1.25, -1.23, 0, H0, -.72, .72, false); box(-1.25, 1.2, 0, H0, .7, .72, false);
      band(-1.25, .95, H0, -.72, -.7, .015); seg([-1.25, .05, -.73], [.95, .05, -.73]);
      for (let x = -1.15; x < .9; x += .2) { arcWin(x, .08, .24, -.722, .075); col(x + .1, -.735, .05, .28, .012); }
      for (let z = -.37; z < .68; z += .2) { const p = [[1.205, .08, z - .037], [1.205, .2, z - .037]]; for (let k = 0; k <= 8; k++) { const a2 = Math.PI - k * Math.PI / 8; p.push([1.205, .2 + .037 * Math.sin(a2), z + .037 * Math.cos(a2)]); } p.push([1.205, .08, z + .037]); poly(p); }
      const cc = [.95, -.47], cr = .23; [0, .05, H0, H0 + .02].forEach(y => { const p = []; for (let k = 0; k <= 16; k++) { const a2 = -Math.PI / 2 + k * Math.PI / 32; p.push([cc[0] + cr * Math.cos(a2), y, cc[1] + cr * Math.sin(a2)]); } poly(p); });
      for (let k = 0; k <= 8; k++) { const a2 = -Math.PI / 2 + k * Math.PI / 16; col(cc[0] + (cr + .025) * Math.cos(a2), cc[1] + (cr + .025) * Math.sin(a2), .05, .28, .015); }
      const dm = []; for (let k = 0; k <= 12; k++) { const a2 = -Math.PI / 2 + k * Math.PI / 24; dm.push([cc[0] + (cr - .05) * Math.cos(a2), H0 + .1, cc[1] + (cr - .05) * Math.sin(a2)]); } poly(dm);
      box(-.9, .8, H0, .92, -.5, .46); band(-.9, .8, .92, -.5, .46, .02); box(-.65, .55, .94, 1.04, -.3, .28); band(-.65, .55, 1.04, -.3, .28, .01);
      winZd(-.5, -.9, -.42, .34, .9, 4, 7, .46, .6); winZd(-.5, .32, .8, .34, .9, 4, 7, .46, .6); winXd(-.9, -.48, .44, .34, .9, 8, 7, .46, .6); winXd(.8, -.48, .44, .34, .9, 8, 7, .46, .6);
      for (let k = 0; k < 8; k++) col(-.36 + k * .1, -.53, .46, .84, .02); box(-.42, .38, .84, .9, -.56, -.5, false); box(-.42, .38, .42, .46, -.56, -.5, false);
      winZd(-.5, -.36, .34, .48, .82, 7, 3, .45, .6); }
    else if (id === 'bns') {   /* Berne : palais néo-Renaissance sur la place fédérale, socle à arcades, colonnes jumelées, fronton, toit mansardé à lucarnes, groupe sculpté */
      box(-1, 1, 0, .52, -.44, .44); rust(-1, 1, 0, .2, -.44, .44, 5); band(-1, 1, .2, -.44, .44, .012); band(-1, 1, .52, -.44, .44, .03);
      for (let k = 0; k < 11; k++) arcWin(-.9 + k * .18, .02, .18, -.445, .1);
      winZd(-.445, -1, -.36, .23, .5, 3, 2, .42, .6, true); winZd(-.445, .36, 1, .23, .5, 3, 2, .42, .6, true); winXd(-1, -.44, .44, .23, .5, 5, 2, .42, .6, true); winXd(1, -.44, .44, .23, .5, 5, 2, .42, .6, true);
      [-.3, -.27, -.1, -.07, .07, .1, .27, .3].forEach(x => col(x, -.47, .21, .5, .014)); box(-.36, .36, .5, .54, -.49, -.44, false);
      winZd(-.445, -.24, .24, .24, .48, 3, 2, .4, .62, true);
      poly([[-.38, .55, -.49], [0, .7, -.49], [.38, .55, -.49]]); poly([[-.3, .57, -.49], [0, .67, -.49], [.3, .57, -.49]]);
      mansard(-1, 1, -.44, .44, .55, .22, .14);
      for (let k = 0; k < 6; k++) dormer(-.7 + k * .28, .6, -.36, .05, .11);
      box(-.08, .08, .77, .86, -.06, .06, false); poly([[-.1, .86, 0], [-.05, .95, 0], [0, .9, 0], [.05, .95, 0], [.1, .86, 0]]); }
    else if (id === 'boj') {   /* Tokyo : bâtiment de Tatsuno Kingo, plan en U autour d'une cour, socle bossagé, colonnes corinthiennes jumelées, dôme vert à lanterne, pavillons d'angle */
      box(-.9, .9, 0, .48, -.05, .52); box(-.9, -.52, 0, .48, -.66, -.05); box(.52, .9, 0, .48, -.66, -.05);
      rust(-.9, .9, 0, .16, -.05, .52, 4); rust(-.9, -.52, 0, .16, -.66, -.05, 4); rust(.52, .9, 0, .16, -.66, -.05, 4);
      [[-.93, -.49], [.49, .93]].forEach(([a, b2]) => { band(a + .03, b2 - .03, .48, -.66, -.05, .02); mansard(a + .01, b2 - .01, -.69, -.4, .5, .12, .07); }); band(-.9, .9, .48, -.05, .52, .02);
      winZd(-.66, -.9, -.52, .19, .45, 2, 2, .42, .6, true); winZd(-.66, .52, .9, .19, .45, 2, 2, .42, .6, true); winXd(-.9, -.66, .52, .19, .45, 9, 2, .42, .6, true); winXd(.9, -.66, .52, .19, .45, 9, 2, .42, .6, true);
      winXd(-.52, -.66, -.05, .19, .45, 4, 2, .42, .6, true); winXd(.52, -.66, -.05, .19, .45, 4, 2, .42, .6, true); winZd(-.05, -.52, -.26, .19, .45, 2, 2, .42, .6, true); winZd(-.05, .26, .52, .19, .45, 2, 2, .42, .6, true);
      [-.22, -.18, -.07, -.03, .03, .07, .18, .22].forEach(x => col(x, -.09, .17, .45, .013)); box(-.27, .27, .45, .5, -.12, -.06, false);
      poly([[-.27, .5, -.09], [0, .6, -.09], [.27, .5, -.09]]); for (let k = 0; k < 3; k++) arcWin(-.12 + k * .12, .02, .15, -.09, .07);
      drum(0, .5, .66, .24, .21, 20); band(-.22, .22, .66, .03, .45, 0); dome(0, .67, .24, .21, 16); drum(0, .88, .97, .24, .045, 8); poly([[0, .97, .24], [0, 1.03, .24]]);
      box(-.62, -.55, 0, .18, -.95, -.88, false); box(.55, .62, 0, .18, -.95, -.88, false); for (let x = -.55; x < .56; x += .05) seg([x, 0, -.915], [x, .13, -.915]); seg([-.55, .13, -.915], [.55, .13, -.915]);
      seg([-.9, .1, -.915], [-.62, .1, -.915]); seg([.62, .1, -.915], [.9, .1, -.915]); }
    else if (id === 'boc') {   /* Ottawa : bâtiment de 1938 en pierre à colonnade, deux tours de 12 étages en verre vert, atrium vitré à charpente triangulée */
      box(-.46, .46, 0, .38, -.32, .3); band(-.46, .46, .38, -.32, .3, .02); rust(-.46, .46, 0, .08, -.32, .3, 2);
      for (let k = 0; k < 6; k++) col(-.25 + k * .1, -.35, .08, .34, .016); box(-.3, .3, .34, .38, -.37, -.32, false); steps(-.32, .32, -.37, 4, .025, .08);
      winZd(-.32, -.46, -.3, .1, .34, 1, 3, .42, .55, true); winZd(-.32, .3, .46, .1, .34, 1, 3, .42, .55, true); winXd(-.46, -.3, .3, .1, .34, 5, 3, .42, .55, true); winXd(.46, -.3, .3, .1, .34, 5, 3, .42, .55, true);
      [[-1.04, -.52], [.52, 1.04]].forEach(([a, b2]) => { box(a, b2, 0, 1.14, -.28, .5); box(a + .02, b2 - .02, 1.14, 1.2, -.25, .47);
        for (let y = .095; y < 1.14; y += .095) { seg([a, y, -.28], [b2, y, -.28]); seg([a, y, .5], [b2, y, .5]); seg([a, y, -.28], [a, y, .5]); seg([b2, y, -.28], [b2, y, .5]); }
        for (let k = 1; k < 10; k++) { const x = a + (b2 - a) * k / 10; seg([x, 0, -.28], [x, 1.14, -.28]); } for (let k = 1; k < 12; k++) { const z = -.28 + .78 * k / 12; seg([a, 0, z], [a, 1.14, z]); seg([b2, 0, z], [b2, 1.14, z]); } });
      for (let k = 0; k <= 10; k++) { const x = -.52 + 1.04 * k / 10; seg([x, 1.14, .5], [x, .4, -.05]); }
      for (let k = 0; k < 10; k++) { const x0 = -.52 + 1.04 * k / 10, x1 = x0 + .104; seg([x0, 1.14, .5], [x1, .77, .22]); seg([x1, 1.14, .5], [x0, .77, .22]); }
      seg([-.52, 1.14, .5], [.52, 1.14, .5]); seg([-.52, .4, -.05], [.52, .4, -.05]);
      for (let y = .5; y < 1.14; y += .08) { const z = -.05 + (y - .4) / (1.14 - .4) * .55; seg([-.52, y, z], [.52, y, z]); } }
    else if (id === 'rba') {   /* Sydney, 65 Martin Place : tour de 20 étages à résille de lames verticales en granit, rez-de-chaussée en retrait, socle, édicule technique */
      box(-.74, .74, 0, .16, -.6, .6); band(-.74, .74, .16, -.6, .6, .01); winZd(-.6, -.74, .74, .02, .14, 14, 1, .75, .75); winXd(-.74, -.6, .6, .02, .14, 10, 1, .75, .75);
      for (let k = 0; k < 8; k++) { const x = -.32 + k * .0914; box(x - .012, x + .012, .17, .3, -.33, -.31, false); }
      box(-.4, .4, .3, 1.76, -.32, .32); box(-.38, .38, .17, .3, -.3, .3, false);
      for (let y = .37; y < 1.76; y += .0725) { seg([-.4, y, -.32], [.4, y, -.32]); seg([-.4, y, .32], [.4, y, .32]); seg([-.4, y, -.32], [-.4, y, .32]); seg([.4, y, -.32], [.4, y, .32]); }
      for (let k = 1; k < 12; k++) { const x = -.4 + .8 * k / 12; box(x - .008, x + .008, .3, 1.76, -.34, -.32, false); seg([x, .3, .33], [x, 1.76, .33]); }
      for (let k = 1; k < 9; k++) { const z = -.32 + .64 * k / 9; seg([-.41, .3, z], [-.41, 1.76, z]); seg([.41, .3, z], [.41, 1.76, z]); }
      band(-.4, .4, 1.76, -.32, .32, .015); box(-.24, .24, 1.78, 1.92, -.18, .18); winZd(-.18, -.24, .24, 1.8, 1.9, 6, 1, .6, .5); }
    else {   /* Pékin, siège de la PBoC : grand bâtiment en pierre claire, socle massif, colonnade, toit incurvé évoquant un lingot ancien (yuanbao) */
      box(-1.15, 1.15, 0, .16, -.58, .58); rust(-1.15, 1.15, 0, .16, -.58, .58, 3); box(-1, 1, .16, .52, -.46, .46); band(-1, 1, .52, -.46, .46, .02);
      winZd(-.46, -1, -.32, .2, .5, 7, 5, .45, .55); winZd(-.46, .32, 1, .2, .5, 7, 5, .45, .55); winXd(-1, -.46, .46, .2, .5, 10, 5, .45, .55); winXd(1, -.46, .46, .2, .5, 10, 5, .45, .55);
      for (let k = 0; k < 8; k++) col(-.28 + k * .08, -.49, .16, .48, .013); box(-.32, .32, .48, .52, -.52, -.46, false); steps(-.36, .36, -.58, 4, .025, .16);
      const roof = (x, z) => [x, .56 + .26 * Math.pow(Math.abs(x), 2.4) * (1 - .25 * Math.abs(z / .46)), z];
      [-.46, -.3, -.15, 0, .15, .3, .46].forEach(z => { const p = []; for (let k = 0; k <= 28; k++) p.push(roof(-1 + k / 14, z)); poly(p); });
      for (let k = 0; k <= 14; k++) { const x = -1 + k / 7, p = []; for (let j = 0; j <= 6; j++) p.push(roof(x, -.46 + j * .1533)); poly(p); }
      [-1, 1].forEach(x => { seg([x, .54, -.46], roof(x, -.46)); seg([x, .54, .46], roof(x, .46)); });
      const p = []; for (let k = 0; k <= 20; k++) { const a2 = Math.PI - k * Math.PI / 20; p.push([.34 * Math.cos(a2), .6 + .17 * Math.sin(a2), 0]); } poly(p); seg([-.34, .6, 0], [.34, .6, 0]);
      for (let k = 1; k < 8; k++) { const a2 = k * Math.PI / 8; seg([.34 * Math.cos(a2), .6, 0], [.34 * Math.cos(a2), .6 + .17 * Math.sin(a2), 0]); } }
    let h = 0, w = 0; S.forEach(([a, b]) => { h = Math.max(h, a[1], b[1]); w = Math.max(w, Math.abs(a[0]), Math.abs(b[0]), Math.abs(a[2]) * .8, Math.abs(b[2]) * .8); });
    return MODELS[id] = {s: S, f: F, h, w};
  }

  return {model};
})();
