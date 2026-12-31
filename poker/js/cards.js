/* Cards, hand evaluation, ranges, equity. Card id = rank*4+suit; rank 0..12 = 2..A; suit 0..3 = s h d c */
(function (G) {
  const R = '23456789TJQKA', S = 'shdc';
  const rankOf = c => c >> 2, suitOf = c => c & 3;
  const card = s => R.indexOf(s[0]) * 4 + S.indexOf(s[1]);
  const cards = s => (s.replace(/\s+/g, '').match(/../g) || []).map(card);
  const name = c => R[c >> 2] + S[c & 3];
  // Straight table: bitmask of ranks -> high rank of best straight, or -1. Popcount and top-rank tables too.
  const STR = new Int8Array(8192).fill(-1);
  for (let m = 0; m < 8192; m++) {
    for (let h = 12; h >= 4; h--) if (((m >> (h - 4)) & 31) === 31) { STR[m] = h; break; }
    if (STR[m] < 0 && (m & 0x100f) === 0x100f) STR[m] = 3;
  }
  const hi = m => 31 - Math.clz32(m);
  const top = (m, n) => { let v = 0; for (let i = 0; i < n; i++) { if (m) { const h = hi(m); v = v * 13 + h; m ^= 1 << h; } else v *= 13; } return v; };
  const CAT = 371293; // 13^5
  /* Returns integer score; higher is better. Works for 5, 6 or 7 cards. */
  function evaluate(cs) {
    const sm = [0, 0, 0, 0], sc = [0, 0, 0, 0]; let m1 = 0, m2 = 0, m3 = 0, m4 = 0;
    for (let i = 0; i < cs.length; i++) {
      const c = cs[i], b = 1 << (c >> 2), s = c & 3;
      sm[s] |= b; sc[s]++;
      if (m3 & b) m4 |= b; else if (m2 & b) m3 |= b; else if (m1 & b) m2 |= b; else m1 |= b;
    }
    let fl = 0;
    for (let s = 0; s < 4; s++) if (sc[s] >= 5) { fl = sm[s]; const st = STR[fl]; if (st >= 0) return 8 * CAT + st; }
    if (m4) { const q = hi(m4); return 7 * CAT + q * 13 + hi(m1 & ~(1 << q)); }
    if (m3) { const t = hi(m3), rest = m2 & ~(1 << t); if (rest) return 6 * CAT + t * 13 + hi(rest); }
    if (fl) return 5 * CAT + top(fl, 5);
    if (STR[m1] >= 0) return 4 * CAT + STR[m1];
    if (m3) { const t = hi(m3); return 3 * CAT + t * 169 + top(m1 & ~(1 << t), 2); }
    if (m2) {
      const a = hi(m2), r = m2 & ~(1 << a);
      if (r) { const b = hi(r); return 2 * CAT + a * 169 + b * 13 + hi(m1 & ~(1 << a) & ~(1 << b)); }
      return CAT + a * 2197 + top(m1 & ~(1 << a), 3);
    }
    return top(m1, 5);
  }
  const CATS = ['High card', 'Pair', 'Two pair', 'Three of a kind', 'Straight', 'Flush', 'Full house', 'Four of a kind', 'Straight flush'];
  const category = v => Math.floor(v / CAT);
  const RN = ['Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Jack', 'Queen', 'King', 'Ace'];
  const pl = r => RN[r] + (r === 4 ? 'es' : 's');
  function describe(cs) {
    const v = evaluate(cs), c = category(v), r = v % CAT;
    switch (c) {
      case 8: return r === 12 ? 'Royal flush' : RN[r] + '-high straight flush';
      case 7: return 'Four ' + pl(Math.floor(r / 13));
      case 6: return pl(Math.floor(r / 13)) + ' full of ' + pl(r % 13);
      case 5: return RN[Math.floor(r / 28561)] + '-high flush';
      case 4: return RN[r] + '-high straight';
      case 3: return 'Three ' + pl(Math.floor(r / 169));
      case 2: return pl(Math.floor(r / 169)) + ' and ' + pl(Math.floor(r / 13) % 13);
      case 1: return 'Pair of ' + pl(Math.floor(r / 2197));
      default: return RN[Math.floor(r / 28561)] + ' high';
    }
  }
  // Combos: index 0..1325
  const COMBOS = [], CIDX = new Int16Array(52 * 52);
  for (let a = 1; a < 52; a++) for (let b = 0; b < a; b++) { CIDX[a * 52 + b] = CIDX[b * 52 + a] = COMBOS.length; COMBOS.push([a, b]); }
  const cls = (a, b) => { let x = a >> 2, y = b >> 2; if (x < y) [x, y] = [y, x]; return x === y ? R[x] + R[x] : R[x] + R[y] + ((a & 3) === (b & 3) ? 's' : 'o'); };
  const CLS = COMBOS.map(([a, b]) => cls(a, b));
  const ALL169 = []; for (let i = 12; i >= 0; i--) for (let j = 12; j >= 0; j--) ALL169.push(i === j ? R[i] + R[i] : i > j ? R[i] + R[j] + 's' : R[j] + R[i] + 'o');
  const nCombos = h => h.length === 2 ? 6 : h[2] === 's' ? 4 : 12;
  /* "22+,A2s+,KTo+,99-55,A5s-A3s,AKs" -> {class: weight} */
  function parseRange(str) {
    const out = {}; if (!str) return out;
    for (let t of str.split(',')) {
      t = t.trim(); if (!t) continue; let w = 1;
      if (t.includes(':')) { const p = t.split(':'); t = p[0]; w = +p[1]; }
      const plus = t.endsWith('+'); if (plus) t = t.slice(0, -1);
      if (t.includes('-')) {
        const [x, y] = t.split('-');
        if (x[0] === x[1]) { for (let i = R.indexOf(y[0]); i <= R.indexOf(x[0]); i++) out[R[i] + R[i]] = w; }
        else for (let i = R.indexOf(y[1]); i <= R.indexOf(x[1]); i++) out[x[0] + R[i] + x[2]] = w;
      } else if (t[0] === t[1]) { const s = R.indexOf(t[0]); for (let i = s; i <= (plus ? 12 : s); i++) out[R[i] + R[i]] = w; }
      else { const s = R.indexOf(t[1]), e = plus ? R.indexOf(t[0]) - 1 : s; for (let i = s; i <= e; i++) out[t[0] + R[i] + t[2]] = w; }
    }
    return out;
  }
  const rangeCombos = r => Object.entries(r).reduce((s, [h, w]) => s + w * nCombos(h), 0);
  const rangePct = r => rangeCombos(r) / 1326 * 100;
  const toWeights = r => { const w = new Float32Array(1326); for (let i = 0; i < 1326; i++) w[i] = r[CLS[i]] || 0; return w; };
  const rnd = n => Math.floor(Math.random() * n);
  function deck(dead) { const d = []; for (let i = 0; i < 52; i++) if (!dead.includes(i)) d.push(i); return d; }
  function shuffle(a, rand = Math.random) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  /* Equity of hero vs one or more opponents, each a weights array (1326) or a fixed hand [a,b]. */
  function equity(hero, opps, board = [], iters = 3000, rand = Math.random) {
    const n = opps.length, need = 5 - board.length;
    const dead0 = new Uint8Array(52); hero.concat(board).forEach(c => dead0[c] = 1);
    const lists = opps.map(o => {
      if (o.length === 2) return { fix: o };
      const id = [], cum = []; let s = 0;
      for (let i = 0; i < 1326; i++) if (o[i] > 0) { const [a, b] = COMBOS[i]; if (dead0[a] || dead0[b]) continue; s += o[i]; id.push(i); cum.push(s); }
      return { id, cum, s };
    });
    // exact enumeration: one opponent, 0-2 cards to come, small job
    if (n === 1 && need <= 1) {
      const L = lists[0], ids = L.fix ? [CIDX[L.fix[0] * 52 + L.fix[1]]] : L.id; let w = 0, t = 0;
      const runs = need === 0 ? [[]] : deck(hero.concat(board)).map(c => [c]);
      for (const r of runs) {
        const bd = board.concat(r), hv = evaluate(hero.concat(bd));
        for (let k = 0; k < ids.length; k++) {
          const [a, b] = COMBOS[ids[k]]; if (r.length && (a === r[0] || b === r[0])) continue;
          const wt = L.fix ? 1 : L.cum[k] - (k ? L.cum[k - 1] : 0), v = evaluate([a, b, ...bd]);
          t += wt; w += hv > v ? wt : hv === v ? wt / 2 : 0;
        }
      }
      return t ? w / t : 0.5;
    }
    let win = 0, tot = 0;
    for (let it = 0, tries = 0; it < iters && tries < iters * 20; tries++) {
      const dead = dead0.slice(), hs = []; let ok = true;
      for (const L of lists) {
        let h;
        if (L.fix) h = L.fix; else {
          if (!L.s) { ok = false; break; }
          const x = rand() * L.s; let lo = 0, hi2 = L.cum.length - 1;
          while (lo < hi2) { const m = (lo + hi2) >> 1; if (L.cum[m] > x) hi2 = m; else lo = m + 1; }
          h = COMBOS[L.id[lo]];
        }
        if (dead[h[0]] || dead[h[1]]) { ok = false; break; }
        dead[h[0]] = dead[h[1]] = 1; hs.push(h);
      }
      if (!ok) continue;
      const bd = board.slice();
      while (bd.length < 5) { const c = Math.floor(rand() * 52); if (!dead[c]) { dead[c] = 1; bd.push(c); } }
      const hv = evaluate(hero.concat(bd)); let ties = 1, lose = false;
      for (const h of hs) { const v = evaluate(h.concat(bd)); if (v > hv) { lose = true; break; } if (v === hv) ties++; }
      if (!lose) win += 1 / ties; tot++; it++;
    }
    return tot ? win / tot : 0.5;
  }
  G.PK = { R, S, rankOf, suitOf, card, cards, name, evaluate, category, describe, CATS, RN, COMBOS, CIDX, CLS, cls, ALL169, nCombos, parseRange, rangeCombos, rangePct, toWeights, rnd, deck, shuffle, equity, STR };
  if (typeof module !== 'undefined') module.exports = G.PK;
})(typeof window !== 'undefined' ? window : globalThis);
