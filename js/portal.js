/* ==========================================================================
   PORTAL RASMI SK RANGGU TAWAU (XBA3037) — INTERAKSI, DATA & RBAC SU
   Paparan awam adalah baca sahaja. Suntingan terhad kepada pemegang Kod Akses
   Pengurusan (SU) mengikut bidang masing-masing sahaja.
   ========================================================================== */

(function () {
  "use strict";

  const PAGE_META = {
    utama: {
      title: "SELAMAT DATANG",
      subtitle: "KE SEKOLAH KEBANGSAAN RANGGU TAWAU",
      nav: "utama",
      showClock: true
    },
    guru: {
      title: "BARISAN TENAGA PENGAJAR",
      subtitle: "DIREKTORI RASMI GURU & AKP SK RANGGU TAWAU",
      nav: "info",
      showClock: false
    },
    unit: {
      title: "UNIT",
      subtitle: "PORTAL PENGURUSAN UNIT SEKOLAH KEBANGSAAN RANGGU",
      nav: "unit",
      showClock: true
    },
    carta: {
      title: "CARTA ORGANISASI",
      subtitle: "STRUKTUR PENGURUSAN RASMI SK RANGGU SESI 2027",
      nav: "info",
      showClock: false
    },
    sejarah: {
      title: "SEJARAH SEKOLAH",
      subtitle: "WARISAN & PERKEMBANGAN SK RANGGU SEJAK 1973",
      nav: "info",
      showClock: false
    },
    "logo-lagu": {
      title: "LOGO & LAGU SEKOLAH",
      subtitle: "IDENTITI RASMI SEKOLAH KEBANGSAAN RANGGU TAWAU",
      nav: "info",
      showClock: false
    },
    takwim: {
      title: "TAKWIM SEKOLAH",
      subtitle: "PERANCANGAN & HEBAHAN SESI PERSEKOLAHAN 2027",
      nav: "utama",
      showClock: true
    },
    skpm: {
      title: "SKPM KUALITI @ SEKOLAH",
      subtitle: "PENJAMINAN KUALITI PENDIDIKAN SK RANGGU (XBA3037)",
      nav: "utama",
      showClock: false
    },
    pibg: {
      title: "PIBG SK RANGGU",
      subtitle: "MUFAKAT IBU BAPA, GURU & KOMUNITI KAMPUNG RANGGU",
      nav: "utama",
      showClock: false
    },
    "galeri-memories": {
      title: "WALL OF MEMORIES",
      subtitle: "ARKIB VISUAL & DOKUMENTASI SK RANGGU TAWAU",
      nav: "galeri",
      showClock: false
    },
    "galeri-fame": {
      title: "WALL OF FAME 2026",
      subtitle: "REKOD PENCAPAIAN, SIJIL & INOVASI WARGA SK RANGGU",
      nav: "pencapaian",
      showClock: false
    }
  };

  // =========================================================================
  // KAWALAN AKSES PENGURUSAN BERASASKAN PERANAN (SHA-256 HASH SAHAJA)
  // Tiada kod teks biasa disimpan dalam fail awam ini.
  // =========================================================================
  const ROLE_HASH_MAP = {
    // Pentadbir Utama (Akses penuh semua pengurusan)
    "81a644a82f192ed5ce74572acf156169849284fb1b6f420935ab1d152b27df7b": "SUPER",
    "f4cf6f28cd1d68e6394b136e8877ab487018648509770a73153bf0af2b3168d9": "SUPER",
    // Penyelaras SK@S / SKPM (NOZE BINTI TUKIJAN) — SK@S & Eviden sahaja
    "5ed54f77f48b0b470a67cee2f5bfadb345bce7b6d9b1e5f396c8717ef067bc3e": "SKAS",
    // SU Pentadbiran sahaja
    "6a9850aaaec19f0885361a370d1f11c8b691bd004eb8bf55123658e4d0a95783": "PENTADBIRAN",
    // SU Kurikulum sahaja
    "ce828fd4451ba9d69f7acca1bc0c497d87034aadac856c18a75a838e460ec6a4": "KURIKULUM",
    // SU Hal Ehwal Murid (HEM) sahaja
    "a374b37f31c16f460e02af1498485bd046ddd59b40a096804061deeafab37118": "HEM",
    // SU Kokurikulum sahaja
    "ace4c419d56248f8d01b97597bda93d4bd81aea3e482ab841a7d52b7dbf23fd4": "KOKURIKULUM",
    // SU Sidang Petang sahaja
    "16688581d5f202484d7a904b81efc88e6ded6de131da497f2dd4846b686d3732": "PETANG"
  };

  const ACCESS_ROLES = {
    SUPER: {
      id: "SUPER",
      label: "Pentadbir Utama",
      shortLabel: "Pentadbir",
      scopeDesc: "Akses Penuh Semua Pengurusan (Pentadbiran, Kurikulum, HEM, Kokurikulum, Petang & Takwim)",
      scopes: ["pentadbiran", "kurikulum", "hem", "kokurikulum", "petang", "takwim", "skpm"],
      defaultTab: "pentadbiran",
      isSuper: true
    },
    SKAS: {
      id: "SKAS",
      label: "Penyelaras SK@S (Noze binti Tukijan)",
      shortLabel: "Penyelaras SK@S",
      scopeDesc: "Terhad kepada Modul SKPM Kualiti@Sekolah (SK@S) & Penjejak Eviden sahaja",
      scopes: ["skpm"],
      defaultTab: "skpm",
      isSuper: false
    },
    PENTADBIRAN: {
      id: "PENTADBIRAN",
      label: "SU Pentadbiran",
      shortLabel: "SU Pentadbiran",
      scopeDesc: "Terhad kepada Pengurusan Pentadbiran & Direktori Guru/AKP sahaja",
      scopes: ["pentadbiran"],
      defaultTab: "pentadbiran",
      isSuper: false
    },
    KURIKULUM: {
      id: "KURIKULUM",
      label: "SU Kurikulum",
      shortLabel: "SU Kurikulum",
      scopeDesc: "Terhad kepada Pengurusan Kurikulum (Panitia & Unit Kurikulum) sahaja",
      scopes: ["kurikulum"],
      defaultTab: "kurikulum",
      isSuper: false
    },
    HEM: {
      id: "HEM",
      label: "SU Hal Ehwal Murid (HEM)",
      shortLabel: "SU HEM",
      scopeDesc: "Terhad kepada Pengurusan HEM (18 Portfolio HEM, 26 Guru Kelas & Enrolmen) sahaja",
      scopes: ["hem"],
      defaultTab: "hem",
      isSuper: false
    },
    KOKURIKULUM: {
      id: "KOKURIKULUM",
      label: "SU Kokurikulum",
      shortLabel: "SU Koku",
      scopeDesc: "Terhad kepada Pengurusan Kokurikulum (4 Rumah Sukan & Sukan) sahaja",
      scopes: ["kokurikulum"],
      defaultTab: "kokurikulum",
      isSuper: false
    },
    PETANG: {
      id: "PETANG",
      label: "SU Sidang Petang",
      shortLabel: "SU Petang",
      scopeDesc: "Terhad kepada Pengurusan Sidang Petang (Penyelaras & Kelas Tahap 1) sahaja",
      scopes: ["petang"],
      defaultTab: "petang",
      isSuper: false
    }
  };

  const EDITOR_TABS = [
    { key: "pentadbiran", label: "Pentadbiran & Staf", icon: "fa-building-user" },
    { key: "kurikulum", label: "Kurikulum", icon: "fa-book-open" },
    { key: "hem", label: "HEM & Kelas", icon: "fa-hands-holding-child" },
    { key: "kokurikulum", label: "Kokurikulum", icon: "fa-medal" },
    { key: "petang", label: "Sidang Petang", icon: "fa-sun" },
    { key: "takwim", label: "Takwim & Hebahan", icon: "fa-bullhorn" }
  ];

  const SESSION_ROLE_KEY = "skrg_portal_su_session_role_v1";
  const MALAY_DAYS = ["AHAD", "ISNIN", "SELASA", "RABU", "KHAMIS", "JUMAAT", "SABTU"];
  const MALAY_MONTHS = [
    "Januari", "Februari", "Mac", "April", "Mei", "Jun",
    "Julai", "Ogos", "September", "Oktober", "November", "Disember"
  ];

  let activeRoleId = null;
  let currentEditorTab = "pentadbiran";
  let currentStaffFilter = "all";
  let currentFameFilter = "all";
  let currentCartaTab = "pentadbiran";
  let currentUnitTab = "pentadbiran";
  let currentUnitSubMode = "skpm";
  let toastTimeout = null;
  let countersAnimated = false;

  function getData() {
    return window.SKR_DATA || window.SKR_DEFAULT_DATA || {};
  }

  function persistData() {
    if (typeof window.saveStoredData === "function") {
      window.saveStoredData(getData());
    }
  }

  function getActiveRole() {
    return activeRoleId ? ACCESS_ROLES[activeRoleId] || null : null;
  }

  function canEdit(scope) {
    const role = getActiveRole();
    if (!role) return false;
    return role.isSuper || role.scopes.includes(scope);
  }

  window.skrgCanEditScope = function (scope) {
    return canEdit(scope);
  };

  window.skrgGetActiveRoleLabel = function () {
    const r = getActiveRole();
    return r ? r.label : "";
  };

  window.skrgShowToast = function (msg) {
    showToast(msg);
  };

  function requireScope(scope) {
    if (!canEdit(scope)) {
      const role = getActiveRole();
      if (!role) {
        showToast("Paparan awam adalah baca sahaja. Sila sahkan Kad Akses SU terlebih dahulu.");
      } else {
        showToast(`Akses ditolak: ${role.label} tidak dibenarkan menyunting bahagian ini.`);
      }
      return false;
    }
    return true;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getActiveStaff() {
    return (getData().staffList || []).filter((s) => {
      if (s.isActive === false) return false;
      const n = (s.name || "").toUpperCase();
      if (n.includes("AHAD BIN JAAFAR") || n.includes("JAIBY BIN JULIAN")) return false;
      return true;
    });
  }

  function photoTag(src, alt, classes) {
    const safeSrc = escapeHtml(src || "assets/photos/default.jpg");
    const safeAlt = escapeHtml(alt || "Foto Pegawai");
    const safeClasses = String(classes || "").replace(/\bobject-cover\b/g, "object-contain").replace(/\bobject-top\b/g, "object-bottom");
    return `<img src="${safeSrc}" alt="${safeAlt}" class="${safeClasses}" loading="lazy" onerror="this.onerror=null;this.src='assets/photos/default.jpg'">`;
  }

  // SHA-256 Helper (WebCrypto + Pure-JS Fallback untuk konteks bukan HTTPS)
  async function sha256Hex(message) {
    const normalized = String(message || "").trim().toUpperCase();
    if (window.crypto && window.crypto.subtle) {
      const bytes = new TextEncoder().encode(normalized);
      const buf = await window.crypto.subtle.digest("SHA-256", bytes);
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    // Pure-JS SHA-256 fallback
    const K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));
    const utf8 = unescape(encodeURIComponent(normalized));
    const bytes = [];
    for (let i = 0; i < utf8.length; i++) bytes.push(utf8.charCodeAt(i));
    const bitLen = bytes.length * 8;
    bytes.push(0x80);
    while ((bytes.length % 64) !== 56) bytes.push(0);
    for (let i = 7; i >= 0; i--) bytes.push((bitLen / Math.pow(2, i * 8)) & 0xff);
    for (let i = 0; i < bytes.length; i += 64) {
      const W = new Array(64);
      for (let t = 0; t < 16; t++) {
        W[t] = (bytes[i + t * 4] << 24) | (bytes[i + t * 4 + 1] << 16) | (bytes[i + t * 4 + 2] << 8) | bytes[i + t * 4 + 3];
      }
      for (let t = 16; t < 64; t++) {
        const s0 = rotr(W[t - 15], 7) ^ rotr(W[t - 15], 18) ^ (W[t - 15] >>> 3);
        const s1 = rotr(W[t - 2], 17) ^ rotr(W[t - 2], 19) ^ (W[t - 2] >>> 10);
        W[t] = (W[t - 16] + s0 + W[t - 7] + s1) | 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let t = 0; t < 64; t++) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = (e & f) ^ ((~e) & g);
        const temp1 = (h + S1 + ch + K[t] + W[t]) | 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + temp1) | 0;
        d = c; c = b; b = a; a = (temp1 + temp2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
      H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    return H.map((v) => (v >>> 0).toString(16).padStart(8, "0")).join("");
  }

  // =========================================================================
  // 1. UI STATUS AKSES SU (MOD AWAM vs MOD SUNTINGAN TERKAWAL)
  // =========================================================================
  function syncAccessUi() {
    const role = getActiveRole();
    const bar = document.getElementById("suActiveRoleBar");
    const badge = document.getElementById("suBarRoleBadge");
    const scopeTxt = document.getElementById("suBarScopeText");
    const navLbl = document.getElementById("navAccessLabel");
    const mobLbl = document.getElementById("mobileAccessLabel");
    const btnImport = document.getElementById("btnImportJsonSuper");
    const btnReset = document.getElementById("btnResetPortalSuper");

    if (role) {
      if (bar) bar.classList.remove("hidden");
      if (badge) badge.textContent = `MOD SUNTINGAN: ${role.label}`;
      if (scopeTxt) scopeTxt.textContent = role.scopeDesc;
      if (navLbl) navLbl.textContent = role.shortLabel;
      if (mobLbl) mobLbl.textContent = "Edit";
      if (btnImport) btnImport.classList.toggle("hidden", !role.isSuper);
      if (btnReset) btnReset.classList.toggle("hidden", !role.isSuper);
    } else {
      if (bar) bar.classList.add("hidden");
      if (navLbl) navLbl.textContent = "Kad Akses SU";
      if (mobLbl) mobLbl.textContent = "SU";
      if (btnImport) btnImport.classList.add("hidden");
      if (btnReset) btnReset.classList.add("hidden");
    }

    refreshActiveViews();
  }

  function refreshActiveViews() {
    updateUtamaStatsDisplay();
    const hash = (window.location.hash || "#utama").replace("#", "");
    if (hash === "guru") renderStaffDirectory();
    if (hash === "carta") renderCartaTab(currentCartaTab);
    if (hash === "unit") renderUnitDetail(currentUnitTab);
    if (hash === "takwim") renderTakwimAnnouncements();
  }

  function updateUtamaStatsDisplay() {
    const data = getData();
    const active = getActiveStaff();
    const ppp = active.filter((s) => s.type !== "AKP");
    const akp = active.filter((s) => s.type === "AKP");
    const stats = data.stats || {};
    const counters = document.querySelectorAll("#view-utama .stat-counter");
    // Refresh live counts if edited
    if (counters.length >= 11 && countersAnimated) {
      counters[0].textContent = String(ppp.length);
      counters[3].textContent = String(akp.length);
      if (stats.totalStudents != null) counters[6].textContent = Number(stats.totalStudents).toLocaleString("en-US");
      if (stats.maleStudents != null) counters[7].textContent = Number(stats.maleStudents).toLocaleString("en-US");
      if (stats.femaleStudents != null) counters[8].textContent = Number(stats.femaleStudents).toLocaleString("en-US");
      if (stats.muridPerdana != null) counters[9].textContent = Number(stats.muridPerdana).toLocaleString("en-US");
      if (stats.muridPrasekolah != null) counters[10].textContent = Number(stats.muridPrasekolah).toLocaleString("en-US");
    }
  }

  window.handleAccessCardButton = function () {
    if (getActiveRole()) {
      openSuEditorModal();
    } else {
      openAccessCardModal();
    }
  };

  window.openAccessCardModal = function () {
    const m = document.getElementById("accessCardModal");
    if (!m) return;
    document.getElementById("accessCardError")?.classList.add("hidden");
    const inp = document.getElementById("accessCardCodeInput");
    if (inp) {
      inp.value = "";
      inp.type = "password";
    }
    const eye = document.getElementById("accessCodeEyeIcon");
    if (eye) eye.className = "fa-regular fa-eye";
    m.classList.remove("hidden");
    m.classList.add("flex");
    if (inp) inp.focus();
  };

  window.closeAccessCardModal = function () {
    const m = document.getElementById("accessCardModal");
    if (!m) return;
    m.classList.add("hidden");
    m.classList.remove("flex");
  };

  window.toggleAccessCodeVisibility = function () {
    const inp = document.getElementById("accessCardCodeInput");
    const icon = document.getElementById("accessCodeEyeIcon");
    if (!inp || !icon) return;
    const show = inp.type === "password";
    inp.type = show ? "text" : "password";
    icon.className = show ? "fa-regular fa-eye-slash" : "fa-regular fa-eye";
  };

  window.handleAccessCardSubmit = async function (e) {
    e.preventDefault();
    const raw = (document.getElementById("accessCardCodeInput")?.value || "").trim();
    const hash = await sha256Hex(raw);
    const matchedRole = ROLE_HASH_MAP[hash];

    if (matchedRole && ACCESS_ROLES[matchedRole]) {
      activeRoleId = matchedRole;
      sessionStorage.setItem(SESSION_ROLE_KEY, matchedRole);
      closeAccessCardModal();
      syncAccessUi();
      const role = ACCESS_ROLES[matchedRole];
      showToast(`Kad Akses disahkan: ${role.label}`);
      openSuEditorModal(role.defaultTab);
    } else {
      document.getElementById("accessCardError")?.classList.remove("hidden");
    }
  };

  window.logoutSuAccess = function () {
    activeRoleId = null;
    sessionStorage.removeItem(SESSION_ROLE_KEY);
    closeSuEditorModal();
    syncAccessUi();
    showToast("Log keluar berjaya. Kembali ke Paparan Awam (Baca Sahaja).");
  };

  // =========================================================================
  // 2. PANEL SUNTINGAN KHUSUS PENGURUSAN SU (RBAC TERKAWAL)
  // =========================================================================
  window.openSuEditorModal = function (requestedTab) {
    const role = getActiveRole();
    if (!role) {
      openAccessCardModal();
      return;
    }

    // Penyelaras SK@S hanya dibenarkan menyunting modul SK@S & Eviden (bukan tab SU lain)
    if (role.id === "SKAS") {
      if (window.location.hash !== "#unit") {
        window.location.hash = "#unit";
      }
      if (typeof window.setUnitSubMode === "function") {
        window.setUnitSubMode("skpm");
      }
      showToast("Akses Penyelaras SK@S aktif: Sila sunting di tab SK@S & Eviden (SKPM) sahaja.");
      return;
    }

    const targetTab = (requestedTab && canEdit(requestedTab)) ? requestedTab : role.defaultTab;
    currentEditorTab = targetTab;

    const modal = document.getElementById("suEditorModal");
    if (!modal) return;

    document.getElementById("editorRolePill").textContent = role.label;
    document.getElementById("editorModalTitle").textContent = `Panel Suntingan — ${role.label}`;

    renderSuEditorTabs();
    renderSuEditorBody(targetTab);

    modal.classList.remove("hidden");
    modal.classList.add("flex");
  };

  window.closeSuEditorModal = function () {
    const modal = document.getElementById("suEditorModal");
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  };

  function renderSuEditorTabs() {
    const tabsEl = document.getElementById("suEditorTabs");
    if (!tabsEl) return;

    tabsEl.innerHTML = EDITOR_TABS.map((tab) => {
      const allowed = canEdit(tab.key);
      const isCurrent = currentEditorTab === tab.key;
      if (allowed) {
        return `
          <button type="button" onclick="switchSuEditorTab('${tab.key}')" class="px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap inline-flex items-center gap-1.5 transition cursor-pointer ${
            isCurrent
              ? "bg-brand text-white shadow"
              : "bg-white text-skrg-dark border border-slate-200 hover:border-brand"
          }">
            <i class="fa-solid ${tab.icon}"></i>
            <span>${escapeHtml(tab.label)}</span>
          </button>
        `;
      }
      return `
        <button type="button" onclick="notifyLockedTab('${escapeHtml(tab.label)}')" class="px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap inline-flex items-center gap-1.5 bg-slate-100 text-slate-400 border border-slate-200/80 cursor-not-allowed opacity-75" title="Terkunci: Hanya untuk SU ${escapeHtml(tab.label)}">
          <i class="fa-solid fa-lock text-[10px]"></i>
          <span>${escapeHtml(tab.label)}</span>
        </button>
      `;
    }).join("");
  }

  window.notifyLockedTab = function (tabLabel) {
    const role = getActiveRole();
    showToast(`Terkunci: ${role ? role.label : "Akses anda"} tidak dibenarkan menyunting bahagian ${tabLabel}.`);
  };

  window.switchSuEditorTab = function (tabKey) {
    if (!requireScope(tabKey)) return;
    currentEditorTab = tabKey;
    renderSuEditorTabs();
    renderSuEditorBody(tabKey);
  };

  function renderSuEditorBody(tabKey) {
    const body = document.getElementById("suEditorBody");
    if (!body) return;
    if (!requireScope(tabKey)) {
      body.innerHTML = `<div class="p-6 text-center text-sm font-bold text-brand">Akses tidak dibenarkan untuk pengurusan ini.</div>`;
      return;
    }

    const data = getData();

    if (tabKey === "pentadbiran") {
      const adm = data.adminHierarchy2026 || { leftWing: [], rightWing: [] };
      const staff = getActiveStaff();
      body.innerHTML = `
        <div class="p-4 rounded-xl bg-brand-soft border border-brand-border text-xs text-slate-700 flex items-center justify-between flex-wrap gap-2">
          <span><i class="fa-solid fa-building-user text-brand mr-1.5"></i><strong>Skop SU Pentadbiran:</strong> Sunting Carta Organisasi Pentadbiran dan Direktori Guru/AKP.</span>
        </div>

        <!-- Tambah Staf Baharu -->
        <form onsubmit="suAddStaff(event)" class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
          <h4 class="font-heading font-extrabold text-xs uppercase text-skrg-dark">Tambah Guru / AKP Baharu</h4>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <input id="edNewStaffName" placeholder="Nama Penuh (HURUF BESAR)" class="p-2.5 rounded-lg border border-slate-300 uppercase" required>
            <input id="edNewStaffRole" placeholder="Jawatan / Portfolio" class="p-2.5 rounded-lg border border-slate-300" required>
            <div class="grid grid-cols-2 gap-2">
              <select id="edNewStaffType" class="p-2.5 rounded-lg border border-slate-300 bg-white">
                <option value="PPP">Guru (PPP)</option>
                <option value="AKP">AKP</option>
              </select>
              <select id="edNewStaffSession" class="p-2.5 rounded-lg border border-slate-300 bg-white">
                <option value="Pagi">Pagi</option>
                <option value="Petang">Petang</option>
              </select>
            </div>
          </div>
          <button type="submit" class="px-4 py-2 rounded-lg bg-brand hover:bg-brand-hover text-white text-xs font-extrabold cursor-pointer">
            <i class="fa-solid fa-plus mr-1"></i> Tambah ke Direktori Staf
          </button>
        </form>

        <!-- Carta Pentadbiran Kiri & Kanan -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div class="space-y-2">
            <h4 class="font-heading font-extrabold text-xs uppercase text-brand">Portfolio Pentadbiran &amp; Kewangan</h4>
            ${(adm.leftWing || []).map((w, idx) => `
              <div class="p-3 rounded-xl border border-slate-200 bg-white flex flex-col gap-2 text-xs">
                <div class="font-bold text-brand text-[10px] uppercase">${escapeHtml(w.portfolio)}</div>
                <div class="flex items-center gap-2">
                  <input id="edAdmLeft_${idx}" value="${escapeHtml(w.officer)}" class="flex-1 p-2 rounded-lg border border-slate-300 font-semibold text-xs">
                  <button type="button" onclick="suSaveAdminWing('leftWing', ${idx})" class="px-3 py-2 rounded-lg bg-skrg-dark hover:bg-brand text-white font-bold cursor-pointer">Simpan</button>
                </div>
              </div>
            `).join("")}
          </div>
          <div class="space-y-2">
            <h4 class="font-heading font-extrabold text-xs uppercase text-brand">Portfolio Digital, ICT &amp; Pembangunan</h4>
            ${(adm.rightWing || []).map((w, idx) => `
              <div class="p-3 rounded-xl border border-slate-200 bg-white flex flex-col gap-2 text-xs">
                <div class="font-bold text-brand text-[10px] uppercase">${escapeHtml(w.portfolio)}</div>
                <div class="flex items-center gap-2">
                  <input id="edAdmRight_${idx}" value="${escapeHtml(w.officer)}" class="flex-1 p-2 rounded-lg border border-slate-300 font-semibold text-xs">
                  <button type="button" onclick="suSaveAdminWing('rightWing', ${idx})" class="px-3 py-2 rounded-lg bg-skrg-dark hover:bg-brand text-white font-bold cursor-pointer">Simpan</button>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- Senarai Suntingan Direktori Staf -->
        <div class="space-y-2">
          <h4 class="font-heading font-extrabold text-xs uppercase text-skrg-dark">Kemaskini Jawatan Staf Aktif (${staff.length} Orang)</h4>
          <div class="max-h-72 overflow-y-auto space-y-2 pr-1">
            ${staff.map((s) => `
              <div class="p-3 rounded-xl border border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center gap-2 text-xs">
                <div class="font-bold text-skrg-dark sm:w-56 shrink-0 truncate">${escapeHtml(s.name)}</div>
                <input id="edStaffRole_${s.id}" value="${escapeHtml(s.role || "")}" class="flex-1 p-2 rounded-lg border border-slate-300 bg-white">
                <button type="button" onclick="suSaveStaffRole(${s.id})" class="px-3 py-2 rounded-lg bg-brand hover:bg-brand-hover text-white font-bold shrink-0 cursor-pointer">Simpan</button>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    } else if (tabKey === "kurikulum") {
      const curr = data.curriculumHierarchy2026 || { panitia: [], unitKurikulum: [] };
      body.innerHTML = `
        <div class="p-4 rounded-xl bg-brand-soft border border-brand-border text-xs text-slate-700">
          <i class="fa-solid fa-book-open text-brand mr-1.5"></i><strong>Skop SU Kurikulum:</strong> Sunting 12 Ketua Panitia Mata Pelajaran &amp; Unit-Unit Kurikulum 2027.
        </div>

        <form onsubmit="suAddKurikulumUnit(event)" class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row gap-2.5 text-xs">
          <input id="edNewKuriUnit" placeholder="Nama Unit Kurikulum Baharu (cth: STEM / TVET)" class="flex-1 p-2.5 rounded-lg border border-slate-300 uppercase" required>
          <input id="edNewKuriOfficer" placeholder="Nama Pegawai Bertanggungjawab" class="flex-1 p-2.5 rounded-lg border border-slate-300 uppercase" required>
          <button type="submit" class="px-4 py-2.5 rounded-lg bg-brand hover:bg-brand-hover text-white font-extrabold shrink-0 cursor-pointer">+ Tambah Unit</button>
        </form>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div class="space-y-2">
            <h4 class="font-heading font-extrabold text-xs uppercase text-brand">Ketua Panitia Mata Pelajaran (${(curr.panitia || []).length})</h4>
            ${(curr.panitia || []).map((p, idx) => `
              <div class="p-3 rounded-xl border border-slate-200 bg-white flex flex-col gap-1.5 text-xs">
                <div class="font-bold text-brand text-[10px] uppercase">${escapeHtml(p.subject || p.name)}</div>
                <div class="flex items-center gap-2">
                  <input id="edPanitia_${idx}" value="${escapeHtml(p.head || p.officer || "")}" class="flex-1 p-2 rounded-lg border border-slate-300 font-semibold">
                  <button type="button" onclick="suSavePanitia(${idx})" class="px-3 py-2 rounded-lg bg-skrg-dark hover:bg-brand text-white font-bold cursor-pointer">Simpan</button>
                </div>
              </div>
            `).join("")}
          </div>

          <div class="space-y-2">
            <h4 class="font-heading font-extrabold text-xs uppercase text-brand">Unit-Unit Kurikulum 2027 (${(curr.unitKurikulum || []).length})</h4>
            ${(curr.unitKurikulum || []).map((u, idx) => `
              <div class="p-3 rounded-xl border border-slate-200 bg-white flex flex-col gap-1.5 text-xs">
                <div class="flex items-center justify-between">
                  <span class="font-bold text-brand text-[10px] uppercase">${escapeHtml(u.unit)}</span>
                  <button type="button" onclick="suDeleteKurikulumUnit(${idx})" class="text-[10px] font-bold text-rose-600 hover:underline cursor-pointer">Padam</button>
                </div>
                <div class="flex items-center gap-2">
                  <input id="edKuriUnit_${idx}" value="${escapeHtml(u.officer || "")}" class="flex-1 p-2 rounded-lg border border-slate-300 font-semibold">
                  <button type="button" onclick="suSaveKurikulumUnit(${idx})" class="px-3 py-2 rounded-lg bg-skrg-dark hover:bg-brand text-white font-bold cursor-pointer">Simpan</button>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    } else if (tabKey === "hem") {
      const hem = data.hemHierarchy2026 || { units: [] };
      const classes = (data.studentDemographics && data.studentDemographics.classList) || [];
      const st = data.stats || {};
      body.innerHTML = `
        <div class="p-4 rounded-xl bg-brand-soft border border-brand-border text-xs text-slate-700">
          <i class="fa-solid fa-hands-holding-child text-brand mr-1.5"></i><strong>Skop SU HEM:</strong> Sunting 18 Portfolio HEM 2027, 26 Guru Kelas &amp; Statistik Enrolmen Murid.
        </div>

        <!-- Enrolmen Murid -->
        <form onsubmit="suSaveEnrolment(event)" class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
          <h4 class="font-heading font-extrabold text-xs uppercase text-skrg-dark">Kemaskini Statistik Enrolmen Murid</h4>
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            <div><label class="text-[10px] font-bold text-slate-500 block mb-1">Jumlah Murid</label><input type="number" id="edEnrolTotal" value="${st.totalStudents || 890}" class="w-full p-2 rounded-lg border border-slate-300 bg-white font-mono-code font-bold"></div>
            <div><label class="text-[10px] font-bold text-slate-500 block mb-1">Lelaki</label><input type="number" id="edEnrolMale" value="${st.maleStudents || 466}" class="w-full p-2 rounded-lg border border-slate-300 bg-white font-mono-code font-bold"></div>
            <div><label class="text-[10px] font-bold text-slate-500 block mb-1">Perempuan</label><input type="number" id="edEnrolFemale" value="${st.femaleStudents || 424}" class="w-full p-2 rounded-lg border border-slate-300 bg-white font-mono-code font-bold"></div>
            <div><label class="text-[10px] font-bold text-slate-500 block mb-1">Perdana</label><input type="number" id="edEnrolPerdana" value="${st.muridPerdana || 816}" class="w-full p-2 rounded-lg border border-slate-300 bg-white font-mono-code font-bold"></div>
            <div><label class="text-[10px] font-bold text-slate-500 block mb-1">Prasekolah</label><input type="number" id="edEnrolPra" value="${st.muridPrasekolah || 74}" class="w-full p-2 rounded-lg border border-slate-300 bg-white font-mono-code font-bold"></div>
          </div>
          <button type="submit" class="px-4 py-2 rounded-lg bg-brand hover:bg-brand-hover text-white font-extrabold cursor-pointer">Simpan Enrolmen</button>
        </form>

        <!-- Portfolio HEM -->
        <div class="space-y-2">
          <h4 class="font-heading font-extrabold text-xs uppercase text-brand">18 Portfolio Pengurusan HEM 2027</h4>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-72 overflow-y-auto pr-1">
            ${(hem.units || []).map((u, idx) => `
              <div class="p-3 rounded-xl border border-slate-200 bg-white space-y-1.5 text-xs">
                <div class="font-bold text-brand text-[10px] uppercase">${escapeHtml(u.name)}</div>
                <input id="edHemHead_${idx}" value="${escapeHtml(u.head || "")}" class="w-full p-2 rounded-lg border border-slate-300 font-semibold" placeholder="Ketua Portfolio">
                <input id="edHemDesc_${idx}" value="${escapeHtml(u.desc || "")}" class="w-full p-2 rounded-lg border border-slate-300 text-[11px]" placeholder="Huraian / AJK">
                <button type="button" onclick="suSaveHemUnit(${idx})" class="px-3 py-1.5 rounded-lg bg-skrg-dark hover:bg-brand text-white font-bold cursor-pointer">Simpan</button>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- 26 Guru Kelas -->
        <div class="space-y-2">
          <h4 class="font-heading font-extrabold text-xs uppercase text-brand">26 Guru Kelas Sesi 2027</h4>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-72 overflow-y-auto pr-1">
            ${classes.map((c, idx) => `
              <div class="p-2.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center gap-2 text-xs">
                <span class="px-2 py-1 rounded bg-skrg-dark text-white text-[10px] font-bold shrink-0">${escapeHtml(c.tahun.replace("TAHUN ", "T"))} ${escapeHtml(c.kelas)}</span>
                <input id="edClassGuru_${idx}" value="${escapeHtml(c.guru || "")}" class="flex-1 min-w-0 p-1.5 rounded-lg border border-slate-300 bg-white font-semibold text-xs">
                <button type="button" onclick="suSaveClassTeacher(${idx}, 'hem')" class="px-2.5 py-1.5 rounded-lg bg-brand hover:bg-brand-hover text-white font-bold shrink-0 cursor-pointer">Simpan</button>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    } else if (tabKey === "kokurikulum") {
      const houses = (data.sportsyncKOT26 && data.sportsyncKOT26.houses) || [];
      body.innerHTML = `
        <div class="p-4 rounded-xl bg-brand-soft border border-brand-border text-xs text-slate-700">
          <i class="fa-solid fa-medal text-brand mr-1.5"></i><strong>Skop SU Kokurikulum:</strong> Sunting motto serta senarai guru bagi 4 Rumah Sukan 2027 (Merah, Indigo, Biru, Kuning).
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${houses.map((h, idx) => `
            <div class="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5 text-xs">
              <div class="flex items-center gap-2">
                <span class="w-4 h-4 rounded-full" style="background:${escapeHtml(h.color || "#A60D00")}"></span>
                <h4 class="font-heading font-extrabold text-sm text-skrg-dark">${escapeHtml(h.name)}</h4>
              </div>
              <div>
                <label class="text-[10px] font-bold text-slate-500 uppercase block mb-1">Motto Rumah Sukan</label>
                <input id="edHouseMotto_${idx}" value="${escapeHtml(h.motto || "")}" class="w-full p-2 rounded-lg border border-slate-300 bg-white">
              </div>
              <div>
                <label class="text-[10px] font-bold text-slate-500 uppercase block mb-1">Senarai Guru (satu nama setiap baris)</label>
                <textarea id="edHouseTeachers_${idx}" rows="7" class="w-full p-2 rounded-lg border border-slate-300 bg-white font-mono-code text-[11px]">${escapeHtml((h.teachers || []).join("\n"))}</textarea>
              </div>
              <button type="button" onclick="suSaveSportHouse(${idx})" class="px-4 py-2 rounded-lg bg-brand hover:bg-brand-hover text-white font-extrabold cursor-pointer">Simpan ${escapeHtml(h.name)}</button>
            </div>
          `).join("")}
        </div>
      `;
    } else if (tabKey === "petang") {
      const coords = (data.studentDemographics && data.studentDemographics.coordinators) || {};
      const classes = (data.studentDemographics && data.studentDemographics.classList) || [];
      const tahap1 = classes.map((c, idx) => ({ c, idx })).filter(({ c }) => ["TAHUN SATU", "TAHUN DUA", "TAHUN TIGA"].includes(c.tahun));
      body.innerHTML = `
        <div class="p-4 rounded-xl bg-brand-soft border border-brand-border text-xs text-slate-700">
          <i class="fa-solid fa-sun text-brand mr-1.5"></i><strong>Skop SU Sidang Petang:</strong> Sunting Penyelaras Aliran &amp; Guru Kelas Tahap 1 (Tahun 1, Tahun 2 &amp; Tahun 3) sahaja.
        </div>

        <form onsubmit="suSavePetangCoordinators(event)" class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
          <h4 class="font-heading font-extrabold text-xs uppercase text-skrg-dark">Penyelaras Aliran Tahap 1 (2027)</h4>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div><label class="text-[10px] font-bold text-brand uppercase block mb-1">Tahun Satu</label><input id="edCoordT1" value="${escapeHtml(coords["TAHUN SATU"] || "")}" class="w-full p-2 rounded-lg border border-slate-300 bg-white font-semibold uppercase"></div>
            <div><label class="text-[10px] font-bold text-brand uppercase block mb-1">Tahun Dua</label><input id="edCoordT2" value="${escapeHtml(coords["TAHUN DUA"] || "")}" class="w-full p-2 rounded-lg border border-slate-300 bg-white font-semibold uppercase"></div>
            <div><label class="text-[10px] font-bold text-brand uppercase block mb-1">Tahun Tiga</label><input id="edCoordT3" value="${escapeHtml(coords["TAHUN TIGA"] || "")}" class="w-full p-2 rounded-lg border border-slate-300 bg-white font-semibold uppercase"></div>
          </div>
          <button type="submit" class="px-4 py-2 rounded-lg bg-brand hover:bg-brand-hover text-white font-extrabold cursor-pointer">Simpan Penyelaras Tahap 1</button>
        </form>

        <div class="space-y-2">
          <h4 class="font-heading font-extrabold text-xs uppercase text-brand">Guru Kelas Tahap 1 (${tahap1.length} Kelas)</h4>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            ${tahap1.map(({ c, idx }) => `
              <div class="p-2.5 rounded-xl border border-slate-200 bg-white flex items-center gap-2 text-xs">
                <span class="px-2 py-1 rounded bg-brand text-white text-[10px] font-bold shrink-0">${escapeHtml(c.tahun.replace("TAHUN ", "T"))} ${escapeHtml(c.kelas)}</span>
                <input id="edClassGuru_${idx}" value="${escapeHtml(c.guru || "")}" class="flex-1 min-w-0 p-1.5 rounded-lg border border-slate-300 font-semibold text-xs">
                <button type="button" onclick="suSaveClassTeacher(${idx}, 'petang')" class="px-2.5 py-1.5 rounded-lg bg-skrg-dark hover:bg-brand text-white font-bold shrink-0 cursor-pointer">Simpan</button>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    } else if (tabKey === "takwim") {
      const anns = data.announcements || [];
      body.innerHTML = `
        <div class="p-4 rounded-xl bg-brand-soft border border-brand-border text-xs text-slate-700">
          <i class="fa-solid fa-bullhorn text-brand mr-1.5"></i><strong>Skop Pentadbir Utama:</strong> Tambah atau padam hebahan rasmi &amp; takwim sesi 2027.
        </div>

        <form onsubmit="suAddAnnouncement(event)" class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input id="edAnnTitle" placeholder="Tajuk Hebahan / Takwim" class="p-2.5 rounded-lg border border-slate-300 bg-white font-bold" required>
            <input id="edAnnCategory" placeholder="Kategori (cth: Pentadbiran • Takwim 2027)" class="p-2.5 rounded-lg border border-slate-300 bg-white" required>
          </div>
          <textarea id="edAnnContent" rows="2" placeholder="Isi kandungan hebahan..." class="w-full p-2.5 rounded-lg border border-slate-300 bg-white" required></textarea>
          <button type="submit" class="px-4 py-2 rounded-lg bg-brand hover:bg-brand-hover text-white font-extrabold cursor-pointer">+ Tambah Hebahan</button>
        </form>

        <div class="space-y-2.5">
          ${anns.map((a, idx) => `
            <div class="p-3.5 rounded-xl border border-slate-200 bg-white flex items-start justify-between gap-3 text-xs">
              <div>
                <span class="px-2 py-0.5 rounded bg-brand-soft text-brand text-[10px] font-bold uppercase">${escapeHtml(a.category || "Hebahan")}</span>
                <div class="font-heading font-extrabold text-skrg-dark mt-1">${escapeHtml(a.title)}</div>
                <p class="text-slate-600 mt-0.5">${escapeHtml(a.content)}</p>
              </div>
              <button type="button" onclick="suDeleteAnnouncement(${idx})" class="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 font-bold hover:bg-rose-100 shrink-0 cursor-pointer">Padam</button>
            </div>
          `).join("")}
        </div>
      `;
    }
  }

  // --- Aksi Suntingan Terkawal (Setiap fungsi menyemak requireScope!) ---
  window.suAddStaff = function (e) {
    e.preventDefault();
    if (!requireScope("pentadbiran")) return;
    const data = getData();
    const name = document.getElementById("edNewStaffName").value.trim().toUpperCase();
    const role = document.getElementById("edNewStaffRole").value.trim();
    const type = document.getElementById("edNewStaffType").value;
    const session = document.getElementById("edNewStaffSession").value;
    const nextId = Math.max(0, ...(data.staffList || []).map((s) => Number(s.id) || 0)) + 1;
    data.staffList.push({
      id: nextId,
      name,
      role,
      type,
      session,
      category: type === "AKP" ? "Anggota Kumpulan Pelaksana" : "Guru Akademik",
      tier: 4,
      photo: window.getStaffPhoto(name),
      isActive: true,
      status: "Aktif"
    });
    persistData();
    renderSuEditorBody("pentadbiran");
    refreshActiveViews();
    showToast(`Rekod ${name} berjaya ditambah (SU Pentadbiran).`);
  };

  window.suSaveAdminWing = function (wingKey, idx) {
    if (!requireScope("pentadbiran")) return;
    const data = getData();
    const inpId = wingKey === "leftWing" ? `edAdmLeft_${idx}` : `edAdmRight_${idx}`;
    const val = (document.getElementById(inpId)?.value || "").trim().toUpperCase();
    if (!val || !data.adminHierarchy2026?.[wingKey]?.[idx]) return;
    data.adminHierarchy2026[wingKey][idx].officer = val;
    data.adminHierarchy2026[wingKey][idx].photo = window.getStaffPhoto(val);
    persistData();
    refreshActiveViews();
    showToast("Portfolio pentadbiran berjaya dikemas kini.");
  };

  window.suSaveStaffRole = function (id) {
    if (!requireScope("pentadbiran")) return;
    const data = getData();
    const member = (data.staffList || []).find((s) => s.id === id);
    if (!member) return;
    member.role = (document.getElementById(`edStaffRole_${id}`)?.value || "").trim();
    persistData();
    refreshActiveViews();
    showToast(`Jawatan ${member.name} dikemas kini.`);
  };

  window.suSavePanitia = function (idx) {
    if (!requireScope("kurikulum")) return;
    const data = getData();
    const item = data.curriculumHierarchy2026?.panitia?.[idx];
    if (!item) return;
    const val = (document.getElementById(`edPanitia_${idx}`)?.value || "").trim().toUpperCase();
    if (!val) return;
    item.head = val;
    item.photo = window.getStaffPhoto(val);
    persistData();
    refreshActiveViews();
    showToast("Ketua Panitia berjaya dikemas kini (SU Kurikulum).");
  };

  window.suSaveKurikulumUnit = function (idx) {
    if (!requireScope("kurikulum")) return;
    const data = getData();
    const item = data.curriculumHierarchy2026?.unitKurikulum?.[idx];
    if (!item) return;
    const val = (document.getElementById(`edKuriUnit_${idx}`)?.value || "").trim().toUpperCase();
    if (!val) return;
    item.officer = val;
    item.photo = window.getStaffPhoto(val);
    persistData();
    refreshActiveViews();
    showToast("Unit Kurikulum berjaya dikemas kini.");
  };

  window.suAddKurikulumUnit = function (e) {
    e.preventDefault();
    if (!requireScope("kurikulum")) return;
    const data = getData();
    const unit = document.getElementById("edNewKuriUnit").value.trim().toUpperCase();
    const officer = document.getElementById("edNewKuriOfficer").value.trim().toUpperCase();
    data.curriculumHierarchy2026.unitKurikulum.push({
      unit,
      officer,
      icon: "📘",
      photo: window.getStaffPhoto(officer)
    });
    persistData();
    renderSuEditorBody("kurikulum");
    refreshActiveViews();
    showToast(`Unit ${unit} berjaya ditambah.`);
  };

  window.suDeleteKurikulumUnit = function (idx) {
    if (!requireScope("kurikulum")) return;
    const data = getData();
    data.curriculumHierarchy2026.unitKurikulum.splice(idx, 1);
    persistData();
    renderSuEditorBody("kurikulum");
    refreshActiveViews();
    showToast("Unit kurikulum dipadam.");
  };

  window.suSaveEnrolment = function (e) {
    e.preventDefault();
    if (!requireScope("hem")) return;
    const data = getData();
    data.stats.totalStudents = parseInt(document.getElementById("edEnrolTotal").value, 10) || 0;
    data.stats.maleStudents = parseInt(document.getElementById("edEnrolMale").value, 10) || 0;
    data.stats.femaleStudents = parseInt(document.getElementById("edEnrolFemale").value, 10) || 0;
    data.stats.muridPerdana = parseInt(document.getElementById("edEnrolPerdana").value, 10) || 0;
    data.stats.muridPrasekolah = parseInt(document.getElementById("edEnrolPra").value, 10) || 0;
    persistData();
    refreshActiveViews();
    showToast("Statistik enrolmen murid berjaya dikemas kini (SU HEM).");
  };

  window.suSaveHemUnit = function (idx) {
    if (!requireScope("hem")) return;
    const data = getData();
    const u = data.hemHierarchy2026?.units?.[idx];
    if (!u) return;
    u.head = (document.getElementById(`edHemHead_${idx}`)?.value || "").trim().toUpperCase();
    u.desc = (document.getElementById(`edHemDesc_${idx}`)?.value || "").trim();
    u.photo = window.getStaffPhoto(u.head);
    persistData();
    refreshActiveViews();
    showToast(`Portfolio HEM (${u.name}) dikemas kini.`);
  };

  window.suSaveClassTeacher = function (idx, scope) {
    if (!requireScope(scope)) return;
    const data = getData();
    const row = data.studentDemographics?.classList?.[idx];
    if (!row) return;
    if (scope === "petang" && !["TAHUN SATU", "TAHUN DUA", "TAHUN TIGA"].includes(row.tahun)) {
      showToast("Akses ditolak: SU Sidang Petang hanya boleh menyunting kelas Tahap 1.");
      return;
    }
    const guru = (document.getElementById(`edClassGuru_${idx}`)?.value || "").trim().toUpperCase();
    if (!guru) return;
    row.guru = guru;
    row.photo = window.getStaffPhoto(guru);
    persistData();
    refreshActiveViews();
    showToast(`Guru kelas ${row.tahun} ${row.kelas} dikemas kini.`);
  };

  window.suSaveSportHouse = function (idx) {
    if (!requireScope("kokurikulum")) return;
    const data = getData();
    const h = data.sportsyncKOT26?.houses?.[idx];
    if (!h) return;
    h.motto = (document.getElementById(`edHouseMotto_${idx}`)?.value || "").trim();
    const lines = (document.getElementById(`edHouseTeachers_${idx}`)?.value || "")
      .split("\n")
      .map((l) => l.trim().toUpperCase())
      .filter(Boolean);
    h.teachers = lines;
    if (data.kokoHierarchy2026?.sportHouses?.[idx]) {
      data.kokoHierarchy2026.sportHouses[idx].motto = h.motto;
      data.kokoHierarchy2026.sportHouses[idx].teachersCount = lines.length;
    }
    persistData();
    refreshActiveViews();
    showToast(`${h.name} berjaya dikemas kini (SU Kokurikulum).`);
  };

  window.suSavePetangCoordinators = function (e) {
    e.preventDefault();
    if (!requireScope("petang")) return;
    const data = getData();
    data.studentDemographics.coordinators["TAHUN SATU"] = document.getElementById("edCoordT1").value.trim().toUpperCase();
    data.studentDemographics.coordinators["TAHUN DUA"] = document.getElementById("edCoordT2").value.trim().toUpperCase();
    data.studentDemographics.coordinators["TAHUN TIGA"] = document.getElementById("edCoordT3").value.trim().toUpperCase();
    persistData();
    refreshActiveViews();
    showToast("Penyelaras Tahap 1 berjaya dikemas kini (SU Sidang Petang).");
  };

  window.suAddAnnouncement = function (e) {
    e.preventDefault();
    if (!requireScope("takwim")) return;
    const data = getData();
    const today = new Date().toISOString().slice(0, 10);
    data.announcements.unshift({
      id: `ann-${Date.now()}`,
      title: document.getElementById("edAnnTitle").value.trim(),
      category: document.getElementById("edAnnCategory").value.trim(),
      content: document.getElementById("edAnnContent").value.trim(),
      date: today,
      priority: "Penting",
      author: "Pentadbiran SK Ranggu"
    });
    persistData();
    renderSuEditorBody("takwim");
    refreshActiveViews();
    showToast("Hebahan rasmi berjaya ditambah.");
  };

  window.suDeleteAnnouncement = function (idx) {
    if (!requireScope("takwim")) return;
    const data = getData();
    data.announcements.splice(idx, 1);
    persistData();
    renderSuEditorBody("takwim");
    refreshActiveViews();
    showToast("Hebahan dipadam.");
  };

  window.exportPortalBackupJson = function () {
    if (!getActiveRole()) {
      showToast("Sila sahkan Kad Akses SU terlebih dahulu.");
      return;
    }
    const blob = new Blob([JSON.stringify(getData(), null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sk-ranggu-portal-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Fail sandaran JSON berjaya dimuat turun.");
  };

  window.triggerImportPortalJson = function () {
    if (!requireScope("takwim")) return;
    document.getElementById("importPortalJsonInput")?.click();
  };

  window.handleImportPortalJson = function (event) {
    if (!requireScope("takwim")) return;
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!parsed || !parsed.staffList) throw new Error("Format tidak sah");
        window.SKR_DATA = parsed;
        persistData();
        renderSuEditorBody(currentEditorTab);
        refreshActiveViews();
        showToast("Sandaran JSON berjaya diimport!");
      } catch (err) {
        showToast("Gagal mengimport fail JSON. Pastikan format sah.");
      }
    };
    reader.readAsText(file);
  };

  window.resetPortalDataToDefault = function () {
    if (!requireScope("takwim")) return;
    if (!confirm("Tetapkan semula semua data portal kepada data rasmi asal sesi 2027?")) return;
    if (typeof window.resetToDefaultData === "function") {
      window.SKR_DATA = window.resetToDefaultData();
      window.location.reload();
    }
  };

  // =========================================================================
  // 3. JAM MASA NYATA & STATUS PEJABAT (WAKTU MALAYSIA MYT)
  // =========================================================================
  function getMalaysiaNow() {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kuala_Lumpur",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      weekday: "short"
    }).formatToParts(now);

    const map = {};
    parts.forEach((p) => { map[p.type] = p.value; });
    const weekdayIdx = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[map.weekday] ?? now.getDay();

    return {
      dayIndex: weekdayIdx,
      day: parseInt(map.day, 10),
      month: parseInt(map.month, 10) - 1,
      year: parseInt(map.year, 10),
      hours24: parseInt(map.hour, 10) % 24,
      minutes: parseInt(map.minute, 10),
      seconds: parseInt(map.second, 10)
    };
  }

  function updateClockAndOfficeStatus() {
    const t = getMalaysiaNow();
    const pad = (n) => String(n).padStart(2, "0");

    let greeting = "Selamat Malam";
    if (t.hours24 >= 5 && t.hours24 < 12) greeting = "Selamat Pagi";
    else if (t.hours24 >= 12 && t.hours24 < 15) greeting = "Selamat Tengah Hari";
    else if (t.hours24 >= 15 && t.hours24 < 19) greeting = "Selamat Petang";

    const h12 = t.hours24 % 12 === 0 ? 12 : t.hours24 % 12;
    const ampm = t.hours24 >= 12 ? "PM" : "AM";

    const setTxt = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setTxt("liveDayPill", MALAY_DAYS[t.dayIndex]);
    setTxt("liveGreeting", greeting);
    setTxt("liveDateNumeric", `${pad(t.day)}/${pad(t.month + 1)}/${t.year}`);
    setTxt("liveDateMalay", `${t.day} ${MALAY_MONTHS[t.month]} ${t.year}`);
    setTxt("clockHours", pad(h12));
    setTxt("clockMinutes", pad(t.minutes));
    setTxt("clockSeconds", pad(t.seconds));
    setTxt("clockAmPm", ampm);

    const isWeekday = t.dayIndex >= 1 && t.dayIndex <= 5;
    const isOpenHours = t.hours24 >= 7 && t.hours24 < 17;
    const isOpen = isWeekday && isOpenHours;

    const pill = document.getElementById("officeStatusPill");
    const dot = document.getElementById("officeStatusDot");
    const txt = document.getElementById("officeStatusText");
    if (pill && dot && txt) {
      if (isOpen) {
        pill.className = "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-extrabold";
        dot.className = "w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse";
        txt.textContent = "Pejabat Dibuka";
      } else {
        pill.className = "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 text-xs font-extrabold";
        dot.className = "w-2.5 h-2.5 rounded-full bg-amber-400";
        txt.textContent = "Pejabat Ditutup";
      }
    }
  }

  // =========================================================================
  // 4. ANIMASI KAUNTER STATISTIK & KAUNTER PELAWAT
  // =========================================================================
  function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;

    document.querySelectorAll(".stat-counter").forEach((el) => {
      const target = parseInt(el.getAttribute("data-target") || "0", 10);
      if (target === 0) {
        el.textContent = "0";
        return;
      }
      const duration = 900;
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased).toLocaleString("en-US");
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  function initVisitorCounter() {
    const key = "skrg_portal_visitor_count_v1";
    let count = parseInt(localStorage.getItem(key) || "7420", 10);
    if (!Number.isFinite(count) || count < 7420) count = 7420;
    if (!sessionStorage.getItem("skrg_portal_counted")) {
      count += 1;
      localStorage.setItem(key, String(count));
      sessionStorage.setItem("skrg_portal_counted", "1");
    }
    const el = document.getElementById("visitorCounterVal");
    if (el) el.textContent = count.toLocaleString("en-US");
  }

  // =========================================================================
  // 5. NAVIGASI HALAMAN (ROUTING HASH)
  // =========================================================================
  window.navigateTo = function (viewId, skipScroll) {
    const target = PAGE_META[viewId] ? viewId : "utama";
    const meta = PAGE_META[target];

    document.querySelectorAll(".view-panel").forEach((panel) => {
      panel.classList.add("hidden");
    });
    const activePanel = document.getElementById(`view-${target}`);
    if (activePanel) activePanel.classList.remove("hidden");

    const titleEl = document.getElementById("heroTitle");
    const subEl = document.getElementById("heroSubtitle");
    if (titleEl) titleEl.textContent = meta.title;
    if (subEl) subEl.textContent = meta.subtitle;

    const clockWidget = document.getElementById("liveClockWidget");
    if (clockWidget) {
      clockWidget.classList.toggle("hidden", !meta.showClock);
    }

    document.querySelectorAll(".nav-item-link[data-nav]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-nav") === meta.nav);
    });

    const mnavMap = { utama: "utama", unit: "unit", "galeri-fame": "pencapaian", guru: "guru" };
    document.querySelectorAll(".mobile-bottom-btn[data-mnav]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-mnav") === (mnavMap[target] || ""));
    });

    if (window.location.hash !== `#${target}`) {
      history.replaceState(null, "", `#${target}`);
    }

    if (target === "utama") {
      animateCounters();
      renderHomeAchievementsHighlight();
    }
    if (target === "guru") renderStaffDirectory();
    if (target === "carta") renderCartaTab(currentCartaTab);
    if (target === "unit") renderUnitDetail(currentUnitTab);
    if (target === "takwim") renderTakwimAnnouncements();
    if (target === "galeri-fame") renderFameArchive();

    if (!skipScroll) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  window.toggleMobileDrawer = function (forceState) {
    const drawer = document.getElementById("mobileNavDrawer");
    if (!drawer) return;
    if (typeof forceState === "boolean") {
      drawer.classList.toggle("hidden", !forceState);
    } else {
      drawer.classList.toggle("hidden");
    }
  };

  function inlineEditButton(scope, label) {
    if (!canEdit(scope)) return "";
    return `
      <button type="button" onclick="openSuEditorModal('${scope}')" class="px-3.5 py-1.5 rounded-xl bg-brand hover:bg-brand-hover text-white text-xs font-extrabold shadow inline-flex items-center gap-1.5 cursor-pointer transition">
        <i class="fa-solid fa-pen-to-square"></i> ${escapeHtml(label)}
      </button>
    `;
  }

  // =========================================================================
  // 6. DIREKTORI BARISAN TENAGA PENGAJAR
  // =========================================================================
  window.setStaffFilter = function (filter) {
    currentStaffFilter = filter;
    document.querySelectorAll(".staff-filter-btn").forEach((btn) => {
      const isActive = btn.getAttribute("data-filter") === filter;
      btn.className = isActive
        ? "staff-filter-btn px-3.5 py-2 rounded-lg text-xs font-bold bg-brand text-white transition"
        : "staff-filter-btn px-3.5 py-2 rounded-lg text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition";
    });
    renderStaffDirectory();
  };

  window.renderStaffDirectory = function () {
    const allStaff = getActiveStaff();
    const pentadbir = allStaff.filter((s) => s.tier === 1 || s.tier === 2);

    const pentadbirGrid = document.getElementById("pentadbirGrid");
    if (pentadbirGrid) {
      pentadbirGrid.innerHTML = pentadbir.map((s) => `
        <button type="button" onclick="openStaffDetailModal(${s.id})" class="brumas-card p-3.5 sm:p-4 text-center flex flex-col items-center group cursor-pointer border-t-4 border-t-brand ${s.tier === 1 ? "col-span-2 sm:col-span-3 lg:col-span-1" : ""}">
          <div class="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-brand-border bg-white shadow-sm mb-2.5 sm:mb-3">
            ${photoTag(s.photo, s.name, "w-full h-full object-contain object-bottom group-hover:scale-105 transition duration-300")}
          </div>
          <span class="px-2 py-0.5 rounded bg-brand-soft text-brand text-[10px] font-extrabold uppercase tracking-wider">
            ${escapeHtml(s.grade || "Pentadbir")}
          </span>
          <h5 class="font-heading font-extrabold text-[11px] sm:text-xs text-skrg-dark mt-2 leading-snug uppercase">${escapeHtml(s.name)}</h5>
          <p class="text-[10px] sm:text-[11px] text-slate-500 mt-1 line-clamp-2">${escapeHtml(s.role)}</p>
        </button>
      `).join("");
    }

    const q = (document.getElementById("staffSearchInput")?.value || "").trim().toLowerCase();
    const filtered = allStaff.filter((s) => {
      if (currentStaffFilter === "PPP" && s.type !== "PPP") return false;
      if (currentStaffFilter === "AKP" && s.type !== "AKP") return false;
      if (currentStaffFilter === "Pagi" && s.session !== "Pagi") return false;
      if (currentStaffFilter === "Petang" && s.session !== "Petang") return false;
      if (q) {
        const hay = `${s.name} ${s.role} ${s.category || ""} ${s.classAssigned || ""} ${s.grade || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const countEl = document.getElementById("staffCountLabel");
    if (countEl) {
      countEl.innerHTML = `
        <span class="inline-flex items-center gap-2.5 flex-wrap">
          <span>Memaparkan ${filtered.length} daripada ${allStaff.length} pegawai aktif</span>
          ${inlineEditButton("pentadbiran", "Sunting Direktori (SU Pentadbiran)")}
        </span>
      `;
    }

    const grid = document.getElementById("staffDirectoryGrid");
    if (grid) {
      if (filtered.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-10 text-sm text-slate-400">Tiada rekod guru atau staf yang sepadan dengan carian anda.</div>`;
        return;
      }
      grid.innerHTML = filtered.map((s) => `
        <button type="button" onclick="openStaffDetailModal(${s.id})" class="brumas-card p-4 text-left flex items-center gap-3.5 group cursor-pointer">
          <div class="w-16 h-16 rounded-xl overflow-hidden border border-slate-200 bg-white shrink-0 shadow-xs">
            ${photoTag(s.photo, s.name, "w-full h-full object-contain object-bottom group-hover:scale-105 transition duration-300")}
          </div>
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="px-1.5 py-0.5 rounded bg-brand-soft text-brand text-[9px] font-extrabold uppercase">${escapeHtml(s.type || "PPP")}</span>
              ${s.classAssigned ? `<span class="px-1.5 py-0.5 rounded bg-skrg-dark text-white text-[9px] font-bold">Kelas ${escapeHtml(s.classAssigned)}</span>` : ""}
            </div>
            <h5 class="font-heading font-extrabold text-xs text-skrg-dark mt-1 leading-snug break-words uppercase">${escapeHtml(s.name)}</h5>
            <p class="text-[11px] text-slate-500 leading-snug mt-0.5">${escapeHtml(s.role)}</p>
          </div>
        </button>
      `).join("");
    }
  };

  window.openStaffDetailModal = function (id) {
    const staff = getActiveStaff().find((s) => s.id === id);
    if (!staff) return;

    const modal = document.getElementById("staffDetailModal");
    if (!modal) return;

    document.getElementById("modalStaffPhoto").src = staff.photo || "assets/photos/default.jpg";
    document.getElementById("modalStaffBadge").textContent = `${staff.type || "PPP"} • ${staff.status || "Aktif"}`;
    document.getElementById("modalStaffName").textContent = staff.name;
    document.getElementById("modalStaffGrade").textContent = staff.grade || "SK Ranggu (XBA3037)";
    document.getElementById("modalStaffRole").textContent = staff.role || "Guru";
    document.getElementById("modalStaffCategory").textContent = staff.category || "-";
    document.getElementById("modalStaffSession").textContent = staff.classAssigned
      ? `${staff.session || "Pagi/Petang"} • Kelas ${staff.classAssigned}`
      : (staff.session || "Sesi Persekolahan 2027");
    document.getElementById("modalStaffDuties").textContent = staff.duties || "Melaksanakan tugas rasmi pengurusan, pengajaran dan pemudahcaraan di SK Ranggu Tawau.";

    modal.classList.remove("hidden");
    modal.classList.add("flex");
  };

  window.closeStaffDetailModal = function () {
    const modal = document.getElementById("staffDetailModal");
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  };

  // =========================================================================
  // 7. PORTAL UNIT LENGKAP (PENTADBIRAN, KURIKULUM, HEM, KOKURIKULUM, PETANG)
  // =========================================================================
  const UNIT_OFFICIAL_APPS = {
    pentadbiran: [
      { title: "Papan Induk Utama SKRG", sub: "Dashboard Pengurusan Bersepadu", url: "https://momon-ux.github.io/sk-ranggu-dashboard/", icon: "fa-gauge-high" },
      { title: "SKPM Standard 1", sub: "Penilaian Kepimpinan PGB", url: "https://momon-ux.github.io/sk-ranggu-skpm-standard1/", icon: "fa-award" },
      { title: "Sistem Guru Ganti (Relief)", sub: "Agihan Guru Ganti Harian", url: "https://momon-ux.github.io/sk-ranggu-relief/", icon: "fa-arrows-rotate" },
      { title: "Sistem e-Sijil & QR", sub: "Jana Sijil Digital & Kod QR", url: "https://momon-ux.github.io/e-sijil-sekolah/", icon: "fa-qrcode" }
    ],
    kurikulum: [
      { title: "Auto-Dokumen & Slip PBD / UASA", sub: "Isi Markah, TP, Jana Slip PDF & MOEIS SPPB", url: "https://momon-ux.github.io/sk-ranggu-auto-dokumen/", icon: "fa-file-lines" },
      { title: "Sistem e-RPH SK Ranggu", sub: "Rancangan Pengajaran Harian", url: "https://momon-ux.github.io/sk-ranggu-erph/", icon: "fa-book-open" },
      { title: "Portal DELIMa SK Ranggu", sub: "Hab Pembelajaran Digital", url: "https://momon-ux.github.io/delima-sk-ranggu/", icon: "fa-graduation-cap" },
      { title: "Sistem Guru Ganti (Relief)", sub: "Penyelarasan Jadual Ganti", url: "https://momon-ux.github.io/sk-ranggu-relief/", icon: "fa-arrows-rotate" },
      { title: "Detektif Matematik Thn 6", sub: "Inovasi PdPc Matematik", url: "https://momon-ux.github.io/detektif-matematik-tahun6/", icon: "fa-calculator" },
      { title: "Math Quest PdPR", sub: "Latihan Interaktif Murid", url: "https://momon-ux.github.io/math-quest-pdpr/", icon: "fa-gamepad" },
      { title: "Sistem e-Sijil & QR", sub: "Sijil Program Akademik", url: "https://momon-ux.github.io/e-sijil-sekolah/", icon: "fa-qrcode" }
    ],
    hem: [
      { title: "HEM SmartTrack (e-JKM)", sub: "Kehadiran, Keberadaan & RMT", url: "https://fikreyxcode.github.io/sistemkehadiranskrg/", icon: "fa-shield-halved" },
      { title: "Portal HEMSTT SKRG", sub: "Pangkalan Data HEM Digital", url: "https://momon-ux.github.io/HEMSTT/", icon: "fa-clipboard-user" },
      { title: "HEM SmartDisiplin", sub: "Rekod Sahsiah & Guru Bertugas", url: "https://fikreyxcode.github.io/sistemkehadiranskrg/#guru-bertugas", icon: "fa-scale-balanced" },
      { title: "APDM / MOEIS KPM", sub: "Sistem Kehadiran Rasmi KPM", url: "https://moeis.moe.gov.my", icon: "fa-database" },
      { title: "Sistem e-Sijil & QR", sub: "Sijil Pengawas & HEM", url: "https://momon-ux.github.io/e-sijil-sekolah/", icon: "fa-qrcode" }
    ],
    koko: [
      { title: "SportSync KOT 27", sub: "Papan Markah Kejohanan Olahraga", url: "https://fikreyxcode.github.io/kejohanan-olahraga-skrg/index.html?tahun=2027", icon: "fa-trophy" },
      { title: "SK Ranggu Sports Center", sub: "Hab Sukan & Olahraga Rasmi", url: "https://momon-ux.github.io/sk-ranggu-sports-center/", icon: "fa-person-running" },
      { title: "e-Direct Kokurikulum", sub: "Pengurusan KOKUM & PAJSK", url: "https://momon-ux.github.io/e-direct-kokum/", icon: "fa-medal" },
      { title: "TikTok Athletics Club", sub: "@rangguathleticsclub", url: "https://www.tiktok.com/@rangguathleticsclub", icon: "fa-video" },
      { title: "Sistem e-Sijil & QR", sub: "Sijil Sukan & Kokurikulum", url: "https://momon-ux.github.io/e-sijil-sekolah/", icon: "fa-qrcode" }
    ],
    petang: [
      { title: "HEM SmartTrack Petang", sub: "Kehadiran Murid Tahap 1", url: "https://fikreyxcode.github.io/sistemkehadiranskrg/", icon: "fa-shield-halved" },
      { title: "Auto-Dokumen & Slip PBD Tahap 1", sub: "Markah PBD / UASA & Jana Slip Murid", url: "https://momon-ux.github.io/sk-ranggu-auto-dokumen/", icon: "fa-file-lines" },
      { title: "Sistem e-RPH SK Ranggu", sub: "e-RPH Guru Tahap 1", url: "https://momon-ux.github.io/sk-ranggu-erph/", icon: "fa-book-open" },
      { title: "Sistem Guru Ganti (Relief)", sub: "Relief Sesi Petang", url: "https://momon-ux.github.io/sk-ranggu-relief/", icon: "fa-arrows-rotate" },
      { title: "Portal DELIMa SK Ranggu", sub: "Bahan PdPc Tahap 1", url: "https://momon-ux.github.io/delima-sk-ranggu/", icon: "fa-graduation-cap" },
      { title: "Sistem e-Sijil & QR", sub: "Sijil Program Tahap 1", url: "https://momon-ux.github.io/e-sijil-sekolah/", icon: "fa-qrcode" }
    ]
  };

  function renderUnitAppGrid(apps) {
    return `
      <div>
        <h5 class="font-heading font-extrabold text-sm text-skrg-dark uppercase mb-3 flex items-center gap-2">
          <span class="w-1.5 h-5 rounded-full bg-brand"></span> Hab Aplikasi &amp; Pautan Sistem Rasmi Unit
        </h5>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          ${apps.map((app) => `
            <a href="${escapeHtml(app.url)}" target="_blank" rel="noopener noreferrer" class="kpm-link-card">
              <span class="kpm-link-icon"><i class="fa-solid ${app.icon}"></i></span>
              <div class="min-w-0 flex-1">
                <div class="font-heading font-extrabold text-xs sm:text-sm text-skrg-dark truncate">${escapeHtml(app.title)}</div>
                <div class="text-[11px] text-slate-500 truncate">${escapeHtml(app.sub)}</div>
              </div>
              <i class="fa-solid fa-arrow-up-right-from-square text-[11px] text-slate-400 shrink-0"></i>
            </a>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderUnitLeaders(leaders) {
    const colCls = leaders.length >= 4 ? "lg:grid-cols-4" : leaders.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2";
    return `
      <div class="grid grid-cols-1 sm:grid-cols-2 ${colCls} gap-3">
        ${leaders.map((l) => `
          <div class="p-3.5 rounded-xl bg-gradient-to-br from-brand-soft/70 to-white border border-brand-border flex items-center gap-3">
            ${photoTag(l.photo || window.getStaffPhoto(l.name), l.name, "w-14 h-14 rounded-xl object-cover object-top bg-white border-2 border-brand/30 shrink-0 shadow-xs")}
            <div class="min-w-0">
              <span class="text-[10px] font-extrabold text-brand uppercase block truncate">${escapeHtml(l.role)}</span>
              <div class="font-heading font-extrabold text-xs text-skrg-dark leading-snug mt-0.5 uppercase">${escapeHtml(l.name)}</div>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  window.setUnitSubMode = function (mode) {
    currentUnitSubMode = mode === "profil" ? "profil" : mode === "takwim" ? "takwim" : "skpm";
    const takwimEl = document.getElementById("unitTakwimContainer");
    const skpmEl = document.getElementById("unitSkpmContainer");
    const detailEl = document.getElementById("unitDetailContainer");
    if (takwimEl) takwimEl.classList.toggle("hidden", currentUnitSubMode !== "takwim");
    if (skpmEl) skpmEl.classList.toggle("hidden", currentUnitSubMode !== "skpm");
    if (detailEl) detailEl.classList.toggle("hidden", currentUnitSubMode !== "profil");

    document.querySelectorAll(".unit-submode-btn").forEach((btn) => {
      const m = btn.getAttribute("data-unitmode");
      const active = m === currentUnitSubMode;
      if (m === "skpm") {
        btn.className = active
          ? "unit-submode-btn px-4 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wide flex items-center justify-center gap-2 transition cursor-pointer bg-[#0b1f3a] text-[#e8c97a] shadow border border-[#c9a84c]/40"
          : "unit-submode-btn px-4 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wide flex items-center justify-center gap-2 transition cursor-pointer bg-slate-100 text-slate-700 hover:bg-slate-200";
      } else if (m === "takwim") {
        btn.className = active
          ? "unit-submode-btn px-4 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wide flex items-center justify-center gap-2 transition cursor-pointer bg-skrg-dark text-white shadow"
          : "unit-submode-btn px-4 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wide flex items-center justify-center gap-2 transition cursor-pointer bg-slate-100 text-slate-700 hover:bg-slate-200";
      } else {
        btn.className = active
          ? "unit-submode-btn px-4 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wide flex items-center justify-center gap-2 transition cursor-pointer bg-brand text-white shadow"
          : "unit-submode-btn px-4 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wide flex items-center justify-center gap-2 transition cursor-pointer bg-slate-100 text-slate-700 hover:bg-slate-200";
      }
    });

    if (currentUnitSubMode === "takwim" && typeof window.renderUnitTakwim === "function" && takwimEl) {
      window.renderUnitTakwim(takwimEl, currentUnitTab);
    }
    if (currentUnitSubMode === "skpm" && typeof window.renderSkpmUnitSystem === "function" && skpmEl) {
      window.renderSkpmUnitSystem(skpmEl, currentUnitTab);
    }
  };

  window.openUnitSkpmMode = function (unitKey) {
    currentUnitTab = unitKey || "pentadbiran";
    currentUnitSubMode = "skpm";
    navigateTo("unit", false);
    window.setUnitSubMode("skpm");
    renderUnitDetail(currentUnitTab);
  };

  window.openUnitSection = function (unitKey, preferredMode) {
    currentUnitTab = unitKey;
    if (preferredMode === "profil" || preferredMode === "skpm" || preferredMode === "takwim") {
      currentUnitSubMode = preferredMode;
    }
    navigateTo("unit", true);
    renderUnitDetail(unitKey);
    const activeTarget = currentUnitSubMode === "takwim"
      ? document.getElementById("unitTakwimContainer")
      : currentUnitSubMode === "skpm"
        ? document.getElementById("unitSkpmContainer")
        : document.getElementById("unitDetailContainer");
    if (activeTarget && window.innerWidth < 1024) {
      activeTarget.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  function syncUnitQuickTabs(unitKey) {
    document.querySelectorAll(".unit-quick-tab").forEach((btn) => {
      const active = btn.getAttribute("data-unittab") === unitKey;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function renderUnitDetail(unitKey) {
    const container = document.getElementById("unitDetailContainer");
    if (!container) return;
    const isMainUnitView = container.parentElement && container.parentElement.id === "view-unit";
    if (isMainUnitView) {
      syncUnitQuickTabs(unitKey);
      window.setUnitSubMode(currentUnitSubMode);
    }
    const data = getData();

    if (unitKey === "pentadbiran") {
      const adm = data.adminHierarchy2026 || {};
      const docs = data.documents || [];
      const leaders = [adm.leader || adm.head, adm.deputy, adm.secretary].filter(Boolean).map((c) => ({
        role: c.badge || c.role,
        name: c.name,
        photo: c.photo
      }));
      container.innerHTML = `
        <div class="brumas-card p-5 sm:p-6 space-y-6 border-t-4 border-t-brand">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-widest text-brand">Pengurusan 1 • Pentadbiran 2027</span>
              <h4 class="font-heading font-extrabold text-lg sm:text-xl text-skrg-dark mt-0.5">${escapeHtml(adm.title || "Pengurusan Pentadbiran SK Ranggu 2027")}</h4>
              <p class="text-xs text-slate-500 mt-0.5">Kod Sekolah: <strong>XBA3037</strong> • No. Pendaftaran: <strong>JPS/PSS/REN/0553</strong> • Gred B (Sekolah Transformasi)</p>
            </div>
            <div class="flex items-center gap-2 flex-wrap">
              ${inlineEditButton("pentadbiran", "Sunting Pentadbiran")}
              <button type="button" onclick="openLightbox('assets/carta-organisasi-2026.png', 'Carta Organisasi Pentadbiran SK Ranggu')" class="px-3.5 py-2 rounded-xl bg-skrg-dark hover:bg-skrg-darker text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
                <i class="fa-solid fa-image"></i> Poster Carta
              </button>
            </div>
          </div>

          ${renderUnitLeaders(leaders)}
          ${renderUnitAppGrid(UNIT_OFFICIAL_APPS.pentadbiran)}

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div class="space-y-2.5">
              <h5 class="font-heading font-extrabold text-sm text-skrg-dark uppercase flex items-center gap-2">
                <span class="w-1.5 h-5 rounded-full bg-brand"></span> Pentadbiran, Kewangan &amp; Perkhidmatan
              </h5>
              ${(adm.leftWing || []).map((w) => `
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  ${photoTag(w.photo, w.officer, "w-12 h-12 rounded-xl object-cover object-top bg-white border border-slate-200 shrink-0")}
                  <div class="min-w-0 flex-1">
                    <div class="text-[10px] font-extrabold text-brand uppercase">${escapeHtml(w.portfolio)}</div>
                    <div class="font-heading font-bold text-xs text-skrg-dark mt-0.5">${escapeHtml(w.officer)}</div>
                    ${(w.extraOfficers || []).length ? `
                      <div class="mt-2 pt-2 border-t border-slate-200/80 space-y-1.5">
                        ${w.extraOfficers.map((eo) => `
                          <div class="flex items-center gap-2">
                            ${photoTag(eo.photo, eo.name, "w-7 h-7 rounded-lg object-cover object-top bg-white border border-slate-200 shrink-0")}
                            <span class="text-[11px] font-semibold text-slate-700">${escapeHtml(eo.name)}</span>
                          </div>
                        `).join("")}
                      </div>
                    ` : ""}
                  </div>
                </div>
              `).join("")}
            </div>

            <div class="space-y-2.5">
              <h5 class="font-heading font-extrabold text-sm text-skrg-dark uppercase flex items-center gap-2">
                <span class="w-1.5 h-5 rounded-full bg-brand"></span> Digital, ICT, Data &amp; Pembangunan
              </h5>
              ${(adm.rightWing || []).map((w) => `
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  ${photoTag(w.photo, w.officer, "w-12 h-12 rounded-xl object-cover object-top bg-white border border-slate-200 shrink-0")}
                  <div class="min-w-0 flex-1">
                    <div class="text-[10px] font-extrabold text-brand uppercase">${escapeHtml(w.portfolio)}</div>
                    <div class="font-heading font-bold text-xs text-skrg-dark mt-0.5">${escapeHtml(w.officer)}</div>
                    ${(w.extraOfficers || []).length ? `
                      <div class="mt-2 pt-2 border-t border-slate-200/80 space-y-1.5">
                        ${w.extraOfficers.map((eo) => `
                          <div class="flex items-center gap-2">
                            ${photoTag(eo.photo, eo.name, "w-7 h-7 rounded-lg object-cover object-top bg-white border border-slate-200 shrink-0")}
                            <span class="text-[11px] font-semibold text-slate-700">${escapeHtml(eo.name)}</span>
                          </div>
                        `).join("")}
                      </div>
                    ` : ""}
                  </div>
                </div>
              `).join("")}
            </div>
          </div>

          ${docs.length ? `
            <div>
              <h5 class="font-heading font-extrabold text-sm text-skrg-dark uppercase mb-3 flex items-center gap-2">
                <span class="w-1.5 h-5 rounded-full bg-brand"></span> Pekeliling &amp; Dokumen Rujukan Rasmi (${docs.length})
              </h5>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                ${docs.map((d) => `
                  <a href="${escapeHtml(d.fileUrl || "#")}" target="_blank" rel="noopener noreferrer" class="p-3.5 rounded-xl bg-white border border-slate-200 hover:border-brand flex items-start justify-between gap-3 transition">
                    <div class="min-w-0">
                      <span class="px-2 py-0.5 rounded bg-brand-soft text-brand text-[9px] font-extrabold uppercase">${escapeHtml(d.category || "Dokumen")}</span>
                      <div class="font-heading font-bold text-xs text-skrg-dark mt-1">${escapeHtml(d.title)}</div>
                      <div class="text-[11px] text-slate-500 mt-0.5">${escapeHtml(d.uploader || "")} • ${escapeHtml(d.date || "")}</div>
                    </div>
                    <i class="fa-solid fa-file-pdf text-brand text-base shrink-0 mt-1"></i>
                  </a>
                `).join("")}
              </div>
            </div>
          ` : ""}
        </div>
      `;
    } else if (unitKey === "kurikulum") {
      const curr = data.curriculumHierarchy2026 || {};
      const panitia = curr.panitia || [];
      const penyelaras = curr.penyelaras || [];
      const units = curr.unitKurikulum || [];
      const leaders = [curr.leader, curr.deputyAdmin, curr.deputyPetang, curr.secretary].filter(Boolean).map((c) => ({
        role: c.badge || c.role,
        name: c.name,
        photo: c.photo
      }));
      container.innerHTML = `
        <div class="brumas-card p-5 sm:p-6 space-y-6 border-t-4 border-t-brand">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-widest text-brand">Pengurusan 2 • Akademik 2027</span>
              <h4 class="font-heading font-extrabold text-lg sm:text-xl text-skrg-dark mt-0.5">${escapeHtml(curr.title || "Pengurusan Kurikulum 2027")}</h4>
            </div>
            <div class="flex items-center gap-2 flex-wrap">
              ${inlineEditButton("kurikulum", "Sunting Kurikulum")}
              <button type="button" onclick="setUnitSubMode('takwim')" class="px-3.5 py-2 rounded-xl bg-brand hover:bg-brand-hover text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
                <i class="fa-regular fa-calendar-days"></i> Takwim 2027 (94 Aktiviti)
              </button>
              <a href="takwim-kurikulum-2027.html" class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-skrg-dark border border-slate-200 text-xs font-bold inline-flex items-center gap-1.5">
                <i class="fa-solid fa-print"></i> Cetak Takwim
              </a>
              <button type="button" onclick="openLightbox('assets/carta-organisasi-kurikulum-2026.png', 'Carta Organisasi Kurikulum SK Ranggu')" class="px-3.5 py-2 rounded-xl bg-skrg-dark hover:bg-skrg-darker text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
                <i class="fa-solid fa-image"></i> Poster Carta
              </button>
            </div>
          </div>

          ${renderUnitLeaders(leaders)}
          ${renderUnitAppGrid(UNIT_OFFICIAL_APPS.kurikulum)}

          ${penyelaras.length ? `
            <div>
              <h5 class="font-heading font-extrabold text-sm text-skrg-dark uppercase mb-3 flex items-center gap-2">
                <span class="w-1.5 h-5 rounded-full bg-brand"></span> Penyelaras Tahap &amp; Jadual Waktu (${penyelaras.length})
              </h5>
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                ${penyelaras.map((p) => `
                  <div class="p-3.5 rounded-xl bg-brand-soft/50 border border-brand-border flex items-center gap-3">
                    ${photoTag(p.photo || window.getStaffPhoto(p.officer), p.officer, "w-12 h-12 rounded-xl object-cover object-top bg-white border border-brand-border shrink-0")}
                    <div class="min-w-0">
                      <div class="text-[10px] font-extrabold text-brand uppercase truncate">${escapeHtml(p.portfolio)}</div>
                      <div class="font-heading font-bold text-xs text-skrg-dark truncate mt-0.5">${escapeHtml(p.officer)}</div>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
          ` : ""}

          <div>
            <h5 class="font-heading font-extrabold text-sm text-skrg-dark uppercase mb-3 flex items-center gap-2">
              <span class="w-1.5 h-5 rounded-full bg-brand"></span> ${panitia.length} Ketua Panitia Mata Pelajaran
            </h5>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              ${panitia.map((p) => `
                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                  ${photoTag(p.photo || window.getStaffPhoto(p.head), p.head, "w-12 h-12 rounded-xl object-cover object-top bg-white border border-slate-200 shrink-0")}
                  <div class="min-w-0">
                    <div class="text-[10px] font-extrabold text-brand uppercase truncate">${escapeHtml(p.subject || p.name)}</div>
                    <div class="font-heading font-bold text-xs text-skrg-dark truncate mt-0.5">${escapeHtml(p.head || p.officer)}</div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>

          <div>
            <h5 class="font-heading font-extrabold text-sm text-skrg-dark uppercase mb-3 flex items-center gap-2">
              <span class="w-1.5 h-5 rounded-full bg-brand"></span> Unit-Unit Kurikulum 2027 (${units.length})
            </h5>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              ${units.map((u) => `
                <div class="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center gap-3">
                  ${photoTag(u.photo || window.getStaffPhoto(u.officer), u.officer, "w-12 h-12 rounded-xl object-cover object-top bg-slate-50 border border-slate-200 shrink-0")}
                  <div class="min-w-0">
                    <div class="text-[10px] font-extrabold text-brand uppercase truncate">${escapeHtml(u.unit)}</div>
                    <div class="font-heading font-bold text-xs text-skrg-dark truncate mt-0.5">${escapeHtml(u.officer)}</div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>

          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div class="text-[10px] font-extrabold text-brand uppercase tracking-wider">Takwim Aktiviti Unit DELIMa 2027 (Roni bin Bacho)</div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <div class="p-3 rounded-lg bg-white border border-slate-200"><strong class="text-brand block">Februari 2027</strong>Bengkel Asas Log Masuk &amp; Penggunaan DELIMa</div>
              <div class="p-3 rounded-lg bg-white border border-slate-200"><strong class="text-brand block">Februari 2027</strong>Pertandingan Kad Raya Digital</div>
              <div class="p-3 rounded-lg bg-white border border-slate-200"><strong class="text-brand block">Ogos 2027</strong>Pertandingan Poster Digital Kemerdekaan Malaysia</div>
            </div>
          </div>
        </div>
      `;
    } else if (unitKey === "hem") {
      const hem = data.hemHierarchy2026 || {};
      const units = hem.units || [];
      const kpis = hem.kpi || [];
      const classes = (data.studentDemographics && data.studentDemographics.classList) || [];
      const leaders = [
        { role: "Penasihat (Guru Besar)", name: "YUNUS BIN PATARAI", photo: hem.leaderPhoto },
        { role: "Pengerusi (PK HEM)", name: "KOMALA BINTI JOSEPH", photo: hem.pengerusiPhoto },
        { role: "Setiausaha HEM 2027", name: hem.setiausaha || "NORLINA BINTI BAGWAS", photo: hem.setiausahaPhoto }
      ];
      container.innerHTML = `
        <div class="brumas-card p-5 sm:p-6 space-y-6 border-t-4 border-t-brand">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-widest text-brand">Pengurusan 3 • HEM 2027</span>
              <h4 class="font-heading font-extrabold text-lg sm:text-xl text-skrg-dark mt-0.5">${escapeHtml(hem.title || "Jawatankuasa Pengurusan HEM 2027")}</h4>
              <p class="text-xs text-slate-500 mt-0.5">“${escapeHtml(hem.motto || "Sahsiah Terpuji, Murid Berkualiti, Sekolah Harmoni")}”</p>
            </div>
            <div class="flex items-center gap-2 flex-wrap">
              ${inlineEditButton("hem", "Sunting HEM & Kelas")}
            </div>
          </div>

          ${renderUnitLeaders(leaders)}

          ${kpis.length ? `
            <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
              ${kpis.map((k) => `
                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div class="text-[10px] font-bold uppercase text-slate-500">${escapeHtml(k.label)}</div>
                  <div class="font-clock font-extrabold text-lg text-brand mt-1">${escapeHtml(k.value)}</div>
                </div>
              `).join("")}
            </div>
          ` : ""}

          ${renderUnitAppGrid(UNIT_OFFICIAL_APPS.hem)}

          <div>
            <h5 class="font-heading font-extrabold text-sm text-skrg-dark uppercase mb-3 flex items-center gap-2">
              <span class="w-1.5 h-5 rounded-full bg-brand"></span> ${units.length} Portfolio Pengurusan HEM 2027
            </h5>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              ${units.map((u) => `
                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  ${photoTag(u.photo, u.head, "w-12 h-12 rounded-xl object-cover object-top bg-white border border-slate-200 shrink-0")}
                  <div class="min-w-0">
                    <span class="text-[10px] font-extrabold text-brand uppercase">${escapeHtml(u.name)}</span>
                    <div class="font-heading font-bold text-xs text-skrg-dark mt-0.5">${escapeHtml(u.head)}</div>
                    <p class="text-[11px] text-slate-500 mt-1 leading-snug">${escapeHtml(u.desc || "")}</p>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>

          <div>
            <h5 class="font-heading font-extrabold text-sm text-skrg-dark uppercase mb-3 flex items-center gap-2">
              <span class="w-1.5 h-5 rounded-full bg-brand"></span> Senarai ${classes.length} Guru Kelas Sesi 2027
            </h5>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              ${classes.map((c) => `
                <div class="p-3 rounded-xl bg-white border border-slate-200 flex items-center gap-3">
                  ${photoTag(c.photo, c.guru, "w-11 h-11 rounded-xl object-cover object-top bg-slate-50 border border-slate-200 shrink-0")}
                  <div class="min-w-0">
                    <span class="px-2 py-0.5 rounded bg-skrg-dark text-white text-[9px] font-bold uppercase">${escapeHtml(c.tahun)} ${escapeHtml(c.kelas)}</span>
                    <div class="font-heading font-bold text-xs text-skrg-dark truncate mt-1">${escapeHtml(c.guru)}</div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      `;
    } else if (unitKey === "koko") {
      const koko = data.kokoHierarchy2026 || {};
      const houses = (data.sportsyncKOT26 && data.sportsyncKOT26.houses) || [];
      const uniforms = koko.uniformUnits || [];
      const clubs = koko.clubUnits || [];
      const sports = koko.sportsUnits || [];
      const ach = koko.achievements || [];
      const leaders = [
        { role: "Penasihat (Guru Besar)", name: "YUNUS BIN PATARAI", photo: koko.leaderPhoto },
        { role: "Pengerusi (PK Kokurikulum)", name: "WARNAH BINTI SIRA", photo: koko.pengerusiPhoto },
        { role: "Setiausaha Kokurikulum", name: "EVALORENNA BINTI LAMINSIN", photo: window.getStaffPhoto("EVALORENNA BINTI LAMINSIN") },
        { role: "Setiausaha Sukan", name: "ROSIDIAN BIN IDRIS", photo: koko.setiausahaPhoto }
      ];
      container.innerHTML = `
        <div class="brumas-card p-5 sm:p-6 space-y-6 border-t-4 border-t-brand">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-widest text-brand">Pengurusan 4 • Kokurikulum 2027</span>
              <h4 class="font-heading font-extrabold text-lg sm:text-xl text-skrg-dark mt-0.5">${escapeHtml(koko.title || "Unit Kokurikulum & Sukan SK Ranggu 2027")}</h4>
              <p class="text-xs text-slate-500 mt-0.5">“${escapeHtml(koko.motto || "Kecergasan Fizikal, Ketahanan Mental, Kecemerlangan Modal Insan")}”</p>
            </div>
            <div class="flex items-center gap-2 flex-wrap">
              ${inlineEditButton("kokurikulum", "Sunting Kokurikulum")}
              <button type="button" onclick="openLightbox('assets/poster-rumah-sukan-guru-2027.jpg', 'Poster Rasmi Rumah Sukan Guru SK Ranggu 2027')" class="px-3.5 py-2 rounded-xl bg-skrg-dark hover:bg-skrg-darker text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
                <i class="fa-solid fa-image"></i> Poster Rumah Sukan 2027
              </button>
            </div>
          </div>

          ${renderUnitLeaders(leaders)}
          ${renderUnitAppGrid(UNIT_OFFICIAL_APPS.koko)}

          <div>
            <h5 class="font-heading font-extrabold text-sm text-skrg-dark uppercase mb-3 flex items-center gap-2">
              <span class="w-1.5 h-5 rounded-full bg-brand"></span> 4 Rumah Sukan Guru Sesi 2027
            </h5>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${houses.map((h) => `
                <div class="p-4 sm:p-5 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2.5">
                      <span class="w-4 h-4 rounded-full shadow-sm" style="background:${escapeHtml(h.color || "#A60D00")}"></span>
                      <h5 class="font-heading font-extrabold text-base text-skrg-dark">${escapeHtml(h.name)}</h5>
                    </div>
                    <span class="px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-[11px] font-bold text-slate-600">${(h.teachers || []).length} Guru</span>
                  </div>
                  <p class="text-xs italic text-slate-500">“${escapeHtml(h.motto || "")}”</p>
                  <div class="flex flex-wrap gap-1.5 pt-1">
                    ${(h.teachers || []).map((t) => `<span class="px-2 py-1 rounded-lg bg-white border border-slate-200 text-[10px] font-semibold text-slate-700">${escapeHtml(t)}</span>`).join("")}
                  </div>
                </div>
              `).join("")}
            </div>
          </div>

          ${uniforms.length ? `
            <div>
              <h5 class="font-heading font-extrabold text-sm text-skrg-dark uppercase mb-3 flex items-center gap-2">
                <span class="w-1.5 h-5 rounded-full bg-brand"></span> Pasukan Badan Beruniform (${uniforms.length})
              </h5>
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                ${uniforms.map((u) => `
                  <div class="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center gap-3">
                    ${photoTag(u.photo || window.getStaffPhoto(u.head), u.head, "w-12 h-12 rounded-xl object-cover object-top bg-slate-50 border border-slate-200 shrink-0")}
                    <div class="min-w-0">
                      <div class="text-[10px] font-extrabold text-brand uppercase truncate">${escapeHtml(u.name)}</div>
                      <div class="font-heading font-bold text-xs text-skrg-dark truncate mt-0.5">${escapeHtml(u.head)}</div>
                      <div class="text-[10px] text-slate-500 truncate">${escapeHtml(u.members || "")}</div>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
          ` : ""}

          ${clubs.length ? `
            <div>
              <h5 class="font-heading font-extrabold text-sm text-skrg-dark uppercase mb-3 flex items-center gap-2">
                <span class="w-1.5 h-5 rounded-full bg-brand"></span> Kelab &amp; Persatuan (${clubs.length})
              </h5>
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                ${clubs.map((c) => `
                  <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                    ${photoTag(c.photo || window.getStaffPhoto(c.head), c.head, "w-12 h-12 rounded-xl object-cover object-top bg-white border border-slate-200 shrink-0")}
                    <div class="min-w-0">
                      <div class="text-[10px] font-extrabold text-brand uppercase truncate">${escapeHtml(c.name)}</div>
                      <div class="font-heading font-bold text-xs text-skrg-dark truncate mt-0.5">${escapeHtml(c.head)}</div>
                      <div class="text-[10px] text-slate-500 truncate">${escapeHtml(c.field || "")}</div>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
          ` : ""}

          ${sports.length ? `
            <div>
              <h5 class="font-heading font-extrabold text-sm text-skrg-dark uppercase mb-3 flex items-center gap-2">
                <span class="w-1.5 h-5 rounded-full bg-brand"></span> Sukan &amp; Permainan 1M1S (${sports.length})
              </h5>
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                ${sports.map((s) => `
                  <div class="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center gap-3">
                    ${photoTag(s.photo || window.getStaffPhoto(s.head), s.head, "w-12 h-12 rounded-xl object-cover object-top bg-slate-50 border border-slate-200 shrink-0")}
                    <div class="min-w-0">
                      <div class="text-[10px] font-extrabold text-brand uppercase truncate">${escapeHtml(s.name)}</div>
                      <div class="font-heading font-bold text-xs text-skrg-dark truncate mt-0.5">${escapeHtml(s.head)}</div>
                      <div class="text-[10px] text-slate-500 truncate">${escapeHtml(s.field || "1M1S")}</div>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
          ` : ""}

          ${ach.length ? `
            <div>
              <div class="flex items-center justify-between flex-wrap gap-2 mb-3">
                <h5 class="font-heading font-extrabold text-sm text-skrg-dark uppercase flex items-center gap-2">
                  <span class="w-1.5 h-5 rounded-full bg-brand"></span> Pencapaian &amp; Kejayaan Kokurikulum 2026
                </h5>
                <button type="button" onclick="navigateTo('galeri-fame')" class="text-xs font-extrabold text-brand hover:underline cursor-pointer">
                  Lihat Arkib Penuh Sijil 2026 <i class="fa-solid fa-arrow-right ml-1"></i>
                </button>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                ${ach.map((a) => `
                  <div class="p-4 rounded-xl bg-brand-soft/60 border border-brand-border">
                    <span class="px-2 py-0.5 rounded bg-brand text-white text-[10px] font-extrabold uppercase">${escapeHtml(a.badge || a.level || "Pencapaian")}</span>
                    <div class="font-heading font-extrabold text-xs sm:text-sm text-skrg-dark mt-1.5">${escapeHtml(a.title)}</div>
                    <p class="text-xs text-slate-600 mt-1 leading-relaxed">${escapeHtml(a.desc || "")}</p>
                  </div>
                `).join("")}
              </div>
              <div class="mt-3 p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div class="text-xs text-slate-600">
                  <strong class="text-skrg-dark block">Arkib Rasmi Sijil Penyertaan &amp; Pencapaian 2026 (Google Drive)</strong>
                  Merangkumi RS Athletics Open (Antarabangsa &amp; Negeri), Jambori Negeri Sabah 2026, TASCAR 3.0 STEM Kebangsaan, Pengakap Enam Sekawan, Badminton MSSDT, Bola Sepak, Bola Baling, Golf, Karate, Taekwondo &amp; Teater.
                </div>
                <a href="https://drive.google.com/drive/folders/1xhrqAA5dr98UODsd4j2eiO8oeDkwHYBP" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-xl bg-brand hover:bg-brand-hover text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0 self-start sm:self-center">
                  <i class="fa-brands fa-google-drive"></i> Buka Arkib Sijil
                </a>
              </div>
            </div>
          ` : ""}
        </div>
      `;
    } else {
      const ptg = data.petangHierarchy2026 || {};
      const classes = ((data.studentDemographics && data.studentDemographics.classList) || []).filter((c) =>
        ["TAHUN SATU", "TAHUN DUA", "TAHUN TIGA"].includes(c.tahun)
      );
      const coords = (data.studentDemographics && data.studentDemographics.coordinators) || {};
      const ops = ptg.operatingHours || [];
      const sops = ptg.sopSafety || [];
      const leaders = [
        { role: "Pengerusi (PK Petang)", name: "EMRAN BIN HJ SELAMAT", photo: ptg.pengerusiPhoto },
        { role: "Penyelaras Tahap 1", name: "RASMAWATI BINTI TAUSE", photo: ptg.penyelarasTahap1Photo },
        { role: "Jadual Waktu Petang", name: "AINATUN NADHIRAH BINTI DHARMAWI", photo: ptg.penyelarasJadualPhoto },
        { role: "Disiplin & Keselamatan", name: "ZAMRIE BIN OMAR ALI", photo: ptg.penyelarasDisiplinPhoto }
      ];
      container.innerHTML = `
        <div class="brumas-card p-5 sm:p-6 space-y-6 border-t-4 border-t-brand">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-widest text-brand">Pengurusan 5 • Tahap 1 (Tahun 1–3)</span>
              <h4 class="font-heading font-extrabold text-lg sm:text-xl text-skrg-dark mt-0.5">${escapeHtml(ptg.title || "Pengurusan Sidang Petang 2027")}</h4>
              <p class="text-xs text-slate-500 mt-0.5">Enrolmen Tahap 1 EMIS: <strong>393 Murid</strong> (T1: 123 • T2: 134 • T3: 136) • <strong>${classes.length} Kelas (Sesi 2027)</strong></p>
            </div>
            <div class="flex items-center gap-2 flex-wrap">
              ${inlineEditButton("petang", "Sunting Sidang Petang")}
            </div>
          </div>

          ${renderUnitLeaders(leaders)}
          ${renderUnitAppGrid(UNIT_OFFICIAL_APPS.petang)}

          <div>
            <h5 class="font-heading font-extrabold text-sm text-skrg-dark uppercase mb-3 flex items-center gap-2">
              <span class="w-1.5 h-5 rounded-full bg-brand"></span> Penyelaras Aliran Tahap 1 (Sesi 2027)
            </h5>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              ${["TAHUN SATU", "TAHUN DUA", "TAHUN TIGA"].map((th) => `
                <div class="p-4 rounded-xl bg-brand-soft border border-brand-border flex items-center gap-3">
                  ${photoTag(window.getStaffPhoto(coords[th]), coords[th], "w-11 h-11 rounded-xl object-cover object-top bg-white border border-brand-border shrink-0")}
                  <div class="min-w-0">
                    <span class="text-[10px] font-extrabold uppercase text-brand block">Penyelaras ${escapeHtml(th)}</span>
                    <div class="font-heading font-extrabold text-xs text-skrg-dark mt-0.5 truncate">${escapeHtml(coords[th] || "-")}</div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>

          <div>
            <h5 class="font-heading font-extrabold text-sm text-skrg-dark uppercase mb-3 flex items-center gap-2">
              <span class="w-1.5 h-5 rounded-full bg-brand"></span> Senarai ${classes.length} Guru Kelas Tahap 1 Sesi 2027
            </h5>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              ${classes.map((c) => `
                <div class="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center gap-3">
                  ${photoTag(c.photo, c.guru, "w-11 h-11 rounded-xl object-cover object-top bg-slate-50 border border-slate-200 shrink-0")}
                  <div class="min-w-0">
                    <span class="px-2 py-0.5 rounded bg-brand text-white text-[9px] font-bold uppercase">${escapeHtml(c.tahun)} ${escapeHtml(c.kelas)}</span>
                    <div class="font-heading font-bold text-xs text-skrg-dark truncate mt-1">${escapeHtml(c.guru)}</div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>

          ${(ops.length || sops.length) ? `
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
              ${ops.length ? `
                <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                  <h5 class="font-heading font-extrabold text-xs uppercase text-brand">Waktu Operasi Sesi Petang</h5>
                  ${ops.map((o) => `
                    <div class="p-2.5 rounded-lg bg-white border border-slate-200 text-xs">
                      <div class="flex items-center justify-between gap-2 flex-wrap">
                        <strong class="text-skrg-dark">${escapeHtml(o.item)}</strong>
                        <span class="font-mono-code text-[11px] font-bold text-brand">${escapeHtml(o.time)}</span>
                      </div>
                      <div class="text-[11px] text-slate-500 mt-0.5">${escapeHtml(o.notes || "")}</div>
                    </div>
                  `).join("")}
                </div>
              ` : ""}
              ${sops.length ? `
                <div class="p-4 rounded-xl bg-brand-soft/60 border border-brand-border space-y-2.5">
                  <h5 class="font-heading font-extrabold text-xs uppercase text-brand">SOP Keselamatan &amp; Kebajikan Petang</h5>
                  <ul class="space-y-2 text-xs text-slate-700 list-disc pl-4">
                    ${sops.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
                  </ul>
                </div>
              ` : ""}
            </div>
          ` : ""}
        </div>
      `;
    }
  }

  // =========================================================================
  // 8. CARTA ORGANISASI 2027
  // =========================================================================
  window.renderCartaTab = function (tab) {
    currentCartaTab = tab;
    document.querySelectorAll(".carta-tab-btn").forEach((btn) => {
      const active = btn.getAttribute("data-carta") === tab;
      btn.className = active
        ? "carta-tab-btn px-4 py-2 rounded-lg text-xs font-extrabold uppercase bg-brand text-white transition"
        : "carta-tab-btn px-4 py-2 rounded-lg text-xs font-extrabold uppercase bg-slate-100 text-slate-700 hover:bg-slate-200 transition";
    });

    const container = document.getElementById("cartaContentContainer");
    if (!container) return;
    const data = getData();

    if (tab === "pentadbiran") {
      const adm = data.adminHierarchy2026 || {};
      const topCards = [adm.leader || adm.head, adm.deputy, adm.secretary].filter(Boolean);
      container.innerHTML = `
        <div class="brumas-card p-6 space-y-6">
          <div class="flex flex-col sm:flex-row items-center justify-between gap-3">
            <h4 class="font-heading font-extrabold text-lg text-skrg-dark uppercase">${escapeHtml(adm.title || "Carta Organisasi Pentadbiran 2027")}</h4>
            ${inlineEditButton("pentadbiran", "Sunting Pentadbiran")}
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            ${topCards.map((c) => `
              <div class="p-4 rounded-2xl bg-gradient-to-b from-brand-soft to-white border border-brand-border text-center flex flex-col items-center">
                ${photoTag(c.photo, c.name, "w-20 h-20 rounded-2xl object-cover object-top border-2 border-brand bg-white shadow-sm mb-2.5")}
                <span class="px-2.5 py-0.5 rounded-full bg-brand text-white text-[10px] font-extrabold uppercase">${escapeHtml(c.badge || c.role)}</span>
                <div class="font-heading font-extrabold text-xs text-skrg-dark mt-2 uppercase">${escapeHtml(c.name)}</div>
              </div>
            `).join("")}
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
            <div class="space-y-2.5">
              <h5 class="font-heading font-extrabold text-xs uppercase tracking-wider text-brand pb-1 border-b border-brand-border">Pentadbiran, Kewangan &amp; Perkhidmatan</h5>
              ${(adm.leftWing || []).map((w) => `
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  ${photoTag(w.photo, w.officer, "w-12 h-12 rounded-xl object-cover object-top bg-white border border-slate-200 shrink-0")}
                  <div class="min-w-0 flex-1">
                    <div class="text-[10px] font-extrabold text-brand uppercase">${escapeHtml(w.portfolio)}</div>
                    <div class="font-heading font-bold text-xs text-skrg-dark mt-0.5">${escapeHtml(w.officer)}</div>
                    ${(w.extraOfficers || []).length ? `
                      <div class="mt-2 pt-2 border-t border-slate-200/80 space-y-1.5">
                        ${w.extraOfficers.map((eo) => `
                          <div class="flex items-center gap-2">
                            ${photoTag(eo.photo, eo.name, "w-7 h-7 rounded-lg object-cover object-top bg-white border border-slate-200 shrink-0")}
                            <span class="text-[11px] font-semibold text-slate-700">${escapeHtml(eo.name)}</span>
                          </div>
                        `).join("")}
                      </div>
                    ` : ""}
                  </div>
                </div>
              `).join("")}
            </div>

            <div class="space-y-2.5">
              <h5 class="font-heading font-extrabold text-xs uppercase tracking-wider text-brand pb-1 border-b border-brand-border">Digital, ICT, Data &amp; Pembangunan</h5>
              ${(adm.rightWing || []).map((w) => `
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  ${photoTag(w.photo, w.officer, "w-12 h-12 rounded-xl object-cover object-top bg-white border border-slate-200 shrink-0")}
                  <div class="min-w-0 flex-1">
                    <div class="text-[10px] font-extrabold text-brand uppercase">${escapeHtml(w.portfolio)}</div>
                    <div class="font-heading font-bold text-xs text-skrg-dark mt-0.5">${escapeHtml(w.officer)}</div>
                    ${(w.extraOfficers || []).length ? `
                      <div class="mt-2 pt-2 border-t border-slate-200/80 space-y-1.5">
                        ${w.extraOfficers.map((eo) => `
                          <div class="flex items-center gap-2">
                            ${photoTag(eo.photo, eo.name, "w-7 h-7 rounded-lg object-cover object-top bg-white border border-slate-200 shrink-0")}
                            <span class="text-[11px] font-semibold text-slate-700">${escapeHtml(eo.name)}</span>
                          </div>
                        `).join("")}
                      </div>
                    ` : ""}
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      `;
    } else if (tab === "kurikulum") {
      renderUnitDetailInto(container, "kurikulum");
    } else {
      renderUnitDetailInto(container, "hem");
    }
  };

  function renderUnitDetailInto(targetEl, unitKey) {
    const oldEl = document.getElementById("unitDetailContainer");
    const tempId = "unitDetailContainer";
    if (oldEl) oldEl.id = "unitDetailContainer_bak";
    targetEl.id = tempId;
    renderUnitDetail(unitKey);
    targetEl.id = "cartaContentContainer";
    if (oldEl) oldEl.id = tempId;
  }

  window.switchSchoolCalendarMode = function (mode) {
    const iframe = document.getElementById("schoolGoogleCalendarFrame");
    if (!iframe) return;
    const m = mode === "AGENDA" || mode === "WEEK" ? mode : "MONTH";
    const dates = m === "AGENDA" ? "20270101%2F20271231" : "20270101%2F20270131";
    iframe.src = `https://calendar.google.com/calendar/embed?src=d022b1d796ec5f6c1cb600dc89b5bf1a8a0d48231a66f0db02556b6fb282c879%40group.calendar.google.com&ctz=Asia%2FKuala_Lumpur&mode=${m}&dates=${dates}&showTitle=0&showNav=1&showDate=1&showPrint=1&showTabs=1&showCalendars=0&wkst=2`;
    document.querySelectorAll(".cal-mode-btn").forEach((btn) => {
      const active = btn.getAttribute("data-calmode") === m;
      btn.className = active
        ? "cal-mode-btn px-3 py-1.5 rounded-lg text-[11px] font-extrabold bg-white text-skrg-dark cursor-pointer transition"
        : "cal-mode-btn px-3 py-1.5 rounded-lg text-[11px] font-bold bg-white/15 text-white hover:bg-white/25 cursor-pointer transition";
    });
  };

  function renderTakwimAnnouncements() {
    const el = document.getElementById("takwimAnnouncementsList");
    if (!el) return;
    const list = getData().announcements || [];
    const editBtn = inlineEditButton("takwim", "Sunting Takwim & Hebahan");
    el.innerHTML = (editBtn ? `<div class="flex justify-end pb-2">${editBtn}</div>` : "") + list.map((a) => `
      <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 border-l-4 border-l-brand">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <span class="px-2.5 py-0.5 rounded bg-brand-soft text-brand text-[10px] font-extrabold uppercase">${escapeHtml(a.category || "Hebahan")}</span>
          <span class="font-mono-code text-[11px] text-slate-400">${escapeHtml(a.date || "2027")}</span>
        </div>
        <h4 class="font-heading font-extrabold text-sm text-skrg-dark mt-2">${escapeHtml(a.title)}</h4>
        <p class="text-xs text-slate-600 mt-1 leading-relaxed">${escapeHtml(a.content)}</p>
      </div>
    `).join("");
  }

  // =========================================================================
  // 8B. REKOD PENCAPAIAN & ARKIB SIJIL 2026 (GOOGLE DRIVE RASMI SK RANGGU)
  // =========================================================================
  const DRIVE_ACHIEVEMENTS_2026 = [
    {
      title: "RS Athletics Championship / Open 08/2026",
      level: "Antarabangsa",
      category: "Murid",
      badge: "Antarabangsa • Olahraga",
      highlight: "Wakil Atlet SK Ranggu",
      date: "Ogos – Sept 2026",
      desc: "Penyertaan atlet murid SK Ranggu (Adni Dafinah binti Mursalin) pada kejohanan olahraga peringkat Antarabangsa.",
      url: "https://drive.google.com/drive/folders/12dD51tbDUtfJ3_YwWcScQX2lCkvmflKs",
      featured: true
    },
    {
      title: "Kolokium Kajian Tindakan Peringkat Kebangsaan 2026 (BPLTV, KPM)",
      level: "Kebangsaan",
      category: "Guru",
      badge: "Anugerah Perak (P029)",
      highlight: "Pingat Perak Kebangsaan",
      date: "12–13 Nov 2026",
      desc: "Anugerah Perak kepada Mohammad Fikrey bin Abdul Gapar melalui inovasi web multi-peranti HEM SMARTTRACK & SmartDisiplin.",
      url: "https://drive.google.com/drive/folders/1GEpmI_D1Z7SyGP1nZN6WfgIwJYmH0iNH",
      featured: true
    },
    {
      title: "Anugerah Guru Inovatif (AGI'26) Peringkat Daerah Tawau",
      level: "Daerah & Zon",
      category: "Guru",
      badge: "Pingat Emas 🥇",
      highlight: "Johan / Pingat Emas",
      date: "2026",
      desc: "Pengiktirafan Pingat Emas dalam Pertandingan Anugerah Guru Inovatif (AGI'26) Peringkat Daerah Tawau.",
      url: "https://drive.google.com/drive/folders/1UDHQ87Sih6gwNLzBFtO2Ymb60DS6m9Kx",
      featured: true
    },
    {
      title: "TASCAR 3.0 Reka Eksplorasi STEM Peringkat Kebangsaan 2026",
      level: "Kebangsaan",
      category: "Guru & Murid",
      badge: "Kebangsaan • STEM",
      highlight: "Pasukan Guru & Murid",
      date: "2026",
      desc: "Penyertaan dan pencapaian pasukan guru serta murid SK Ranggu Tawau dalam cabaran inovasi STEM peringkat kebangsaan.",
      url: "https://drive.google.com/drive/folders/124sLdnRZPa_h0gdT1OVBezXWKd0LUAMf",
      featured: true
    },
    {
      title: "Jambori Badan Beruniform & Pendidikan Luar Peringkat Negeri Sabah 2026",
      level: "Negeri",
      category: "Guru & Murid",
      badge: "Sijil Penghargaan KPM",
      highlight: "Zon Pantai Timur Sabah",
      date: "13–16 Mei 2026",
      desc: "Sijil Penghargaan KPM kepada SK Ranggu, guru pengiring serta kontinjen BSMM & Pengakap di SK Kukusan Tawau.",
      url: "https://drive.google.com/file/d/1NqkyzrzWLD6RwAVFafBIbNq0j0d72nKd/view",
      featured: true
    },
    {
      title: "Malindo Connect (Session 3 Series 1 & 2 / Chapter 2 Series 6)",
      level: "Antarabangsa",
      category: "Guru",
      badge: "Antarabangsa • Malaysia–Indonesia",
      highlight: "Kolaborasi Antarabangsa",
      date: "2026",
      desc: "Siri kolaborasi pendidikan digital dan perkongsian kepakaran pendidik Malaysia–Indonesia melibatkan warga SK Ranggu.",
      url: "https://drive.google.com/drive/folders/130YbQrXcpClyNo2jMUvbbKU79PXCWCy9",
      featured: true
    },
    {
      title: "Microsoft Elevate Educator Expert (MIE) 2026–2027 & Microsoft AI for ALL",
      level: "Antarabangsa",
      category: "Guru",
      badge: "Pengiktirafan Global AI & EdTech",
      highlight: "MIE Expert 2026–2027",
      date: "2026",
      desc: "Pengiktirafan pendidik inovatif global Microsoft Elevate Educator Expert (MIE), Prep Vol.24 serta program Bersama Malaysia Microsoft AI for ALL.",
      url: "https://drive.google.com/drive/folders/1umR_sa3vZaFg3j2SS6YAEU8cMyVQYHG5"
    },
    {
      title: "Masterclass Pembangunan Kompetensi Digital PPP 2026",
      level: "Kebangsaan",
      category: "Guru",
      badge: "Kompetensi Digital KPM",
      highlight: "Pendidik Digital",
      date: "2026",
      desc: "Pengiktirafan profesionalisme guru dalam program Masterclass Pembangunan Kompetensi Digital Pegawai Perkhidmatan Pendidikan.",
      url: "https://drive.google.com/drive/folders/1_b8QiaW01tFMyyVPs-u4T7gVuFm__UzW"
    },
    {
      title: "RS Athletics Open 05/2026 & RS Keningau Feb 2026",
      level: "Negeri",
      category: "Murid",
      badge: "Negeri • Olahraga",
      highlight: "Atlet Balapan & Padang",
      date: "Feb & Mei 2026",
      desc: "Penyertaan cemerlang atlet SK Ranggu (Adni, Audia, Suhaima serta 8 rekod RS Keningau) di kejohanan olahraga peringkat negeri.",
      url: "https://drive.google.com/drive/folders/1NxAz4pVl6uDwhshLoLukwmwjofGpnovb"
    },
    {
      title: "GEG Summit Sabah 2026 & Fasilitator GCE 2026",
      level: "Negeri",
      category: "Guru",
      badge: "Negeri • Google Educator",
      highlight: "Fasilitator GCE Sabah",
      date: "2026",
      desc: "Pelantikan Fasilitator Google Certified Educator (GCE) 2026 dan penyertaan aktif dalam GEG Summit Sabah 2026.",
      url: "https://drive.google.com/drive/folders/1m2-U4prqYxK8z2VaE4HWpyUqqe7gbso6"
    },
    {
      title: "Cha Ching Curriculum 2026 (Guru & Murid)",
      level: "Negeri",
      category: "Guru & Murid",
      badge: "Literasi Kewangan 2026",
      highlight: "Pendidikan Kewangan",
      date: "Nov 2026",
      desc: "Pelaksanaan dan pengiktirafan kurikulum literasi kewangan murid serta guru SK Ranggu melalui program Cha Ching 2026.",
      url: "https://drive.google.com/drive/folders/1l3rIdiZV5U7XblN8esOxOzJypRXMMVAy"
    },
    {
      title: "PEMANIS 2026 (Guru & Murid)",
      level: "Negeri",
      category: "Guru & Murid",
      badge: "Program Murid & Guru",
      highlight: "Sijil Rasmi 2026",
      date: "Julai 2026",
      desc: "Rekod sijil penyertaan dan pencapaian guru serta murid SK Ranggu bagi program PEMANIS 2026.",
      url: "https://drive.google.com/drive/folders/1syy4dxk8Eyzz6xkaBiwdlh00eAw2-2nQ"
    },
    {
      title: "Tawau First Techvolution: Tawau LED Pro 2026",
      level: "Daerah & Zon",
      category: "Guru",
      badge: "Daerah Tawau • Teknologi",
      highlight: "Techvolution Tawau",
      date: "2026",
      desc: "Penyertaan warga pendidik SK Ranggu dalam persidangan inovasi dan teknologi pendidikan peringkat Daerah Tawau.",
      url: "https://drive.google.com/drive/folders/1RJauqw7EGw3pf-TeKMYi8BRnsvtF-ThN"
    },
    {
      title: "Kursus Ketua Patrol & Enam Sekawan Pengakap 2026",
      level: "Daerah & Zon",
      category: "Murid",
      badge: "Tempat 1, 2 & 3 🏆",
      highlight: "17 Sijil Pencapaian",
      date: "Jun 2026",
      desc: "Kejayaan cemerlang Pengakap Kanak-Kanak SK Ranggu: Tempat 1 (Nurul Umairah), Tempat 2 (Muhammad Amsyar), Tempat 3 (Muhammad Aiman Naufal) & 14 peserta.",
      url: "https://drive.google.com/drive/folders/1ylEq3ouM7GlYSB594BGxlHQmg9aFYvh7"
    },
    {
      title: "Kejohanan Olahraga MSS Zon Balung ke-50 & Olahraga SKRG",
      level: "Daerah & Zon",
      category: "Guru & Murid",
      badge: "MSS Zon Balung ke-50",
      highlight: "Olahraga Guru & Murid",
      date: "2026",
      desc: "Rekod sijil pegawai kejohanan, jurulatih serta atlet olahraga murid SK Ranggu (Adni, Audia dll.) di MSS Zon Balung.",
      url: "https://drive.google.com/drive/folders/1FdhpWzSQeTYBxQ2sAMPgXSLDMgGlc7Z7"
    },
    {
      title: "Kejohanan Badminton MSSDT 2026",
      level: "Daerah & Zon",
      category: "Murid",
      badge: "MSSDT • 7 Rekod Sijil",
      highlight: "Wakil Daerah Tawau",
      date: "Jun 2026",
      desc: "Penyertaan dan pencapaian pemain badminton murid SK Ranggu di peringkat Majlis Sukan Sekolah Daerah Tawau.",
      url: "https://drive.google.com/drive/folders/1h5jJhCoGiY2jRN0XR-86VZ-zNL3qz2tO"
    },
    {
      title: "Kejohanan Bola Sepak & Bola Baling Murid 2026",
      level: "Daerah & Zon",
      category: "Murid",
      badge: "Sukan Berpasukan",
      highlight: "Bola Sepak & Bola Baling",
      date: "Sept – Okt 2026",
      desc: "Penyertaan pasukan bola sepak dan bola baling SK Ranggu dalam kejohanan sukan peringkat zon & daerah Tawau.",
      url: "https://drive.google.com/drive/folders/1gMhHXrUBtjiInXchdw8qXrjtlL19BRt7"
    },
    {
      title: "Sukan Golf, Karate & Taekwondo Murid 2026",
      level: "Daerah & Zon",
      category: "Murid",
      badge: "Bakat Sukan Khas",
      highlight: "Golf • Karate • Taekwondo",
      date: "Jun 2026",
      desc: "Pengiktirafan penyertaan dan pencapaian murid SK Ranggu dalam cabang sukan Golf, Karate dan Taekwondo.",
      url: "https://drive.google.com/drive/folders/1wJW8vgdnN4roFAI-s5qYh7wjXbiYbhO6"
    },
    {
      title: "Karnival Semarak Perpaduan Bahasa Inggeris 2026",
      level: "Daerah & Zon",
      category: "Murid",
      badge: "Ko-Akademik Bahasa",
      highlight: "Bahasa Inggeris",
      date: "Jun 2026",
      desc: "Penyertaan murid SK Ranggu dalam Karnival Semarak Perpaduan Bahasa Inggeris peringkat Daerah Tawau.",
      url: "https://drive.google.com/drive/folders/1ODdHw8Gc4NU1Kwp5VF83bWBmsKHlWGb_"
    },
    {
      title: "Pertandingan Teater & Genta Suara (Nyanyian) 2026",
      level: "Daerah & Zon",
      category: "Guru & Murid",
      badge: "Kesenian & Kebudayaan",
      highlight: "Teater & Nyanyian",
      date: "Jun 2026",
      desc: "Kreativiti dan bakat seni persembahan murid serta guru pembimbing dalam pertandingan Teater dan Genta Suara.",
      url: "https://drive.google.com/drive/folders/13YULmJvxTuSuN1EiCfAGQwooqdWyNwyp"
    },
    {
      title: "Perkhemahan KRS, BSMM Jambori & Reka Cipta Angpau Tunas Puteri",
      level: "Daerah & Zon",
      category: "Guru & Murid",
      badge: "Badan Beruniform",
      highlight: "KRS • BSMM • Tunas Puteri",
      date: "Jun – Jul 2026",
      desc: "Himpunan sijil perkhemahan KRS, Jambori BSMM serta pertandingan Reka Cipta Angpau Pandu Puteri Tunas 2026.",
      url: "https://drive.google.com/drive/folders/1zOgD4OjeYs3RrNoTt0Gd9bQB5Mzhr_kC"
    },
    {
      title: "Minggu Apresiasi Guru 2026",
      level: "Daerah & Zon",
      category: "Guru",
      badge: "Apresiasi Pendidik",
      highlight: "Pengiktirafan Guru",
      date: "2026",
      desc: "Rekod sijil penghargaan dan pengiktirafan warga guru SK Ranggu sempena Minggu Apresiasi Guru 2026.",
      url: "https://drive.google.com/drive/folders/1XwVWYdEzw2MZIsaPyfXF3mfqvmXz0ccj"
    }
  ];

  function levelStyle(level) {
    if (level === "Antarabangsa") return "bg-amber-100 text-amber-800 border-amber-200";
    if (level === "Kebangsaan") return "bg-brand-soft text-brand border-brand-border";
    if (level === "Negeri") return "bg-sky-50 text-sky-700 border-sky-200";
    return "bg-emerald-50 text-emerald-700 border-emerald-200";
  }

  function renderAchievementCard(item) {
    return `
      <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="achievement-card p-5 flex flex-col justify-between gap-3 group">
        <div class="space-y-2">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <span class="px-2.5 py-0.5 rounded-full border text-[10px] font-extrabold uppercase ${levelStyle(item.level)}">${escapeHtml(item.level)}</span>
            <span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-bold">${escapeHtml(item.category)}</span>
          </div>
          <div class="text-[11px] font-extrabold text-brand uppercase tracking-wide">${escapeHtml(item.badge)}</div>
          <h4 class="font-heading font-extrabold text-sm text-skrg-dark group-hover:text-brand transition leading-snug">${escapeHtml(item.title)}</h4>
          <p class="text-xs text-slate-600 leading-relaxed">${escapeHtml(item.desc)}</p>
        </div>
        <div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-[11px]">
          <span class="font-mono-code text-slate-400">${escapeHtml(item.date)}</span>
          <span class="font-extrabold text-brand inline-flex items-center gap-1">
            <span>Bukti Sijil Drive</span>
            <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
          </span>
        </div>
      </a>
    `;
  }

  function renderHomeAchievementsHighlight() {
    const grid = document.getElementById("homeAchievementsGrid");
    if (!grid) return;
    const featured = DRIVE_ACHIEVEMENTS_2026.filter((x) => x.featured).slice(0, 6);
    grid.innerHTML = featured.map(renderAchievementCard).join("");
  }

  window.setFameFilter = function (filter) {
    currentFameFilter = filter;
    document.querySelectorAll(".fame-filter-btn").forEach((btn) => {
      const active = btn.getAttribute("data-fame-filter") === filter;
      btn.className = active
        ? "fame-filter-btn px-3.5 py-2 rounded-xl text-xs font-extrabold bg-brand text-white transition cursor-pointer shadow-xs"
        : "fame-filter-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition cursor-pointer";
    });
    renderFameArchive();
  };

  function renderFameArchive() {
    const grid = document.getElementById("fameArchiveGrid");
    if (!grid) return;

    const counts = {
      Antarabangsa: DRIVE_ACHIEVEMENTS_2026.filter((x) => x.level === "Antarabangsa").length,
      Kebangsaan: DRIVE_ACHIEVEMENTS_2026.filter((x) => x.level === "Kebangsaan").length,
      Negeri: DRIVE_ACHIEVEMENTS_2026.filter((x) => x.level === "Negeri").length,
      "Daerah & Zon": DRIVE_ACHIEVEMENTS_2026.filter((x) => x.level === "Daerah & Zon").length
    };
    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = String(val); };
    setText("fameCountInt", counts.Antarabangsa);
    setText("fameCountNat", counts.Kebangsaan);
    setText("fameCountState", counts.Negeri);
    setText("fameCountDist", counts["Daerah & Zon"]);

    const list = DRIVE_ACHIEVEMENTS_2026.filter((item) => {
      if (currentFameFilter === "all") return true;
      if (currentFameFilter === "Guru" || currentFameFilter === "Murid") {
        return item.category.includes(currentFameFilter);
      }
      return item.level === currentFameFilter;
    });

    const lbl = document.getElementById("fameCountLabel");
    if (lbl) lbl.textContent = `Memaparkan ${list.length} daripada ${DRIVE_ACHIEVEMENTS_2026.length} rekod arkib 2026`;

    grid.innerHTML = list.map(renderAchievementCard).join("");
  }

  // =========================================================================
  // 9. CARIAN GLOBAL, LIGHTBOX & TOAST
  // =========================================================================
  window.openSearchModal = function () {
    const m = document.getElementById("searchModal");
    if (!m) return;
    m.classList.remove("hidden");
    m.classList.add("flex");
    const inp = document.getElementById("globalSearchInput");
    if (inp) {
      inp.value = "";
      inp.focus();
    }
    runGlobalSearch();
  };

  window.closeSearchModal = function () {
    const m = document.getElementById("searchModal");
    if (!m) return;
    m.classList.add("hidden");
    m.classList.remove("flex");
  };

  window.runGlobalSearch = function () {
    const q = (document.getElementById("globalSearchInput")?.value || "").trim().toLowerCase();
    const resEl = document.getElementById("globalSearchResults");
    if (!resEl) return;

    const results = [];
    const pages = [
      { label: "Laman Utama SK Ranggu", sub: "Statistik, Visi/Misi & Pautan Pantas", action: "navigateTo('utama'); closeSearchModal();" },
      { label: "Barisan Tenaga Pengajar (61 Pegawai Aktif)", sub: "Direktori Guru & AKP dengan Foto Rasmi", action: "navigateTo('guru'); closeSearchModal();" },
      { label: "Portal Unit (Pentadbiran, Kurikulum, HEM, Kokurikulum, Petang)", sub: "5 Unit Lengkap, Semua Sistem Rasmi & Data Sesi 2027", action: "navigateTo('unit'); closeSearchModal();" },
      { label: "Carta Organisasi 2027", sub: "Struktur Pentadbiran, Kurikulum & HEM", action: "navigateTo('carta'); closeSearchModal();" },
      { label: "Takwim Sekolah 2027 & Kalendar Google", sub: "Kalendar Google Rasmi 2027, Hebahan & Jadual Tahunan", action: "navigateTo('takwim'); closeSearchModal();" },
      { label: "Kalendar Google Rasmi SK Ranggu 2027 (Tahun Penuh)", sub: "Buka atau langgan terus ke Google Calendar telefon anda", action: "window.open('https://calendar.google.com/calendar/r/year/2027/1/1?cid=ZDAyMmIxZDc5NmVjNWY2YzFjYjYwMGRjODliNWJmMWE4YTBkNDgyMzFhNjZmMGRiMDI1NTZiNmZiMjgyYzg3OUBncm91cC5jYWxlbmRhci5nb29nbGUuY29t', '_blank', 'noopener'); closeSearchModal();" },
      { label: "SKPM Kualiti @ Sekolah & PIBG", sub: "Penjaminan Kualiti & Jaringan Komuniti", action: "navigateTo('skpm'); closeSearchModal();" },
      { label: "Wall of Fame & Arkib Sijil Pencapaian 2026", sub: "22 Rekod Antarabangsa, Kebangsaan, Negeri & Daerah (Google Drive)", action: "navigateTo('galeri-fame'); closeSearchModal();" },
      { label: "Sistem e-Sijil & QR SK Ranggu", sub: "Bantu guru buat sijil digital & kod QR program", action: "window.open('https://momon-ux.github.io/e-sijil-sekolah/', '_blank', 'noopener'); closeSearchModal();" },
      { label: "Auto-Dokumen & Penjana Slip PBD / UASA", sub: "Isi markah, TP, jana slip pentaksiran PDF & MOEIS SPPB (Kurikulum)", action: "window.open('https://momon-ux.github.io/sk-ranggu-auto-dokumen/', '_blank', 'noopener'); closeSearchModal();" },
      { label: "SKPM Standard 1 SK Ranggu", sub: "Penilaian kepimpinan PGB", action: "window.open('https://momon-ux.github.io/sk-ranggu-skpm-standard1/', '_blank', 'noopener'); closeSearchModal();" },
      { label: "Portal DELIMa SK Ranggu", sub: "Hab pembelajaran digital & takwim DELIMa 2027", action: "window.open('https://momon-ux.github.io/delima-sk-ranggu/', '_blank', 'noopener'); closeSearchModal();" },
      { label: "Portal HEMSTT SK Ranggu", sub: "Pangkalan data HEM digital sekolah", action: "window.open('https://momon-ux.github.io/HEMSTT/', '_blank', 'noopener'); closeSearchModal();" },
      { label: "SK Ranggu Sports Center & e-Direct KOKUM", sub: "Hab sukan, olahraga & PAJSK kokurikulum", action: "window.open('https://momon-ux.github.io/sk-ranggu-sports-center/', '_blank', 'noopener'); closeSearchModal();" }
    ];

    pages.forEach((p) => {
      if (!q || `${p.label} ${p.sub}`.toLowerCase().includes(q)) {
        results.push({ type: "Halaman", ...p });
      }
    });

    if (q.length >= 2) {
      DRIVE_ACHIEVEMENTS_2026.forEach((a) => {
        if (`${a.title} ${a.level} ${a.category} ${a.badge} ${a.desc}`.toLowerCase().includes(q)) {
          results.push({
            type: `Sijil 2026 • ${a.level}`,
            label: a.title,
            sub: `${a.badge} — ${a.category}`,
            action: `closeSearchModal(); window.open('${a.url}', '_blank', 'noopener');`
          });
        }
      });

      getActiveStaff().forEach((s) => {
        if (`${s.name} ${s.role} ${s.classAssigned || ""}`.toLowerCase().includes(q)) {
          results.push({
            type: "Guru / Staf",
            label: s.name,
            sub: s.role,
            action: `closeSearchModal(); navigateTo('guru'); openStaffDetailModal(${s.id});`
          });
        }
      });
    }

    if (!results.length) {
      resEl.innerHTML = `<div class="p-4 text-center text-slate-400">Tiada hasil ditemui untuk "${escapeHtml(q)}".</div>`;
      return;
    }

    resEl.innerHTML = results.slice(0, 12).map((r) => `
      <button type="button" onclick="${r.action}" class="w-full text-left p-2.5 rounded-xl hover:bg-brand-soft flex items-center justify-between gap-3 transition cursor-pointer">
        <div class="min-w-0">
          <div class="font-heading font-bold text-skrg-dark truncate">${escapeHtml(r.label)}</div>
          <div class="text-[11px] text-slate-500 truncate">${escapeHtml(r.sub)}</div>
        </div>
        <span class="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-bold text-brand shrink-0">${escapeHtml(r.type)}</span>
      </button>
    `).join("");
  };

  window.openLightbox = function (src, title) {
    const m = document.getElementById("lightboxModal");
    if (!m) return;
    document.getElementById("lightboxImg").src = src;
    document.getElementById("lightboxTitle").textContent = title || "Paparan Infografik";
    m.classList.remove("hidden");
    m.classList.add("flex");
  };

  window.closeLightbox = function () {
    const m = document.getElementById("lightboxModal");
    if (!m) return;
    m.classList.add("hidden");
    m.classList.remove("flex");
  };

  window.copyOfficialEmail = function () {
    const email = "xba3037@moe.edu.my";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(() => {
        showToast("Emel rasmi xba3037@moe.edu.my berjaya disalin!");
      }).catch(() => {
        showToast("Emel rasmi: xba3037@moe.edu.my");
      });
    } else {
      showToast("Emel rasmi: xba3037@moe.edu.my");
    }
  };

  function showToast(msg) {
    const el = document.getElementById("portalToast");
    const txt = document.getElementById("portalToastText");
    if (!el || !txt) return;
    txt.textContent = msg;
    el.classList.add("show");
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => el.classList.remove("show"), 3600);
  }

  // =========================================================================
  // 10. INISIALISASI
  // =========================================================================
  document.addEventListener("DOMContentLoaded", () => {
    const savedRole = sessionStorage.getItem(SESSION_ROLE_KEY);
    if (savedRole && ACCESS_ROLES[savedRole]) {
      activeRoleId = savedRole;
    }

    updateClockAndOfficeStatus();
    setInterval(updateClockAndOfficeStatus, 1000);
    initVisitorCounter();
    syncAccessUi();

    const initialHash = (window.location.hash || "#utama").replace("#", "");
    navigateTo(initialHash, true);

    const btt = document.getElementById("btn-back-to-top");
    window.addEventListener("scroll", () => {
      if (btt) btt.classList.toggle("visible", window.scrollY > 220);
    }, { passive: true });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeSearchModal();
        closeAccessCardModal();
        closeSuEditorModal();
        closeStaffDetailModal();
        closeLightbox();
        if (typeof window.skpmCloseEvidenceModal === "function") window.skpmCloseEvidenceModal();
      }
    });
  });

  window.addEventListener("hashchange", () => {
    const h = (window.location.hash || "#utama").replace("#", "");
    navigateTo(h, true);
  });
})();
