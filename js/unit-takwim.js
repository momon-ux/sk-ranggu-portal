/* ==========================================================================
   MODUL TAKWIM & JADUAL TAHUNAN 2027 INTERAKTIF BAGI 5 UNIT SK RANGGU
   Rujukan utama: takwim-kurikulum-2027.html (99 aktiviti rasmi Kurikulum 2027)
   berserta jadual perancangan 2027 bagi Pentadbiran, HEM, Kokurikulum & Petang.
   ========================================================================== */

(function () {
  "use strict";

  const MONTHS = [
    "Januari", "Februari", "Mac", "April", "Mei", "Jun",
    "Julai", "Ogos", "September", "Oktober", "November", "Disember"
  ];
  const MONTHS_SHORT = ["Jan", "Feb", "Mac", "Apr", "Mei", "Jun", "Jul", "Ogs", "Sep", "Okt", "Nov", "Dis"];

  // 99 Aktiviti Rasmi Kurikulum 2027 (diselaraskan 100% daripada takwim-kurikulum-2027.html)
  const KURIKULUM_ACTIVITIES = [
    { t: "Program Orientasi Prasekolah", g: "Unit", s: "2027-01-04", e: "2027-01-15", u: "Kurikulum Prasekolah", d: "4–15 Januari 2027 · Yusni binti Wahjudin" },
    { t: "Saringan diagnostik Tahun 4 dan 5 (Remedial Instruction)", g: "Panitia", s: "2027-01-18", e: "2027-01-22", u: "Bahasa Inggeris", d: "18–22 Januari 2027 · Ketua Panitia" },
    { t: "Pengemaskinian fail panitia · Bil. 1", g: "Panitia", s: "2027-01-25", e: "2027-01-29", u: "PAI, Bahasa Arab, Pendidikan Moral", d: "25–29 Januari 2027 · Ketua panitia" },
    { t: "Bengkel Palang Sifir", g: "Panitia", s: "2027-01-25", e: "2027-01-29", u: "Matematik", d: "25–29 Januari 2027 · En. Mohammad Fikrey bin Abdul Gapar" },
    { t: "Ujian saringan pemilihan murid Pemulihan Khas", g: "Unit", m: "Januari", u: "Pemulihan Khas", d: "Cadangan bulan Januari · Guru Pemulihan Khas" },
    { t: "Kemaskini penetapan guru dan mata pelajaran", g: "Unit", m: "Januari", u: "Pentaksiran Bilik Darjah", d: "Cadangan bulan Januari · tarikh belum khusus" },
    { t: "Pentaksiran PBD bermula", g: "Unit", m: "Januari", u: "Pentaksiran Bilik Darjah", d: "Cadangan bulan Januari · semua guru" },
    { t: "Tahbibul Lughah fil Fasli", g: "Panitia", m: "Januari–November", u: "Bahasa Arab", d: "Cadangan sepanjang Januari–November · semua guru Bahasa Arab" },
    { t: "Program Trans4", g: "Panitia", s: "2027-02-03", u: "Bahasa Melayu, Bahasa Inggeris", d: "3 Februari 2027 · Ketua panitia" },
    { t: "Program Trans4 Matematik", g: "Panitia", s: "2027-02-04", u: "Matematik", d: "4 Februari 2027 · Ketua panitia" },
    { t: "Program Kick Start", g: "Panitia", s: "2027-02-04", u: "Sains", d: "4 Februari 2027 · Ketua Panitia Sains" },
    { t: "Mesyuarat panitia · Bil. 1/2027", g: "Panitia", s: "2027-02-08", u: "PAI, Bahasa Arab, Pendidikan Moral", d: "8 Februari 2027 · Ketua panitia dan setiausaha" },
    { t: "Ihya Ramadan", g: "Panitia", s: "2027-02-08", e: "2027-03-05", u: "Pendidikan Islam, j-QAF", d: "8 Februari–5 Mac 2027 · tarikh dicadangkan" },
    { t: "Mesyuarat panitia PJK/PSV · Bil. 1/2027", g: "Panitia", s: "2027-02-16", u: "PJK, PSV", d: "16 Februari 2027 · KP dan setiausaha" },
    { t: "Pemantauan fail panitia · Bil. 1", g: "Panitia", s: "2027-02-22", e: "2027-02-26", u: "PAI, Bahasa Arab, Pendidikan Moral", d: "22–26 Februari 2027 · Guru Besar dan PKP" },
    { t: "Lesson Study (PLC)", g: "Panitia", s: "2027-02-24", u: "PJK, PSV", d: "24 Februari 2027 · PLC" },
    { t: "Bengkel asas log masuk dan penggunaan DELIMa", g: "Unit", m: "Februari", u: "DELIMa", d: "Cadangan bulan Februari · Unit DELIMa (Roni bin Bacho)" },
    { t: "Pertandingan Kad Raya Digital", g: "Unit", m: "Februari", u: "DELIMa", d: "Cadangan bulan Februari · Unit DELIMa" },
    { t: "Program Trans4 Tahun 4", g: "Panitia", m: "Februari", u: "Sejarah", d: "Cadangan bulan Februari · tarikh khusus belum dinyatakan" },
    { t: "Pengesanan awal dan pengisian data", g: "Unit", s: "2027-03-30", e: "2027-04-10", u: "Intervensi", d: "30 Mac–10 April 2027" },
    { t: "Video Critics (PLC)", g: "Panitia", s: "2027-03-30", u: "PJK, PSV", d: "30 Mac 2027 · PLC" },
    { t: "Program pemantapan bacaan al-Quran (intervensi)", g: "Panitia", m: "Mac–November", u: "j-QAF", d: "Cadangan Mac–November · tarikh khusus belum dinyatakan" },
    { t: "Ujian pelepasan 1", g: "Unit", m: "Mac", u: "Pemulihan Khas", d: "Cadangan bulan Mac · tarikh khusus belum dinyatakan" },
    { t: "Pengemaskinian fail panitia · Bil. 2", g: "Panitia", s: "2027-04-01", e: "2027-04-09", u: "PAI, Bahasa Arab, Pendidikan Moral", d: "1–9 April 2027 · Ketua panitia" },
    { t: "Tahsin fil Kitabah", g: "Panitia", s: "2027-04-05", e: "2027-04-09", u: "Bahasa Arab", d: "5–9 April 2027 · Guru Bahasa Arab Tahap 2" },
    { t: "Pelaksanaan Intervensi Fasa 1", g: "Unit", s: "2027-04-10", e: "2027-07-10", u: "Intervensi", d: "10 April–10 Julai 2027" },
    { t: "Bengkel pemeriksaan kertas Matriks", g: "Panitia", s: "2027-04-13", u: "Sains", d: "13 April 2027 · Cg. Rini Daud" },
    { t: "Gotong-royong kemas stor PJK/PSV", g: "Panitia", s: "2027-04-14", u: "PJK, PSV", d: "14 April 2027 · KP dan semua guru" },
    { t: "Teacher Sharing Session", g: "Panitia", s: "2027-04-15", u: "PJK, PSV", d: "15 April 2027 · PLC" },
    { t: "Chef Cilik (Pemakanan Sihat)", g: "Unit", s: "2027-04-21", u: "Kurikulum Prasekolah", d: "21 April 2027 · Mariana binti Kassim" },
    { t: "Bengkel penandaan kertas UPSA/UASA", g: "Panitia", s: "2027-04-24", u: "Bahasa Melayu, Bahasa Inggeris, Matematik", d: "24 April 2027 · Ketua panitia" },
    { t: "Minggu pembinaan PBL", g: "Panitia", s: "2027-04-26", e: "2027-04-30", u: "Matematik", d: "26–30 April 2027 · Ketua panitia" },
    { t: "Ujian BMI Fasa 1", g: "Unit", m: "April–Mei", u: "BMI", d: "Cadangan April–Mei · tarikh khusus belum dinyatakan" },
    { t: "Kunci masuk data BMI Fasa 1", g: "Unit", m: "April–Jun", u: "BMI", d: "Cadangan April–Jun · tarikh khusus belum dinyatakan" },
    { t: "Cha-Ching Curriculum", g: "Panitia", m: "April–Ogos", u: "Bahasa Inggeris", d: "Cadangan April–Ogos 2027 · Guru Bahasa Inggeris Tahun 5" },
    { t: "Mesyuarat panitia · Bil. 2/2027", g: "Panitia", s: "2027-05-03", u: "PAI, Bahasa Arab, Pendidikan Moral", d: "3 Mei 2027 · Ketua panitia dan setiausaha" },
    { t: "Bengkel pembinaan PBL", g: "Panitia", s: "2027-05-04", u: "Sains", d: "4 Mei 2027 · Cg. Asmadi" },
    { t: "Mesyuarat panitia PJK/PSV · Bil. 2/2027", g: "Panitia", s: "2027-05-13", u: "PJK, PSV", d: "13 Mei 2027 · KP dan setiausaha" },
    { t: "Ujian SEGAK 1", g: "Unit", m: "Mei", u: "SEGAK", d: "Cadangan bulan Mei · tarikh tertakluk ketetapan rasmi KPM" },
    { t: "Mengemaskini bilangan alatan muzik di bilik muzik", g: "Panitia", m: "Mei", u: "Muzik", d: "Cadangan bulan Mei · semua guru muzik" },
    { t: "Sambutan Awal Muharram / Maal Hijrah", g: "Panitia", s: "2027-06-11", u: "Pendidikan Islam", d: "11 Jun 2027 · tarikh cadangan dalam dokumen" },
    { t: "Kem Bestari Solat · Siri 1", g: "Panitia", s: "2027-06-12", u: "j-QAF", d: "12 Jun 2027 · tarikh cadangan" },
    { t: "Dialog Prestasi Bil. 1 (PLC)", g: "Panitia", s: "2027-06-15", u: "PJK, PSV", d: "15 Jun 2027 · PLC" },
    { t: "Cilik Lestari", g: "Unit", s: "2027-06-16", u: "Kurikulum Prasekolah", d: "16 Jun 2027 · Rahmatia binti Mohamad" },
    { t: "Minggu Kurikulum", g: "Panitia", s: "2027-06-21", e: "2027-06-25", u: "Pendidikan Islam, Bahasa Arab, Pendidikan Moral", d: "21–25 Jun 2027 · minggu panitia/kurikulum" },
    { t: "Minggu STEM (Matematik, Sains & RBT)", g: "Panitia", s: "2027-06-21", e: "2027-06-30", u: "Matematik, Sains, RBT", d: "21–30 Jun 2027 (Matematik); Sains 21–25 Jun" },
    { t: "KBS Siri 1", g: "Panitia", s: "2027-06-25", u: "Pendidikan Islam", d: "25 Jun 2027" },
    { t: "Pengisian dan verifikasi keputusan SEGAK 1", g: "Unit", m: "Jun", u: "SEGAK", d: "Cadangan bulan Jun · Guru PJ" },
    { t: "Pengisian PBD pertengahan tahun", g: "Unit", m: "Jun–Julai", u: "Pentaksiran Bilik Darjah", d: "Cadangan Jun–Julai · tarikh khusus belum dinyatakan" },
    { t: "Gotong-royong keceriaan bilik Muzik", g: "Panitia", m: "Jun", u: "Muzik", d: "Cadangan bulan Jun · semua guru Muzik" },
    { t: "Pelepasan Intervensi Fasa 1", g: "Unit", s: "2027-07-01", e: "2027-07-10", u: "Intervensi", d: "1–10 Julai 2027" },
    { t: "Program Pasca UASA", g: "Panitia", s: "2027-07-06", u: "Sains", d: "6 Julai 2027 · Cg. Asmadi" },
    { t: "Pelaksanaan Intervensi Fasa 2", g: "Unit", s: "2027-07-10", e: "2027-10-10", u: "Intervensi", d: "10 Julai–10 Oktober 2027" },
    { t: "Analisis prestasi dan intervensi kecergasan murid", g: "Unit", m: "Julai–Ogos", u: "SEGAK", d: "Cadangan Julai–Ogos · penyelaras SEGAK" },
    { t: "Minggu Panitia Sejarah", g: "Panitia", m: "Julai", u: "Sejarah", d: "Cadangan bulan Julai · tarikh khusus belum dinyatakan" },
    { t: "Mesyuarat panitia · Bil. 3/2027", g: "Panitia", s: "2027-08-10", u: "PAI, Bahasa Arab, Pendidikan Moral", d: "10 Ogos 2027 · Ketua panitia dan setiausaha" },
    { t: "Mesyuarat panitia PJK/PSV · Bil. 3/2027", g: "Panitia", s: "2027-08-11", u: "PJK, PSV", d: "11 Ogos 2027 · KP dan setiausaha" },
    { t: "Sambutan Maulidur Rasul", g: "Panitia", s: "2027-08-15", u: "Pendidikan Islam", d: "15 Ogos 2027 · tarikh cadangan" },
    { t: "Minggu PJK dan PSV (Bulan Kemerdekaan)", g: "Panitia", s: "2027-08-20", e: "2027-08-24", u: "PJK, PSV", d: "20–24 Ogos 2027" },
    { t: "Problem Solving Group (PLC)", g: "Panitia", s: "2027-08-24", u: "PJK, PSV", d: "24 Ogos 2027 · PLC" },
    { t: "Cilik Literasi", g: "Unit", s: "2027-08-25", u: "Kurikulum Prasekolah", d: "25 Ogos 2027 · Rahmatia binti Mohamad" },
    { t: "Pertandingan Inovasi RBT bertemakan Kemerdekaan", g: "Panitia", m: "Ogos", u: "RBT", d: "Cadangan bulan Ogos · tarikh khusus belum dinyatakan" },
    { t: "Pertandingan poster digital bertemakan Kemerdekaan", g: "Unit", m: "Ogos", u: "DELIMa", d: "Cadangan bulan Ogos · Unit DELIMa" },
    { t: "Program Bulan Kemerdekaan", g: "Panitia", m: "Ogos", u: "Sejarah, Pusat Sumber, Bahasa Inggeris", d: "Cadangan Ogos–September · tarikh khusus belum dinyatakan" },
    { t: "Pertandingan nyanyian lagu patriotik", g: "Panitia", m: "Ogos–September", u: "Muzik", d: "Cadangan Ogos–September · tarikh khusus belum dinyatakan" },
    { t: "Cilik Kreatif", g: "Unit", s: "2027-09-08", u: "Kurikulum Prasekolah", d: "8 September 2027 · Yusni binti Wahjudin" },
    { t: "Program Sinar Bahasa", g: "Panitia", s: "2027-09-09", u: "Bahasa Melayu", d: "9 September 2027 · Ketua panitia" },
    { t: "Tahsin / Munaqasyah Qoblal Imtihan", g: "Panitia", s: "2027-09-13", e: "2027-09-17", u: "Bahasa Arab", d: "13–17 September 2027 · Guru Bahasa Arab Tahap 2" },
    { t: "Learning Walk (PLC)", g: "Panitia", s: "2027-09-29", u: "PJK, PSV", d: "29 September 2027 · PLC" },
    { t: "Program K100 Unit Pemulihan Khas PPD Tawau", g: "Unit", m: "September", u: "Pemulihan Khas", d: "Cadangan bulan September · tarikh khusus belum dinyatakan" },
    { t: "Ujian BMI Fasa 2", g: "Unit", m: "September–Oktober", u: "BMI", d: "Cadangan September–Oktober · tarikh khusus belum dinyatakan" },
    { t: "Kunci masuk data BMI Fasa 2", g: "Unit", m: "September–November", u: "BMI", d: "Cadangan September–November · tarikh khusus belum dinyatakan" },
    { t: "Screening test Remedial Instruction (pasca ujian)", g: "Panitia", s: "2027-10-04", e: "2027-10-08", u: "Bahasa Inggeris", d: "4–8 Oktober 2027 · Ketua panitia" },
    { t: "Intervensi Fasa 2 · pelepasan", g: "Unit", s: "2027-10-05", e: "2027-10-16", u: "Intervensi", d: "Pelepasan 5–16 Oktober; Fasa 2 berterusan hingga 10 Oktober" },
    { t: "Mesyuarat panitia · Bil. 4/2027", g: "Panitia", s: "2027-10-13", u: "PAI, Bahasa Arab, Pendidikan Moral", d: "13 Oktober 2027 · Ketua panitia dan setiausaha" },
    { t: "Mesyuarat panitia PJK/PSV · Bil. 4/2027", g: "Panitia", s: "2027-10-13", u: "PJK, PSV", d: "13 Oktober 2027 · KP dan setiausaha" },
    { t: "Dialog Prestasi Bil. 2 (PLC)", g: "Panitia", s: "2027-10-14", u: "PJK, PSV", d: "14 Oktober 2027 · PLC" },
    { t: "Kem Bestari Solat · Siri 2", g: "Panitia", s: "2027-10-16", u: "j-QAF", d: "16 Oktober 2027 · tarikh cadangan" },
    { t: "Verifikasi data berperingkat", g: "Unit", s: "2027-10-17", e: "2027-10-30", u: "Intervensi", d: "17–30 Oktober 2027 · sekolah, PPD dan JPN" },
    { t: "Hari Usahawan Cilik", g: "Unit", s: "2027-10-21", u: "Kurikulum Prasekolah", d: "21 Oktober 2027 · Mariana binti Kassim" },
    { t: "KBS Siri 2", g: "Panitia", s: "2027-10-22", u: "Pendidikan Islam", d: "22 Oktober 2027" },
    { t: "Gotong-royong kemas stor PJK/PSV", g: "Panitia", s: "2027-10-27", u: "PJK, PSV", d: "27 Oktober 2027 · KP dan semua guru" },
    { t: "Pelaksanaan Ujian SEGAK 2", g: "Unit", m: "Oktober", u: "SEGAK", d: "Cadangan bulan Oktober · tarikh tertakluk ketetapan rasmi KPM" },
    { t: "Ujian pelepasan 2", g: "Unit", m: "Oktober", u: "Pemulihan Khas", d: "Cadangan bulan Oktober · tarikh khusus belum dinyatakan" },
    { t: "Pengemaskinian fail panitia · Bil. 3", g: "Panitia", s: "2027-11-01", e: "2027-11-05", u: "PAI, Bahasa Arab, Pendidikan Moral", d: "1–5 November 2027 · Ketua panitia" },
    { t: "Khatam al-Quran", g: "Panitia", s: "2027-11-19", u: "Pendidikan Islam", d: "19 November 2027 · tarikh cadangan" },
    { t: "Pengisian dan verifikasi keputusan SEGAK 2", g: "Unit", m: "November", u: "SEGAK", d: "Cadangan bulan November · Guru PJ" },
    { t: "Pengukuhan bacaan al-Quran, Iqra dan Jawi (pasca UASA)", g: "Panitia", m: "November", u: "j-QAF", d: "Cadangan bulan November · tarikh khusus belum dinyatakan" },
    { t: "Pemantauan fail panitia · Bil. 3", g: "Panitia", s: "2027-12-01", e: "2027-12-03", u: "PAI, Bahasa Arab, Pendidikan Moral", d: "1–3 Disember 2027 · Guru Besar dan PKP" },
    // Belum mempunyai tarikh khusus
    { t: "Ujian pertengahan sesi akademik (UPSA)", g: "Panitia", u: "Bahasa Arab, PJK, PSV", d: "Tarikh tertakluk ketetapan jadual peperiksaan sekolah" },
    { t: "Ujian akhir sesi akademik (UASA)", g: "Panitia", u: "Bahasa Arab, PJK, PSV", d: "Tarikh tertakluk ketetapan jadual peperiksaan KPM" },
    { t: "Pelancaran NILAM / Jom Baca 10 Minit / Pameran Buku", g: "Unit", u: "Pusat Sumber Sekolah", d: "Aktiviti tahunan PSS SK Ranggu" },
    { t: "Dialog prestasi / Hari Bertemu Pelanggan", g: "Unit", u: "Pentaksiran Bilik Darjah", d: "Diselaras bersama pengurusan kurikulum & ibu bapa" },
    { t: "Pameran buku baharu & Anugerah NILAM Fasa 1 & 2", g: "Unit", u: "Pusat Sumber Sekolah", d: "Diselaras oleh Guru Perpustakaan & Media (Rosminah binti Sapar)" }
  ];

  // Takwim Terancang bagi 4 Unit Lain (Pentadbiran, HEM, Kokurikulum, Sidang Petang)
  const UNIT_TAKWIM_CONFIG = {
    kurikulum: {
      title: "Takwim Kurikulum Tahunan 2027",
      subtitle: "Jadual lengkap perancangan aktiviti 12 Panitia & Unit Kurikulum SK Ranggu disusun mengikut bulan.",
      driveUrl: "https://drive.google.com/drive/folders/1dNRxGLuQYmhM_m5TlUN3lvBjNiS4MRsF",
      driveLabel: "Dokumen Rujukan Drive",
      standaloneUrl: "takwim-kurikulum-2027.html",
      standaloneLabel: "Buka Paparan Penuh Cetak",
      filters: ["Semua", "Panitia", "Unit"],
      activities: KURIKULUM_ACTIVITIES
    },
    pentadbiran: {
      title: "Takwim Pengurusan & Pentadbiran 2027",
      subtitle: "Mesyuarat pengurusan, verifikasi data EMIS/e-Operasi, SK@S, kewangan, HRMIS, LADAP/SPLKPM dan pengiktirafan warga.",
      driveUrl: "https://drive.google.com/drive/folders/1xhrqAA5dr98UODsd4j2eiO8oeDkwHYBP",
      driveLabel: "Arkib Sijil & Eviden Drive",
      filters: ["Semua", "Pentadbiran", "Data & Kualiti"],
      activities: [
        { t: "Mesyuarat Guru & Pengurusan Induk Bil. 1/2027", g: "Pentadbiran", m: "Januari", u: "Guru Besar & Barisan PK", d: "Penetapan hala tuju, agihan tugas & Buku Pengurusan 2027" },
        { t: "Pengesahan Data Perjawatan e-Operasi & HRMIS Awal Tahun", g: "Data & Kualiti", m: "Januari", u: "PK 1 & Pejabat Am (Hanisah)", d: "Semakan 54 PPP & 7 AKP aktif" },
        { t: "Pengisian & Semakan Awal SKPM Kualiti@Sekolah (SK@S)", g: "Data & Kualiti", m: "Februari", u: "Penyelaras SK@S (Noze binti Tukijan)", d: "Penetapan eviden Standard 1 hingga Standard 4" },
        { t: "Mesyuarat Kewangan & Audit Dalaman Bil. 1/2027", g: "Pentadbiran", m: "Mac", u: "Kewangan (Nuraida) & Audit (Siti Naurin)", d: "Semakan peruntukan PCG & tatacara kewangan sekolah" },
        { t: "Semakan Pencerapan PdP Fasa 1 & Bimbingan Middle Leaders", g: "Data & Kualiti", m: "April", u: "Guru Besar & Barisan Pentadbir", d: "Pencerapan Standard 4 & sesi coaching" },
        { t: "Sambutan Hari Guru & Minggu Apresiasi Guru 2027", g: "Pentadbiran", m: "Mei", u: "Kelab Staf SKRG & Pentadbiran", d: "Pengiktirafan jasa dan inovasi pendidik SK Ranggu" },
        { t: "Mesyuarat Guru & Pengurusan Bil. 2/2027 & Semakan PBPPP", g: "Pentadbiran", m: "Jun", u: "Guru Besar & Jawatankuasa PBPPP", d: "Penilaian keberhasilan pertengahan tahun" },
        { t: "Semakan Jam Kredit SPLKPM & LADAP Digital Guru", g: "Data & Kualiti", m: "Julai", u: "Penyelaras LDP (Evalorenna)", d: "Memastikan pematuhan hari latihan / mata kredit guru & AKP" },
        { t: "Mesyuarat Agung PIBG & Jaringan Strategik PIBKS", g: "Pentadbiran", m: "Ogos", u: "Pentadbiran & Penyelaras PIBKS (Mariana)", d: "Libat urus ibu bapa, komuniti Kg. Ranggu & swasta" },
        { t: "Pencerapan PdP Fasa 2 & Audit Kendiri SK@S Fasa Akhir", g: "Data & Kualiti", m: "September", u: "PGB, PK & Penyelaras SK@S", d: "Verifikasi skor dan kelengkapan fail eviden SK@S" },
        { t: "Pengesahan Akhir Enrolmen & Prasarana EMIS Online", g: "Data & Kualiti", m: "November", u: "Guru Besar & Pegawai Data (Mohd Alfaizal)", d: "Pengesahan data enrolmen, blok bangunan & bilik khas" },
        { t: "Majlis Apresiasi Kecemerlangan & Penutupan Sesi 2027", g: "Pentadbiran", m: "November", u: "Semua Warga SK Ranggu", d: "Dewan Al-Farabi • Sesi Pagi & Sesi Petang" },
        { t: "Mesyuarat Persediaan Sesi Persekolahan 2028 & Penyerahan Fail", g: "Pentadbiran", m: "Disember", u: "Guru Besar, PK & Setiausaha", d: "Penyelarasan takwim, kelas & agihan tugas tahun berikutnya" }
      ]
    },
    hem: {
      title: "Takwim Hal Ehwal Murid (HEM) 2027",
      subtitle: "Pengurusan 18 portfolio HEM, kehadiran e-JKM (HEM SmartTrack), SmartDisiplin, RMT, SPBT, 3K dan Bimbingan Kaunseling.",
      driveUrl: "https://fikreyxcode.github.io/sistemkehadiranskrg/",
      driveLabel: "Buka HEM SmartTrack",
      filters: ["Semua", "Sahsiah & Disiplin", "Kebajikan & 3K"],
      activities: [
        { t: "Pendaftaran Murid, Agihan 26 Kelas & Pelancaran Guru Penyayang", g: "Sahsiah & Disiplin", m: "Januari", u: "PK HEM, SU HEM & 26 Guru Kelas", d: "Penyelarasan data APDM / MOEIS & HEM SmartTrack" },
        { t: "Pengagihan Buku Teks (SPBT 100%) & Bermula RMT / Susu Sekolah", g: "Kebajikan & 3K", m: "Januari", u: "Unit SPBT & Unit RMT (184 Murid)", d: "Rekod penerimaan buku teks & pemantauan menu harian kantin" },
        { t: "Watikah Pelantikan Pengawas Sekolah, PSS & Ketua Kelas", g: "Sahsiah & Disiplin", m: "Februari", u: "Lembaga Disiplin & Pengawas (Noze)", d: "Pemerkasaan kepimpinan murid & ikrar disiplin" },
        { t: "Pemeriksaan Kesihatan, Pergigian & Kempen Bebas Denggi 3K", g: "Kebajikan & 3K", m: "Mac", u: "Unit Kesihatan & 3K", d: "Kerjasama Klinik Kesihatan Tawau & pemeriksaan kebersihan" },
        { t: "Latihan Kebakaran & Pengungsian Bangunan Siri 1", g: "Kebajikan & 3K", m: "April", u: "Unit Keselamatan Sekolah", d: "SOP keselamatan blok bilik darjah & laluan kecemasan" },
        { t: "Audit Perekodan Amalan Baik SSDM & HEM SmartDisiplin Fasa 1", g: "Sahsiah & Disiplin", m: "Mei", u: "Unit Disiplin & Guru Bertugas", d: "Analisis kehadiran bulanan sasaran 95%+ & sahsiah murid" },
        { t: "Program Motivasi, Anti-Buli & Pentaksiran Psikometrik (PPsi)", g: "Sahsiah & Disiplin", m: "Julai", u: "Unit Bimbingan & Kaunseling", d: "Bimbingan perkembangan emosi, kerjaya awal & sahsiah" },
        { t: "Sambutan Bulan Kebangsaan & Pertandingan Keceriaan Kelas 3K", g: "Kebajikan & 3K", m: "Ogos", u: "Unit 3K & Guru Kelas", d: "Penilaian kebersihan, keceriaan dan keselamatan 26 kelas" },
        { t: "Latihan Keselamatan Siri 2 & Semakan Bantuan KWAPM / BAP", g: "Kebajikan & 3K", m: "September", u: "Unit Kebajikan & Keselamatan", d: "Verifikasi penerima bantuan kebajikan murid" },
        { t: "Pemulangan & Semakan Stok Buku Teks SPBT 2027", g: "Kebajikan & 3K", m: "November", u: "Unit SPBT & Guru Kelas", d: "Rekod pemulangan dan persediaan agihan sesi 2028" },
        { t: "Anugerah Kehadiran Penuh, Sahsiah Terpuji & Apresiasi Pengawas", g: "Sahsiah & Disiplin", m: "November", u: "Jawatankuasa Induk HEM", d: "Pengiktirafan murid cemerlang sahsiah & kepimpinan" }
      ]
    },
    koko: {
      title: "Takwim Kokurikulum & Sukan 2027",
      subtitle: "Perjumpaan mingguan Badan Beruniform, Kelab/Persatuan, 1M1S, Kejohanan Olahraga Tahunan (SportSync KOT 27) & PAJSK.",
      driveUrl: "https://drive.google.com/drive/folders/1xhrqAA5dr98UODsd4j2eiO8oeDkwHYBP",
      driveLabel: "Arkib Sijil Sukan & Koku",
      filters: ["Semua", "Sukan & 1M1S", "Beruniform & Kelab"],
      activities: [
        { t: "Mesyuarat Agung & Pendaftaran Ahli KOKUM, 4 Rumah Sukan & 1M1S", g: "Beruniform & Kelab", m: "Januari", u: "PK Kokurikulum (Warnah) & SU Koku", d: "Pendaftaran e-Direct KOKUM & agihan 4 Rumah Sukan 2027" },
        { t: "Latihan Pusat Merentas Desa & Kejohanan Merentas Desa Sekolah", g: "Sukan & 1M1S", m: "Februari", u: "SU Sukan (Rosidian) & 4 Rumah Sukan", d: "Sukan Untuk Semua peringkat sekolah" },
        { t: "Kejohanan Sukan Zon Balung & MSSDT (Badminton, Bola Sepak, Bola Baling)", g: "Sukan & 1M1S", m: "April", u: "Jurulatih Pasukan Elit SK Ranggu", d: "Penyertaan wakil sekolah peringkat Zon & Daerah Tawau" },
        { t: "Jambori Badan Beruniform & Pendidikan Luar Peringkat Negeri", g: "Beruniform & Kelab", m: "Mei", u: "Pengakap, TKRS, BSMM, PPIM & Tunas Puteri", d: "Kontinjen SK Ranggu & latihan kemahiran perkhemahan" },
        { t: "Kursus Kepimpinan Ketua Patrol, Enam Sekawan & Perkhemahan KRS", g: "Beruniform & Kelab", m: "Jun", u: "Unit Badan Beruniform", d: "Pembangunan kepimpinan murid & kemahiran kawad/ikatan" },
        { t: "Saringan & Sukantara 4 Rumah Sukan (Merah, Indigo, Biru, Kuning)", g: "Sukan & 1M1S", m: "Julai", u: "SU Sukan & Ketua Rumah Sukan", d: "Kemas kini mata rumah secara langsung dalam SportSync KOT 27" },
        { t: "Kejohanan Olahraga Tahunan (KOT 27) SK Ranggu Tawau", g: "Sukan & 1M1S", m: "Ogos", u: "Jawatankuasa Induk KOT 27", d: "Acara balapan, padang, perbarisan & papan markah langsung" },
        { t: "Minggu Kokurikulum, Karnival STEM (TASCAR) & Kesenian", g: "Beruniform & Kelab", m: "September", u: "Kelab STEM, Komputer, Bahasa & Kebudayaan", d: "Pameran inovasi, teater, nyanyian dan pertandingan kelab" },
        { t: "Sambutan Hari Sukan Negara Peringkat SK Ranggu", g: "Sukan & 1M1S", m: "Oktober", u: "Unit Sukan 1M1S & Semua Warga", d: "Senamrobik perdana dan sukaneka warga sekolah" },
        { t: "Pengisian, Semakan & Pengesahan Akhir Skor PAJSK 2027", g: "Beruniform & Kelab", m: "November", u: "Penyelaras PAJSK & Guru Penasihat", d: "Pelaporan rasmi gred kokurikulum murid Tahap 2" }
      ]
    },
    petang: {
      title: "Takwim Pengurusan Sidang Petang (Tahap 1) 2027",
      subtitle: "Program Transisi Tahun 1, operasi 14 kelas Tahun 1–3, pemantapan asas 3M, keselamatan pagar petang & apresiasi Tahap 1.",
      driveUrl: "https://fikreyxcode.github.io/sistemkehadiranskrg/",
      driveLabel: "Kehadiran Petang SmartTrack",
      filters: ["Semua", "Akademik Tahap 1", "Operasi & Sahsiah"],
      activities: [
        { t: "Program Transisi & Guru Penyayang Tahun 1 (Fasa Penyesuaian)", g: "Akademik Tahap 1", m: "Januari", u: "PK Petang (Emran) & Penyelaras Transisi (Darmawati)", d: "Penyesuaian murid baharu Tahun 1 & taklimat ibu bapa" },
        { t: "Penyelarasan Jadual Waktu Petang & Kawalan Pintu Pagar Pertukaran Sesi", g: "Operasi & Sahsiah", m: "Januari", u: "Ainatun Nadhirah & Zamrie bin Omar Ali", d: "SOP keselamatan 12.30–1.00 ptg dan waktu bersurai 5.30 ptg" },
        { t: "Saringan Awal Literasi & Numerasi (3M) Tahap 1", g: "Akademik Tahap 1", m: "Februari", u: "Penyelaras Tahap 1 (Rasmawati) & Pemulihan", d: "Pengesanan awal murid memerlukan bimbingan membaca & mengira" },
        { t: "Pemantauan Kebersihan & Keceriaan 14 Bilik Darjah Tahap 1", g: "Operasi & Sahsiah", m: "Mac", u: "14 Guru Kelas Tahun 1–3", d: "Amalan kebersihan kelas dan penjimatan elektrik sebelum bersurai" },
        { t: "Kem Bestari Solat (KBS) Siri 1 Murid Islam Tahap 1", g: "Operasi & Sahsiah", m: "Jun", u: "Panitia Pendidikan Islam & Guru Petang", d: "Amali wuduk dan solat murid Tahun 1 hingga Tahun 3" },
        { t: "Pelaporan PBD Pertengahan Tahun & Hari Bertemu Pelanggan Petang", g: "Akademik Tahap 1", m: "Julai", u: "PK Petang & 14 Guru Kelas", d: "Perbincangan perkembangan 3M & sahsiah bersama ibu bapa" },
        { t: "Sambutan Bulan Kemerdekaan & Pertandingan Mewarna / Bercerita Tahap 1", g: "Operasi & Sahsiah", m: "Ogos", u: "Penyelaras Aliran Tahun 1, 2 & 3", d: "Pemupukan semangat patriotisme dan keyakinan murid" },
        { t: "Kem Bestari Solat (KBS) Siri 2 Tahap 1", g: "Operasi & Sahsiah", m: "Oktober", u: "Panitia Pendidikan Islam & j-QAF", d: "Pemantapan bacaan dan perlakuan solat sesi petang" },
        { t: "Majlis Apresiasi Kecemerlangan Sesi Petang (Tahap 1) 2027", g: "Operasi & Sahsiah", m: "November", u: "Jawatankuasa Sidang Petang", d: "Penyampaian sijil pengawas, anugerah murid & persembahan Tahap 1" }
      ]
    }
  };

  const GOOGLE_CAL_OPEN_URL = "https://calendar.google.com/calendar/r/year/2027/1/1?cid=ZDAyMmIxZDc5NmVjNWY2YzFjYjYwMGRjODliNWJmMWE4YTBkNDgyMzFhNjZmMGRiMDI1NTZiNmZiMjgyYzg3OUBncm91cC5jYWxlbmRhci5nb29nbGUuY29t";
  const GOOGLE_CAL_EMBED_URL = "https://calendar.google.com/calendar/embed?src=d022b1d796ec5f6c1cb600dc89b5bf1a8a0d48231a66f0db02556b6fb282c879%40group.calendar.google.com&ctz=Asia%2FKuala_Lumpur&mode=MONTH&dates=20270101%2F20270131&showTitle=0&showNav=1&showDate=1&showPrint=1&showTabs=1&showCalendars=0&wkst=2";

  let state = {
    unitKey: "pentadbiran",
    monthFilter: "ALL", // ALL | 0..11 | UNDATED
    catFilter: "Semua",
    search: "",
    showCalendarEmbed: false
  };

  function esc(v) {
    return String(v || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getMonthIndex(a) {
    if (a.s) {
      const m = parseInt(a.s.slice(5, 7), 10) - 1;
      return Number.isFinite(m) && m >= 0 && m < 12 ? m : -1;
    }
    const v = String(a.m || "").toLowerCase();
    return MONTHS.findIndex((name) => v.includes(name.toLowerCase()));
  }

  function formatDateRange(a) {
    if (a.s) {
      try {
        const s = new Date(a.s + "T12:00:00");
        const e = new Date((a.e || a.s) + "T12:00:00");
        const opt = { day: "numeric", month: "short" };
        if (+s === +e) return s.toLocaleDateString("ms-MY", opt);
        return `${s.toLocaleDateString("ms-MY", opt)} – ${e.toLocaleDateString("ms-MY", opt)}`;
      } catch (_) {
        return a.s;
      }
    }
    return a.m ? `Cadangan · ${a.m}` : "Belum ditetapkan";
  }

  function matchesFilter(a) {
    if (state.catFilter !== "Semua" && a.g !== state.catFilter) return false;
    const q = state.search.trim().toLowerCase();
    if (q) {
      const hay = `${a.t} ${a.u} ${a.d || ""} ${a.m || ""} ${a.g || ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  window.renderUnitTakwim = function (container, unitKey) {
    if (!container) return;
    const key = UNIT_TAKWIM_CONFIG[unitKey] ? unitKey : "kurikulum";
    if (state.unitKey !== key) {
      state.unitKey = key;
      state.monthFilter = "ALL";
      state.catFilter = "Semua";
      state.search = "";
    }
    const cfg = UNIT_TAKWIM_CONFIG[key];
    const allMatching = cfg.activities.filter(matchesFilter);

    // Count per month (after search & category filter)
    const monthCounts = new Array(12).fill(0);
    let undatedCount = 0;
    allMatching.forEach((a) => {
      const mi = getMonthIndex(a);
      if (mi >= 0) monthCounts[mi] += 1;
      else undatedCount += 1;
    });

    // Build table rows with clean rowspan per month (never shifts columns!)
    let tableRowsHtml = "";
    const monthsToShow = state.monthFilter === "ALL"
      ? MONTHS.map((_, i) => i)
      : state.monthFilter === "UNDATED"
        ? []
        : [Number(state.monthFilter)];

    monthsToShow.forEach((mi) => {
      const list = allMatching
        .filter((a) => getMonthIndex(a) === mi)
        .sort((a, b) => (a.s || "9999-99-99").localeCompare(b.s || "9999-99-99"));
      if (!list.length) return;
      list.forEach((a, idx) => {
        const cleanDetail = (a.d || "").replace(/^.*? · /, "");
        const showDetail = cleanDetail && cleanDetail !== a.d ? cleanDetail : (a.d || "");
        const badgeCls = a.g === "Panitia" || a.g === "Pentadbiran" || a.g === "Sahsiah & Disiplin" || a.g === "Sukan & 1M1S" || a.g === "Akademik Tahap 1"
          ? "bg-brand-soft text-brand border-brand-border"
          : "bg-slate-100 text-skrg-dark border-slate-200";
        tableRowsHtml += `
          <tr class="border-b border-slate-200/80 hover:bg-brand-soft/30 transition">
            ${idx === 0 ? `
              <td rowspan="${list.length}" class="align-top bg-slate-50/90 border-r border-slate-200 px-3.5 py-3 w-28 sm:w-32">
                <div class="font-heading font-extrabold text-xs uppercase tracking-wider text-skrg-dark">${esc(MONTHS[mi])}</div>
                <span class="inline-block mt-1 px-2 py-0.5 rounded-full bg-brand text-white text-[10px] font-bold">${list.length} aktiviti</span>
              </td>
            ` : ""}
            <td class="align-top px-3.5 py-3 text-xs font-bold text-brand whitespace-nowrap w-36">${esc(formatDateRange(a))}</td>
            <td class="align-top px-3.5 py-3">
              <div class="font-heading font-bold text-xs sm:text-[13px] text-skrg-dark leading-snug">${esc(a.t)}</div>
              ${showDetail ? `<div class="text-[11px] text-slate-500 mt-0.5 leading-snug">${esc(showDetail)}</div>` : ""}
            </td>
            <td class="align-top px-3.5 py-3 w-52">
              <div class="font-semibold text-xs text-slate-700 leading-snug">${esc(a.u)}</div>
              <span class="inline-block mt-1 px-2 py-0.5 rounded-md border text-[9px] font-extrabold uppercase ${badgeCls}">${esc(a.g)}</span>
            </td>
          </tr>
        `;
      });
    });

    const undatedList = allMatching.filter((a) => getMonthIndex(a) < 0);
    const showUndated = (state.monthFilter === "ALL" || state.monthFilter === "UNDATED") && undatedList.length > 0;

    container.innerHTML = `
      <div class="brumas-card overflow-hidden border-t-4 border-t-brand">
        <!-- Header Eksekutif (Inspirasi takwim-kurikulum-2027.html) -->
        <div class="p-5 sm:p-6 bg-gradient-to-r from-[#1D1E2C] via-[#2B2D42] to-[#780A00] text-white flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div class="space-y-1">
            <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-[10px] font-extrabold uppercase tracking-widest text-red-200">
              <i class="fa-regular fa-calendar-check"></i> Jadual Tahunan Rasmi • Sesi 2027
            </span>
            <h4 class="font-display font-extrabold text-xl sm:text-2xl tracking-wide uppercase">${esc(cfg.title)}</h4>
            <p class="text-xs text-slate-200 max-w-2xl leading-relaxed">${esc(cfg.subtitle)}</p>
          </div>
          <div class="flex items-center gap-2 flex-wrap shrink-0">
            <button type="button" onclick="window.unitTakwimToggleCalendar()" class="px-3.5 py-2 rounded-xl ${state.showCalendarEmbed ? "bg-amber-400 text-[#1D1E2C]" : "bg-white/15 hover:bg-white/25 text-white border border-white/25"} text-xs font-extrabold inline-flex items-center gap-1.5 shadow transition cursor-pointer">
              <i class="fa-regular fa-calendar-days"></i> ${state.showCalendarEmbed ? "Tutup Kalendar Google" : "Kalendar Google 2027"}
            </button>
            <a href="${GOOGLE_CAL_OPEN_URL}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-bold inline-flex items-center gap-1.5 transition" title="Tambah ke Google Calendar Tahun 2027">
              <i class="fa-regular fa-calendar-plus"></i> Langgan 2027
            </a>
            ${cfg.standaloneUrl ? `
              <a href="${esc(cfg.standaloneUrl)}" class="px-3.5 py-2 rounded-xl bg-white text-skrg-dark hover:bg-red-50 text-xs font-extrabold inline-flex items-center gap-1.5 shadow transition">
                <i class="fa-solid fa-print text-brand"></i> ${esc(cfg.standaloneLabel)}
              </a>
            ` : `
              <button type="button" onclick="window.print()" class="px-3.5 py-2 rounded-xl bg-white text-skrg-dark hover:bg-red-50 text-xs font-extrabold inline-flex items-center gap-1.5 shadow transition cursor-pointer">
                <i class="fa-solid fa-print text-brand"></i> Cetak Jadual
              </button>
            `}
            <a href="${esc(cfg.driveUrl)}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-xl bg-brand hover:bg-brand-light text-white border border-white/20 text-xs font-extrabold inline-flex items-center gap-1.5 shadow transition">
              <i class="fa-brands fa-google-drive"></i> ${esc(cfg.driveLabel)}
            </a>
          </div>
        </div>

        ${state.showCalendarEmbed ? `
          <div class="p-4 sm:p-5 bg-slate-100/90 border-b border-slate-200 space-y-2.5">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <span class="font-heading font-extrabold text-xs uppercase text-skrg-dark flex items-center gap-2">
                <i class="fa-brands fa-google text-brand"></i> Paparan Langsung Kalendar Google SK Ranggu 2027
              </span>
              <a href="${GOOGLE_CAL_OPEN_URL}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-extrabold text-brand hover:underline">Buka Skrin Penuh Tahun 2027 ↗</a>
            </div>
            <iframe src="${GOOGLE_CAL_EMBED_URL}" title="Kalendar Google SK Ranggu 2027" class="w-full h-[500px] sm:h-[580px] rounded-xl border border-slate-200 bg-white" loading="lazy" frameborder="0" scrolling="no"></iframe>
          </div>
        ` : ""}

        <div class="p-5 sm:p-6 space-y-5">
          <!-- Bar Carian & Penapis Kategori -->
          <div class="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded-xl p-3">
            <div class="relative flex-1">
              <i class="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
              <input type="text" value="${esc(state.search)}" oninput="window.unitTakwimSetSearch(this.value)" placeholder="Cari aktiviti, panitia, tarikh atau penyelaras..." class="w-full pl-9 pr-4 py-2 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-brand">
            </div>
            <div class="flex items-center gap-1.5 flex-wrap">
              ${cfg.filters.map((f) => `
                <button type="button" onclick="window.unitTakwimSetCat('${esc(f)}')" class="px-3 py-1.5 rounded-lg text-xs font-extrabold transition cursor-pointer ${state.catFilter === f ? "bg-skrg-dark text-white shadow-xs" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"}">${esc(f)}</button>
              `).join("")}
            </div>
          </div>

          <!-- Jalur Pil Lompat Bulan (Jan – Dis) dengan Kaunter Langsung -->
          <div class="space-y-2">
            <div class="flex items-center justify-between flex-wrap gap-2 text-[11px]">
              <span class="font-extrabold uppercase tracking-wider text-slate-500">Pilih Bulan (Sesi 2027)</span>
              <span class="font-bold text-brand">${allMatching.length} aktiviti dipaparkan</span>
            </div>
            <div class="flex items-center gap-1.5 flex-wrap">
              <button type="button" onclick="window.unitTakwimSetMonth('ALL')" class="px-3 py-1.5 rounded-full text-[11px] font-extrabold transition cursor-pointer ${state.monthFilter === "ALL" ? "bg-brand text-white shadow-xs" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}">
                Semua Bulan (${allMatching.length})
              </button>
              ${MONTHS_SHORT.map((ms, i) => {
                const cnt = monthCounts[i];
                const active = state.monthFilter === String(i);
                return `
                  <button type="button" onclick="window.unitTakwimSetMonth('${i}')" class="px-2.5 py-1.5 rounded-full text-[11px] font-bold transition cursor-pointer ${active ? "bg-skrg-dark text-white shadow-xs" : cnt > 0 ? "bg-white border border-slate-200 text-slate-700 hover:border-brand hover:text-brand" : "bg-slate-50 text-slate-400 border border-slate-100"}">
                    ${ms} <span class="font-mono-code text-[10px] opacity-80">${cnt}</span>
                  </button>
                `;
              }).join("")}
              ${undatedCount > 0 ? `
                <button type="button" onclick="window.unitTakwimSetMonth('UNDATED')" class="px-2.5 py-1.5 rounded-full text-[11px] font-bold transition cursor-pointer ${state.monthFilter === "UNDATED" ? "bg-amber-600 text-white" : "bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100"}">
                  Tanpa Tarikh (${undatedCount})
                </button>
              ` : ""}
            </div>
          </div>

          <!-- Jadual Tahunan Utama (Paparan Desktop & Tatal Lancar Telefon) -->
          ${state.monthFilter !== "UNDATED" ? `
            <div class="rounded-xl border border-slate-200 overflow-hidden bg-white shadow-xs">
              <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse min-w-[640px]">
                  <thead>
                    <tr class="bg-slate-100 border-b-2 border-brand/80 text-[10px] font-extrabold uppercase tracking-wider text-skrg-dark">
                      <th class="px-3.5 py-3 border-r border-slate-200">Bulan</th>
                      <th class="px-3.5 py-3">Tarikh / Tempoh</th>
                      <th class="px-3.5 py-3">Aktiviti / Program</th>
                      <th class="px-3.5 py-3">Panitia / Unit Bertanggungjawab</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${tableRowsHtml || `<tr><td colspan="4" class="px-4 py-8 text-center text-xs text-slate-400 italic">Tiada aktiviti sepadan bagi penapis yang dipilih.</td></tr>`}
                  </tbody>
                </table>
              </div>
            </div>
          ` : ""}

          <!-- Jadual Aktiviti Belum Mempunyai Tarikh Khusus -->
          ${showUndated ? `
            <div class="rounded-xl border border-amber-200 bg-amber-50/40 overflow-hidden">
              <div class="px-4 py-2.5 bg-amber-100/70 border-b border-amber-200 flex items-center justify-between gap-2">
                <span class="font-heading font-extrabold text-xs uppercase text-amber-900">
                  <i class="fa-regular fa-calendar-xmark mr-1.5"></i> Aktiviti Belum Mempunyai Tarikh Khusus (${undatedList.length})
                </span>
              </div>
              <div class="divide-y divide-amber-200/60">
                ${undatedList.map((a) => `
                  <div class="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white/80">
                    <div>
                      <div class="font-heading font-bold text-xs text-skrg-dark">${esc(a.t)}</div>
                      <div class="text-[11px] text-slate-500 mt-0.5">${esc(a.d || "")}</div>
                    </div>
                    <span class="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-[10px] font-bold text-skrg-dark shrink-0 self-start sm:self-center">${esc(a.u)}</span>
                  </div>
                `).join("")}
              </div>
            </div>
          ` : ""}

          <!-- Nota Rujukan Rasmi -->
          <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span><strong>Perhatian:</strong> Tarikh aktiviti ialah perancangan unit &amp; panitia 2027 dan tertakluk kepada penyelarasan rasmi sekolah serta ketetapan KPM.</span>
            <a href="${esc(cfg.driveUrl)}" target="_blank" rel="noopener noreferrer" class="font-extrabold text-brand hover:underline whitespace-nowrap">Semak Sumber Rasmi ↗</a>
          </div>
        </div>
      </div>
    `;
  };

  function rerender() {
    const el = document.getElementById("unitTakwimContainer");
    if (el) window.renderUnitTakwim(el, state.unitKey);
  }

  window.unitTakwimSetSearch = function (val) {
    state.search = val || "";
    rerender();
  };

  window.unitTakwimSetCat = function (cat) {
    state.catFilter = cat || "Semua";
    rerender();
  };

  window.unitTakwimSetMonth = function (m) {
    state.monthFilter = m || "ALL";
    rerender();
  };

  window.unitTakwimToggleCalendar = function () {
    state.showCalendarEmbed = !state.showCalendarEmbed;
    rerender();
  };
})();
