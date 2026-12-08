// Warstwa danych: Firebase Realtime Database albo tryb DEMO (localStorage, jedna przeglądarka).
(function () {
  const cfg = window.QUIZ_FIREBASE || {};
  // tryb demo: brak klucza w config.js ALBO dopisane ?demo w adresie (np. host.html?demo)
  const DEMO = !cfg.apiKey || /WKLEJ/.test(cfg.apiKey) || new URLSearchParams(location.search).has("demo");

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = () => reject(new Error("Nie udało się wczytać: " + src));
      document.head.appendChild(s);
    });
  }

  // ---------- tryb DEMO ----------
  function demoStore() {
    const KEY = "quizDemoDB";
    const listeners = [];
    const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
    const write = (db) => localStorage.setItem(KEY, JSON.stringify(db));
    const get = (db, path) => path.split("/").filter(Boolean).reduce((o, k) => (o == null ? null : o[k] ?? null), db);
    function put(db, path, val) {
      const parts = path.split("/").filter(Boolean);
      let o = db;
      for (let i = 0; i < parts.length - 1; i++) {
        if (typeof o[parts[i]] !== "object" || o[parts[i]] === null) o[parts[i]] = {};
        o = o[parts[i]];
      }
      const last = parts[parts.length - 1];
      if (val === null || val === undefined) delete o[last]; else o[last] = val;
    }
    function fire() { const db = read(); listeners.forEach(l => l.cb(get(db, l.path))); }
    window.addEventListener("storage", e => { if (e.key === KEY) fire(); });
    return {
      demo: true,
      ready: Promise.resolve(),
      on(path, cb) { listeners.push({ path, cb }); cb(get(read(), path)); },
      async set(path, val) { const db = read(); put(db, path, val); write(db); fire(); },
      async setIfAbsent(path, val) { const db = read(); if (get(db, path) == null) { put(db, path, val); write(db); fire(); } },
      async remove(path) { return this.set(path, null); },
      async setTime(path) { return this.set(path, Date.now()); },
      async react(path, i) { return this.set(path, { i, t: Date.now() }); },
      onConnected(cb) { cb(true); },
      needsLogin: false,
      async login() {},
      onAuth(cb) { cb(true); }
    };
  }

  // ---------- Firebase ----------
  function firebaseStore() {
    const V = "10.14.1";
    const base = "https://www.gstatic.com/firebasejs/" + V + "/";
    let db, auth;
    const ready = loadScript(base + "firebase-app-compat.js")
      .then(() => Promise.all([loadScript(base + "firebase-database-compat.js"), loadScript(base + "firebase-auth-compat.js")]))
      .then(() => {
        firebase.initializeApp(cfg);
        db = firebase.database();
        auth = firebase.auth();
      });
    return {
      demo: false,
      ready,
      on(path, cb) { ready.then(() => db.ref(path).on("value", s => cb(s.val()))); },
      async set(path, val) { await ready; return db.ref(path).set(val); },
      async setIfAbsent(path, val) {
        await ready;
        const snap = await db.ref(path).get().catch(() => null);
        if (!snap || !snap.exists()) return db.ref(path).set(val).catch(() => {});
      },
      async remove(path) { await ready; return db.ref(path).remove(); },
      async setTime(path) { await ready; return db.ref(path).set(firebase.database.ServerValue.TIMESTAMP); },
      async react(path, i) { await ready; return db.ref(path).set({ i, t: firebase.database.ServerValue.TIMESTAMP }); },
      onConnected(cb) { ready.then(() => db.ref(".info/connected").on("value", s => cb(!!s.val()))); },
      needsLogin: true,
      async login(email, pw) { await ready; return auth.signInWithEmailAndPassword(email, pw); },
      onAuth(cb) { ready.then(() => auth.onAuthStateChanged(u => cb(!!u))); }
    };
  }

  window.Store = DEMO ? demoStore() : firebaseStore();
})();
