
/**
 * MATH315 UNIVERSAL AUTHENTICATION & SESSION MODULE
 * auth.js
 *
 * 1. Login WhatsApp / Nomor HP + Nama
 * 2. Email & Password
 * 3. Voucher Premium non-Play Store
 * 4. Google Sign-In Native & Web
 * 5. Google Play Billing
 */

(function (window) {
  'use strict';

  // =====================================================
  // 1. FIREBASE CONFIGURATION
  // =====================================================

  var firebaseConfig = {
    apiKey: "AIzaSyCu4GQa-EOaPhpQP_y_QcsJxs05adQU2-M",
    authDomain: "math314-app.firebaseapp.com",
    databaseURL: "https://math314-app-default-rtdb.firebaseio.com",
    projectId: "math314-app",
    storageBucket: "math314-app.firebasestorage.app",
    messagingSenderId: "9019551034",
    appId: "1:9019551034:web:de0c5e2b8b20c18ca0b403"
  };

  if (typeof firebase !== 'undefined' && !firebase.apps.length) {
    try {
      firebase.initializeApp(firebaseConfig);
    } catch (e) {
      console.warn('Firebase initialize warn:', e);
    }
  }

  var auth = typeof firebase !== 'undefined' ? firebase.auth() : null;
  var db = typeof firebase !== 'undefined' ? firebase.database() : null;

  // =====================================================
  // 2. KONFIGURASI PREMIUM
  // =====================================================

  var PLAY_PRODUCT_ID = 'premium_1bulan';
  var PLAY_PREMIUM_DURATION_MS = 31 * 24 * 60 * 60 * 1000;

  var KEY_PLAY_UNTIL = 'math315_play_premium_until';
  var KEY_PLAY_PURCHASE = 'math315_play_purchase';

  var DEFAULT_VOUCHERS = {
    'MATH315JUARA': 30,
    'PREMIUM1BULAN': 30,
    'MATH315VIP': 90,
    'BELAJARSERU': 30,
    'TKA2027JUARA': 60,
    'PROMO10K': 30,
    'GURUMATH315': 365
  };

  // =====================================================
  // 3. STATE
  // =====================================================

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

  // =====================================================
  // 4. CACHE
  // =====================================================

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
  } catch (e) {
    console.warn('Cache initialization warn:', e);
  }

  function notify() {
    listeners.forEach(function (fn) {
      try {
        fn(state);
      } catch (err) {
        console.error('Listener err:', err);
      }
    });
  }

  // =====================================================
  // 5. PREMIUM STATUS
  // =====================================================

  function checkPremiumStatus(val) {
    if (!val) return false;

    var until = Math.max(
      Number(val.premium_until) || 0,
      Number(val.premiumExpired) || 0
    );

    var now = Date.now();

    if (until > now) return true;

    if (
      val.isPremium === true ||
      val.is_premium === true ||
      val.tka_premium === true
    ) {
      return !until || until > now;
    }

    return false;
  }

  function recomputeEntitlement(profileVal) {
    var playUntil = getCachedPlayUntil();
    var hasPlay = playUntil > Date.now();

    var dbPrem = checkPremiumStatus(profileVal);

    var dbUntil = profileVal
      ? Math.max(
          Number(profileVal.premium_until) || 0,
          Number(profileVal.premiumExpired) || 0
        )
      : 0;

    state.isPremium = dbPrem || hasPlay;

    var maxUntil = Math.max(dbUntil, playUntil);

    state.premiumUntil = maxUntil > 0 ? maxUntil : null;
  }

  function saveCache() {
    try {
      localStorage.setItem(
        'math315_is_premium',
        state.isPremium ? 'true' : 'false'
      );

      if (state.premiumUntil) {
        localStorage.setItem(
          'math315_premium_until',
          String(state.premiumUntil)
        );
      } else {
        localStorage.removeItem('math315_premium_until');
      }

      if (state.user) {
        localStorage.setItem(
          'math315_cached_user',
          JSON.stringify({
            uid: state.user.uid,
            email: state.user.email,
            displayName: state.user.displayName
          })
        );
      } else {
        localStorage.removeItem('math315_cached_user');
      }
    } catch (e) {}
  }

  // =====================================================
  // 6. CAPACITOR & GOOGLE PLAY PLUGIN
  // =====================================================

  function getPlayBillingPlugin() {
    var cap = window.Capacitor;

    if (!cap) return null;

    if (cap.Plugins && cap.Plugins.PlayBilling) {
      return cap.Plugins.PlayBilling;
    }

    if (typeof cap.registerPlugin === 'function') {
      try {
        return cap.registerPlugin('PlayBilling');
      } catch (e) {
        return null;
      }
    }

    return null;
  }

  var buildInfoPromise = null;

  function getBuildInfo() {
    if (!buildInfoPromise) {
      buildInfoPromise = (async function () {
        try {
          var cap = window.Capacitor;

          if (
            !cap ||
            !cap.isNativePlatform ||
            !cap.isNativePlatform()
          ) {
            state.isPlayStore = false;
            state.buildVariant = 'web';

            return {
              isPlayStore: false,
              buildVariant: 'web',
              platform: 'web'
            };
          }

          var App = cap.Plugins && cap.Plugins.App;
          var info = null;

          if (App && typeof App.getInfo === 'function') {
            try {
              info = await App.getInfo();
            } catch (e) {
              info = null;
            }
          }

          var variant = '';

          try {
            variant = localStorage.getItem(
              'math315_build_variant'
            ) || '';
          } catch (e) {}

          var isPlay =
            variant === 'playstore' ||
            variant === 'play' ||
            !!(info && info.id && /play/i.test(String(info.id)));

          if (window.MATH315_BUILD_VARIANT) {
            variant = String(window.MATH315_BUILD_VARIANT);

            isPlay =
              variant === 'playstore' ||
              variant === 'play';
          }

          state.isPlayStore = isPlay;

          state.buildVariant = isPlay
            ? 'playstore'
            : (variant || 'native');

          return {
            isPlayStore: state.isPlayStore,
            buildVariant: state.buildVariant,
            platform: cap.getPlatform
              ? cap.getPlatform()
              : 'android',
            appInfo: info
          };

        } catch (e) {
          console.warn('getBuildInfo warn:', e);

          state.isPlayStore = false;
          state.buildVariant = 'web';

          return {
            isPlayStore: false,
            buildVariant: 'web',
            platform: 'web'
          };
        }
      })();
    }

    return buildInfoPromise;
  }

  // =====================================================
  // 7. PLAY STORE UI RESTRICTIONS
  // =====================================================

  function applyPlayStoreUiRestrictions() {
    return getBuildInfo().then(function (buildInfo) {
      if (!buildInfo.isPlayStore) return buildInfo;

      if (typeof document === 'undefined') {
        return buildInfo;
      }

      var selectors = [
        '[data-non-play-only]',
        '.voucher-section',
        '#voucherSection',
        '#btnVoucher',
        '[data-payment="voucher"]',
        '[data-payment="qris"]',
        '[data-payment="transfer"]'
      ];

      selectors.forEach(function (sel) {
        document.querySelectorAll(sel).forEach(function (el) {
          el.style.display = 'none';
        });
      });

      document.querySelectorAll('[data-play-only]').forEach(function (el) {
        el.style.display = '';
      });

      document.documentElement.setAttribute(
        'data-play-store',
        'true'
      );

      return buildInfo;
    });
  }

  // =====================================================
  // 8. GOOGLE PLAY PURCHASE
  // =====================================================

  async function applyPlayPurchase(purchase) {
    if (!purchase) return false;

    var now = Date.now();

    var purchaseTime =
      Number(purchase.purchaseTime) || now;

    var until = purchaseTime + PLAY_PREMIUM_DURATION_MS;

    if (until <= now) {
      until = now + PLAY_PREMIUM_DURATION_MS;
    }

    try {
      localStorage.setItem(
        KEY_PLAY_UNTIL,
        String(until)
      );

      localStorage.setItem(
        KEY_PLAY_PURCHASE,
        JSON.stringify(purchase)
      );
    } catch (e) {}

    state.playPurchase = purchase;

    recomputeEntitlement(state.profile);

    saveCache();
    notify();

    if (db && auth && auth.currentUser) {
      try {
        await db.ref(
          'users/' + auth.currentUser.uid
        ).update({
          isPremium: true,
          is_premium: true,
          premium_until: until,
          premiumExpired: until,
          premium_source: 'google_play',
          play_product_id:
            purchase.productId || PLAY_PRODUCT_ID,
          play_purchase_token:
            purchase.purchaseToken || null,
          play_order_id:
            purchase.orderId || null,
          updated_at: now
        });
      } catch (e) {
        console.warn(
          'Simpan Play purchase ke Firebase warn:',
          e
        );
      }
    }

    return true;
  }

  async function syncPlayPurchases() {
    var buildInfo = await getBuildInfo();

    if (!buildInfo.isPlayStore) {
      return {
        synced: false,
        reason: 'not_play_store'
      };
    }

    var plugin = getPlayBillingPlugin();

    if (!plugin || typeof plugin.queryPurchases !== 'function') {
      return {
        synced: false,
        reason: 'plugin_unavailable'
      };
    }

    try {
      var res = await plugin.queryPurchases();

      var list =
        res && Array.isArray(res.purchases)
          ? res.purchases
          : [];

      if (res && res.hasActivePremium && list.length > 0) {
        await applyPlayPurchase(list[0]);

        return {
          synced: true,
          hasActivePremium: true,
          purchases: list
        };
      }

      return {
        synced: true,
        hasActivePremium: false,
        purchases: list
      };

    } catch (e) {
      console.warn('syncPlayPurchases warn:', e);

      return {
        synced: false,
        reason: 'error',
        error: String(e && e.message || e)
      };
    }
  }

  // =====================================================
  // 9. PLAY PURCHASE SHEET
  // =====================================================

  function closePlayPurchaseSheet() {
    var sheet = document.getElementById(
      'math315PlaySheet'
    );

    if (sheet) sheet.remove();
  }

  async function openPlayPurchaseSheet() {
    var buildInfo = await getBuildInfo();

    if (!buildInfo.isPlayStore) {
      throw new Error(
        'Google Play Billing hanya tersedia pada aplikasi Google Play.'
      );
    }

    closePlayPurchaseSheet();

    var sheet = document.createElement('div');

    sheet.id = 'math315PlaySheet';

    sheet.style.cssText =
      'position:fixed;inset:0;z-index:99999;' +
      'background:rgba(0,0,0,.55);display:flex;' +
      'align-items:flex-end;justify-content:center;';

    sheet.innerHTML =
      '<div style="background:#fff;width:100%;max-width:480px;' +
      'border-radius:20px 20px 0 0;padding:22px;font-family:sans-serif;">' +

      '<div style="font-size:20px;font-weight:700;margin-bottom:6px;">' +
      'Premium 1 Bulan</div>' +

      '<div id="math315PlayPrice" style="color:#555;margin-bottom:16px;">' +
      'Memuat harga dari Google Play...</div>' +

      '<button id="math315PlayBuy" style="width:100%;padding:14px;' +
      'border:0;border-radius:12px;background:#1a73e8;color:#fff;' +
      'font-size:16px;font-weight:700;">' +
      'Beli via Google Play</button>' +

      '<button id="math315PlayRestore" style="width:100%;padding:12px;' +
      'margin-top:10px;border:1px solid #ddd;border-radius:12px;' +
      'background:#fff;font-size:15px;">' +
      'Pulihkan Pembelian</button>' +

      '<button id="math315PlayClose" style="width:100%;padding:12px;' +
      'margin-top:6px;border:0;background:transparent;color:#555;' +
      'font-size:15px;">Tutup</button>' +

      '<div id="math315PlayMsg" style="margin-top:10px;' +
      'color:#555;font-size:14px;"></div>' +

      '</div>';

    document.body.appendChild(sheet);

    var msg = sheet.querySelector('#math315PlayMsg');
    var priceEl = sheet.querySelector('#math315PlayPrice');

    sheet.querySelector('#math315PlayClose').onclick =
      closePlayPurchaseSheet;

    sheet.addEventListener('click', function (e) {
      if (e.target === sheet) {
        closePlayPurchaseSheet();
      }
    });

    try {
      var details = await MathAuth.getPlayProductDetails(
        PLAY_PRODUCT_ID
      );

      var price = details && (
        details.formattedPrice ||
        details.price ||
        (
          details.offerDetails &&
          details.offerDetails[0] &&
          details.offerDetails[0].formattedPrice
        )
      );

      priceEl.textContent = price
        ? 'Harga: ' + price + ' / bulan'
        : 'Premium aktif 1 bulan sejak pembelian.';

    } catch (e) {
      priceEl.textContent =
        'Premium aktif 1 bulan sejak pembelian.';

      console.warn('getPlayProductDetails warn:', e);
    }

    sheet.querySelector('#math315PlayBuy').onclick =
      async function () {
        msg.textContent = 'Membuka Google Play...';

        try {
          var res = await MathAuth.purchasePlayPremium(
            PLAY_PRODUCT_ID
          );

          if (res.success) {
            msg.textContent = 'Premium aktif. Terima kasih!';

            setTimeout(closePlayPurchaseSheet, 900);
          } else {
            msg.textContent =
              'Pembelian belum selesai: ' + res.status;
          }

        } catch (e) {
          msg.textContent = String(
            e && e.message || e
          );
        }
      };

    sheet.querySelector('#math315PlayRestore').onclick =
      async function () {
        msg.textContent = 'Memeriksa pembelian...';

        try {
          var res = await MathAuth.restorePlayPurchases();

          msg.textContent = res.restored
            ? 'Premium berhasil dipulihkan.'
            : 'Tidak ada pembelian aktif ditemukan.';

          if (res.restored) {
            setTimeout(closePlayPurchaseSheet, 900);
          }

        } catch (e) {
          msg.textContent = String(
            e && e.message || e
          );
        }
      };

    return sheet;
  }

  // =====================================================
  // 10. NOMOR HP
  // =====================================================

  function normalizePhone(phone) {
    var p = String(phone || '').replace(/[^0-9+]/g, '');

    if (p.indexOf('+62') === 0) {
      p = '0' + p.slice(3);
    } else if (p.indexOf('62') === 0) {
      p = '0' + p.slice(2);
    }

    return p;
  }

  function phoneToEmail(phone) {
    return normalizePhone(phone) + '@math315.local';
  }

  function phoneToPassword(phone) {
    return 'Math315_' + normalizePhone(phone);
  }

  // =====================================================
  // 11. FIREBASE PROFILE
  // =====================================================

  async function saveProfile(uid, data) {
    if (!db || !uid) return null;

    var ref = db.ref('users/' + uid);

    var snap = await ref.once('value');

    var old = snap.val() || {};

    var merged = Object.assign(
      {},
      old,
      data || {},
      {
        uid: uid,
        updated_at: Date.now()
      }
    );

    if (!merged.created_at) {
      merged.created_at = Date.now();
    }

    await ref.set(merged);

    state.profile = merged;

    recomputeEntitlement(merged);

    saveCache();
    notify();

    return merged;
  }

  async function loadProfile(user) {
    if (!user) {
      state.user = null;
      state.profile = null;

      recomputeEntitlement(null);

      state.authLoaded = true;

      saveCache();
      notify();

      return null;
    }

    state.user = user;

    var profile = null;

    if (db) {
      try {
        var snap = await db.ref(
          'users/' + user.uid
        ).once('value');

        profile = snap.val();

      } catch (e) {
        console.warn('loadProfile warn:', e);
      }
    }

    if (!profile) {
      profile = {
        uid: user.uid,
        email: user.email || null,
        displayName: user.displayName || null,
        photoURL: user.photoURL || null,
        created_at: Date.now(),
        updated_at: Date.now()
      };

      if (db) {
        try {
          await db.ref(
            'users/' + user.uid
          ).set(profile);
        } catch (e) {}
      }
    }

    state.profile = profile;

    recomputeEntitlement(profile);

    state.authLoaded = true;

    saveCache();
    notify();

    syncPlayPurchases().catch(function () {});

    applyPlayStoreUiRestrictions().catch(function () {});

    return profile;
  }

  // =====================================================
  // 12. FIREBASE AUTH LISTENER
  // =====================================================

  if (auth) {
    auth.onAuthStateChanged(function (user) {
      loadProfile(user).catch(function (e) {
        console.warn('onAuthStateChanged warn:', e);

        state.authLoaded = true;
        notify();
      });
    });
  } else {
    state.authLoaded = true;
  }

  // =====================================================
  // 13. MATHAUTH API
  // =====================================================

  var MathAuth = {

    getState: function () {
      return state;
    },

    isPremium: function () {
      return !!state.isPremium;
    },

    getUser: function () {
      return state.user;
    },

    getProfile: function () {
      return state.profile;
    },

    getBuildInfo: getBuildInfo,

    onChange: function (fn) {
      if (typeof fn === 'function') {
        listeners.push(fn);

        try {
          fn(state);
        } catch (e) {}
      }

      return function () {
        listeners = listeners.filter(function (f) {
          return f !== fn;
        });
      };
    },

    // -------------------------------------------------
    // INIT
    // -------------------------------------------------

    init: async function () {
      var buildInfo = await getBuildInfo();

      await applyPlayStoreUiRestrictions();

      if (buildInfo.isPlayStore) {
        syncPlayPurchases().catch(function () {});
      }

      notify();

      return state;
    },

    // -------------------------------------------------
    // 1. LOGIN NOMOR HP / WHATSAPP
    // -------------------------------------------------

    loginWithPhone: async function (phone, name) {
      if (!auth) {
        throw new Error('Firebase Auth belum tersedia.');
      }

      var cleanPhone = normalizePhone(phone);

      if (!/^08[0-9]{8,13}$/.test(cleanPhone)) {
        throw new Error(
          'Nomor HP tidak valid. Gunakan format 08xxxxxxxxxx.'
        );
      }

      var email = phoneToEmail(cleanPhone);
      var password = phoneToPassword(cleanPhone);

      var cred;

      try {
        cred = await auth.signInWithEmailAndPassword(
          email,
          password
        );

      } catch (e) {
        if (
          e &&
          (
            e.code === 'auth/user-not-found' ||
            e.code === 'auth/invalid-credential'
          )
        ) {
          cred = await auth.createUserWithEmailAndPassword(
            email,
            password
          );
        } else {
          throw e;
        }
      }

      var user = cred.user;

      if (name && user.displayName !== name) {
        try {
          await user.updateProfile({
            displayName: name
          });
        } catch (e) {}
      }

      await saveProfile(user.uid, {
        phone: cleanPhone,
        whatsapp: cleanPhone,
        displayName: name || user.displayName || null,
        email: user.email || email,
        login_method: 'phone'
      });

      return user;
    },

    // -------------------------------------------------
    // 2. REGISTER EMAIL
    // -------------------------------------------------

    registerWithEmail: async function (
      email,
      password,
      name
    ) {
      if (!auth) {
        throw new Error('Firebase Auth belum tersedia.');
      }

      var cred = await auth.createUserWithEmailAndPassword(
        email,
        password
      );

      var user = cred.user;

      if (name) {
        try {
          await user.updateProfile({
            displayName: name
          });
        } catch (e) {}
      }

      await saveProfile(user.uid, {
        email: email,
        displayName: name || null,
        login_method: 'email'
      });

      return user;
    },

    // -------------------------------------------------
    // LOGIN EMAIL
    // -------------------------------------------------

    loginWithEmail: async function (email, password) {
      if (!auth) {
        throw new Error('Firebase Auth belum tersedia.');
      }

      var cred = await auth.signInWithEmailAndPassword(
        email,
        password
      );

      await loadProfile(cred.user);

      return cred.user;
    },

    // -------------------------------------------------
    // RESET PASSWORD
    // -------------------------------------------------

    sendPasswordReset: async function (email) {
      if (!auth) {
        throw new Error('Firebase Auth belum tersedia.');
      }

      await auth.sendPasswordResetEmail(email);

      return true;
    },

    // -------------------------------------------------
    // 3. REDEEM VOUCHER
    // -------------------------------------------------

    redeemVoucher: async function (code) {
      var buildInfo = await getBuildInfo();

      if (buildInfo.isPlayStore) {
        throw new Error(
          'Voucher tidak tersedia pada aplikasi Google Play. Gunakan pembelian Google Play.'
        );
      }

      if (!auth || !auth.currentUser) {
        throw new Error(
          'Silakan login terlebih dahulu sebelum memakai voucher.'
        );
      }

      var cleanCode = String(code || '')
        .trim()
        .toUpperCase()
        .replace(/[\s-]/g, '');

      if (!cleanCode) {
        throw new Error('Kode voucher kosong.');
      }

      var days = DEFAULT_VOUCHERS[cleanCode] || 0;

      if (!days && db) {
        try {
          var snap = await db.ref(
            'vouchers/' + cleanCode
          ).once('value');

          var v = snap.val();

          if (v) {
            if (v.used === true || v.is_used === true) {
              throw new Error('Kode voucher sudah dipakai.');
            }

            if (
              v.expired_at &&
              Number(v.expired_at) < Date.now()
            ) {
              throw new Error('Kode voucher sudah kedaluwarsa.');
            }

            days = Number(
              v.days || v.duration_days || v.duration
            ) || 0;
          }

        } catch (e) {
          if (e && /sudah/.test(String(e.message || ''))) {
            throw e;
          }

          console.warn('Cek voucher Firebase warn:', e);
        }
      }

      if (!days) {
        throw new Error('Kode voucher tidak ditemukan.');
      }

      var now = Date.now();

      var base =
        state.premiumUntil && state.premiumUntil > now
          ? state.premiumUntil
          : now;

      var until = base + days * 24 * 60 * 60 * 1000;

      var uid = auth.currentUser.uid;

      await saveProfile(uid, {
        isPremium: true,
        is_premium: true,
        premium_until: until,
        premiumExpired: until,
        premium_source: 'voucher',
        last_voucher: cleanCode,
        last_voucher_at: now
      });

      if (db && !DEFAULT_VOUCHERS[cleanCode]) {
        try {
          await db.ref(
            'vouchers/' + cleanCode
          ).update({
            used: true,
            is_used: true,
            used_by: uid,
            used_at: now
          });

        } catch (e) {
          console.warn('Tandai voucher warn:', e);
        }
      }

      return {
        success: true,
        days: days,
        premiumUntil: until
      };
    },

    // -------------------------------------------------
    // CHECK VOUCHER
    // -------------------------------------------------

    checkVoucher: async function (code) {
      var cleanCode = String(code || '')
        .trim()
        .toUpperCase()
        .replace(/[\s-]/g, '');

      if (!cleanCode) {
        return {
          valid: false,
          days: 0
        };
      }

      if (DEFAULT_VOUCHERS[cleanCode]) {
        return {
          valid: true,
          days: DEFAULT_VOUCHERS[cleanCode]
        };
      }

      if (db) {
        var snap = await db.ref(
          'vouchers/' + cleanCode
        ).once('value');

        var v = snap.val();

        if (
          v &&
          v.used !== true &&
          v.is_used !== true &&
          (!v.expired_at ||
            Number(v.expired_at) >= Date.now())
        ) {
          var days = Number(
            v.days || v.duration_days || v.duration
          ) || 0;

          if (days > 0) {
            return {
              valid: true,
              days: days
            };
          }
        }
      }

      return {
        valid: false,
        days: 0
      };
    },

    // -------------------------------------------------
    // 4. GOOGLE SIGN-IN
    // -------------------------------------------------

    loginWithGoogle: async function () {
      if (!auth) {
        throw new Error('Firebase Auth belum tersedia.');
      }

      if (typeof firebase === 'undefined') {
        throw new Error('Firebase belum tersedia.');
      }

      var cap = window.Capacitor;

      var isNative = !!(
        cap &&
        cap.isNativePlatform &&
        cap.isNativePlatform()
      );

      var GoogleAuth =
        cap &&
        cap.Plugins &&
        cap.Plugins.GoogleAuth;

      var user = null;

      if (
        isNative &&
        GoogleAuth &&
        typeof GoogleAuth.signIn === 'function'
      ) {
        var result = await GoogleAuth.signIn();

        var idToken =
          result &&
          result.authentication &&
          result.authentication.idToken;

        if (!idToken) {
          throw new Error(
            'Google Sign-In gagal: idToken tidak diterima dari aplikasi.'
          );
        }

        var credential =
          firebase.auth.GoogleAuthProvider.credential(
            idToken
          );

        var credNative = await auth.signInWithCredential(
          credential
        );

        user = credNative.user;

      } else if (isNative) {
        throw new Error(
          'Plugin GoogleAuth belum tersedia di aplikasi ini.'
        );

      } else {
        var provider =
          new firebase.auth.GoogleAuthProvider();

        provider.setCustomParameters({
          prompt: 'select_account'
        });

        var credWeb = await auth.signInWithPopup(
          provider
        );

        user = credWeb.user;
      }

      await saveProfile(user.uid, {
        email: user.email || null,
        displayName: user.displayName || null,
        photoURL: user.photoURL || null,
        login_method: 'google'
      });

      await loadProfile(user);

      return user;
    },

    // -------------------------------------------------
    // UPDATE PROFILE
    // -------------------------------------------------

    updateProfile: async function (data) {
      if (!auth || !auth.currentUser) {
        throw new Error('Silakan login terlebih dahulu.');
      }

      var user = auth.currentUser;

      if (
        data &&
        data.displayName &&
        user.displayName !== data.displayName
      ) {
        try {
          await user.updateProfile({
            displayName: data.displayName
          });
        } catch (e) {}
      }

      return await saveProfile(
        user.uid,
        data || {}
      );
    },

    // -------------------------------------------------
    // REFRESH PREMIUM
    // -------------------------------------------------

    refreshPremium: async function () {
      if (auth && auth.currentUser) {
        await loadProfile(auth.currentUser);
      } else {
        recomputeEntitlement(state.profile);
        saveCache();
        notify();
      }

      var buildInfo = await getBuildInfo();

      if (buildInfo.isPlayStore) {
        await syncPlayPurchases();
      }

      return state.isPremium;
    },

    // -------------------------------------------------
    // ALIAS KOMPATIBILITAS
    // -------------------------------------------------

    loginPhone: function (phone, name) {
      return MathAuth.loginWithPhone(phone, name);
    },

    loginEmail: function (email, password) {
      return MathAuth.loginWithEmail(email, password);
    },

    registerEmail: function (email, password, name) {
      return MathAuth.registerWithEmail(
        email,
        password,
        name
      );
    },

    loginGoogle: function () {
      return MathAuth.loginWithGoogle();
    },

    activateVoucher: function (code) {
      return MathAuth.redeemVoucher(code);
    },

    // -------------------------------------------------
    // 5. GOOGLE PLAY PRODUCT DETAILS
    // -------------------------------------------------

    getPlayProductDetails: async function (productId) {
      var buildInfo = await getBuildInfo();

      if (!buildInfo.isPlayStore) {
        throw new Error(
          'Google Play Billing hanya tersedia pada aplikasi Google Play.'
        );
      }

      var plugin = getPlayBillingPlugin();

      if (
        !plugin ||
        typeof plugin.getProductDetails !== 'function'
      ) {
        throw new Error(
          'Plugin Google Play Billing belum tersedia di aplikasi ini.'
        );
      }

      return await plugin.getProductDetails({
        productId: productId || PLAY_PRODUCT_ID,
        productType: 'auto'
      });
    },

    // -------------------------------------------------
    // PURCHASE PREMIUM
    // -------------------------------------------------

    purchasePlayPremium: async function (productId) {
      var buildInfo = await getBuildInfo();

      if (!buildInfo.isPlayStore) {
        throw new Error(
          'Google Play Billing hanya tersedia pada aplikasi Google Play.'
        );
      }

      var plugin = getPlayBillingPlugin();

      if (
        !plugin ||
        typeof plugin.launchPurchase !== 'function'
      ) {
        throw new Error(
          'Plugin Google Play Billing belum tersedia di aplikasi ini.'
        );
      }

      var uid =
        auth && auth.currentUser
          ? auth.currentUser.uid
          : '';

      var res = await plugin.launchPurchase({
        productId: productId || PLAY_PRODUCT_ID,
        productType: 'auto',
        uid: uid
      });

      if (
        res &&
        (
          res.status === 'purchased' ||
          res.status === 'already_owned'
        )
      ) {
        await applyPlayPurchase(res);

        return {
          success: true,
          status: res.status,
          purchase: res
        };
      }

      return {
        success: false,
        status: (res && res.status) || 'unknown',
        purchase: res
      };
    },

    // -------------------------------------------------
    // RESTORE PURCHASES
    // -------------------------------------------------

    restorePlayPurchases: async function () {
      var buildInfo = await getBuildInfo();

      if (!buildInfo.isPlayStore) {
        throw new Error(
          'Google Play Billing hanya tersedia pada aplikasi Google Play.'
        );
      }

      var plugin = getPlayBillingPlugin();

      if (
        !plugin ||
        typeof plugin.queryPurchases !== 'function'
      ) {
        throw new Error(
          'Plugin Google Play Billing belum tersedia di aplikasi ini.'
        );
      }

      var res = await plugin.queryPurchases();

      var list =
        res && Array.isArray(res.purchases)
          ? res.purchases
          : [];

      if (
        res &&
        res.hasActivePremium &&
        list.length > 0
      ) {
        await applyPlayPurchase(list[0]);

        return {
          restored: true,
          hasActivePremium: true,
          purchase: list[0],
          purchases: list
        };
      }

      return {
        restored: false,
        hasActivePremium: false,
        purchases: []
      };
    },

    syncPlayPurchases: syncPlayPurchases,

    openPlayPurchaseSheet: openPlayPurchaseSheet,

    closePlayPurchaseSheet: closePlayPurchaseSheet,

    applyPlayStoreUiRestrictions:
      applyPlayStoreUiRestrictions,

    // -------------------------------------------------
    // 6. LOGOUT
    // -------------------------------------------------

    logout: async function () {
      try {
        var GoogleAuth =
          window.Capacitor &&
          window.Capacitor.Plugins &&
          window.Capacitor.Plugins.GoogleAuth;

        if (
          GoogleAuth &&
          typeof GoogleAuth.signOut === 'function'
        ) {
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

  // =====================================================
  // 14. PLAY STORE INITIALIZATION
  // =====================================================

  (function initPlayStore() {
    getBuildInfo().then(function (info) {
      if (info && info.isPlayStore) {
        applyPlayStoreUiRestrictions();

        var plugin = getPlayBillingPlugin();

        if (
          plugin &&
          typeof plugin.addListener === 'function'
        ) {
          try {
            plugin.addListener(
              'purchaseUpdated',
              function (res) {
                if (
                  res &&
                  (
                    res.status === 'purchased' ||
                    res.status === 'already_owned'
                  )
                ) {
                  applyPlayPurchase(res);
                }
              }
            );
          } catch (e) {}
        }

        syncPlayPurchases().catch(function (e) {
          console.warn('Initial Play sync warn:', e);
        });
      }

      notify();

    }).catch(function (e) {
      console.warn('Play Store initialization warn:', e);
    });

    if (typeof document !== 'undefined') {
      if (document.readyState === 'loading') {
        document.addEventListener(
          'DOMContentLoaded',
          function () {
            if (state.isPlayStore) {
              applyPlayStoreUiRestrictions();
            }
          }
        );
      }
    }
  })();

  // =====================================================
  // 15. EXPORT
  // =====================================================

  window.MathAuth = MathAuth;

})(window);
