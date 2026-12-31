/* Progress: kept in this browser, and synced through the artifact's private per-user database when available. */
(function (G) {
  const KEY = 'poker-school-v1', blank = () => ({ v: 1, les: {}, exam: {}, srs: {}, dr: {}, days: {}, xp: 0, play: { hands: 0, won: 0, dec: 0, good: 0, lost: 0, leaks: {} }, sol: { n: 0, loss: 0, seen: {} }, cal: [[0, 0], [0, 0], [0, 0]], reads: [0, 0], notes: {}, set: { coach: true, fast: false, filter: false }, today: {}, t: 0 });
  let S = blank(); try { const j = JSON.parse(localStorage.getItem(KEY)); if (j && j.v === 1) S = Object.assign(blank(), j); } catch (e) { }
  const day = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  let seen = 0, ref = null, tm = null, busy = false, dirty = false; const st = G.Store = { get s() { return S; }, day, sync: 'local', onchange: null };
  const local = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
  st.save = () => { S.t = Date.now(); local(); if (ref) { dirty = true; clearTimeout(tm); tm = setTimeout(push, 2500); } };
  async function push() { if (!ref || busy || !dirty) return; busy = true; dirty = false; try { if (Date.now() - seen > 15000) { const q = await ref.get(); if (q.exists && q.data().t > S.t0) { const j = JSON.parse(q.data().json); if (j.v === 1) { S = st.merge(S, Object.assign(blank(), j)); local(); } } } S.t0 = S.t; seen = Date.now(); await ref.set({ json: JSON.stringify(S), t: S.t }); st.sync = 'synced'; } catch (e) { st.sync = 'error'; dirty = true; } busy = false; if (dirty && st.sync !== 'error') tm = setTimeout(push, 2500); }
  /* Merge two copies so nothing earned on either device is lost. */
  st.merge = (a, b) => {
    if ((a.rz || 0) !== (b.rz || 0)) return (a.rz || 0) > (b.rz || 0) ? a : b;
    const n = b.t > a.t ? b : a, o = n === b ? a : b, r = Object.assign(blank(), JSON.parse(JSON.stringify(n)));
    for (const k in o.les) if (!r.les[k] || o.les[k].n > r.les[k].n) r.les[k] = o.les[k];
    for (const k in o.exam) if (!r.exam[k] || o.exam[k].best > r.exam[k].best) r.exam[k] = o.exam[k];
    for (const k in o.srs) if (!r.srs[k] || (o.srs[k].l || 0) > (r.srs[k].l || 0)) r.srs[k] = o.srs[k];
    for (const k in o.dr) if (!r.dr[k] || o.dr[k].n > r.dr[k].n) r.dr[k] = o.dr[k];
    for (const k in o.days) r.days[k] = Math.max(r.days[k] || 0, o.days[k]);
    for (const k in o.notes) if (!r.notes[k]) r.notes[k] = o.notes[k];
    r.xp = Math.max(a.xp, b.xp); if (o.play.hands > r.play.hands) r.play = o.play; if (o.sol.n > r.sol.n) r.sol = o.sol; return r;
  };
  st.reset = () => { S = blank(); S.rz = Date.now(); st.save(); };
  st.xp = n => { S.xp += n; const d = day(); S.days[d] = (S.days[d] || 0) + n; st.save(); };
  st.mark = k => { const d = day(); if (S.today.d !== d) S.today = { d }; S.today[k] = (S.today[k] || 0) + 1; st.save(); };
  st.did = k => S.today.d === day() ? S.today[k] || 0 : 0;
  st.streak = () => { let n = 0, d = new Date(); if (!S.days[day(d)]) d.setDate(d.getDate() - 1); while (S.days[day(d)]) { n++; d.setDate(d.getDate() - 1); } return n; };
  /* Spaced repetition. Interval grows on success, collapses on a miss. */
  const DAY = 864e5;
  st.addCard = (id, soon) => { if (!S.srs[id]) S.srs[id] = { i: 0, e: 2.3, d: Date.now() + (soon ? 0 : DAY * .4), n: 0, x: 0, l: 0 }; else if (soon) S.srs[id].d = Date.now(); };
  st.grade = (id, g) => { const c = S.srs[id] || (st.addCard(id), S.srs[id]); c.n++; c.l = Date.now(); if (g === 0) { c.x++; c.i = 0; c.e = Math.max(1.4, c.e - .2); c.d = Date.now() + 6e5; } else { const old = c.i; c.i = old === 0 ? [0, 1, 2, 4][g] : old * [0, 1.25, c.e, c.e * 1.35][g]; if (g === 1) c.e = Math.max(1.4, c.e - .1); if (g === 3) c.e += .08; c.i = Math.min(180, c.i * (.95 + Math.random() * .1)); const due = new Date(Date.now() + c.i * DAY); due.setHours(4, 0, 0, 0); c.d = Math.max(+due, Date.now() + 6e5); } st.save(); };
  st.due = () => Object.keys(S.srs).filter(k => S.srs[k].d <= Date.now()).sort((a, b) => S.srs[a].d - S.srs[b].d);
  /* Drill skill: 0..100, moves faster early on. */
  st.drill = (k, ok) => { const d = S.dr[k] = S.dr[k] || { n: 0, ok: 0, r: 25, h: [] }; d.n++; if (ok) d.ok++; const step = Math.max(2.5, 10 - d.n / 8); d.r = Math.max(0, Math.min(100, d.r + (ok ? step * (1 - d.r / 125) : -step * (.5 + d.r / 100)))); d.h = d.h.concat(ok ? 1 : 0).slice(-20); st.save(); };
  st.rating = k => S.dr[k] ? Math.round(S.dr[k].r) : 0;
  st.connect = async () => {
    try {
      if (!G.claude || !G.claude.use) return; const [db, user] = await Promise.all([G.claude.use('db'), G.claude.use('user')]); if (!db || !user) return; const id = await user.id(); if (!id) return;
      const col = db.collection('data/users/' + id), d = col.doc('progress'); const snap = await d.get();
      if (snap.exists) { const x = snap.data(); const j = JSON.parse(x.json); if (j && j.v === 1) { S = st.merge(S, Object.assign(blank(), j)); local(); } } else if (snap.metadata && snap.metadata.fromCache) return;
      ref = d; seen = Date.now(); st.sync = 'synced'; dirty = true; push(); if (st.onchange) st.onchange();
    } catch (e) { st.sync = 'local'; }
  };
  addEventListener('visibilitychange', () => { if (document.hidden && ref && dirty) { clearTimeout(tm); push(); } });
})(window);
