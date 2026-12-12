// Numerical Riemann zeta function for complex s = sigma + i t.
// Classic script (no modules) so the page works when opened straight from disk.
(function (root) {
  'use strict';

  const LN2 = Math.LN2, LNPI = Math.log(Math.PI);
  const lnCache = [0, 0];
  function ln(k) {
    for (let i = lnCache.length; i <= k; i++) lnCache.push(Math.log(i));
    return lnCache[k];
  }

  // Borwein's alternating-series acceleration: weights for n terms.
  const weightCache = new Map();
  function weights(n) {
    let w = weightCache.get(n);
    if (w) return w;
    const d = new Float64Array(n + 1);
    let term = 1, sum = 1;
    d[0] = 1;
    for (let i = 1; i <= n; i++) {
      term *= (4 * (n + i - 1) * (n - i + 1)) / ((2 * i) * (2 * i - 1));
      sum += term;
      d[i] = sum;
    }
    w = new Float64Array(n);
    for (let k = 0; k < n; k++) w[k] = (k % 2 ? -1 : 1) * (1 - d[k] / d[n]);
    ln(n + 1);
    weightCache.set(n, w);
    return w;
  }

  // Accurate for sigma >= 0.5 (and usable a little to the left of it).
  function zetaRight(sig, t) {
    const n = Math.ceil((0.9 * Math.abs(t) + 20) / 8) * 8;
    const w = weights(n);
    let re = 0, im = 0;
    for (let k = 0; k < n; k++) {
      const l = lnCache[k + 1];
      const mag = w[k] * Math.exp(-sig * l);
      const ang = -t * l;
      re += mag * Math.cos(ang);
      im += mag * Math.sin(ang);
    }
    const a = Math.exp((1 - sig) * LN2);
    const dr = 1 - a * Math.cos(t * LN2);
    const di = a * Math.sin(t * LN2);
    const den = dr * dr + di * di;
    if (den < 1e-300) return [Infinity, 0];
    return [(re * dr + im * di) / den, (im * dr - re * di) / den];
  }

  // Complex gamma via Lanczos (g = 7), for Re(z) >= 0.5.
  const LZ = [0.99999999999980993, 676.5203681218851, -1259.1392167224028,
    771.32342877765313, -176.61502916214059, 12.507343278686905,
    -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  function gamma(zr, zi) {
    zr -= 1;
    let xr = LZ[0], xi = 0;
    for (let i = 1; i < 9; i++) {
      const ar = zr + i, den = ar * ar + zi * zi;
      xr += (LZ[i] * ar) / den;
      xi -= (LZ[i] * zi) / den;
    }
    const tr = zr + 7.5, ti = zi;
    const lr = 0.5 * Math.log(tr * tr + ti * ti), li = Math.atan2(ti, tr);
    const er = (zr + 0.5) * lr - zi * li - tr;
    const ei = (zr + 0.5) * li + zi * lr - ti;
    const m = Math.sqrt(2 * Math.PI) * Math.exp(er);
    const pr = m * Math.cos(ei), pi = m * Math.sin(ei);
    return [pr * xr - pi * xi, pr * xi + pi * xr];
  }

  // zeta everywhere: direct on the right, functional equation on the left.
  function zeta(sig, t) {
    if (sig >= 0.25) return zetaRight(sig, t);
    if (sig * sig + t * t < 1e-16) return [-0.5, 0]; // zeta(0), where the reflection is 0 * infinity
    const [zr, zi] = zetaRight(1 - sig, -t);
    const m = Math.exp(sig * LN2 + (sig - 1) * LNPI), ph = t * (LN2 + LNPI);
    const cr = m * Math.cos(ph), ci = m * Math.sin(ph);
    const a = (Math.PI * sig) / 2, b = (Math.PI * t) / 2;
    const sr = Math.sin(a) * Math.cosh(b), si = Math.cos(a) * Math.sinh(b);
    const [gr, gi] = gamma(1 - sig, -t);
    let pr = cr * sr - ci * si, pi = cr * si + ci * sr;
    let qr = pr * gr - pi * gi, qi = pr * gi + pi * gr;
    return [qr * zr - qi * zi, qr * zi + qi * zr];
  }

  // Hardy's Z function: real-valued on the critical line, same zeros as zeta(1/2 + it).
  function theta(t) {
    return (t / 2) * Math.log(t / (2 * Math.PI)) - t / 2 - Math.PI / 8 +
      1 / (48 * t) + 7 / (5760 * t * t * t);
  }
  function hardyZ(t) {
    const [re, im] = zetaRight(0.5, t);
    const th = theta(t);
    return Math.cos(th) * re - Math.sin(th) * im;
  }

  // Heights of the first `count` zeros on the critical line.
  function findZeros(count) {
    const out = [];
    const step = 0.1;
    let t0 = 10, z0 = hardyZ(t0);
    while (out.length < count) {
      const t1 = t0 + step, z1 = hardyZ(t1);
      if (z0 * z1 < 0) {
        let a = t0, b = t1, za = z0;
        for (let i = 0; i < 48; i++) {
          const m = 0.5 * (a + b), zm = hardyZ(m);
          if (za * zm <= 0) b = m; else { a = m; za = zm; }
        }
        out.push(0.5 * (a + b));
      }
      t0 = t1; z0 = z1;
    }
    return out;
  }

  const api = { zeta, zetaRight, gamma, hardyZ, findZeros };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Zeta = api;
})(typeof window !== 'undefined' ? window : globalThis);
