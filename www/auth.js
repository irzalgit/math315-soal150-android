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

  function applyPlayStoreUiRestrictions() {
    if (!state.isPlayStore) return;
    try {
      document.documentElement.setAttribute('data-play-store', 'true');
      var nodes = document.querySelectorAll('a[href*="tab-voucher"], .voucher-only, .non-play-only');
      nodes.forEach(function (el) {
        el.style.display = 'none';
      });
    } catch (e) {}
  }

  // Listener Firebase Auth State
  if (auth) {
    var dbRef = null;
    auth.onAuthStateChanged(function (user) {
      state.user = user;
      state.authLoaded = true;

      if (dbRef) {
        dbRef.off();
        dbRef = null;
      }

      if (user && db) {
        dbRef = db.ref('users/' + user.uid);
        dbRef.on('value', function (snap) {
          var val = snap.val() || {};
          state.profile = val;
          recomputeEntitlement(val);
          saveCache();
          notify();
        }, function (err) {
          console.warn('DB read error:', err);
          recomputeEntitlement(state.profile);
          saveCache();
          notify();
        });

        if (state.isPlayStore && state.playPurchase && getCachedPlayUntil() > Date.now()) {
          writePlayPurchaseToDb(user, state.playPurchase, Math.max(getCachedPlayUntil(), state.premiumUntil || 0));
        }
      } else {
        if (!user) {
          state.profile = null;
          recomputeEntitlement(null);
        }
        saveCache();
        notify();
      }
    });
  } else {
    state.authLoaded = true;
    recomputeEntitlement(null);
    notify();
  }

  // Inisialisasi Build Info & Play Billing listener otomatis
  (function initPlayStore() {
    getBuildInfo().then(function (info) {
      if (info && info.isPlayStore) {
        applyPlayStoreUiRestrictions();
        var plugin = getPlayBillingPlugin();
        if (plugin && typeof plugin.addListener === 'function') {
          try {
            plugin.addListener('purchaseUpdated', function (res) {
              if (res && (res.status === 'purchased' || res.status === 'already_owned')) {
                applyPlayPurchase(res);
              }
            });
          } catch (e) {}
        }
        syncPlayPurchases();
      }
      notify();
    });

    if (typeof document !== 'undefined') {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () {
          if (state.isPlayStore) applyPlayStoreUiRestrictions();
        });
      }
    }
  })();

  // Normalisasi nomor telepon ke format internasional e.g. 628123456789
  function normalizePhone(phone) {
    if (!phone) return '';
    var clean = String(phone).replace(/[^0-9]/g, '');
    if (clean.startsWith('0')) clean = '62' + clean.slice(1);
    else if (!clean.startsWith('62')) clean = '62' + clean;
    return clean;
  }

  function formatPlayPriceFallback(details) {
    if (details && details.formattedPrice) return details.formattedPrice;
    return 'Rp 10.000';
  }

    // 3. AKTIVASI KODE VOUCHER / LISENSI (Non-Play Store)
    activateVoucher: async function (code) {
      var buildInfo = await getBuildInfo();
      if (buildInfo.isPlayStore) {
        throw new Error('Voucher tidak tersedia pada aplikasi Google Play.');
      }
      if (!code) throw new Error('Masukkan kode voucher.');
      var cleanCode = code.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');

      var days = DEFAULT_VOUCHERS[cleanCode];
      var now = Date.now();

      if (!days) {
        var match = cleanCode.match(/^MATH([0-9]{1,3})D$/);
        if (match) {
          days = parseInt(match[1], 10);
        }
      }

      if (!days) {
        throw new Error('Kode voucher tidak valid atau sudah kedaluwarsa.');
      }

      var currentUntil = state.premiumUntil && state.premiumUntil > now ? state.premiumUntil : now;
      var newUntil = currentUntil + (days * 24 * 60 * 60 * 1000);

      if (auth && auth.currentUser && db) {
        await db.ref('users/' + auth.currentUser.uid).update({
          isPremium: true,
          premium_until: newUntil,
          last_voucher: cleanCode,
          voucher_activated_at: now
        });
      }

      state.isPremium = true;
      state.premiumUntil = newUntil;
      saveCache();
      notify();

      return {
        success: true,
        days: days,
        until: newUntil
      };
    },

   
    // 5. GOOGLE PLAY BILLING
    getPlayProductDetails: async function (productId) {
      var buildInfo = await getBuildInfo();
      if (!buildInfo.isPlayStore) {
        throw new Error('Google Play Billing hanya tersedia pada aplikasi Google Play.');
      }
      var plugin = getPlayBillingPlugin();
      if (!plugin || typeof plugin.getProductDetails !== 'function') {
        throw new Error('Plugin Google Play Billing belum tersedia di aplikasi ini.');
      }
      return await plugin.getProductDetails({
        productId: productId || PLAY_PRODUCT_ID,
        productType: 'auto'
      });
    },

    purchasePlayPremium: async function (productId) {
      var buildInfo = await getBuildInfo();
      if (!buildInfo.isPlayStore) {
        throw new Error('Google Play Billing hanya tersedia pada aplikasi Google Play.');
      }
      var plugin = getPlayBillingPlugin();
      if (!plugin || typeof plugin.launchPurchase !== 'function') {
        throw new Error('Plugin Google Play Billing belum tersedia di aplikasi ini.');
      }
      var uid = (auth && auth.currentUser) ? auth.currentUser.uid : '';
      var res = await plugin.launchPurchase({
        productId: productId || PLAY_PRODUCT_ID,
        productType: 'auto',
        uid: uid
      });
      if (res && (res.status === 'purchased' || res.status === 'already_owned')) {
        await applyPlayPurchase(res);
        return { success: true, status: res.status, purchase: res };
      }
      return { success: false, status: (res && res.status) || 'unknown', purchase: res };
    },

    restorePlayPurchases: async function () {
      var buildInfo = await getBuildInfo();
      if (!buildInfo.isPlayStore) {
        throw new Error('Google Play Billing hanya tersedia pada aplikasi Google Play.');
      }
      var plugin = getPlayBillingPlugin();
      if (!plugin || typeof plugin.queryPurchases !== 'function') {
        throw new Error('Plugin Google Play Billing belum tersedia di aplikasi ini.');
      }
      var res = await plugin.queryPurchases();
      var list = (res && Array.isArray(res.purchases)) ? res.purchases : [];
      if (res && res.hasActivePremium && list.length > 0) {
        await applyPlayPurchase(list[0]);
        return { restored: true, hasActivePremium: true, purchase: list[0], purchases: list };
      }
      return { restored: false, hasActivePremium: false, purchases: [] };
    },

    syncPlayPurchases: syncPlayPurchases,
    openPlayPurchaseSheet: openPlayPurchaseSheet,
    closePlayPurchaseSheet: closePlayPurchaseSheet,
    applyPlayStoreUiRestrictions: applyPlayStoreUiRestrictions,

    // 6. LOGOUT
    logout: async function () {
      try {
        var GoogleAuth = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.GoogleAuth;
        if (GoogleAuth && typeof GoogleAuth.signOut === 'function') {
          await GoogleAuth.signOut();
        }
      } catch (e) {
        console.warn('GoogleAuth signOut warn:', e);
      }
      if (auth) {
        await auth.signOut();
      }
      state.user = null;
      state.profile = null;
      recomputeEntitlement(null);
      saveCache();
      notify();
    }
  };

  window.MathAuth = MathAuth;
})(window);