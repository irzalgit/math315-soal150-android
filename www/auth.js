/**
 * MATH315 UNIVERSAL AUTHENTICATION & SESSION MODULE (auth.js)
 * Menyediakan berbagai metode login & akses premium:
 * 1. WhatsApp / No. HP + Nama (Praktis untuk siswa)
 * 2. Email & Password (Daftar / Masuk standar)
 * 3. Kode Voucher / Aktivasi Lisensi Premium (non-Play Store)
 * 4. Google Sign-In (Native Capacitor & Web Popup)
 * 5. Google Play Billing (Khusus build Google Play)
 */

(function (window) {
  'use strict';

  var firebaseConfig = {
    apiKey: "AIzaSyCu4GQa-EOaPhpQP_y_QcsJxs05adQU2-M",
    authDomain: "math314-app.firebaseapp.com",
    databaseURL: "https://math314-app-default-rtdb.firebaseio.com",
    projectId: "math314-app",
    storageBucket: "math314-app.firebasestorage.app",
    messagingSenderId: "9019551034",
    appId: "1:9019551034:web:de0c5e2b8b20c18ca0b403"
  };

  // Inisialisasi Firebase jika library tersedia
  if (typeof firebase !== 'undefined' && !firebase.apps.length) {
    try {
      firebase.initializeApp(firebaseConfig);
    } catch (e) {
      console.warn('Firebase initialize warn:', e);
    }
  }

  var auth = typeof firebase !== 'undefined' ? firebase.auth() : null;
  var db = typeof firebase !== 'undefined' ? firebase.database() : null;

  var PLAY_PRODUCT_ID = 'premium_1bulan';
  var PLAY_PREMIUM_DURATION_MS = 31 * 24 * 60 * 60 * 1000;
  var KEY_PLAY_UNTIL = 'math315_play_premium_until';
  var KEY_PLAY_PURCHASE = 'math315_play_purchase';

  // Daftar voucher bawaan (bisa diaktifkan offline maupun online, non-Play Store)
  // Durasi dalam hari
  var DEFAULT_VOUCHERS = {
    'MATH315JUARA': 30,
    'PREMIUM1BULAN': 30,
    'MATH315VIP': 90,
    'BELAJARSERU': 30,
    'TKA2027JUARA': 60,
    'PROMO10K': 30,
    'GURUMATH315': 365
  };

  var listeners = [];
  var state = {
    user: null,
    isPremium: false,
    premiumUntil: null,
    authLoaded: false,
    profile: null,
    isPlayStore: false,
    buildVariant: 'web',
    playPurchase: null
  };

  function getCachedPlayUntil() {
    try {
      var v = Number(localStorage.getItem(KEY_PLAY_UNTIL) || 0);
      return v > Date.now() ? v : 0;
    } catch (e) {
      return 0;
    }
  }

  function getCachedPlayPurchase() {
    try {
      var raw = localStorage.getItem(KEY_PLAY_PURCHASE);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  // Baca cache dari localStorage untuk loading instan
  try {
    var cachedPrem = localStorage.getItem('math315_is_premium');
    var cachedUntil = localStorage.getItem('math315_premium_until');
    var cachedUser = localStorage.getItem('math315_cached_user');
    var playUntilInit = getCachedPlayUntil();
    state.playPurchase = getCachedPlayPurchase();

    if (playUntilInit > Date.now()) {
      state.isPremium = true;
      state.premiumUntil = playUntilInit;
    } else if (cachedPrem === 'true') {
      var untilNum = Number(cachedUntil) || 0;
      if (!untilNum || untilNum > Date.now()) {
        state.isPremium = true;
        state.premiumUntil = untilNum || null;
      }
    }
    if (cachedUser) {
      state.user = JSON.parse(cachedUser);
    }
  } catch (e) {}

  function notify() {
    listeners.forEach(function (fn) {
      try { fn(state); } catch (err) { console.error('Listener err:', err); }
    });
  }

  function checkPremiumStatus(val) {
    if (!val) return false;
    var until = Math.max(Number(val.premium_until) || 0, Number(val.premiumExpired) || 0);
    var now = Date.now();
    if (until > now) return true;
    if (val.isPremium === true || val.is_premium === true || val.tka_premium === true) {
      return !until || until > now;
    }
    return false;
  }

  function recomputeEntitlement(profileVal) {
    var playUntil = getCachedPlayUntil();
    var hasPlay = playUntil > Date.now();
    var dbPrem = checkPremiumStatus(profileVal);
    var dbUntil = profileVal ? Math.max(Number(profileVal.premium_until) || 0, Number(profileVal.premiumExpired) || 0) : 0;

    state.isPremium = dbPrem || hasPlay;
    var maxUntil = Math.max(dbUntil, playUntil);
    state.premiumUntil = maxUntil > 0 ? maxUntil : null;
  }

  function saveCache() {
    try {
      localStorage.setItem('math315_is_premium', state.isPremium ? 'true' : 'false');
      if (state.premiumUntil) localStorage.setItem('math315_premium_until', String(state.premiumUntil));
      else localStorage.removeItem('math315_premium_until');
      if (state.user) {
        localStorage.setItem('math315_cached_user', JSON.stringify({
          uid: state.user.uid,
          email: state.user.email,
          displayName: state.user.displayName
        }));
      } else {
        localStorage.removeItem('math315_cached_user');
      }
    } catch (e) {}
  }

  function getPlayBillingPlugin() {
    var cap = window.Capacitor;
    if (!cap) return null;
    if (cap.Plugins && cap.Plugins.PlayBilling) return cap.Plugins.PlayBilling;
    if (typeof cap.registerPlugin === 'function') {
      try { return cap.registerPlugin('PlayBilling'); } catch (e) { return null; }
    }
    return null;
  }

  var buildInfoPromise = null;

  function getBuildInfo() {
    if (!buildInfoPromise) {
      buildInfoPromise = (async function () {
        try {
          var cap = window.Capacitor;