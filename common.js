// Shared helpers for the ROEYA quiz pages.
(function () {
  const CFG = window.QUIZ_CONFIG || {};
  const MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const Q = {
    cfg: CFG,
    ready: !!(CFG.firebase && CFG.firebase.apiKey),
    db: null,
    auth: null,
    offset: 0,
    esc: s => String(s == null ? '' : s).replace(/[&<>"']/g, c => MAP[c]),
    $: (s, r) => (r || document).querySelector(s),
    init() {
      if (!this.ready || typeof firebase === 'undefined') return false;
      if (!firebase.apps.length) firebase.initializeApp(CFG.firebase);
      this.db = firebase.database();
      this.auth = firebase.auth();
      this.db.ref('.info/serverTimeOffset').on('value', s => { this.offset = s.val() || 0; });
      return true;
    },
    now() { return Date.now() + (this.offset || 0); },
    TS() { return firebase.database.ServerValue.TIMESTAMP; },
    show(id) {
      document.querySelectorAll('[data-screen]').forEach(el => { el.hidden = el.id !== id; });
      window.scrollTo(0, 0);
    },
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage off */ } },
    drop(k) { try { localStorage.removeItem(k); } catch (e) { /* storage off */ } },
    LETTERS: ['A', 'B', 'C', 'D'],
    // Points: 1000 for an instant correct answer, down to 500 at the buzzer.
    points(dtMs, durS) {
      const f = Math.min(1, Math.max(0, dtMs / (durS * 1000)));
      return Math.round(1000 * (1 - f / 2));
    },
    // Scores for every player from the question log and answers.
    scores(players, answers, log) {
      const out = {};
      const list = Object.keys(players || {}).map(uid => {
        let s = 0, k = 0, n = 0;
        Object.keys(log || {}).forEach(qk => {
          const L = log[qk], a = answers && answers[qk] && answers[qk][uid];
          if (!L || !a) return;
          n++;
          if (a.c === L.correct) { k++; s += Q.points(a.t - L.startedAt, L.dur); }
        });
        return { uid, name: (players[uid] && players[uid].name) || 'Player', s, k, n };
      });
      list.sort((a, b) => b.s - a.s || b.k - a.k || a.name.localeCompare(b.name));
      list.forEach((p, i) => { out[p.uid] = { s: p.s, k: p.k, r: i + 1 }; });
      return { map: out, list };
    }
  };
  window.Q = Q;
})();
