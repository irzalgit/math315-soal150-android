
/**
 * MATH315 UNIVERSAL AUTHENTICATION & SESSION MODULE
 * FINAL SYNCHRONIZED VERSION
 *
 * 1. WhatsApp / No. HP + PIN
 * 2. Email & Password
 * 3. Register Email
 * 4. Reset Password
 * 5. Voucher Premium
 * 6. Google Sign-In Native Kotlin
 * 7. Google Sign-In Web Popup
 * 8. Google Play Billing
 * 9. Firebase Realtime Database
 * 10. Session & Logout Management
 */

(function (window) {
  'use strict';

  // =========================================================
  // 1. FIREBASE CONFIGURATION
  // =========================================================

  var firebaseConfig = {
    apiKey: "AIzaSyCu4GQa-EOaPhpQP_y_QcsJxs05adQU2-M",
    authDomain: "math314-app.firebaseapp.com",
    databaseURL: "https://math314-app-default-rtdb.firebaseio.com",
    projectId: "math314-app",
    storageBucket: "math314-app.firebasestorage.app",
    messagingSenderId: "9019551034",
    appId: "1:9019551034:web:de0c5e2b8b20c18ca0b403"
  };

  if (
    typeof firebase !== 'undefined' &&
    (!firebase.apps || !firebase.apps.length) &&
    typeof firebase.initializeApp === 'function'
  ) {
    try {
      firebase.initializeApp(firebaseConfig);
    } catch (e) {
      console.warn('Firebase initialize warn:', e);
    }
  }

  var auth = null;
  var db = null;

  if (typeof firebase !== 'undefined') {
    try {
      auth = typeof firebase.auth === 'function'
        ? firebase.auth()
        : null;
    } catch (e) {
      console.warn('Firebase Auth unavailable:', e);
    }

    try {
      db = typeof firebase.database === 'function'
        ? firebase.database()
        : null;
    } catch (e) {
      console.warn('Firebase Database unavailable:', e);
    }
  }

  // =========================================================
  // 2. CONFIGURATION
  // =========================================================

  var PLAY_PRODUCT_ID = 'premium_1bulan';

  var PLAY_PREMIUM_DURATION_MS =
    31 * 24 * 60 * 60 * 1000;

  var KEY_PLAY_UNTIL =
    'math315_play_premium_until';

  var KEY_PLAY_PURCHASE =
    'math315_play_purchase';

  var DEFAULT_VOUCHERS = {
    'MATH315JUARA': 30,
    'PREMIUM1BULAN': 30,
    'MATH315VIP': 90,
    'BELAJARSERU': 30,
    'TKA2027JUARA': 60,
    'PROMO10K': 30,
    'GURUMATH315': 365
  };

  // =========================================================
  // 3. APPLICATION STATE
  // =========================================================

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

  // =========================================================
  // 4. CACHE MANAGEMENT
  // =========================================================

  function getCachedPlayUntil() {
    try {
      var v = Number(
        localStorage.getItem(KEY_PLAY_UNTIL) || 0
      );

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
    var cachedPrem =
      localStorage.getItem('math315_is_premium');

    var cachedUntil =
      localStorage.getItem('math315_premium_until');

    var cachedUser =
      localStorage.getItem('math315_cached_user');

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
      try {
        fn(state);
      } catch (err) {
        console.error('Listener err:', err);
      }
    });
  }

  // =========================================================
  // 5. PREMIUM STATUS
  // =========================================================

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

    state.premiumUntil =
      maxUntil > 0 ? maxUntil : null;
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
        localStorage.removeItem(
          'math315_premium_until'
        );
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
        localStorage.removeItem(
          'math315_cached_user'
        );
      }

    } catch (e) {}
  }

  // =========================================================
  // 6. CAPACITOR PLUGIN ACCESS
  // =========================================================

  function getGoogleAuthPlugin() {
    var cap = window.Capacitor;

    if (!cap) return null;

    if (cap.Plugins && cap.Plugins.GoogleAuth) {
      return cap.Plugins.GoogleAuth;
    }

    if (typeof cap.registerPlugin === 'function') {
      try {
        return cap.registerPlugin('GoogleAuth');
      } catch (e) {
        console.warn('GoogleAuth plugin error:', e);
      }
    }

    return null;
  }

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

  // =========================================================
  // 7. BUILD INFORMATION
  // =========================================================

  var buildInfoPromise = null;

  function getBuildInfo() {
    if (!buildInfoPromise) {
      buildInfoPromise = (async function () {
        try {
          var cap = window.Capacitor;

          if (
            cap &&
            cap.isNativePlatform &&
            cap.isNativePlatform()
          ) {
            var plugin =
              cap.Plugins && cap.Plugins.SoalKotlin;

            if (!plugin || !plugin.getBuildInfo) {
              return {
                isPlayStore: false,
                variant: 'apk'
              };
            }

            var info = await plugin.getBuildInfo();

            state.isPlayStore =
              !!(info && info.isPlayStore);

            state.buildVariant =
              (info && info.variant) ||
              (state.isPlayStore ? 'play' : 'apk');

            return info;
          }

        } catch (err) {
          console.warn('getBuildInfo warn:', err);
        }

        state.isPlayStore = false;
        state.buildVariant = 'web';

        return {
          isPlayStore: false,
          variant: 'web'
        };

      })();
    }

    return buildInfoPromise;
  }

  // =========================================================
  // 8. GOOGLE PLAY BILLING DATABASE
  // =========================================================

  async function writePlayPurchaseToDb(
    user,
    purchaseInfo,
    untilMs
  ) {
    if (!user || !db || !purchaseInfo) return;

    try {
      await db.ref('users/' + user.uid).update({
        isPremium: true,
        premium_until: untilMs,
        payment_provider: 'GOOGLE_PLAY',

        play_product_id:
          purchaseInfo.productId || PLAY_PRODUCT_ID,

        play_order_id:
          purchaseInfo.orderId || '',

        play_purchase_token:
          purchaseInfo.purchaseToken || '',

        play_purchased_at:
          Number(purchaseInfo.purchaseTime) || Date.now(),

        play_auto_renewing:
          !!purchaseInfo.autoRenewing,

        updated_at: Date.now()
      });

    } catch (err) {
      console.warn(
        'Gagal menyinkronkan Google Play:',
        err
      );
    }
  }

  async function applyPlayPurchase(purchaseInfo) {
    if (!purchaseInfo) return;

    var now = Date.now();

    var pTime =
      Number(purchaseInfo.purchaseTime) || now;

    var newUntil =
      Math.max(now, pTime) +
      PLAY_PREMIUM_DURATION_MS;

    var existingUntil = getCachedPlayUntil();

    if (existingUntil > newUntil) {
      newUntil = existingUntil;
    }

    state.playPurchase = purchaseInfo;

    try {
      localStorage.setItem(
        KEY_PLAY_UNTIL,
        String(newUntil)
      );

      localStorage.setItem(
        KEY_PLAY_PURCHASE,
        JSON.stringify(purchaseInfo)
      );

    } catch (e) {}

    recomputeEntitlement(state.profile);

    saveCache();
    notify();

    if (auth && auth.currentUser) {
      await writePlayPurchaseToDb(
        auth.currentUser,
        purchaseInfo,
        Math.max(
          newUntil,
          state.premiumUntil || 0
        )
      );
    }
  }

  var syncInFlight = null;

  async function syncPlayPurchases() {
    if (syncInFlight) return syncInFlight;

    syncInFlight = (async function () {
      try {
        var info = await getBuildInfo();

        if (!info.isPlayStore) {
          return {
            restored: false,
            hasActivePremium: false,
            purchases: []
          };
        }

        var plugin = getPlayBillingPlugin();

        if (
          !plugin ||
          typeof plugin.queryPurchases !== 'function'
        ) {
          return {
            restored: false,
            hasActivePremium: false,
            purchases: []
          };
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

        state.playPurchase = null;

        try {
          localStorage.removeItem(KEY_PLAY_UNTIL);
          localStorage.removeItem(KEY_PLAY_PURCHASE);
        } catch (e) {}

        recomputeEntitlement(state.profile);
        saveCache();
        notify();

        return {
          restored: false,
          hasActivePremium: false,
          purchases: []
        };

      } catch (err) {
        console.warn('syncPlayPurchases warn:', err);

        return {
          restored: false,
          hasActivePremium: false,
          purchases: [],
          error: err
        };

      } finally {
        syncInFlight = null;
      }
    })();

    return syncInFlight;
  }

  // =========================================================
  // 9. PLAY STORE UI RESTRICTIONS
  // =========================================================

  function applyPlayStoreUiRestrictions() {
    if (!state.isPlayStore) return;

    try {
      document.documentElement.setAttribute(
        'data-play-store',
        'true'
      );

      var nodes = document.querySelectorAll(
        'a[href*="tab-voucher"], .voucher-only, .non-play-only'
      );

      nodes.forEach(function (el) {
        el.style.display = 'none';
      });

    } catch (e) {}
  }

  // =========================================================
  // 10. FIREBASE AUTH STATE LISTENER
  // =========================================================

  if (auth) {
    var dbRef = null;

    auth.onAuthStateChanged(function (user) {
      var previousUid =
        state.user && state.user.uid;

      state.user = user;
      state.authLoaded = true;

      var userChanged =
        previousUid !== (user && user.uid);

      if (userChanged) {
        state.profile = null;
        recomputeEntitlement(null);

      } else if (!user) {
        recomputeEntitlement(null);
      }

      if (dbRef) {
        dbRef.off();
        dbRef = null;
      }

      saveCache();
      notify();

      if (user && db) {
        dbRef = db.ref('users/' + user.uid);

        dbRef.on(
          'value',
          function (snap) {
            var val = snap.val() || {};

            state.profile = val;

            recomputeEntitlement(val);
            saveCache();
            notify();
          },
          function (err) {
            console.warn('DB read error:', err);

            recomputeEntitlement(state.profile);
            saveCache();
            notify();
          }
        );

        if (
          state.isPlayStore &&
          state.playPurchase &&
          getCachedPlayUntil() > Date.now()
        ) {
          writePlayPurchaseToDb(
            user,
            state.playPurchase,
            Math.max(
              getCachedPlayUntil(),
              state.premiumUntil || 0
            )
          );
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

  // =========================================================
  // 11. AUTOMATIC PLAY STORE INITIALIZATION
  // =========================================================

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

        syncPlayPurchases();
      }

      notify();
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

  // =========================================================
  // 12. PHONE NORMALIZATION
  // =========================================================

  function normalizePhone(phone) {
    if (!phone) return '';

    var clean = String(phone).replace(/[^0-9]/g, '');

    if (clean.startsWith('0')) {
      clean = '62' + clean.slice(1);
    } else if (!clean.startsWith('62')) {
      clean = '62' + clean;
    }

    return clean;
  }

  // =========================================================
  // 13. PLAY BILLING MODAL
  // =========================================================

  function formatPlayPriceFallback(details) {
    if (details && details.formattedPrice) {
      return details.formattedPrice;
    }

    return 'Rp 10.000';
  }

  function ensurePlayModalStyles() {
    if (document.getElementById('mathPlayBillingStyles')) {
      return;
    }

    var st = document.createElement('style');

    st.id = 'mathPlayBillingStyles';

    st.textContent =
      '#mathPlayBillingModal{position:fixed;inset:0;z-index:20000;background:rgba(15,23,42,0.68);display:none;align-items:center;justify-content:center;padding:16px;font-family:system-ui,-apple-system,Segoe UI,Arial,sans-serif}' +
      '#mathPlayBillingModal.open{display:flex}' +
      '#mathPlayBillingModal .mpb-card{background:#ffffff;color:#102b50;width:100%;max-width:420px;border-radius:20px;padding:24px 20px 20px;box-shadow:0 24px 48px rgba(0,0,0,0.28);position:relative;max-height:92vh;overflow-y:auto}' +
      '#mathPlayBillingModal .mpb-close{position:absolute;top:12px;right:14px;background:#f1f5fb;border:none;width:32px;height:32px;border-radius:999px;font-size:20px;line-height:1;color:#475569;cursor:pointer}' +
      '#mathPlayBillingModal .mpb-badge{display:inline-block;background:#fff3cd;color:#8a5a00;font-size:11.5px;font-weight:700;padding:4px 10px;border-radius:999px;margin-bottom:8px}' +
      '#mathPlayBillingModal h3{margin:0 0 6px;font-size:20px;color:#102b50}' +
      '#mathPlayBillingModal .mpb-desc{margin:0 0 14px;font-size:13.5px;color:#51657d;line-height:1.45}' +
      '#mathPlayBillingModal .mpb-price-box{background:#f1f6fd;border:1.5px solid #cfe0f5;border-radius:14px;padding:14px;margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;gap:12px}' +
      '#mathPlayBillingModal .mpb-price-name{font-weight:700;font-size:14px;color:#102b50}' +
      '#mathPlayBillingModal .mpb-price-sub{font-size:12px;color:#5a718c;margin-top:2px}' +
      '#mathPlayBillingModal .mpb-price-val{font-size:18px;font-weight:800;color:#1766a5;white-space:nowrap}' +
      '#mathPlayBillingModal .mpb-perks{list-style:none;padding:0;margin:0 0 14px;display:grid;gap:7px;font-size:13px;color:#274060}' +
      '#mathPlayBillingModal .mpb-account{background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:9px 12px;font-size:12px;color:#475569;margin-bottom:14px;line-height:1.4}' +
      '#mathPlayBillingModal .mpb-status{display:none;padding:10px 12px;border-radius:10px;font-size:12.5px;line-height:1.45;margin-bottom:12px}' +
      '#mathPlayBillingModal .mpb-status.info{display:block;background:#e5f2ff;color:#0b4d8c;border:1px solid #b8daff}' +
      '#mathPlayBillingModal .mpb-status.success{display:block;background:#e6f9ed;color:#0e693b;border:1px solid #b7ebd0}' +
      '#mathPlayBillingModal .mpb-status.error{display:block;background:#fde8e8;color:#9b1c1c;border:1px solid #f8b4b4}' +
      '#mathPlayBillingModal .mpb-btn{width:100%;padding:13px 16px;border-radius:12px;border:none;font-size:14.5px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px}' +
      '#mathPlayBillingModal .mpb-btn:disabled{opacity:0.65;cursor:not-allowed}' +
      '#mathPlayBillingModal .mpb-btn-primary{background:linear-gradient(135deg,#0f9d58,#16a34a);color:#ffffff;margin-bottom:8px}' +
      '#mathPlayBillingModal .mpb-btn-secondary{background:#eef4fb;color:#183153;font-size:13px;padding:10px 14px}' +
      '#mathPlayBillingModal .mpb-foot{margin-top:12px;font-size:11px;color:#7388a1;text-align:center;line-height:1.4}';

    document.head.appendChild(st);
  }

  function ensurePlayModalElement() {
    ensurePlayModalStyles();

    var existing =
      document.getElementById('mathPlayBillingModal');

    if (existing) return existing;

    var wrap = document.createElement('div');

    wrap.id = 'mathPlayBillingModal';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');

    wrap.innerHTML =
      '<div class="mpb-card">' +
      '<button type="button" class="mpb-close" id="mpbCloseBtn" aria-label="Tutup">&times;</button>' +
      '<div class="mpb-badge">GOOGLE PLAY BILLING</div>' +
      '<h3 id="mpbTitle">⭐ Upgrade Math315 Premium</h3>' +
      '<p class="mpb-desc">Buka seluruh kunci jawaban dan langkah pembahasan lengkap SD, SMP, SMA, dan CPNS.</p>' +
      '<div class="mpb-price-box">' +
      '<div><div class="mpb-price-name" id="mpbProdName">Langganan Math315 Premium</div><div class="mpb-price-sub" id="mpbProdSub">Akses penuh 1 bulan</div></div>' +
      '<div class="mpb-price-val" id="mpbProdPrice">Memuat...</div>' +
      '</div>' +
      '<ul class="mpb-perks">' +
      '<li>✅ Kunci jawaban & pembahasan semua soal terbuka</li>' +
      '<li>✅ Berlaku untuk seluruh materi SD, SMP, SMA & CPNS</li>' +
      '<li>✅ Pembayaran aman & resmi melalui Google Play</li>' +
      '</ul>' +
      '<div class="mpb-account" id="mpbAccountInfo"></div>' +
      '<div class="mpb-status" id="mpbStatusBox"></div>' +
      '<button type="button" class="mpb-btn mpb-btn-primary" id="mpbBuyBtn">💳 Berlangganan via Google Play</button>' +
      '<button type="button" class="mpb-btn mpb-btn-secondary" id="mpbRestoreBtn">🔄 Pulihkan Pembelian Sebelumnya</button>' +
      '<div class="mpb-foot">Pembayaran ditagih ke akun Google Play Anda. Langganan dapat dikelola atau dibatalkan kapan saja melalui Google Play Store.</div>' +
      '</div>';

    document.body.appendChild(wrap);

    wrap.addEventListener('click', function (e) {
      if (e.target === wrap) {
        closePlayPurchaseSheet();
      }
    });

    document.getElementById('mpbCloseBtn')
      .addEventListener('click', closePlayPurchaseSheet);

    return wrap;
  }

  function setPlayModalStatus(msg, type) {
    var box = document.getElementById('mpbStatusBox');

    if (!box) return;

    if (!msg) {
      box.className = 'mpb-status';
      box.textContent = '';
      return;
    }

    box.className = 'mpb-status ' + (type || 'info');
    box.textContent = msg;
  }

  function closePlayPurchaseSheet() {
    var modal =
      document.getElementById('mathPlayBillingModal');

    if (modal) {
      modal.classList.remove('open');
    }
  }

  async function openPlayPurchaseSheet(opts) {
    opts = opts || {};

    var productId =
      opts.productId || PLAY_PRODUCT_ID;

    var productName =
      opts.productName || 'Langganan Math315 Premium';

    var info = await getBuildInfo();

    if (!info.isPlayStore) {
      throw new Error(
        'Google Play Billing hanya tersedia pada aplikasi Google Play.'
      );
    }

    var modal = ensurePlayModalElement();

    var titleEl = document.getElementById('mpbTitle');
    var nameEl = document.getElementById('mpbProdName');
    var subEl = document.getElementById('mpbProdSub');
    var priceEl = document.getElementById('mpbProdPrice');
    var accEl = document.getElementById('mpbAccountInfo');
    var buyBtn = document.getElementById('mpbBuyBtn');
    var restoreBtn = document.getElementById('mpbRestoreBtn');

    if (titleEl) {
      titleEl.textContent = '⭐ Upgrade Math315 Premium';
    }

    if (nameEl) nameEl.textContent = productName;
    if (subEl) subEl.textContent = 'Akses penuh 1 bulan';
    if (priceEl) priceEl.textContent = 'Memuat...';

    setPlayModalStatus('', '');

    if (accEl) {
      if (state.user) {
        accEl.textContent =
          'Akun terhubung: ' +
          MathAuth.getUserName() +
          '. Status Premium akan otomatis tersinkron ke akun Anda.';
      } else {
        accEl.textContent =
          'Anda berlangganan via Google Play. ' +
          'Anda juga dapat masuk akun nanti untuk sinkronisasi lintas perangkat.';
      }
    }

    modal.classList.add('open');

    try {
      var details =
        await MathAuth.getPlayProductDetails(productId);

      if (details) {
        if (details.title && nameEl) {
          nameEl.textContent =
            details.title.replace(/\s*\([^)]*\)\s*$/, '');
        }

        if (priceEl) {
          priceEl.textContent =
            formatPlayPriceFallback(details);
        }

        if (subEl) {
          subEl.textContent =
            details.productType === 'subs'
              ? 'Langganan bulanan via Google Play'
              : 'Paket akses Premium via Google Play';
        }
      }

    } catch (err) {
      if (priceEl) priceEl.textContent = 'Rp 10.000';

      setPlayModalStatus(
        'Info produk Google Play: ' +
        (err && err.message ? err.message : err),
        'info'
      );
    }

    buyBtn.disabled = false;
    restoreBtn.disabled = false;

    buyBtn.textContent =
      '💳 Berlangganan via Google Play';

    restoreBtn.textContent =
      '🔄 Pulihkan Pembelian Sebelumnya';

    buyBtn.onclick = async function () {
      buyBtn.disabled = true;
      restoreBtn.disabled = true;

      buyBtn.textContent = '⏳ Membuka Google Play...';

      setPlayModalStatus(
        'Menghubungkan ke Google Play Store...',
        'info'
      );

      try {
        var res =
          await MathAuth.purchasePlayPremium(productId);

        if (res && res.status === 'cancelled') {
          setPlayModalStatus(
            'Pembelian dibatalkan.',
            'info'
          );

        } else if (res && res.status === 'pending') {
          setPlayModalStatus(
            'Pembayaran sedang diproses. Premium aktif setelah pembayaran selesai.',
            'info'
          );

        } else if (res && res.success) {
          setPlayModalStatus(
            '🎉 Pembayaran berhasil! Premium Math315 aktif.',
            'success'
          );

          setTimeout(
            closePlayPurchaseSheet,
            1300
          );
        }

      } catch (err) {
        setPlayModalStatus(
          '❌ ' +
          (err && err.message
            ? err.message
            : 'Pembelian Google Play gagal.'),
          'error'
        );

      } finally {
        buyBtn.disabled = false;
        restoreBtn.disabled = false;

        buyBtn.textContent =
          '💳 Berlangganan via Google Play';
      }
    };

    restoreBtn.onclick = async function () {
      buyBtn.disabled = true;
      restoreBtn.disabled = true;

      restoreBtn.textContent =
        '⏳ Memeriksa Google Play...';

      setPlayModalStatus(
        'Memeriksa riwayat langganan Google Play...',
        'info'
      );

      try {
        var res =
          await MathAuth.restorePlayPurchases();

        if (res && res.restored) {
          setPlayModalStatus(
            '✅ Pembelian ditemukan! Premium dipulihkan.',
            'success'
          );

          setTimeout(
            closePlayPurchaseSheet,
            1300
          );

        } else {
          setPlayModalStatus(
            'Tidak ditemukan langganan aktif.',
            'info'
          );
        }

      } catch (err) {
        setPlayModalStatus(
          '❌ Gagal memeriksa pembelian: ' +
          (err && err.message ? err.message : err),
          'error'
        );

      } finally {
        buyBtn.disabled = false;
        restoreBtn.disabled = false;

        restoreBtn.textContent =
          '🔄 Pulihkan Pembelian Sebelumnya';
      }
    };
  }

  // =========================================================
  // 14. MATHAUTH PUBLIC API
  // =========================================================

  var MathAuth = {

    firebaseConfig: firebaseConfig,

    auth: auth,
    db: db,

    PLAY_PRODUCT_ID: PLAY_PRODUCT_ID,

    getBuildInfo: getBuildInfo,

    isPlayStoreSync: function () {
      return !!state.isPlayStore;
    },

    getState: function () {
      return state;
    },

    getIdToken: async function () {
      if (!auth || !auth.currentUser) {
        throw new Error('Silakan login terlebih dahulu.');
      }

      return await auth.currentUser.getIdToken(true);
    },

    onStateChange: function (fn) {
      listeners.push(fn);

      if (state.authLoaded) {
        try {
          fn(state);
        } catch (e) {}
      }

      return function unsubscribe() {
        listeners = listeners.filter(function (l) {
          return l !== fn;
        });
      };
    },

    getUserName: function () {
      if (state.user) {
        if (state.profile && state.profile.name) {
          return state.profile.name;
        }

        if (state.user.displayName) {
          return state.user.displayName;
        }

        if (state.user.email) {
          if (state.user.email.startsWith('wa_')) {
            var raw = state.user.email
              .replace('wa_', '')
              .replace('@math315.app', '');

            return 'Member WA (' + raw + ')';
          }

          return state.user.email.split('@')[0];
        }
      }

      if (state.isPremium && state.isPlayStore) {
        return 'Member Google Play';
      }

      return 'Siswa Math315';
    },

    // =======================================================
    // 15. LOGIN WHATSAPP + PIN
    // =======================================================

    loginWithWhatsApp: async function (phone, pin, name) {
      if (!auth) {
        throw new Error('Firebase Auth belum siap.');
      }

      var norm = normalizePhone(phone);

      if (norm.length < 10) {
        throw new Error(
          'Nomor WhatsApp tidak valid (minimal 10 angka).'
        );
      }

      if (!pin || pin.length < 6) {
        throw new Error(
          'PIN minimal 6 digit untuk keamanan akun.'
        );
      }

      var virtualEmail =
        'wa_' + norm + '@math315.app';

      var password =
        'WAPIN_' + pin + '_#M315';

      try {
        var cred =
          await auth.signInWithEmailAndPassword(
            virtualEmail,
            password
          );

        if (
          name &&
          cred.user &&
          !cred.user.displayName
        ) {
          await cred.user.updateProfile({
            displayName: name
          });
        }

        if (db && cred.user) {
          await db.ref(
            'users/' + cred.user.uid
          ).update({
            phone: norm,
            name:
              name ||
              cred.user.displayName ||
              'Member ' + norm,
            last_login: Date.now()
          });
        }

        return cred.user;

      } catch (err) {
        if (
          err.code === 'auth/user-not-found' ||
          err.code === 'auth/invalid-credential'
        ) {
          var newCred =
            await auth.createUserWithEmailAndPassword(
              virtualEmail,
              password
            );

          if (newCred.user) {
            await newCred.user.updateProfile({
              displayName: name || 'Member ' + norm
            });

            if (db) {
              await db.ref(
                'users/' + newCred.user.uid
              ).set({
                phone: norm,
                name: name || 'Member ' + norm,
                role: 'student',
                created_at: Date.now(),
                isPremium: false
              });
            }
          }

          return newCred.user;

        } else if (err.code === 'auth/wrong-password') {
          throw new Error(
            'PIN salah. Silakan periksa kembali PIN Anda.'
          );
        }

        throw err;
      }
    },

    // =======================================================
    // 16. LOGIN EMAIL
    // =======================================================

    loginWithEmail: async function (email, password) {
      if (!auth) {
        throw new Error('Firebase Auth belum siap.');
      }

      if (!email || !password) {
        throw new Error(
          'Email dan password wajib diisi.'
        );
      }

      var res =
        await auth.signInWithEmailAndPassword(
          email.trim(),
          password
        );

      return res.user;
    },

    // =======================================================
    // 17. REGISTER EMAIL
    // =======================================================

    registerWithEmail: async function (
      email,
      password,
      displayName,
      phone
    ) {
      if (!auth) {
        throw new Error('Firebase Auth belum siap.');
      }

      if (!email || !password) {
        throw new Error(
          'Email dan password wajib diisi.'
        );
      }

      if (password.length < 6) {
        throw new Error(
          'Password minimal 6 karakter.'
        );
      }

      var res =
        await auth.createUserWithEmailAndPassword(
          email.trim(),
          password
        );

      if (res.user) {
        if (displayName) {
          await res.user.updateProfile({
            displayName: displayName.trim()
          });
        }

        if (db) {
          await db.ref(
            'users/' + res.user.uid
          ).set({
            name: displayName
              ? displayName.trim()
              : email.split('@')[0],

            email: email.trim(),

            phone: phone
              ? normalizePhone(phone)
              : '',

            created_at: Date.now(),
            isPremium: false
          });
        }
      }

      return res.user;
    },

    // =======================================================
    // 18. RESET PASSWORD
    // =======================================================

    resetPassword: async function (email) {
      if (!auth) {
        throw new Error('Firebase Auth belum siap.');
      }

      if (!email) {
        throw new Error('Masukkan email Anda.');
      }

      await auth.sendPasswordResetEmail(
        email.trim()
      );
    },

    // =======================================================
    // 19. ACTIVATE VOUCHER
    // =======================================================

    activateVoucher: async function (code) {
      var buildInfo = await getBuildInfo();

      if (buildInfo.isPlayStore) {
        throw new Error(
          'Voucher tidak tersedia pada aplikasi Google Play.'
        );
      }

      if (!code) {
        throw new Error('Masukkan kode voucher.');
      }

      var cleanCode = code
        .trim()
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, '');

      var days = DEFAULT_VOUCHERS[cleanCode];

      var now = Date.now();

      if (!days) {
        var match =
          cleanCode.match(/^MATH([0-9]{1,3})D$/);

        if (match) {
          days = parseInt(match[1], 10);
        }
      }

      if (!days || days < 1 || days > 365) {
        throw new Error(
          'Kode voucher tidak valid atau sudah kedaluwarsa.'
        );
      }

      var currentUntil =
        state.premiumUntil &&
        state.premiumUntil > now
          ? state.premiumUntil
          : now;

      var newUntil =
        currentUntil +
        days * 24 * 60 * 60 * 1000;

      if (auth && auth.currentUser && db) {
        await db.ref(
          'users/' + auth.currentUser.uid
        ).update({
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

    // =======================================================
    // 20. GOOGLE SIGN-IN
    // NATIVE KOTLIN + WEB POPUP
    // =======================================================

    loginWithGoogle: async function () {
      if (!auth) {
        throw new Error(
          'Firebase Auth belum siap.'
        );
      }

      var cap = window.Capacitor;

      var isNative = !!(
        cap &&
        typeof cap.isNativePlatform === 'function' &&
        cap.isNativePlatform()
      );

      var firebaseUser = null;

      // ---------------------------------------------------
      // GOOGLE NATIVE KOTLIN
      // ---------------------------------------------------

      if (isNative) {
        var GoogleAuth = getGoogleAuthPlugin();

        if (
          !GoogleAuth ||
          typeof GoogleAuth.signIn !== 'function'
        ) {
          throw new Error(
            'Plugin GoogleAuth tidak tersedia. ' +
            'Periksa registrasi plugin pada MainActivity.'
          );
        }

        try {
          if (
            typeof GoogleAuth.initialize === 'function'
          ) {
            await GoogleAuth.initialize();
          }

          var result = await GoogleAuth.signIn();

          // DEBUG: Android juga melaporkan "cancelled" saat konfigurasi
          // OAuth ditolak, jadi tampilkan rinciannya.
          if (result && result.status === 'cancelled' && result.debug) {
            throw new Error('Dibatalkan oleh sistem.\n' + result.debug);
          }

          // Pengguna membatalkan dialog Google.
          if (
            !result ||
            result.status === 'cancelled' ||
            result.signedIn === false
          ) {
            console.info(
              'Google Sign-In dibatalkan pengguna.'
            );

            return null;
          }

          if (
            result.status &&
            result.status !== 'signed_in'
          ) {
            throw new Error(
              'Status Google Sign-In tidak dikenal: ' +
              result.status
            );
          }

          var idToken =
            (
              result.authentication &&
              result.authentication.idToken
            ) ||
            result.idToken;

          if (!idToken) {
            throw new Error(
              'Google tidak memberikan ID Token. ' +
              'Periksa Web Client ID OAuth.'
            );
          }

          // Token Google digunakan untuk membuat
          // sesi Firebase pada WebView.

          var credential =
            firebase.auth.GoogleAuthProvider.credential(
              idToken
            );

          var login =
            await auth.signInWithCredential(credential);

          if (!login || !login.user) {
            throw new Error(
              'Firebase tidak mengembalikan data pengguna.'
            );
          }

          firebaseUser = login.user;

          // UID Native dan WebView harus sama.
          if (
            result.uid &&
            result.uid !== firebaseUser.uid
          ) {
            await auth.signOut();

            throw new Error(
              'UID Firebase Native dan WebView tidak cocok.'
            );
          }

          console.info(
            'Math315 Google Native login berhasil:',
            firebaseUser.uid
          );

        } catch (err) {
          var code =
            err && err.code ? err.code : '';

          var message =
            err && err.message
              ? err.message
              : String(err);

          console.error(
            'Math315 Native Google Login:',
            err
          );

          // Jangan menganggap seluruh error
          // sebagai pembatalan pengguna.

          if (
            code === 'auth/popup-closed-by-user' ||
            code === 'auth/cancelled-popup-request' ||
            code === '12501'
          ) {
            return null;
          }

          throw new Error(
            'Google Sign-In Native gagal: ' + message
          );
        }

      } else {

        // -------------------------------------------------
        // GOOGLE WEB BROWSER
        // -------------------------------------------------

        var provider =
          new firebase.auth.GoogleAuthProvider();

        provider.setCustomParameters({
          prompt: 'select_account'
        });

        try {
          var response =
            await auth.signInWithPopup(provider);

          firebaseUser =
            response && response.user
              ? response.user
              : null;

          if (!firebaseUser) {
            throw new Error(
              'Firebase tidak mengembalikan pengguna Google.'
            );
          }

        } catch (err) {
          if (
            err.code === 'auth/popup-closed-by-user' ||
            err.code === 'auth/cancelled-popup-request'
          ) {
            return null;
          }

          console.error(
            'Math315 Web Google Login:',
            err
          );

          throw err;
        }
      }

      // ---------------------------------------------------
      // SYNC GOOGLE PROFILE TO RTDB
      // ---------------------------------------------------

      if (firebaseUser && db) {
        try {
          await db.ref(
            'users/' + firebaseUser.uid
          ).update({
            email: firebaseUser.email || '',

            name:
              firebaseUser.displayName ||
              (
                firebaseUser.email
                  ? firebaseUser.email.split('@')[0]
                  : 'Siswa Math315'
              ),

            photoUrl: firebaseUser.photoURL || '',

            auth_provider: 'google',

            last_login: Date.now()
          });

        } catch (dbErr) {
          console.warn(
            'Sinkronisasi profil Google ke RTDB gagal:',
            dbErr
          );
        }
      }

      return firebaseUser;
    },

    // =======================================================
    // 21. GOOGLE PLAY PRODUCT DETAILS
    // =======================================================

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
          'Plugin Google Play Billing belum tersedia.'
        );
      }

      return await plugin.getProductDetails({
        productId: productId || PLAY_PRODUCT_ID,
        productType: 'auto'
      });
    },

    // =======================================================
    // 22. PURCHASE GOOGLE PLAY
    // =======================================================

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
          'Plugin Google Play Billing belum tersedia.'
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

    // =======================================================
    // 23. RESTORE GOOGLE PLAY PURCHASE
    // =======================================================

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
          'Plugin Google Play Billing belum tersedia.'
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

    openPlayPurchaseSheet:
      openPlayPurchaseSheet,

    closePlayPurchaseSheet:
      closePlayPurchaseSheet,

    applyPlayStoreUiRestrictions:
      applyPlayStoreUiRestrictions,

    // =======================================================
    // 24. LOGOUT NATIVE + FIREBASE WEBVIEW
    // =======================================================

    logout: async function () {
      var cap = window.Capacitor;

      var isNative = !!(
        cap &&
        typeof cap.isNativePlatform === 'function' &&
        cap.isNativePlatform()
      );

      // Logout Firebase Native Kotlin.
      // Ini juga membersihkan Credential Manager.

      if (isNative) {
        try {
          var GoogleAuth = getGoogleAuthPlugin();

          if (
            GoogleAuth &&
            typeof GoogleAuth.signOut === 'function'
          ) {
            await GoogleAuth.signOut();
          }

        } catch (err) {
          console.warn(
            'Native Google logout warning:',
            err
          );
        }
      }

      // Logout Firebase WebView.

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

  // =========================================================
  // 25. EXPORT GLOBAL MATHAUTH
  // =========================================================

  window.MathAuth = MathAuth;

  console.info(
    'Math315 Universal Authentication initialized.'
  );

})(window);
