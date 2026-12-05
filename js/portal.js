/* ==========================================================================
   PORTAL RASMI SK RANGGU TAWAU (XBA3037) — INTERAKSI & DATA DINAMIK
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
      title: "WALL OF FAME",
      subtitle: "INOVASI DIGITAL & KECEMERLANGAN WARGA SK RANGGU",
      nav: "galeri",
      showClock: false
    }
  };

  const MALAY_DAYS = ["AHAD", "ISNIN", "SELASA", "RABU", "KHAMIS", "JUMAAT", "SABTU"];
  const MALAY_MONTHS = [
    "Januari", "Februari", "Mac", "April", "Mei", "Jun",
    "Julai", "Ogos", "September", "Oktober", "November", "Disember"
  ];

  let currentStaffFilter = "all";
  let currentCartaTab = "pentadbiran";
  let currentUnitTab = "kurikulum";
  let toastTimeout = null;
  let countersAnimated = false;

  function getData() {
    return window.SKR_DATA || window.SKR_DEFAULT_DATA || {};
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
    const list = (getData().staffList || []).filter((s) => {
      if (s.isActive === false) return false;
      const n = (s.name || "").toUpperCase();
      if (n.includes("AHAD BIN JAAFAR") || n.includes("JAIBY BIN JULIAN")) return false;
      return true;
    });
    return list;
  }

  function photoTag(src, alt, classes) {
    const safeSrc = escapeHtml(src || "assets/photos/default.jpg");
    const safeAlt = escapeHtml(alt || "Foto Pegawai");
    return `<img src="${safeSrc}" alt="${safeAlt}" class="${classes}" loading="lazy" onerror="this.onerror=null;this.src='assets/photos/default.jpg'">`;
  }

  // =========================================================================
  // 1. JAM MASA NYATA & STATUS PEJABAT (WAKTU MALAYSIA MYT)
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

    // Status Pejabat (Isnin-Jumaat, 07:00 - 17:00 MYT)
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
  // 2. ANIMASI KAUNTER STATISTIK & KAUNTER PELAWAT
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
  // 3. NAVIGASI HALAMAN (ROUTING HASH)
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

    if (window.location.hash !== `#${target}`) {
      history.replaceState(null, "", `#${target}`);
    }

    if (target === "utama") animateCounters();
    if (target === "guru") renderStaffDirectory();
    if (target === "carta") renderCartaTab(currentCartaTab);
    if (target === "unit") renderUnitDetail(currentUnitTab);
    if (target === "takwim") renderTakwimAnnouncements();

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

  // =========================================================================
  // 4. DIREKTORI BARISAN TENAGA PENGAJAR (DENGAN SEMUA FOTO RASMI)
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
        <button type="button" onclick="openStaffDetailModal(${s.id})" class="brumas-card p-4 text-center flex flex-col items-center group cursor-pointer border-t-4 border-t-brand">
          <div class="w-24 h-24 rounded-2xl overflow-hidden border-2 border-brand-border bg-slate-100 shadow-sm mb-3">
            ${photoTag(s.photo, s.name, "w-full h-full object-cover object-top group-hover:scale-105 transition duration-300")}
          </div>
          <span class="px-2 py-0.5 rounded bg-brand-soft text-brand text-[10px] font-extrabold uppercase tracking-wider">
            ${escapeHtml(s.grade || "Pentadbir")}
          </span>
          <h5 class="font-heading font-extrabold text-xs text-skrg-dark mt-2 leading-snug uppercase">${escapeHtml(s.name)}</h5>
          <p class="text-[11px] text-slate-500 mt-1 line-clamp-2">${escapeHtml(s.role)}</p>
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
    if (countEl) countEl.textContent = `Memaparkan ${filtered.length} daripada ${allStaff.length} pegawai aktif`;

    const grid = document.getElementById("staffDirectoryGrid");
    if (grid) {
      if (filtered.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-10 text-sm text-slate-400">Tiada rekod guru atau staf yang sepadan dengan carian anda.</div>`;
        return;
      }
      grid.innerHTML = filtered.map((s) => `
        <button type="button" onclick="openStaffDetailModal(${s.id})" class="brumas-card p-4 text-left flex items-center gap-3.5 group cursor-pointer">
          <div class="w-16 h-16 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shrink-0 shadow-xs">
            ${photoTag(s.photo, s.name, "w-full h-full object-cover object-top group-hover:scale-105 transition duration-300")}
          </div>
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="px-1.5 py-0.5 rounded bg-brand-soft text-brand text-[9px] font-extrabold uppercase">${escapeHtml(s.type || "PPP")}</span>
              ${s.classAssigned ? `<span class="px-1.5 py-0.5 rounded bg-skrg-dark text-white text-[9px] font-bold">Kelas ${escapeHtml(s.classAssigned)}</span>` : ""}
            </div>
            <h5 class="font-heading font-extrabold text-xs text-skrg-dark mt-1 leading-snug truncate uppercase">${escapeHtml(s.name)}</h5>
            <p class="text-[11px] text-slate-500 truncate mt-0.5">${escapeHtml(s.role)}</p>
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
  // 5. PORTAL UNIT (KURIKULUM, HEM, KOKURIKULUM, SIDANG PETANG)
  // =========================================================================
  window.openUnitSection = function (unitKey) {
    currentUnitTab = unitKey;
    navigateTo("unit", true);
    renderUnitDetail(unitKey);
    const el = document.getElementById("unitDetailContainer");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  function renderUnitDetail(unitKey) {
    const container = document.getElementById("unitDetailContainer");
    if (!container) return;
    const data = getData();

    if (unitKey === "kurikulum") {
      const curr = data.curriculumHierarchy2026 || {};
      const panitia = curr.panitia || [];
      const units = curr.unitKurikulum || [];
      container.innerHTML = `
        <div class="brumas-card p-6 space-y-6 border-t-4 border-t-brand">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-widest text-brand">Bahagian 1 • Akademik 2027</span>
              <h4 class="font-heading font-extrabold text-xl text-skrg-dark mt-0.5">${escapeHtml(curr.title || "Pengurusan Kurikulum 2027")}</h4>
            </div>
            <span class="px-3 py-1 rounded-full bg-brand-soft text-brand text-xs font-bold self-start">PK 1: RAHMATIAH BINTI MOHD JUDA</span>
          </div>

          <div>
            <h5 class="font-heading font-extrabold text-sm text-skrg-dark uppercase mb-3 flex items-center gap-2">
              <span class="w-1.5 h-5 rounded-full bg-brand"></span> 12 Ketua Panitia Mata Pelajaran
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
              <span class="w-1.5 h-5 rounded-full bg-brand"></span> Unit-Unit Kurikulum 2027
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
        </div>
      `;
    } else if (unitKey === "hem") {
      const hem = data.hemHierarchy2026 || {};
      const units = hem.units || [];
      const classes = (data.studentDemographics && data.studentDemographics.classList) || [];
      container.innerHTML = `
        <div class="brumas-card p-6 space-y-6 border-t-4 border-t-brand">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-widest text-brand">Bahagian 2 • HEM 2027</span>
              <h4 class="font-heading font-extrabold text-xl text-skrg-dark mt-0.5">${escapeHtml(hem.title || "Jawatankuasa Pengurusan HEM 2027")}</h4>
              <p class="text-xs text-slate-500 mt-0.5">Setiausaha HEM: <strong>${escapeHtml(hem.setiausaha || "NORLINA BINTI BAGWAS")}</strong></p>
            </div>
            <a href="https://fikreyxcode.github.io/sistemkehadiranskrg/" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-xl bg-brand hover:bg-brand-hover text-white text-xs font-extrabold inline-flex items-center gap-2 self-start">
              <i class="fa-solid fa-shield-halved"></i> Buka HEM SmartTrack
            </a>
          </div>

          <div>
            <h5 class="font-heading font-extrabold text-sm text-skrg-dark uppercase mb-3 flex items-center gap-2">
              <span class="w-1.5 h-5 rounded-full bg-brand"></span> 18 Portfolio Pengurusan HEM 2027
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
              <span class="w-1.5 h-5 rounded-full bg-brand"></span> Senarai 26 Guru Kelas Sesi 2027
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
      const houses = (data.sportsyncKOT26 && data.sportsyncKOT26.houses) || [];
      container.innerHTML = `
        <div class="brumas-card p-6 space-y-6 border-t-4 border-t-brand">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-widest text-brand">Bahagian 3 • Kokurikulum 2027</span>
              <h4 class="font-heading font-extrabold text-xl text-skrg-dark mt-0.5">4 Rumah Sukan &amp; SportSync KOT 27</h4>
              <p class="text-xs text-slate-500 mt-0.5">PK Kokurikulum: <strong>WARNAH BINTI SIRA</strong></p>
            </div>
            <a href="https://fikreyxcode.github.io/kejohanan-olahraga-skrg/index.html?tahun=2027" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-xl bg-brand hover:bg-brand-hover text-white text-xs font-extrabold inline-flex items-center gap-2 self-start">
              <i class="fa-solid fa-trophy"></i> Portal SportSync KOT 27
            </a>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${houses.map((h) => `
              <div class="p-5 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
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
      `;
    } else {
      const classes = ((data.studentDemographics && data.studentDemographics.classList) || []).filter((c) =>
        ["TAHUN SATU", "TAHUN DUA", "TAHUN TIGA"].includes(c.tahun)
      );
      const coords = (data.studentDemographics && data.studentDemographics.coordinators) || {};
      container.innerHTML = `
        <div class="brumas-card p-6 space-y-6 border-t-4 border-t-brand">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-widest text-brand">Bahagian 4 • Tahap 1</span>
              <h4 class="font-heading font-extrabold text-xl text-skrg-dark mt-0.5">Pengurusan Sidang Petang 2027</h4>
              <p class="text-xs text-slate-500 mt-0.5">PK Petang: <strong>EMRAN BIN HJ SELAMAT</strong></p>
            </div>
            <span class="px-3 py-1 rounded-full bg-brand-soft text-brand text-xs font-bold self-start">${classes.length} Kelas Tahap 1</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            ${["TAHUN SATU", "TAHUN DUA", "TAHUN TIGA"].map((th) => `
              <div class="p-4 rounded-xl bg-brand-soft border border-brand-border">
                <span class="text-[10px] font-extrabold uppercase text-brand">Penyelaras ${escapeHtml(th)}</span>
                <div class="font-heading font-extrabold text-xs text-skrg-dark mt-1">${escapeHtml(coords[th] || "-")}</div>
              </div>
            `).join("")}
          </div>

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
      `;
    }
  }

  // =========================================================================
  // 6. CARTA ORGANISASI 2027 (PENTADBIRAN / KURIKULUM / HEM)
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
      const topCards = [adm.head, adm.deputy, adm.secretary].filter(Boolean);
      container.innerHTML = `
        <div class="brumas-card p-6 space-y-6">
          <h4 class="font-heading font-extrabold text-lg text-skrg-dark text-center uppercase">${escapeHtml(adm.title || "Carta Organisasi Pentadbiran 2027")}</h4>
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

  function renderTakwimAnnouncements() {
    const el = document.getElementById("takwimAnnouncementsList");
    if (!el) return;
    const list = getData().announcements || [];
    el.innerHTML = list.map((a) => `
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
  // 7. CARIAN GLOBAL, MODAL SKRG APP, LIGHTBOX & TOAST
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
      { label: "Portal Unit (Kurikulum, HEM, Kokurikulum, Petang)", sub: "Panitia, 18 Portfolio HEM & 4 Rumah Sukan 2027", action: "navigateTo('unit'); closeSearchModal();" },
      { label: "Carta Organisasi 2027", sub: "Struktur Pentadbiran, Kurikulum & HEM", action: "navigateTo('carta'); closeSearchModal();" },
      { label: "Takwim Sekolah 2027", sub: "Hebahan & Persediaan Sesi Persekolahan", action: "navigateTo('takwim'); closeSearchModal();" },
      { label: "SKPM Kualiti @ Sekolah & PIBG", sub: "Penjaminan Kualiti & Jaringan Komuniti", action: "navigateTo('skpm'); closeSearchModal();" }
    ];

    pages.forEach((p) => {
      if (!q || `${p.label} ${p.sub}`.toLowerCase().includes(q)) {
        results.push({ type: "Halaman", ...p });
      }
    });

    if (q.length >= 2) {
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

  window.openAppPasswordModal = function () {
    const m = document.getElementById("appPasswordModal");
    if (!m) return;
    document.getElementById("appPasswordError")?.classList.add("hidden");
    const inp = document.getElementById("appPasswordInput");
    if (inp) {
      inp.value = "";
      inp.type = "password";
    }
    m.classList.remove("hidden");
    m.classList.add("flex");
    if (inp) inp.focus();
  };

  window.closeAppPasswordModal = function () {
    const m = document.getElementById("appPasswordModal");
    if (!m) return;
    m.classList.add("hidden");
    m.classList.remove("flex");
  };

  window.toggleAppPasswordVisibility = function () {
    const inp = document.getElementById("appPasswordInput");
    const icon = document.getElementById("appPassEyeIcon");
    if (!inp || !icon) return;
    const show = inp.type === "password";
    inp.type = show ? "text" : "password";
    icon.className = show ? "fa-regular fa-eye-slash" : "fa-regular fa-eye";
  };

  window.handleAppPasswordSubmit = function (e) {
    e.preventDefault();
    const val = (document.getElementById("appPasswordInput")?.value || "").trim();
    if (val === "Ts.FIKREY37" || val === "XBA3037" || val === "SKRG2027") {
      closeAppPasswordModal();
      showToast("Pengesahan berjaya! Membuka Pusat Kawalan SK Ranggu...");
      window.open("https://momon-ux.github.io/sk-ranggu-dashboard/kawalan.html", "_blank", "noopener");
    } else {
      document.getElementById("appPasswordError")?.classList.remove("hidden");
    }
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
    toastTimeout = setTimeout(() => el.classList.remove("show"), 3200);
  }

  // =========================================================================
  // 8. INISIALISASI
  // =========================================================================
  document.addEventListener("DOMContentLoaded", () => {
    updateClockAndOfficeStatus();
    setInterval(updateClockAndOfficeStatus, 1000);
    initVisitorCounter();

    const initialHash = (window.location.hash || "#utama").replace("#", "");
    navigateTo(initialHash, true);

    const btt = document.getElementById("btn-back-to-top");
    window.addEventListener("scroll", () => {
      if (btt) btt.classList.toggle("visible", window.scrollY > 220);
    }, { passive: true });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeSearchModal();
        closeAppPasswordModal();
        closeStaffDetailModal();
        closeLightbox();
      }
    });
  });

  window.addEventListener("hashchange", () => {
    const h = (window.location.hash || "#utama").replace("#", "");
    navigateTo(h, true);
  });
})();
