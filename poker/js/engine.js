/* Six-max no-limit hold'em table: rules, bot personalities, Bayesian range tracking, and the coach. Units: big blinds. */
(function (G) {
  const P = G.PK || require('./cards.js'); if (!G.PREORDER) require('./preflop-order.js');
  const { COMBOS, CIDX, CLS, evaluate, STR } = P;
  const pct = {}; { let s = 0; for (const h of G.PREORDER) { const n = P.nCombos(h); pct[h] = (s + n / 2) / 1326; s += n; } }
  const PCT = Float32Array.from(CLS, h => pct[h]);
  const sig = x => x > 30 ? 1 : x < -30 ? 0 : 1 / (1 + Math.exp(-x)), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const r5 = x => Math.round(x * 2) / 2;
  const POS6 = ['BTN', 'SB', 'BB', 'UTG', 'HJ', 'CO'];
  /* Personalities. vpip/pfr/tb preflop; vb value-bet threshold (hand percentile), ca call threshold, el price sensitivity,
     rt raise threshold, bl/sd/cb bluff, semi-bluff, c-bet rates, rv/rb raise value/bluff rates, big: share of big bets. */
  const TYPES = {
    nit: { label: 'Nit', vpip: .15, pfr: .115, tb: .025, limp: .2, pos: .5, k: .5, vb: .87, vp: .7, bl: .04, sd: .2, cb: .22, ca: .76, el: 1, rt: .985, rv: .6, rb: 0, big: .3, open: 3 },
    station: { label: 'Calling station', vpip: .52, pfr: .06, tb: .012, limp: 1, pos: 0, k: .82, vb: .87, vp: .55, bl: .03, sd: .08, cb: .06, ca: .42, el: .15, rt: .98, rv: .5, rb: 0, big: .25, open: 3 },
    rec: { label: 'Weekend player', vpip: .40, pfr: .08, tb: .02, limp: .9, pos: .1, k: .78, vb: .84, vp: .5, bl: .1, sd: .15, cb: .12, ca: .47, el: .3, rt: .97, rv: .5, rb: .02, big: .3, tell: 1, open: 3.5 },
    tag: { label: 'Tight-aggressive reg', vpip: .27, pfr: .235, tb: .08, limp: 0, pos: 1, k: .5, vb: .78, vp: .8, bl: .16, sd: .45, cb: .33, ca: .62, el: .85, rt: .955, rv: .6, rb: .1, big: .45, open: 2.5 },
    lag: { label: 'Loose-aggressive reg', vpip: .36, pfr: .315, tb: .125, limp: 0, pos: 1, k: .52, vb: .75, vp: .82, bl: .3, sd: .62, cb: .35, ca: .57, el: .8, rt: .94, rv: .6, rb: .16, big: .5, open: 2.5 },
    maniac: { label: 'Maniac', vpip: .66, pfr: .5, tb: .16, limp: .2, pos: .1, k: .7, vb: .66, vp: .88, bl: .52, sd: .8, cb: .3, ca: .45, el: .35, rt: .88, rv: .65, rb: .22, big: .75, open: 4 },
  };
  const PMR = { UTG: .72, HJ: .88, CO: 1.18, BTN: 1.75, SB: 1.35, BB: 1 };
  /* Percentile strength and draw equity of every combo on a board. Cached per board. */
  let fkey = '', fval = null;
  function features(board) {
    const key = board.join(); if (key === fkey) return fval;
    const hs = new Float32Array(1326), dr = new Float32Array(1326), dead = new Uint8Array(52); board.forEach(c => dead[c] = 1);
    const v = []; let bm = 0; const bs = [0, 0, 0, 0]; board.forEach(c => { bm |= 1 << (c >> 2); bs[c & 3]++; });
    for (let i = 0; i < 1326; i++) { const [a, b] = COMBOS[i]; if (dead[a] || dead[b]) { hs[i] = -1; continue; } v.push([evaluate([a, b, ...board]), i]); }
    v.sort((x, y) => x[0] - y[0]);
    for (let i = 0; i < v.length;) { let j = i; while (j < v.length && v[j][0] === v[i][0]) j++; const p = (i + j) / 2 / v.length; for (; i < j; i++) hs[v[i][1]] = p; }
    if (board.length < 5) {
      const two = board.length === 3;
      for (let i = 0; i < 1326; i++) {
        if (hs[i] < 0) continue; const [a, b] = COMBOS[i], m = bm | 1 << (a >> 2) | 1 << (b >> 2); let e = 0;
        const n1 = bs[a & 3] + 1 + ((a & 3) === (b & 3) ? 1 : 0), n2 = bs[b & 3] + 1 + ((a & 3) === (b & 3) ? 1 : 0);
        if (n1 === 4 && bs[a & 3] < 4 || n2 === 4 && bs[b & 3] < 4) e += two ? .33 : .19;
        if (STR[m] < 0) { let o = 0; for (let r = 0; r < 13; r++) if (!(m >> r & 1) && STR[m | 1 << r] >= 0 && STR[bm | 1 << r] < 0) o++; e += o >= 2 ? (two ? .3 : .17) : o ? (two ? .16 : .087) : 0; }
        if (two && !e) { const hi = 31 - Math.clz32(bm); const ov = ((a >> 2) > hi) + ((b >> 2) > hi); e += ov * .06; }
        dr[i] = Math.min(e, two ? .5 : .33);
      }
    }
    fkey = key; return fval = { hs, dr };
  }
  /* Probability of each action for every combo. Preflop returns {f,c,r}; postflop unopened {f:check,r:bet}. big[i] = chance of the larger size. */
  function policy(T, ctx, only) {
    const n = 1326, f = new Float32Array(n), c = new Float32Array(n), r = new Float32Array(n), big = new Float32Array(n);
    const lo = only == null ? 0 : only, hi = only == null ? n : only + 1;
    if (ctx.street === 0) {
      const pm = 1 + (PMR[ctx.pos] - 1) * T.pos, s = .018 + T.vpip * .06;
      for (let i = lo; i < hi; i++) {
        const p = PCT[i]; let R = 0, C = 0;
        if (ctx.raises === 0) {
          const pf = T.pfr * pm * (ctx.limpers ? .8 : 1); R = sig((pf - p) / s);
          if (ctx.pos === 'BB') { R *= .75; C = 1 - R; }
          else { const v = Math.max(T.vpip * (T.pos ? pm * .95 : 1.05), pf); C = Math.max(0, sig((v - p) / s) - R) * (T.limp || (ctx.pos === 'SB' && ctx.limpers ? .6 : 0) || (ctx.limpers ? .35 : 0)); }
        } else if (ctx.raises === 1) {
          const early = ctx.opPos === 'UTG' || ctx.opPos === 'HJ' ? .62 : 1, op = 1 - (1 - early) * T.pos, size = Math.pow(2.5 / Math.max(2, ctx.toCallTotal), .45 * (T.el + .2));
          R = sig((T.tb * op * (ctx.pos === 'SB' ? 1.3 : 1) - p) / (.008 + T.tb * .15)) * .92;
          const cont = clamp(T.vpip * T.k * op * size * (ctx.pos === 'BB' ? 1 + .9 * T.pos : ctx.pos === 'SB' ? 1 - .4 * T.pos : 1) * (ctx.limped ? 1.25 : 1) + T.tb, 0, .85);
          C = Math.max(0, sig((cont - p) / s) - R);
        } else if (ctx.raises === 2) {
          R = sig((.026 * (.6 + T.tb * 7) - p) / .006) * .8;
          const cont = ctx.wasRaiser ? T.pfr * pm * (.36 + .3 * (1 - T.el)) : T.vpip * .09 + .012; C = Math.max(0, sig((cont - p) / .015) - R);
        } else { const t = .02 * (.6 + T.tb * 8) * (1.3 - .3 * T.el); R = ctx.canRaise ? sig((t * .8 - p) / .004) * .6 : 0; C = Math.max(0, sig((t * 1.25 - p) / .005) - R); }
        if (!ctx.canRaise) { C += R; R = 0; }
        r[i] = R; c[i] = C; f[i] = Math.max(0, 1 - R - C); big[i] = .5;
      }
      return { f, c, r, big };
    }
    const { hs, dr } = features(ctx.board), st = ctx.street, multi = (ctx.live - 2) * .035;
    for (let i = lo; i < hi; i++) {
      const h = hs[i]; if (h < 0) continue; const d = dr[i];
      if (ctx.toCall <= 0) {
        const up = (st - 1) * .03 + multi, val = sig((h - T.vb - up) / .035) * T.vp;
        const air = (st === 3 ? .75 : 1) * T.bl * (ctx.live > 2 ? .45 : 1) * (h < .45 ? 1 : h < .7 ? .45 : .15);
        let b = Math.max(val, air, d > .12 ? T.sd * (ctx.live > 2 ? .6 : 1) : 0);
        if (ctx.agg && st === 1) b = b + (1 - b) * T.cb * (ctx.live > 2 ? .35 : 1) * (h > .55 && h < .8 ? .7 : 1);
        if (T.trap && h > .985) b *= .7;
        r[i] = b; f[i] = 1 - b;
      } else {
        const s = ctx.toCall / Math.max(1, ctx.pot - ctx.toCall), need = ctx.toCall / (ctx.pot + ctx.toCall);
        const th = clamp(T.ca + (st - 1) * .045 + multi + T.el * (need - .25) * 1.15 + (ctx.raises > 1 ? .1 + .08 * T.el : 0), .2, .985);
        let C = sig((h - th) / .035);
        if (d > 0) C = Math.max(C, sig((d * (1.35 - .25 * T.el) + .05 - need) / .04));
        let R = 0;
        if (ctx.canRaise) { R = sig((h - T.rt - (ctx.raises > 1 ? .02 : 0)) / .008) * T.rv; if (d > .15 && ctx.raises < 2) R = Math.max(R, T.rb); if (st === 3 && h < .4 && ctx.raises < 2) R = Math.max(R, T.rb * .25); }
        C = Math.max(0, C * (1 - R)); r[i] = R; c[i] = C; f[i] = Math.max(0, 1 - R - C);
      }
      big[i] = T.tell ? (h > .9 ? .75 : .15) : T.big;
    }
    return { f, c, r, big };
  }
  const NAMES = ['Dana', 'Ollie', 'Priya', 'Marcus', 'Bea', 'Tomás', 'Yuki', 'Frank', 'Lena', 'Sam', 'Ivy', 'Gus', 'Noor', 'Pete', 'Wren', 'Abe'];
  const MIXES = {
    casual: ['station', 'rec', 'nit', 'rec', 'tag'], tough: ['tag', 'lag', 'tag', 'lag', 'nit'], wild: ['maniac', 'station', 'lag', 'rec', 'tag'], mystery: null
  };
  function newTable(mix, rand = Math.random) {
    let t = MIXES[mix] || ['nit', 'station', 'rec', 'tag', 'lag', 'maniac'];
    t = P.shuffle(t.slice(), rand).slice(0, 5); const nm = P.shuffle(NAMES.slice(), rand);
    return { mix, btn: Math.floor(rand() * 6), hands: 0, seats: [{ hero: true, name: 'You', st: stat() }, ...t.map((k, i) => ({ name: nm[i], type: k, T: TYPES[k], st: stat() }))] };
  }
  const stat = () => ({ n: 0, v: 0, p: 0, bets: 0, calls: 0, won: 0, sd: 0 });
  function deal(tb, rand = Math.random, opt = {}) {
    const n = tb.seats.length; tb.btn = (tb.btn + 1) % n; tb.hands++;
    const d = P.shuffle(P.deck([]), rand);
    const H = { tb, n, btn: tb.btn, street: 0, board: [], deck: d, pot: 0, cur: 1, minR: 1, raises: 0, limpers: 0, agg: -1, pfr: -1, log: [], done: false, rake: opt.rake || null, rand,
      s: tb.seats.map((p, i) => ({ i, cards: [d.pop(), d.pop()], stack: 100, bet: 0, tot: 0, fold: false, acted: false, w: null, pos: '', vol: false, pr: false, raisedPre: false })) };
    for (let k = 0; k < n; k++) H.s[(H.btn + k) % n].pos = POS6[k];
    const put = (i, x) => { const s = H.s[i]; x = Math.min(x, s.stack); s.stack -= x; s.bet += x; s.tot += x; H.pot += x; };
    H.put = put; put((H.btn + 1) % n, .5); put((H.btn + 2) % n, 1); H.toAct = (H.btn + 3) % n;
    return H;
  }
  const live = H => H.s.filter(s => !s.fold);
  function ctxOf(H, i) {
    const s = H.s[i], lv = live(H).length, toCall = Math.min(s.stack, H.cur - s.bet), op = H.pfr >= 0 ? H.s[H.pfr].pos : '';
    const others = live(H).filter(x => x.i !== i && x.stack > 0).length;
    return { street: H.street, pos: s.pos, raises: H.raises, limpers: H.limpers, limped: s.vol && !s.raisedPre, opPos: op, toCallTotal: H.cur, wasRaiser: s.raisedPre, canRaise: s.stack > toCall && others > 0 && H.raises < 4, board: H.board, toCall, pot: H.pot, live: lv, agg: H.pfr === i };
  }
  function legal(H) {
    const s = H.s[H.toAct], c = ctxOf(H, H.toAct), maxTo = s.bet + s.stack; let minTo = Math.min(maxTo, H.cur + H.minR);
    return { check: c.toCall <= 0, toCall: c.toCall, canRaise: c.canRaise, minTo, maxTo, pot: H.pot };
  }
  /* act: {t:'f'|'c'|'r', to}. 'c' is also check. */
  function act(H, a) {
    const i = H.toAct, s = H.s[i], st = H.tb.seats[i].st, toCall = Math.min(s.stack, H.cur - s.bet); let e;
    if (a.t === 'r') {
      const to = Math.min(a.to, s.bet + s.stack), inc = to - H.cur; H.minR = Math.max(H.minR, inc); if (H.street === 0 && !s.raisedPre) s.pr = true;
      if (H.street === 0) { s.raisedPre = true; H.pfr = i; s.vol = true; } else st.bets++;
      e = { i, t: H.cur > 0 && !(H.street > 0 && H.cur === 0) ? 'r' : 'b', to, add: to - s.bet, pot: H.pot, st: H.street, all: to >= s.bet + s.stack };
      H.put(i, to - s.bet); H.cur = to; H.raises++; H.agg = i; H.s.forEach(x => { if (x.i !== i) x.acted = false; });
    } else if (a.t === 'c') {
      e = { i, t: toCall > 0 ? 'c' : 'x', add: toCall, pot: H.pot, st: H.street, all: toCall > 0 && toCall >= s.stack };
      if (toCall > 0) { H.put(i, toCall); if (H.street === 0) { s.vol = true; if (H.raises === 0) H.limpers++; } else st.calls++; }
    } else { e = { i, t: 'f', add: 0, pot: H.pot, st: H.street }; s.fold = true; }
    s.acted = true; H.log.push(e); advance(H); return e;
  }
  function advance(H) {
    const lv = live(H); if (lv.length === 1) return finish(H);
    for (let k = 1; k <= H.n; k++) { const x = H.s[(H.toAct + k) % H.n]; if (!x.fold && x.stack > 0 && (!x.acted || x.bet < H.cur)) { if (!(lv.filter(y => y.stack > 0).length === 1 && x.bet >= H.cur)) { H.toAct = x.i; return; } } }
    // street over
    if (H.street === 3) return finish(H);
    H.street++; H.s.forEach(x => { x.bet = 0; x.acted = false; }); H.cur = 0; H.minR = 1; H.raises = 0;
    for (let k = 0; k < (H.street === 1 ? 3 : 1); k++) H.board.push(H.deck.pop());
    H.log.push({ deal: H.street });
    if (lv.filter(x => x.stack > 0).length <= 1) return advanceRun(H);
    for (let k = 1; k <= H.n; k++) { const x = H.s[(H.btn + k) % H.n]; if (!x.fold && x.stack > 0) { H.toAct = x.i; return; } }
  }
  function advanceRun(H) { H.runout = true; while (H.board.length < 5) { H.board.push(H.deck.pop()); } H.street = 3; finish(H); }
  function finish(H) {
    H.done = true; const lv = live(H); H.net = H.s.map(s => -s.tot); let pot = H.pot;
    // return uncalled chips
    const tots = H.s.map(s => s.tot).sort((a, b) => b - a), top = H.s.find(s => s.tot === tots[0]); const un = tots[0] - tots[1]; if (un > 0) { H.net[top.i] += un; pot -= un; }
    H.finalPot = pot; let rk = 0; if (H.rake && H.board.length) rk = Math.min(H.rake.cap, pot * H.rake.pct);
    if (lv.length === 1) { H.net[lv[0].i] += pot - rk; H.winners = [lv[0].i]; H.show = false; }
    else {
      H.show = true; const v = {}; lv.forEach(s => v[s.i] = evaluate(s.cards.concat(H.board))); H.winners = [];
      const c = H.s.map(s => s.tot); if (un > 0) c[top.i] -= un; let paid = 0;
      for (; ;) {
        const lvls = lv.map(s => c[s.i]).filter(x => x > 0); if (!lvls.length) break; const m = Math.min(...lvls); let side = 0; const el = lv.filter(s => c[s.i] > 0);
        for (let i = 0; i < c.length; i++) { const x = Math.min(m, c[i]); side += x; c[i] -= x; }
        const best = Math.max(...el.map(s => v[s.i])), w = el.filter(s => v[s.i] === best); w.forEach(s => { H.net[s.i] += side * (1 - rk / pot) / w.length; if (!H.winners.includes(s.i)) H.winners.push(s.i); }); paid += side;
      }
      const left = c.reduce((a, b) => a + b, 0); if (left > 0) H.net[H.winners[0]] += left;
      H.values = v;
    }
    H.s.forEach((s, i) => { const t = H.tb.seats[i].st; t.n++; if (s.vol) t.v++; if (s.pr) t.p++; t.won += H.net[i]; if (H.show && !s.fold) t.sd++; });
  }
  const ones = () => new Float32Array(1326).fill(1);
  /* Pick a bot action and (if track) update the public estimate of its range. */
  function botAct(H, track = true) {
    const i = H.toAct, s = H.s[i], T = H.tb.seats[i].T, c = ctxOf(H, i), id = CIDX[s.cards[0] * 52 + s.cards[1]];
    const p = policy(T, c, track ? null : id), u = H.rand(); let t = u < p.r[id] ? 'r' : u < p.r[id] + p.c[id] ? 'c' : 'f'; if (t === 'f' && c.toCall <= 0) t = 'c';
    let to = 0, bg = false; const lg = legal(H);
    if (t === 'r') {
      bg = H.rand() < p.big[id];
      if (H.street === 0) to = H.raises === 0 ? T.open + H.limpers : H.raises === 1 ? H.cur * (c.pos === 'SB' || c.pos === 'BB' ? 4 : 3) : H.raises === 2 ? H.cur * 2.3 : 100;
      else if (c.toCall <= 0) to = H.pot * (bg ? (T.pos > .5 ? .75 : 1) : (T.pos > .5 ? .35 : .5));
      else to = H.cur * (bg ? 3.5 : 2.6);
      to = r5(to); if (to > s.bet + s.stack * .6) to = lg.maxTo; to = clamp(to, lg.minTo, lg.maxTo);
    }
    if (track) {
      s.w = s.w || ones(); const free = c.toCall <= 0;
      for (let k = 0; k < 1326; k++) { const q = t === 'r' ? p.r[k] * (H.street ? (bg ? p.big[k] : 1 - p.big[k]) : 1) : t === 'c' ? (free ? (H.street ? p.f[k] : p.c[k] + p.f[k]) : p.c[k]) : p.f[k]; s.w[k] *= q; }
      let m = 0; for (let k = 0; k < 1326; k++) m = Math.max(m, s.w[k]); if (m > 0) for (let k = 0; k < 1326; k++) s.w[k] = s.w[k] / m < 1e-4 ? 0 : s.w[k] / m; else s.w = ones();
    }
    return act(H, { t, to });
  }
  /* What the public range is made of, given known dead cards. */
  function makeup(w, board, dead) {
    const g = [0, 0, 0, 0, 0]; let T = 0; const bm = board.reduce((m, c) => m | 1 << (c >> 2), 0), top = 31 - Math.clz32(bm), dr = features(board).dr, bc = P.category(evaluate(board));
    const paired = board.some((c, i) => board.some((d, j) => i !== j && c >> 2 === d >> 2));
    for (let i = 0; i < 1326; i++) {
      if (!w[i]) continue; const [a, b] = COMBOS[i]; if (dead.includes(a) || dead.includes(b) || board.includes(a) || board.includes(b)) continue;
      const k = P.category(evaluate([a, b, ...board])), x = a >> 2, y = b >> 2, hit = (bm >> x & 1) || (bm >> y & 1) || x === y; let q;
      if (k <= bc || (!hit && k < 4)) q = dr[i] > .12 ? 3 : 4; else if (k >= 3 || (k === 2 && !paired)) q = 0; else q = (x === y ? x > top : x === top || y === top) ? 1 : dr[i] > .15 ? 3 : 2;
      g[q] += w[i]; T += w[i];
    }
    return T ? g.map(x => x / T) : g;
  }
  const MKN = ['Two pair or better', 'Top pair or overpair', 'Smaller pair', 'Draw', 'Nothing'];
  /* The coach: values each option for the hero against the tracked ranges. */
  function analyse(H, iters = 1500) {
    const i = H.toAct, me = H.s[i], c = ctxOf(H, i), L = legal(H), opp = live(H).filter(s => s.i !== i); opp.forEach(s => { if (!s.w) s.w = ones(); });
    const eq = P.equity(me.cards, opp.slice(0, 4).map(s => s.w), H.board, iters), river = H.street === 3, order = k => (k - H.btn - 1 + H.n) % H.n;
    const ip = opp.every(o => order(o.i) < order(i)), real = river ? 1 : ip ? 1 : .9; const pot = H.pot, out = [];
    const need = c.toCall > 0 ? c.toCall / (pot + c.toCall) : 0;
    if (c.toCall > 0) { out.push({ t: 'f', ev: 0, label: 'Fold' }); const eR = eq * real; out.push({ t: 'c', ev: eR * (pot + c.toCall) - c.toCall, label: 'Call ' + fmt(c.toCall) }); }
    else out.push({ t: 'c', ev: eq * real * pot, label: 'Check' });
    if (c.canRaise && H.street > 0) {
      const base = c.toCall > 0 ? [H.cur * 2.8] : [pot * .33, pot * .66, pot * 1]; const tos = [...new Set(base.map(x => clamp(r5(x), L.minTo, L.maxTo)))]; if (pot > me.stack * .6) tos.push(L.maxTo);
      for (const to of [...new Set(tos)]) {
        const add = to - me.bet; let allF = 1; const comb = new Float32Array(1326); let maxCall = 0, pr = 0, sumC = 0, noC = 1; const rw = new Float32Array(1326);
        for (const o of opp) {
          const T = H.tb.seats[o.i].T; const oc = { ...ctxOf(H, o.i), raises: H.raises + 1, toCall: Math.min(o.stack, to - o.bet), pot: pot + add }; oc.canRaise = o.stack > to - o.bet; const q = policy(T, oc); let F = 0, S = 0, Rr = 0;
          for (let k = 0; k < 1326; k++) { const w = o.w[k]; if (!w) continue; const [a, b] = COMBOS[k]; if (a === me.cards[0] || a === me.cards[1] || b === me.cards[0] || b === me.cards[1] || H.board.includes(a) || H.board.includes(b)) continue; S += w; F += w * q.f[k]; Rr += w * q.r[k]; comb[k] += w * q.c[k]; rw[k] += w * q.r[k]; }
          if (S) { allF *= F / S; sumC += (S - F - Rr) / S; noC *= 1 - (S - F - Rr) / S; pr = 1 - (1 - pr) * (1 - Rr / S); } maxCall = Math.max(maxCall, oc.toCall);
        }
        const eC = comb.some(x => x > 0) ? P.equity(me.cards, [comb], H.board, 900) : 0, eRr = pr > .01 && rw.some(x => x > 0) ? P.equity(me.cards, [rw], H.board, 500) : 0;
        const pc = Math.max(0, 1 - allF - pr), risk = add; /* callers: average number of callers when at least one calls. More callers: bigger pot, but every one must be beaten. */ const callers = noC < .999 ? Math.max(1, sumC / (1 - noC)) : 1; const evC = Math.pow(eC, callers) * (opp.length > 1 && eC < .5 ? .85 : 1) * real * (pot + add + maxCall * callers) - risk, big = Math.min(me.stack, to * 3), evR = opp.length > 1 && eRr < .5 ? -risk : Math.max(-risk, eRr * (pot + risk + 2 * (big - risk) + maxCall) - big);
        out.push({ t: 'r', to, ev: allF * pot + pc * evC + pr * evR, label: (c.toCall > 0 ? 'Raise to ' : 'Bet ') + fmt(to), fold: allF, eqc: eC });
      }
    }
    const best = out.reduce((a, b) => b.ev > a.ev ? b : a);
    return { eq, need, opts: out, best, ip, pot, toCall: c.toCall, opp: opp.map(s => ({ i: s.i, mk: H.board.length ? makeup(s.w, H.board, me.cards) : null })), ctx: c };
  }
  const fmt = x => (Math.round(x * 10) / 10) + '';
  /* Chart advice before the flop. */
  function preflopAdvice(H, RG) {
    const i = H.toAct, s = H.s[i], c = ctxOf(H, i), h = P.cls(s.cards[0], s.cards[1]), late = p => p === 'CO' || p === 'BTN';
    const pick = (r, k) => (r && r[h]) ? k : null; const pr = x => P.parseRange(x);
    if (c.raises === 0) {
      if (c.limpers) { const top = pct[h], lim = s.pos === 'BB' || s.pos === 'SB' ? .12 : late(s.pos) ? .24 : .15; if (top < lim) return { a: 'r', to: 3.5 + c.limpers, why: 'Raise to isolate the limper with a hand that beats their range.' }; if (s.pos === 'BB') return { a: 'c', why: 'Free flop. Check.' }; if (late(s.pos) && top < .34 && (h.length === 2 || h[2] === 's')) return { a: 'c', alt: 'f', why: 'Good price with a hand that flops well. Calling behind is fine.' }; return { a: 'f', why: 'Not strong enough to isolate, and limping behind loses money.' }; }
      if (s.pos === 'BB') return { a: 'c', why: 'You already have the big blind in. Check.' };
      const r = pr(RG.rfi[s.pos].raise); return r[h] ? { a: 'r', to: s.pos === 'SB' ? 3 : 2.5, key: s.pos, m: 'rfi', why: h + ' is in the opening range for ' + s.pos + '.' } : { a: 'f', key: s.pos, m: 'rfi', why: h + ' is outside the opening range for ' + s.pos + '.' };
    }
    if (c.raises === 1 && !s.raisedPre) {
      const op = c.opPos, E = op === 'UTG' || op === 'HJ'; let k = s.pos === 'BB' ? (E ? 'BB vs UTG' : op === 'SB' ? 'BB vs SB' : 'BB vs BTN') : s.pos === 'SB' ? (E ? 'SB vs UTG' : 'SB vs BTN') : E ? 'BTN vs UTG' : 'BTN vs CO';
      const R = RG.vsopen[k], T = H.tb.seats[H.pfr].T, big = H.cur > 3.2, a = pr(R.raise), b = pr(R.call), ty = H.tb.seats[H.pfr].type;
      const to = r5(H.cur * (s.pos === 'SB' || s.pos === 'BB' ? 4 : 3));
      if (a[h]) { const prem = pct[h] < .05; if ((ty === 'nit') && !prem) return { a: 'f', alt: 'c', key: k, m: 'vsopen', why: 'The chart 3-bets this, but this opponent opens very few hands. Folding is best.' }; return { a: 'r', alt: prem ? null : 'c', to, key: k, m: 'vsopen', why: prem ? 'Premium hand: re-raise for value.' : 'A good re-raise: strong or blocks their best hands.' }; }
      if (b[h]) { if (big && pct[h] > .2 && s.pos === 'BB') return { a: 'f', alt: 'c', key: k, m: 'vsopen', why: 'The chart calls a 2.5bb raise. This raise is bigger, so the bottom of your range folds.' }; return { a: 'c', key: k, m: 'vsopen', why: 'Good enough to continue, not strong enough to re-raise.' }; }
      return { a: 'f', key: k, m: 'vsopen', why: h + ' does not continue against a raise from ' + op + '.' };
    }
    if (c.raises === 2 || (c.raises === 1 && s.raisedPre)) {
      const k = s.pos === 'UTG' || s.pos === 'HJ' ? 'UTG vs BTN 3-bet' : s.pos === 'SB' ? 'SB vs BB 3-bet' : s.pos === 'CO' ? 'CO vs BTN 3-bet' : 'BTN vs BB 3-bet', R = RG.vs3bet[k];
      if (!s.raisedPre) return pct[h] < .022 ? { a: 'r', to: r5(H.cur * 2.3), why: 'Only the top of your range fights a raise and a re-raise. This is the top.' } : pct[h] < .04 ? { a: 'c', alt: 'f', why: 'Close. Strong, but facing two strong ranges.' } : { a: 'f', why: 'A raise and a re-raise in front of you. Fold all but the very best.' };
      if (pr(R.raise)[h]) return { a: 'r', alt: pct[h] < .03 ? null : 'f', to: r5(H.cur * 2.3), key: k, m: 'vs3bet', why: pct[h] < .03 ? '4-bet for value.' : 'A5s-type bluff 4-bet. Folding is also fine.' }; if (pr(R.call)[h]) return { a: 'c', key: k, m: 'vs3bet', why: 'Continue by calling: too good to fold, not strong enough to 4-bet.' }; return { a: 'f', key: k, m: 'vs3bet', why: 'Fold. You are supposed to give up many opens to a 3-bet.' };
    }
    return pct[h] < .02 ? { a: 'r', to: 100, why: 'Premium. Get the money in.' } : pct[h] < .03 ? { a: 'c', alt: 'f', why: 'Very close at this depth.' } : { a: 'f', why: 'Four or more bets in means a premium range. Fold.' };
  }
  G.TBL = { TYPES, MIXES, newTable, deal, act, botAct, legal, analyse, preflopAdvice, makeup, MKN, live, ctxOf, features, policy, PCT, pct, fmt, POS6 };
  if (typeof module !== 'undefined') module.exports = G.TBL;
})(typeof window !== 'undefined' ? window : globalThis);
