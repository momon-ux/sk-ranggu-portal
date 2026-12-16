/* ==========================================================================
   SISTEM SKPM KUALITI@SEKOLAH (SK@S) & PENJEJAK EVIDEN — SK RANGGU TAWAU
   Direka berasaskan instrumen rasmi SKPM Kualiti@Sekolah (JNJK, KPM) &
   templat Standard 1 Kepimpinan (Navy #0B1F3A + Emas #C9A84C).
   Terintegrasi penuh dengan RBAC Kad Akses SU per pengurusan.
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_EV_KEY = "skrg_skpm_eviden_v1";
  const STORAGE_SC_KEY = "skrg_skpm_scores_v1";

  const UNIT_TO_SCOPE = {
    pentadbiran: "pentadbiran",
    kurikulum: "kurikulum",
    hem: "hem",
    koko: "kokurikulum",
    petang: "petang"
  };

  const SKALA_PENSKORAN = [
    { n: 4, label: "Cemerlang", color: "#0b3d2e", desc: "Semua tindakan dilaksanakan menyeluruh, mengikut keperluan, jelas dan kolektif." },
    { n: 3, label: "Baik", color: "#1a4a2e", desc: "Dilaksanakan dengan mengambil kira perkara (i) dan (ii) atau perkara (i) dan (iii)." },
    { n: 2, label: "Memuaskan", color: "#2d5a3d", desc: "Dilaksanakan dengan mengambil kira perkara (i) sahaja secara tekal." },
    { n: 1, label: "Lemah", color: "#c47c00", desc: "Dilaksanakan dengan mengambil kira mana-mana satu perkara (ii) atau (iii) sahaja." },
    { n: 0, label: "Tidak Laksana", color: "#8b2020", desc: "Tidak mengambil kira mana-mana perkara atau tidak dilaksanakan." }
  ];

  // =========================================================================
  // DATA INSTRUMEN SK@S LENGKAP BAGI 5 UNIT PENGURUSAN SK RANGGU
  // =========================================================================
  const SKPM_INSTRUMENTS = {
    pentadbiran: {
      unitKey: "pentadbiran",
      scope: "pentadbiran",
      codeNum: "01",
      shortBadge: "SKPM KUALITI@SEKOLAH · STANDARD 1 (PENTADBIRAN)",
      titleMain: "Standard 1",
      titleGold: "Kepimpinan",
      subtitle: "Pengetua / Guru Besar (PGB) berperanan sebagai pemimpin berimpak tinggi yang berupaya menggembleng dan menggerakkan warga SK Ranggu secara bersepadu untuk memajukan sekolah serta meningkatkan kualiti PdP.",
      statementHtml: "<strong>Pengetua / Guru Besar (PGB)</strong> berperanan sebagai pemimpin berimpak tinggi yang berupaya menggembleng dan menggerakkan warga sekolah secara bersepadu untuk <strong>memajukan sekolah</strong> dan meningkatkan kualiti <strong>Pengajaran dan Pembelajaran (PdP)</strong>.",
      aspects: [
        {
          id: "a11",
          code: "Aspek 1.1",
          title: "PGB Sebagai Peneraju",
          icon: "🧭",
          items: [
            {
              code: "1.1.1",
              title: "PGB menetapkan hala tuju sekolah secara terancang",
              tindakanStandard: "Membuat analisis SWOT, menentukan sasaran, mendokumenkan dan menyebarluaskan hala tuju secara menyeluruh, jelas serta mengambil kira keperluan sekolah.",
              actions: [
                { id: "1_1_1_a", letter: "a", title: "Analisis SWOT & Persekitaran", desc: "Membuat analisis SWOT / analisis persekitaran secara menyeluruh berdasarkan data EMIS, PBD dan keperluan sekolah." },
                { id: "1_1_1_b", letter: "b", title: "Penetapan Sasaran / KPI", desc: "Menentukan sasaran tahunan (KPI akademik, HEM, kokurikulum & digital) secara jelas dan realistik." },
                { id: "1_1_1_c", letter: "c", title: "Pendokumentasian Hala Tuju", desc: "Mendokumenkan hala tuju, visi, misi dan ketetapan pengurusan SK Ranggu dalam Buku Pengurusan." },
                { id: "1_1_1_d", letter: "d", title: "Penyebaran Hala Tuju", desc: "Menyebarluaskan hala tuju sekolah kepada semua guru, AKP, murid dan PIBG melalui mesyuarat serta portal rasmi." }
              ]
            },
            {
              code: "1.1.2",
              title: "PGB mengetuai penyediaan Rancangan Pemajuan Sekolah (RPS)",
              tindakanStandard: "Menyediakan garis panduan/format perancangan strategik, merangka strategi pencapaian sasaran, memantau penyediaan dan menyiapkan dokumen RPS secara terancang.",
              actions: [
                { id: "1_1_2_a", letter: "a", title: "Garis Panduan / Format RPS", desc: "Menyediakan garis panduan dan format seragam Perancangan Strategik Organisasi (PSO) / RPS." },
                { id: "1_1_2_b", letter: "b", title: "Strategi Pencapaian Sasaran", desc: "Merangka pelan taktikal dan pelan operasi bagi mencapai sasaran strategik sekolah." },
                { id: "1_1_2_c", letter: "c", title: "Pemantauan Penyediaan RPS", desc: "Memantau penyediaan RPS bersama semua Penolong Kanan dan Ketua Panitia mengikut jadual." },
                { id: "1_1_2_d", letter: "d", title: "Kelengkapan Dokumen RPS", desc: "Menyiapkan dan mengesahkan dokumen RPS / PSO yang lengkap serta mudah dirujuk warga sekolah." }
              ]
            },
            {
              code: "1.1.3",
              title: "PGB mengetuai pemantauan pengoperasian sekolah secara terancang",
              tindakanStandard: "Melaksanakan pemantauan, menyediakan rumusan pemantauan dan mengambil tindakan susulan mengikut ketetapan serta secara menyeluruh.",
              actions: [
                { id: "1_1_3_a", letter: "a", title: "Pemantauan Menyeluruh", desc: "Melaksanakan pemantauan pengoperasian sekolah (kurikulum, HEM, kokurikulum, kewangan & fizikal) mengikut jadual." },
                { id: "1_1_3_b", letter: "b", title: "Rumusan Pemantauan", desc: "Menyediakan rumusan dapatan pemantauan secara sistematik dan berasaskan evidens." },
                { id: "1_1_3_c", letter: "c", title: "Tindakan Susulan", desc: "Mengambil tindakan susulan penambahbaikan bagi isu pengoperasian yang dikenal pasti." }
              ]
            },
            {
              code: "1.1.4",
              title: "PGB menerajui aktiviti instruksional dalam pelaksanaan PdP secara profesional",
              tindakanStandard: "Melaksanakan PdP, menyediakan RPH, menggunakan kaedah dan pendekatan PdP yang sesuai serta melaksanakan penilaian secara tekal.",
              actions: [
                { id: "1_1_4_a", letter: "a", title: "Pelaksanaan PdP PGB", desc: "Melaksanakan sesi PdP mengikut jadual waktu yang ditetapkan sebagai teladan instruksional." },
                { id: "1_1_4_b", letter: "b", title: "Penyediaan e-RPH", desc: "Menyediakan Rancangan Pengajaran Harian (e-RPH) yang lengkap dan menepati DSKP." },
                { id: "1_1_4_c", letter: "c", title: "Kaedah & Pendekatan PdP", desc: "Menggunakan pendekatan PAK-21, pentaksiran bilik darjah dan sumber digital yang berkesan." }
              ]
            },
            {
              code: "1.1.5",
              title: "PGB menerajui aktiviti instruksional dalam pencerapan PdP secara profesional",
              tindakanStandard: "Melaksanakan pencerapan PdP, memberi maklum balas dan bimbingan serta mengambil tindakan susulan mengikut ketetapan.",
              actions: [
                { id: "1_1_5_a", letter: "a", title: "Pelaksanaan Pencerapan", desc: "Melaksanakan pencerapan PdP guru menggunakan Instrumen Standard 4 SK@S secara berjadual." },
                { id: "1_1_5_b", letter: "b", title: "Maklum Balas & Bimbingan", desc: "Memberi maklum balas profesional dan sesi coaching pasca-pencerapan kepada guru." },
                { id: "1_1_5_c", letter: "c", title: "Tindakan Susulan Pencerapan", desc: "Mengambil tindakan susulan (PLC / LADAP) berdasarkan dapatan pencerapan guru." }
              ]
            },
            {
              code: "1.1.6",
              title: "PGB menerajui aktiviti instruksional dalam pemantauan kemajuan dan pencapaian murid",
              tindakanStandard: "Menganalisis pencapaian murid, membincangkan kemajuan murid dan melaksanakan program intervensi secara menyeluruh.",
              actions: [
                { id: "1_1_6_a", letter: "a", title: "Sistem Pemantauan Murid", desc: "Mewujudkan mekanisme pemantauan sistematik bagi pencapaian PBD, UASA, literasi dan numerasi murid." },
                { id: "1_1_6_b", letter: "b", title: "Analisis Data Pencapaian", desc: "Menganalisis data pencapaian murid mengikut aliran dan panitia dalam dialog prestasi." },
                { id: "1_1_6_c", letter: "c", title: "Tindakan Penambahbaikan", desc: "Melaksanakan program intervensi dan pengukuhan berdasarkan data kemajuan murid." }
              ]
            },
            {
              code: "1.1.7",
              title: "PGB menangani masalah pengoperasian sekolah secara profesional",
              tindakanStandard: "Mengenal pasti punca masalah, mengambil tindakan terhadap masalah pengoperasian, menyelesaikan masalah dan mengambil langkah kawalan secara telus.",
              actions: [
                { id: "1_1_7_a", letter: "a", title: "Pengenalpastian & Analisis Masalah", desc: "Mengenal pasti punca masalah pengoperasian sekolah secara telus dan objektif." },
                { id: "1_1_7_b", letter: "b", title: "Strategi Penyelesaian", desc: "Mengambil tindakan penyelesaian yang sistematik, mematuhi prosedur KPM dan berhemah." },
                { id: "1_1_7_c", letter: "c", title: "Pemantauan Keberkesanan", desc: "Mengambil langkah kawalan dan memantau keberkesanan penyelesaian agar masalah tidak berulang." }
              ]
            }
          ]
        },
        {
          id: "a12",
          code: "Aspek 1.2",
          title: "PGB Sebagai Pembimbing",
          icon: "🤝",
          items: [
            {
              code: "1.2.1",
              title: "PGB memberi bimbingan kepada guru dan AKP secara profesional dan terancang",
              tindakanStandard: "Memberi taklimat, bengkel, kursus dalaman dan maklum balas bagi meningkatkan kompetensi guru serta AKP.",
              actions: [
                { id: "1_2_1_a", letter: "a", title: "Perancangan Program Bimbingan", desc: "Merancang program pembangunan kompetensi (LADAP / PLC / SPLKPM) mengikut keperluan guru dan AKP." },
                { id: "1_2_1_b", letter: "b", title: "Pelaksanaan Sesi Bimbingan", desc: "Melaksanakan sesi bimbingan, pementoran dan perkongsian profesional secara berterusan." },
                { id: "1_2_1_c", letter: "c", title: "Penilaian Keberkesanan", desc: "Menilai impak bimbingan terhadap peningkatan prestasi tugas guru dan AKP." }
              ]
            },
            {
              code: "1.2.2",
              title: "PGB memberi bimbingan kepada barisan pemimpin yang diturunkan kuasa",
              tindakanStandard: "Memberi panduan, maklum balas dan pendedahan berkaitan bidang tugas kepada Penolong Kanan dan Ketua Panitia secara jelas.",
              actions: [
                { id: "1_2_2_a", letter: "a", title: "Bimbingan Penolong Kanan & Middle Leaders", desc: "Membimbing barisan PK dan Ketua Panitia (Middle Leaders) dalam kepimpinan pengurusan dan instruksional." },
                { id: "1_2_2_b", letter: "b", title: "Penurunan Kuasa Kepimpinan", desc: "Melaksanakan penurunan kuasa secara jelas dengan pemantauan dan maklum balas profesional." }
              ]
            },
            {
              code: "1.2.3",
              title: "PGB mendorong warga sekolah dengan menjadi suri teladan",
              tindakanStandard: "Melaksanakan tugas berkualiti, mempamerkan penampilan diri berwibawa, bertindak sebagai pakar rujuk dan berkomunikasi berkesan.",
              actions: [
                { id: "1_2_3_a", letter: "a", title: "Nilai Murni & Etika Kerja", desc: "Mempamerkan integriti, disiplin masa, penampilan berwibawa dan etika kerja cemerlang." },
                { id: "1_2_3_b", letter: "b", title: "Amalan Profesionalisme", desc: "Bertindak sebagai pakar rujuk, pengamal pembelajaran sepanjang hayat dan komunikator berkesan." }
              ]
            }
          ]
        },
        {
          id: "a13",
          code: "Aspek 1.3",
          title: "PGB Sebagai Pendorong",
          icon: "⚡",
          items: [
            {
              code: "1.3.1",
              title: "PGB menggalakkan warga sekolah memberi input berkaitan pemajuan sekolah",
              tindakanStandard: "Menyediakan saluran komunikasi terbuka, mendengar pandangan pelbagai pihak dan menerima serta mengambil tindakan terhadap pandangan yang sesuai.",
              actions: [
                { id: "1_3_1_a", letter: "a", title: "Mekanisme Pengumpulan Input", desc: "Menyediakan saluran terbuka (mesyuarat, peti cadangan digital, Telerasmi SKRG & sesi libat urus PIBG)." },
                { id: "1_3_1_b", letter: "b", title: "Penghargaan & Tindakan Input", desc: "Menghargai pandangan warga sekolah serta menterjemahkan cadangan bernas kepada tindakan pemajuan." }
              ]
            },
            {
              code: "1.3.2",
              title: "PGB menggerakkan warga sekolah dalam melaksanakan tanggungjawab secara terancang",
              tindakanStandard: "Memberi maklum balas positif, memberi penghargaan/pengiktirafan, menyediakan keperluan kemudahan dan melibatkan diri dalam aktiviti sekolah.",
              actions: [
                { id: "1_3_2_a", letter: "a", title: "Strategi Motivasi Warga", desc: "Memberi sokongan moral, maklum balas membina dan dorongan berterusan kepada guru serta AKP." },
                { id: "1_3_2_b", letter: "b", title: "Pengiktirafan & Penghargaan", desc: "Meraikan kecemerlangan melalui Majlis Apresiasi, sijil penghargaan dan pengiktirafan inovasi guru." },
                { id: "1_3_2_c", letter: "c", title: "Penanganan Isu Motivasi & Kebajikan", desc: "Menyediakan kemudahan kerja kondusif serta menyantuni keperluan dan kebajikan warga sekolah." }
              ]
            }
          ]
        }
      ]
    },

    kurikulum: {
      unitKey: "kurikulum",
      scope: "kurikulum",
      codeNum: "3.1",
      shortBadge: "SKPM KUALITI@SEKOLAH · STANDARD 3.1 (KURIKULUM)",
      titleMain: "Standard 3.1",
      titleGold: "Pengurusan Kurikulum",
      subtitle: "Bidang kurikulum SK Ranggu diurus secara cekap dan berkesan meliputi 12 Panitia Mata Pelajaran, masa instruksional, pentaksiran murid (PBD) dan transformasi digital DELIMa.",
      statementHtml: "<strong>Bidang Kurikulum</strong> diurus secara cekap dan berkesan untuk melahirkan murid yang seimbang dari segi intelek, rohani, emosi dan jasmani berteraskan <strong>DSKP KPM</strong> serta pembelajaran digital <strong>DELIMa</strong>.",
      aspects: [
        {
          id: "a311",
          code: "Aspek 3.1.1 – 3.1.2",
          title: "Ketetapan & Pengurusan Panitia",
          icon: "📚",
          items: [
            {
              code: "3.1.1",
              title: "Pelaksanaan kurikulum diurus secara sistematik dan terancang",
              tindakanStandard: "Membuat, mendokumenkan, menyebarluaskan dan menyemak semula ketetapan pelaksanaan kurikulum secara jelas.",
              actions: [
                { id: "3_1_1_a", letter: "a", title: "Dokumen Ketetapan Kurikulum", desc: "Menyediakan ketetapan kurikulum, Carta Organisasi Kurikulum 2027 dan Takwim Kurikulum bulanan." },
                { id: "3_1_1_b", letter: "b", title: "Penyebaran & Semakan Ketetapan", desc: "Menyebarluaskan ketetapan melalui mesyuarat induk serta membuat semakan berkala." }
              ]
            },
            {
              code: "3.1.2.1",
              title: "Pelaksanaan mata pelajaran (12 Panitia) diurus secara profesional",
              tindakanStandard: "Memperoleh dokumen kurikulum terkini, menyelaras penyediaan RPT/RPH, pentaksiran dan analisis data peperiksaan/PBD.",
              actions: [
                { id: "3_1_2_a", letter: "a", title: "Fail Induk & DSKP 12 Panitia", desc: "Melengkapkan dokumen DSKP, RPT dan penyelarasan e-RPH bagi semua 12 panitia mata pelajaran." },
                { id: "3_1_2_b", letter: "b", title: "Program Peningkatan Kualiti Guru (PLC)", desc: "Melaksanakan PLC, bengkel Middle Leaders panitia dan latihan kompetensi guru." },
                { id: "3_1_2_c", letter: "c", title: "Program Peningkatan Pencapaian Murid", desc: "Merancang intervensi, inovasi PdPc (Detektif Matematik, Math Quest PdPR) dan pemulihan khas." },
                { id: "3_1_2_d", letter: "d", title: "Pengurusan Geran Per Kapita (PCG)", desc: "Merancang dan membelanjakan bantuan PCG panitia secara optimum serta direkod mengikut tatacara kewangan." }
              ]
            }
          ]
        },
        {
          id: "a313",
          code: "Aspek 3.1.3 – 3.1.4",
          title: "Masa Instruksional & Penilaian",
          icon: "⏱️",
          items: [
            {
              code: "3.1.3",
              title: "Masa pelaksanaan PdP diurus secara sistematik dan terancang",
              tindakanStandard: "Menyediakan jadual waktu induk/kelas/persendirian, melaksana PdP seperti dijadualkan dan mengurus jadual guru ganti (Relief).",
              actions: [
                { id: "3_1_3_a", letter: "a", title: "Jadual Waktu Pagi & Petang", desc: "Menyediakan jadual waktu induk, kelas dan persendirian mengikut peruntukan masa KPM." },
                { id: "3_1_3_b", letter: "b", title: "Sistem Guru Ganti (Relief)", desc: "Menyelaras agihan guru ganti harian melalui Sistem Relief SK Ranggu agar MMI sentiasa terpelihara." }
              ]
            },
            {
              code: "3.1.4",
              title: "Peperiksaan dan pentaksiran murid (PBD) diurus secara sistematik",
              tindakanStandard: "Merancang, menyelaras dan melaksanakan peperiksaan/PBD serta menganalisis data bagi tindakan intervensi murid.",
              actions: [
                { id: "3_1_4_a", letter: "a", title: "Penyelarasan PBD & UASA", desc: "Menyelaras jadual pentaksiran, moderasi skor PBD dan pelaporan tahap penguasaan murid." },
                { id: "3_1_4_b", letter: "b", title: "Analisis & Dialog Prestasi", desc: "Menganalisis data pencapaian akademik untuk tindakan intervensi dan pelaporan kepada ibu bapa." }
              ]
            }
          ]
        }
      ]
    },

    hem: {
      unitKey: "hem",
      scope: "hem",
      codeNum: "3.3",
      shortBadge: "SKPM KUALITI@SEKOLAH · STANDARD 3.3 (HAL EHWAL MURID)",
      titleMain: "Standard 3.3",
      titleGold: "Pengurusan HEM",
      subtitle: "Pengurusan Hal Ehwal Murid (18 Portfolio HEM & 26 Guru Kelas) diurus secara cekap berteraskan inovasi HEM SmartTrack, SmartDisiplin, RMT, SPBT, keselamatan dan kaunseling.",
      statementHtml: "<strong>Bidang Hal Ehwal Murid (HEM)</strong> diurus secara sistematik dan berkesan untuk membentuk <strong>sahsiah terpuji</strong>, memastikan <strong>keselamatan, kesihatan dan kebajikan</strong> 891 murid SK Ranggu sentiasa terpelihara.",
      aspects: [
        {
          id: "a331",
          code: "Aspek 3.3.1 – 3.3.3",
          title: "Ketetapan, Disiplin & Keselamatan",
          icon: "🛡️",
          items: [
            {
              code: "3.3.1",
              title: "Pelaksanaan Hal Ehwal Murid diurus secara sistematik dan terancang",
              tindakanStandard: "Membuat, mendokumenkan, menyebarluaskan dan menyemak semula ketetapan HEM merangkumi 18 portfolio.",
              actions: [
                { id: "3_3_1_a", letter: "a", title: "Ketetapan & Jawatankuasa HEM 2027", desc: "Mendokumenkan senarai 18 portfolio HEM dan 26 Guru Kelas serta menyebarluaskannya kepada semua warga." },
                { id: "3_3_1_b", letter: "b", title: "Pengurusan Data Enrolmen APDM / EMIS", desc: "Mengemas kini rekod enrolmen 891 murid (Perdana & Prasekolah) dan kehadiran harian secara tekal." }
              ]
            },
            {
              code: "3.3.2",
              title: "Disiplin murid diurus secara profesional dan terancang",
              tindakanStandard: "Menyebarluaskan peraturan sekolah, menguatkuasakan peraturan, menganalisis data disiplin (SSDM/SmartDisiplin) dan melaksanakan pendidikan disiplin.",
              actions: [
                { id: "3_3_2_a", letter: "a", title: "Rekod SSDM & HEM SmartDisiplin", desc: "Merekod amalan baik, pemantauan sahsiah dan kes disiplin secara serentak melalui HEM SmartTrack & SSDM." },
                { id: "3_3_2_b", letter: "b", title: "Pemerkasaan Lembaga Pengawas", desc: "Melantik, melatih dan memantau tugasan pengawas sekolah sebagai suri teladan disiplin." }
              ]
            },
            {
              code: "3.3.3",
              title: "Keselamatan murid diurus secara sistematik dan terancang",
              tindakanStandard: "Menyebarluaskan SOP keselamatan, melaksanakan program pencegahan dan mewujudkan mekanisme kawalan trafik/bencana.",
              actions: [
                { id: "3_3_3_a", letter: "a", title: "SOP Keselamatan & Kawalan Pagar", desc: "Melaksanakan kawalan pintu pagar, jadual guru bertugas dan pelan laluan keselamatan kecemasan." },
                { id: "3_3_3_b", letter: "b", title: "Latihan Kebakaran & Sekolah Selamat", desc: "Menjalankan latihan pengungsian bangunan, audit keselamatan blok dan kesedaran trafik." }
              ]
            }
          ]
        },
        {
          id: "a334",
          code: "Aspek 3.3.4 – 3.3.6",
          title: "Kesihatan, Bantuan & Kaunseling",
          icon: "💚",
          items: [
            {
              code: "3.3.4",
              title: "Program dan perkhidmatan kesihatan murid diurus secara sistematik",
              tindakanStandard: "Menyelaras pemeriksaan kesihatan, mengurus bilik kesihatan, memantau kantin/bebas denggi dan mendidik amalan kebersihan.",
              actions: [
                { id: "3_3_4_a", letter: "a", title: "Pemeriksaan Kesihatan, Pergigian & 3K", desc: "Menyelaras rekod kesihatan murid, pemeriksaan kantin dan kempen sekolah bebas denggi." },
                { id: "3_3_4_b", letter: "b", title: "Bilik Kesihatan & Kecemasan", desc: "Memastikan bilik rawatan dan peti pertolongan cemas lengkap serta sedia digunakan." }
              ]
            },
            {
              code: "3.3.5",
              title: "Bantuan pelajaran murid (RMT, SPBT, KWAPM & BAP) diurus secara telus",
              tindakanStandard: "Mengenal pasti jenis bantuan dan murid layak, merekod maklumat penerima dan memantau prestasi/kebajikan penerima.",
              actions: [
                { id: "3_3_5_a", letter: "a", title: "Pengurusan RMT & Program Susu Sekolah", desc: "Memantau menu, kehadiran dan penyediaan RMT/PSS harian bagi 184 murid layak melalui HEM SmartTrack." },
                { id: "3_3_5_b", letter: "b", title: "Pengurusan SPBT, BAP & KWAPM", desc: "Mengurus agihan 100% buku teks SPBT serta penyaluran bantuan kebajikan secara telus dan berekod." }
              ]
            },
            {
              code: "3.3.6",
              title: "Perkhidmatan Bimbingan & Kaunseling serta Pentaksiran Psikometrik diurus profesional",
              tindakanStandard: "Merancang dan melaksanakan sesi bimbingan, kaunseling, program Guru Penyayang dan pentaksiran psikometrik.",
              actions: [
                { id: "3_3_6_a", letter: "a", title: "Sesi Bimbingan, Kaunseling & Guru Penyayang", desc: "Melaksanakan program Guru Penyayang, kaunseling individu/kelompok dan intervensi kehadiran." },
                { id: "3_3_6_b", letter: "b", title: "Pentaksiran Psikometrik (PPsi)", desc: "Melaksanakan pentaksiran psikometrik mengikut jadual KPM serta menganalisis profil murid." }
              ]
            }
          ]
        }
      ]
    },

    koko: {
      unitKey: "koko",
      scope: "kokurikulum",
      codeNum: "3.2",
      shortBadge: "SKPM KUALITI@SEKOLAH · STANDARD 3.2 (KOKURIKULUM)",
      titleMain: "Standard 3.2",
      titleGold: "Pengurusan Kokurikulum",
      subtitle: "Unit Kokurikulum & Sukan SK Ranggu diurus secara terancang merangkumi Badan Beruniform, Kelab/Persatuan, 1M1S, 4 Rumah Sukan 2027, SportSync KOT 27 dan PAJSK.",
      statementHtml: "<strong>Bidang Kokurikulum</strong> diurus secara cekap dan berkesan untuk melahirkan murid yang <strong>cergas fizikal, berdaya saing, berbakat</strong> serta cemerlang di peringkat Zon, Daerah, Negeri, Kebangsaan dan Antarabangsa.",
      aspects: [
        {
          id: "a321",
          code: "Aspek 3.2.1 – 3.2.4",
          title: "Ketetapan, Kelab, Beruniform & 1M1S",
          icon: "🏅",
          items: [
            {
              code: "3.2.1",
              title: "Pelaksanaan kokurikulum diurus secara sistematik dan terancang",
              tindakanStandard: "Membuat, mendokumenkan dan menyebarluaskan ketetapan kokurikulum serta jadual perjumpaan mingguan.",
              actions: [
                { id: "3_2_1_a", letter: "a", title: "Ketetapan & Carta Kokurikulum 2027", desc: "Mendokumenkan agihan guru penasihat, 4 Rumah Sukan 2027 dan takwim perjumpaan mingguan." },
                { id: "3_2_1_b", letter: "b", title: "Sistem e-Direct Kokurikulum", desc: "Mengurus pendaftaran ahli, kehadiran aktiviti dan dokumentasi melalui e-Direct KOKUM." }
              ]
            },
            {
              code: "3.2.2",
              title: "Kelab dan Persatuan diurus secara sistematik dan terancang",
              tindakanStandard: "Merancang dan melaksanakan aktiviti berteraskan ilmu pengetahuan, kemahiran dan kreativiti serta merekod data.",
              actions: [
                { id: "3_2_2_a", letter: "a", title: "Pelaksanaan Aktiviti Kelab & Persatuan", desc: "Melaksanakan perjumpaan berjadual (Kelab STEM, Komputer/Digital, BM, BI, Kebudayaan) berserta laporan OPR." },
                { id: "3_2_2_b", letter: "b", title: "Analisis & Penambahbaikan Kelab", desc: "Merekod kehadiran, pencapaian dan merancang intervensi penyertaan murid." }
              ]
            },
            {
              code: "3.2.3",
              title: "Badan Beruniform diurus secara sistematik dan terancang",
              tindakanStandard: "Merancang dan melaksanakan aktiviti pasukan badan beruniform (Pengakap, TKRS, BSMM, PPIM, Pandu Puteri Tunas).",
              actions: [
                { id: "3_2_3_a", letter: "a", title: "Aktiviti & Perkhemahan Badan Beruniform", desc: "Melaksanakan latihan kawad, ikatan, Jambori Negeri Sabah, Kursus Enam Sekawan dan Perkhemahan KRS." },
                { id: "3_2_3_b", letter: "b", title: "Dokumentasi & Sijil Beruniform", desc: "Merekod kehadiran ahli, sijil pencapaian serta penilaian kemahiran beruniform." }
              ]
            },
            {
              code: "3.2.4",
              title: "Sukan dan Permainan (1M1S) diurus secara sistematik dan terancang",
              tindakanStandard: "Merancang dan melaksanakan latihan sukan dan permainan 1M1S secara menyeluruh dan berekod.",
              actions: [
                { id: "3_2_4_a", letter: "a", title: "Pelaksanaan Latihan 1M1S", desc: "Melaksanakan latihan Bola Sepak, Bola Jaring, Badminton, Sepak Takraw, Olahraga dan Bola Baling." },
                { id: "3_2_4_b", letter: "b", title: "Pemantauan Kehadiran & Kemahiran", desc: "Merekod kehadiran 1M1S serta memantau perkembangan bakat sukan murid." }
              ]
            }
          ]
        },
        {
          id: "a325",
          code: "Aspek 3.2.5 – 3.2.7",
          title: "Kecemerlangan, Sukan Semua & PAJSK",
          icon: "🏆",
          items: [
            {
              code: "3.2.5",
              title: "Program kecemerlangan kokurikulum diurus secara profesional",
              tindakanStandard: "Merancang dan melaksanakan latihan peningkatan kemahiran serta penyertaan pertandingan hingga peringkat antarabangsa.",
              actions: [
                { id: "3_2_5_a", letter: "a", title: "Latihan Intensif Pasukan Elit", desc: "Menyediakan latihan intensif pasukan olahraga (Ranggu Athletics Club), STEM (TASCAR 3.0) dan sukan MSSDT." },
                { id: "3_2_5_b", letter: "b", title: "Arkib Sijil Pencapaian 2026", desc: "Mendokumenkan semua sijil penyertaan dan pingat (Zon, Daerah, Negeri, Kebangsaan & Antarabangsa)." }
              ]
            },
            {
              code: "3.2.6",
              title: "Aktiviti Sukan Untuk Semua (KOT 27) diurus secara profesional",
              tindakanStandard: "Merancang dan melaksanakan kejohanan olahraga tahunan, merentas desa dan sukaneka secara menyeluruh.",
              actions: [
                { id: "3_2_6_a", letter: "a", title: "Kejohanan Olahraga Tahunan (SportSync KOT 27)", desc: "Mengurus 4 Rumah Sukan (Merah, Indigo, Biru, Kuning) dan pemarkahan langsung melalui SportSync KOT 27." },
                { id: "3_2_6_b", letter: "b", title: "Merentas Desa & Hari Sukan Negara", desc: "Melaksanakan aktiviti sukan massa melibatkan semua murid, guru dan komuniti." }
              ]
            },
            {
              code: "3.2.7",
              title: "Pentaksiran Kokurikulum (PAJSK) dilaksanakan secara sistematik",
              tindakanStandard: "Merancang, melaksanakan dan menganalisis data pentaksiran PAJSK serta mengambil tindakan susulan.",
              actions: [
                { id: "3_2_7_a", letter: "a", title: "Pengisian & Pengesahan Skor PAJSK / SEGAK", desc: "Melengkapkan perekodan PAJSK dan ujian SEGAK bagi semua murid Tahap 2 mengikut jadual KPM." },
                { id: "3_2_7_b", letter: "b", title: "Analisis Prestasi PAJSK", desc: "Menganalisis gred PAJSK murid untuk pelaporan akhir tahun dan peningkatan penglibatan." }
              ]
            }
          ]
        }
      ]
    },

    petang: {
      unitKey: "petang",
      scope: "petang",
      codeNum: "4.0",
      shortBadge: "SKPM KUALITI@SEKOLAH · STANDARD 4 & OPERASI SIDANG PETANG",
      titleMain: "Standard 4",
      titleGold: "PdPc & Operasi Tahap 1",
      subtitle: "Pemudahcaraan PdPc berimpak tinggi serta tadbir urus operasi Sesi Petang (Tahun 1–3: 14 Kelas, 393 Murid) bagi membentuk asas literasi, numerasi dan sahsiah murid.",
      statementHtml: "<strong>Guru Sidang Petang (Tahap 1)</strong> berperanan sebagai pemudah cara dalam <strong>Pembelajaran dan Pemudahcaraan (PdPc)</strong> yang berkesan bagi memperkembangkan potensi asas 393 murid Tahun 1 hingga Tahun 3 secara menyeluruh.",
      aspects: [
        {
          id: "a41",
          code: "Aspek 4.1 – 4.3",
          title: "Perancang, Pengawal & Pembimbing PdPc",
          icon: "☀️",
          items: [
            {
              code: "4.1",
              title: "Guru sebagai perancang PdPc Tahap 1 secara profesional",
              tindakanStandard: "Menyediakan e-RPH mengandungi objektif boleh ukur, menentukan kaedah pentaksiran dan menyediakan ABM/BBM sesuai.",
              actions: [
                { id: "4_1_a", letter: "a", title: "Penyediaan e-RPH & Transisi Tahun 1", desc: "Menyediakan e-RPH mingguan serta Modul Program Transisi Tahun 1 secara lengkap dan tekal." },
                { id: "4_1_b", letter: "b", title: "Bahan Bantu Mengajar & DELIMa Tahap 1", desc: "Menyediakan bahan bantu belajar visual, konkrit dan interaktif sesuai tahap perkembangan murid." }
              ]
            },
            {
              code: "4.2",
              title: "Guru sebagai pengawal proses & suasana pembelajaran Tahap 1",
              tindakanStandard: "Mengelola isi pelajaran, masa PdPc, disiplin kelas dan susun atur bilik darjah kondusif.",
              actions: [
                { id: "4_2_a", letter: "a", title: "Pengurusan Masa & Jadual Waktu Petang", desc: "Mematuhi jadual operasi petang (12.30 tgh – 5.30 ptg) dan kawalan pertukaran guru ganti." },
                { id: "4_2_b", letter: "b", title: "Bilik Darjah Kondusif & SOP Keselamatan", desc: "Memastikan 14 kelas Tahap 1 bersih, ceria, selamat serta kawalan pintu pagar ketika bersurai." }
              ]
            },
            {
              code: "4.3",
              title: "Guru sebagai pembimbing murid menguasai asas 3M",
              tindakanStandard: "Memberi tunjuk ajar menguasai kemahiran asas membaca, menulis, mengira serta membimbing penyelesaian masalah.",
              actions: [
                { id: "4_3_a", letter: "a", title: "Bimbingan Literasi & Numerasi (Pemulihan)", desc: "Melaksanakan bimbingan terbeza kepada murid Tahap 1 untuk penguasaan asas membaca dan mengira." },
                { id: "4_3_b", letter: "b", title: "Penggunaan Sumber Pendidikan Pelbagai", desc: "Membimbing murid menggunakan buku teks, pusat sumber dan media pembelajaran secara berkesan." }
              ]
            }
          ]
        },
        {
          id: "a44",
          code: "Aspek 4.4 – 4.6",
          title: "Pendorong, Penilai & Murid Aktif",
          icon: "🌱",
          items: [
            {
              code: "4.4",
              title: "Guru sebagai pendorong minda & emosi positif murid Tahap 1",
              tindakanStandard: "Merangsang murid berkomunikasi, berkolaboratif, memberi pujian/galakan dan amalan Guru Penyayang.",
              actions: [
                { id: "4_4_a", letter: "a", title: "Amalan Guru Penyayang Sesi Petang", desc: "Menyambut murid di pintu pagar, memberi dorongan positif dan menyantuni emosi murid." },
                { id: "4_4_b", letter: "b", title: "Aktiviti PAK-21 & Komunikasi Murid", desc: "Menggalakkan murid berani bertanya, bercerita dan bekerjasama dalam aktiviti berkumpulan." }
              ]
            },
            {
              code: "4.5",
              title: "Guru sebagai penilai PBD Tahap 1 secara berterusan",
              tindakanStandard: "Menggunakan pelbagai kaedah pentaksiran bilik darjah, menyemak hasil kerja dan mengambil tindakan susulan.",
              actions: [
                { id: "4_5_a", letter: "a", title: "Rekod Transit & Pelaporan PBD Tahap 1", desc: "Mengemas kini perekodan PBD berterusan, menyemak buku latihan dan melaporkan kepada ibu bapa." },
                { id: "4_5_b", letter: "b", title: "Tindakan Intervensi Awal", desc: "Menyediakan latihan pengukuhan dan pemulihan awal berdasarkan tahap penguasaan murid." }
              ]
            },
            {
              code: "4.6",
              title: "Murid sebagai pembelajar aktif, berkeyakinan dan berakhlak mulia",
              tindakanStandard: "Murid memberi respons, berkomunikasi, berkolaboratif dan mempamerkan sahsiah terpuji dalam PdPc serta aktiviti sekolah.",
              actions: [
                { id: "4_6_a", letter: "a", title: "Penglibatan Aktif & Kem Bestari Solat", desc: "Penyertaan aktif murid Tahap 1 dalam PdPc, Kem Bestari Solat Siri 2 dan Majlis Apresiasi Petang." },
                { id: "4_6_b", letter: "b", title: "Kehadiran & Sahsiah Murid Petang", desc: "Pemantauan kehadiran harian Tahap 1 melalui HEM SmartTrack dan pengiktirafan amalan baik." }
              ]
            }
          ]
        }
      ]
    }
  };

  // Eviden rasmi sedia ada SK Ranggu (pra-isi agar paparan awam & SU terus bermakna)
  const DEFAULT_EVIDENCE = {
    "1_1_1_a": [
      { filename: "30Nov2026_Lampiran_Pengesahan_EMIS_XBA3037.pdf", type: "application/pdf", note: "Data rasmi EMIS Online (891 murid, 54 PPP, 7 AKP, 14 blok bangunan) disahkan Guru Besar sebagai asas analisis persekitaran.", url: "", date: "30 Nov 2026" }
    ],
    "1_1_1_c": [
      { filename: "Carta_Organisasi_Pentadbiran_SKRG_2027.png", type: "image/png", note: "Dokumentasi rasmi hala tuju, visi, misi dan portfolio Pentadbiran SK Ranggu Sesi 2027.", url: "https://momon-ux.github.io/sk-ranggu-portal/#carta", date: "03 Dis 2026" }
    ],
    "1_1_1_d": [
      { filename: "Portal_Rasmi_SK_Ranggu_Tawau.url", type: "text/url", note: "Penyebaran hala tuju, visi, misi dan maklumat rasmi sekolah secara dalam talian kepada warga & komuniti.", url: "https://momon-ux.github.io/sk-ranggu-portal/", date: "15 Dis 2026" }
    ],
    "1_1_4_b": [
      { filename: "Sistem_eRPH_SK_Ranggu.url", type: "text/url", note: "Pelaksanaan dan pemantauan e-RPH digital guru SK Ranggu.", url: "https://momon-ux.github.io/sk-ranggu-erph/", date: "Dis 2026" }
    ],
    "1_2_2_a": [
      { filename: "OPR_Middle_Leaders_Panitia_BI_PPD_Tawau_2026.png", type: "image/png", note: "Program Pembangunan Kompetensi Middle Leaders Panitia Bahasa Inggeris Peringkat PPD Tawau (30 Nov 2026).", url: "", date: "30 Nov 2026" }
    ],
    "1_3_2_b": [
      { filename: "OPR_Majlis_Apresiasi_Kecemerlangan_2026.jpg", type: "image/jpeg", note: "Majlis Apresiasi Kecemerlangan SK Ranggu 2026 (Sesi Pagi & Petang, 26–27 Nov 2026 di Dewan Al-Farabi).", url: "https://momon-ux.github.io/mak-2026-tayangan/", date: "27 Nov 2026" },
      { filename: "Arkib_Sijil_Pencapaian_SKRG_2026_Drive", type: "text/url", note: "Pengiktirafan AGI'26 Pingat Emas, Perak Kolokium Kebangsaan & Minggu Apresiasi Guru 2026.", url: "https://drive.google.com/drive/folders/1xhrqAA5dr98UODsd4j2eiO8oeDkwHYBP", date: "02 Dis 2026" }
    ],
    "3_1_1_a": [
      { filename: "Takwim_Kurikulum_SK_Ranggu_2027.html", type: "text/url", note: "Jadual aktiviti panitia dan unit kurikulum mengikut bulan bagi Sesi 2027.", url: "takwim-kurikulum-2027.html", date: "15 Dis 2026" }
    ],
    "3_1_2_c": [
      { filename: "Detektif_Matematik_Thn6_&_Math_Quest_PdPR.url", type: "text/url", note: "Inovasi PdPc digital interaktif Matematik & Portal DELIMa SK Ranggu.", url: "https://momon-ux.github.io/delima-sk-ranggu/", date: "Dis 2026" }
    ],
    "3_1_3_b": [
      { filename: "Sistem_Guru_Ganti_Relief_SKRG.url", type: "text/url", note: "Penyelarasan jadual guru ganti harian sesi pagi & petang.", url: "https://momon-ux.github.io/sk-ranggu-relief/", date: "Dis 2026" }
    ],
    "3_3_1_a": [
      { filename: "Senarai_Guru_Kelas_&_JK_HEM_2027.pdf", type: "application/pdf", note: "Pengesahan rasmi 18 Portfolio Pengurusan HEM dan 26 Guru Kelas SK Ranggu Sesi 2027.", url: "", date: "03 Dis 2026" }
    ],
    "3_3_2_a": [
      { filename: "HEM_SmartTrack_&_SmartDisiplin_SKRG.url", type: "text/url", note: "Inovasi aplikasi web multi-peranti (Anugerah Perak Kolokium Kebangsaan 2026) bagi kehadiran, RMT & SmartDisiplin.", url: "https://fikreyxcode.github.io/sistemkehadiranskrg/", date: "13 Nov 2026" }
    ],
    "3_3_5_a": [
      { filename: "Rekod_RMT_184_Murid_&_HEMSTT.url", type: "text/url", note: "Pemantauan harian 184 penerima RMT/Susu dan pangkalan data HEMSTT.", url: "https://momon-ux.github.io/HEMSTT/", date: "Dis 2026" }
    ],
    "3_2_1_a": [
      { filename: "Poster_Rumah_Sukan_Guru_SKRG_2027.jpg", type: "image/jpeg", note: "Agihan rasmi 4 Rumah Sukan Guru 2027 (Merah, Indigo, Biru, Kuning) & e-Direct KOKUM.", url: "https://momon-ux.github.io/e-direct-kokum/", date: "03 Dis 2026" }
    ],
    "3_2_3_a": [
      { filename: "Sijil_Penghargaan_Jambori_Negeri_Sabah_2026.pdf", type: "application/pdf", note: "Sijil Penghargaan KPM Jambori Badan Beruniform Peringkat Negeri Sabah (13–16 Mei 2026) & Kursus Enam Sekawan Pengakap.", url: "https://drive.google.com/file/d/1NqkyzrzWLD6RwAVFafBIbNq0j0d72nKd/view", date: "21 Jul 2026" }
    ],
    "3_2_5_b": [
      { filename: "Arkib_Sijil_Penyertaan_&_Pencapaian_2026", type: "text/url", note: "22 rekod bukti sijil Zon, Daerah, Negeri, Kebangsaan & Antarabangsa (RS Athletics, TASCAR 3.0, Badminton MSSDT dll.).", url: "https://drive.google.com/drive/folders/1xhrqAA5dr98UODsd4j2eiO8oeDkwHYBP", date: "09 Dis 2026" }
    ],
    "3_2_6_a": [
      { filename: "SportSync_KOT_27_&_SKRG_Sports_Center.url", type: "text/url", note: "Papan markah langsung Kejohanan Olahraga Tahunan (KOT 27) dan hab sukan rasmi SK Ranggu.", url: "https://fikreyxcode.github.io/kejohanan-olahraga-skrg/index.html?tahun=2027", date: "Dis 2026" }
    ],
    "4_1_a": [
      { filename: "Sistem_eRPH_Tahap1_SKRG.url", type: "text/url", note: "Penyediaan e-RPH mingguan bagi 14 kelas Tahun 1–3 Sidang Petang.", url: "https://momon-ux.github.io/sk-ranggu-erph/", date: "Dis 2026" }
    ],
    "4_6_a": [
      { filename: "OPR_Kem_Bestari_Solat_Siri2_&_Apresiasi_Petang_2026.jpg", type: "image/jpeg", note: "Kem Bestari Solat Siri 2 Tahap 1 (13 Nov 2026) dan Majlis Apresiasi Kecemerlangan Sesi Petang (27 Nov 2026).", url: "", date: "27 Nov 2026" }
    ]
  };

  let evidenceMap = {};
  let scoreMap = {};
  let currentUnitKey = "pentadbiran";
  let currentSearchQuery = "";
  let currentStatusFilter = "all"; // all | done | pending
  let openStandardByAspect = {}; // aspectId -> standardCode

  // Modal state
  let modalState = { unitKey: null, actionId: null, actionLabel: "", stagedFiles: [] };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadStorage() {
    try {
      const rawEv = localStorage.getItem(STORAGE_EV_KEY);
      const parsedEv = rawEv ? JSON.parse(rawEv) : null;
      evidenceMap = parsedEv && typeof parsedEv === "object" ? parsedEv : JSON.parse(JSON.stringify(DEFAULT_EVIDENCE));
      // Ensure defaults exist if first load was empty
      if (!rawEv) {
        localStorage.setItem(STORAGE_EV_KEY, JSON.stringify(evidenceMap));
      }
    } catch (_) {
      evidenceMap = JSON.parse(JSON.stringify(DEFAULT_EVIDENCE));
    }

    try {
      const rawSc = localStorage.getItem(STORAGE_SC_KEY);
      scoreMap = rawSc ? JSON.parse(rawSc) : {};
    } catch (_) {
      scoreMap = {};
    }
  }

  function saveEvidenceStorage() {
    try {
      localStorage.setItem(STORAGE_EV_KEY, JSON.stringify(evidenceMap));
    } catch (_) {}
  }

  function saveScoreStorage() {
    try {
      localStorage.setItem(STORAGE_SC_KEY, JSON.stringify(scoreMap));
    } catch (_) {}
  }

  function getFileEmoji(type, name) {
    const t = String(type || "").toLowerCase();
    const n = String(name || "").toLowerCase();
    if (t === "text/url" || n.endsWith(".url") || n.endsWith(".html")) return "🔗";
    if (t.startsWith("image/") || /\.(png|jpe?g|webp|heic|gif)$/.test(n)) return "🖼️";
    if (t.includes("pdf") || n.endsWith(".pdf")) return "📄";
    if (t.includes("word") || /\.(docx?|rtf)$/.test(n)) return "📝";
    if (t.includes("sheet") || t.includes("excel") || /\.(xlsx?|csv)$/.test(n)) return "📊";
    if (t.startsWith("video/") || /\.(mp4|mov|webm)$/.test(n)) return "🎬";
    return "📎";
  }

  function formatSize(bytes) {
    if (!bytes) return "";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function formatNowMalay() {
    try {
      return new Intl.DateTimeFormat("ms-MY", {
        timeZone: "Asia/Kuala_Lumpur",
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date());
    } catch (_) {
      return new Date().toLocaleDateString("ms-MY");
    }
  }

  function canEditUnit(unitKey) {
    const scope = UNIT_TO_SCOPE[unitKey] || unitKey;
    if (typeof window.skrgCanEditScope !== "function") return false;
    return window.skrgCanEditScope("skpm") || window.skrgCanEditScope(scope);
  }

  function getActiveRoleLabel() {
    return typeof window.skrgGetActiveRoleLabel === "function" ? window.skrgGetActiveRoleLabel() : "";
  }

  function notify(msg) {
    if (typeof window.skrgShowToast === "function") {
      window.skrgShowToast(msg);
    }
  }

  function computeUnitStats(inst) {
    let totalActions = 0;
    let completedActions = 0;
    let totalEvidence = 0;
    let scoredStandards = 0;
    let scoreSum = 0;

    inst.aspects.forEach((asp) => {
      asp.items.forEach((std) => {
        const sc = scoreMap[std.code];
        if (typeof sc === "number") {
          scoredStandards += 1;
          scoreSum += sc;
        }
        std.actions.forEach((act) => {
          totalActions += 1;
          const evs = evidenceMap[act.id] || [];
          if (evs.length > 0) {
            completedActions += 1;
            totalEvidence += evs.length;
          }
        });
      });
    });

    const pct = totalActions > 0 ? Math.round((completedActions / totalActions) * 100) : 0;
    const avgScore = scoredStandards > 0 ? (scoreSum / scoredStandards).toFixed(1) : "—";
    return { totalActions, completedActions, totalEvidence, pct, avgScore, scoredStandards };
  }

  // =========================================================================
  // RENDERER UTAMA INSTRUMEN SK@S DI DALAM #unit
  // =========================================================================
  window.renderSkpmUnitSystem = function (container, unitKey) {
    if (!container) return;
    currentUnitKey = SKPM_INSTRUMENTS[unitKey] ? unitKey : "pentadbiran";
    const inst = SKPM_INSTRUMENTS[currentUnitKey];
    const editable = canEditUnit(currentUnitKey);
    const stats = computeUnitStats(inst);
    const roleLabel = getActiveRoleLabel();

    // Default: open first standard of first aspect if nothing opened yet
    const firstAspect = inst.aspects[0];
    if (firstAspect && openStandardByAspect[firstAspect.id] === undefined && firstAspect.items[0]) {
      openStandardByAspect[firstAspect.id] = firstAspect.items[0].code;
    }

    const q = currentSearchQuery.trim().toLowerCase();

    container.innerHTML = `
      <div class="skpm-shell rounded-2xl overflow-hidden shadow-xl border border-[#c9a84c]/30">
        <!-- Gold Gradient Top Stripe -->
        <div class="skpm-stripe"></div>

        <!-- 1. EXECUTIVE NAVY HERO HEADER (MENIRU CLAUDE ARTIFACT) -->
        <div class="skpm-hero px-5 py-7 sm:px-8 sm:py-9 relative overflow-hidden">
          <div class="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div class="space-y-3 max-w-3xl">
              <span class="skpm-badge inline-flex items-center gap-2">
                <span class="skpm-pulse-dot"></span>
                <span>${escapeHtml(inst.shortBadge)}</span>
              </span>
              <h3 class="skpm-serif text-2xl sm:text-4xl font-black text-white leading-tight tracking-tight">
                ${escapeHtml(inst.titleMain)} <em class="text-[#e8c97a] italic font-bold">${escapeHtml(inst.titleGold)}</em>
              </h3>
              <p class="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                ${escapeHtml(inst.subtitle)}
              </p>
            </div>
            <div class="skpm-big-num hidden md:block select-none">${escapeHtml(inst.codeNum)}</div>
          </div>
        </div>

        <!-- 2. LIVE STATUS BAR + PROGRESS + KAWALAN AKSES SU -->
        <div class="skpm-status-bar px-5 py-3.5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div class="flex items-center gap-4 sm:gap-6 flex-wrap text-xs">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-[#c9a84c]"></span>
              <span class="text-slate-300">Jumlah Eviden:</span>
              <strong class="font-mono-code text-[#e8c97a] text-sm">${stats.totalEvidence}</strong>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-slate-300">Tindakan Dilengkapi:</span>
              <strong class="font-mono-code text-white text-sm">${stats.completedActions} / ${stats.totalActions}</strong>
              <span class="px-2 py-0.5 rounded-full bg-[#c9a84c]/20 text-[#e8c97a] font-mono-code text-[11px] font-bold">${stats.pct}%</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-slate-300">Purata Skor:</span>
              <strong class="font-mono-code text-emerald-300 text-sm">${stats.avgScore}${stats.avgScore !== "—" ? " / 4.0" : ""}</strong>
            </div>
          </div>

          <div class="flex items-center gap-2 flex-wrap">
            ${editable ? `
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/35 text-emerald-200 text-[11px] font-bold">
                <i class="fa-solid fa-lock-open text-[10px]"></i> Mod Suntingan (${escapeHtml(roleLabel)})
              </span>
              <button type="button" onclick="window.skpmExportJson('${currentUnitKey}')" class="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/15 text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition">
                <i class="fa-solid fa-download"></i> Eksport JSON
              </button>
              <button type="button" onclick="window.print()" class="px-3 py-1.5 rounded-lg bg-[#c9a84c] hover:bg-[#e8c97a] text-[#0b1f3a] text-[11px] font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition">
                <i class="fa-solid fa-print"></i> Cetak
              </button>
            ` : `
              <span class="inline-flex items-center gap-1.5 text-[11px] text-slate-300">
                <i class="fa-solid fa-lock text-[#e8c97a]"></i> Paparan Awam (Baca Sahaja)
              </span>
              <button type="button" onclick="openAccessCardModal()" class="px-3 py-1.5 rounded-lg bg-[#c9a84c]/20 hover:bg-[#c9a84c] text-[#e8c97a] hover:text-[#0b1f3a] border border-[#c9a84c]/40 text-[11px] font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition">
                <i class="fa-solid fa-id-card-clip"></i> Kad Akses SU
              </button>
            `}
          </div>
        </div>

        <!-- Progress Bar Halus -->
        <div class="h-1.5 w-full bg-[#071529]">
          <div class="h-full bg-gradient-to-r from-[#c9a84c] via-[#e8c97a] to-emerald-400 transition-all duration-500" style="width:${stats.pct}%"></div>
        </div>

        <!-- 3. PERNYATAAN STANDARD -->
        <div class="bg-[#112b52] px-5 py-6 sm:px-8 border-b border-[#c9a84c]/25 relative overflow-hidden">
          <div class="flex flex-col sm:flex-row sm:items-center gap-4 relative z-10">
            <div class="text-[10px] font-mono-code font-bold tracking-[0.2em] uppercase text-[#e8c97a] shrink-0 sm:w-32">
              PERNYATAAN STANDARD
            </div>
            <blockquote class="border-l-[3px] border-[#c9a84c] pl-4 text-sm sm:text-base text-slate-100 leading-relaxed skpm-statement-quote">
              ${inst.statementHtml}
            </blockquote>
          </div>
        </div>

        <!-- 4. KAD ASPEK UTAMA & SKALA PENSKORAN (LATAR KRIM ELEGAN #FAF6EE) -->
        <div class="bg-[#faf6ee] px-5 py-7 sm:px-8 space-y-7 text-[#1a1a2e]">
          <!-- Kad Aspek -->
          <div class="space-y-4">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div>
                <span class="font-mono-code text-[11px] font-bold uppercase tracking-widest text-[#9a7825]">STRUKTUR INSTRUMEN SK@S</span>
                <h4 class="skpm-serif text-xl sm:text-2xl font-black text-[#0b1f3a] mt-0.5">Aspek Utama ${escapeHtml(inst.titleMain)}</h4>
              </div>
              <span class="px-3 py-1 rounded-full bg-[#0b1f3a] text-[#e8c97a] font-mono-code text-[11px] font-bold">
                ${inst.aspects.reduce((a, b) => a + b.items.length, 0)} Standard • ${stats.totalActions} Tindakan
              </span>
            </div>

            <div class="grid grid-cols-1 ${inst.aspects.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"} gap-4">
              ${inst.aspects.map((asp) => `
                <div class="rounded-2xl overflow-hidden bg-white border border-[#c9a84c]/30 shadow-sm hover:-translate-y-1 transition duration-200 flex flex-col">
                  <div class="bg-[#0b1f3a] px-4 py-3.5 border-b-2 border-[#c9a84c] flex items-center gap-3">
                    <span class="w-10 h-10 rounded-full bg-[#c9a84c]/20 border border-[#c9a84c]/50 flex items-center justify-center text-lg shrink-0">${asp.icon}</span>
                    <div class="min-w-0">
                      <span class="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[#e8c97a] block">${escapeHtml(asp.code)}</span>
                      <h5 class="skpm-serif font-bold text-sm text-white leading-snug">${escapeHtml(asp.title)}</h5>
                    </div>
                  </div>
                  <ul class="p-4 space-y-2 text-xs flex-1">
                    ${asp.items.map((std) => `
                      <li class="flex items-start gap-2.5">
                        <span class="px-1.5 py-0.5 rounded bg-[#f5e9c8] text-[#0b1f3a] font-mono-code text-[10px] font-bold shrink-0 mt-0.5">${escapeHtml(std.code)}</span>
                        <span class="text-slate-700 leading-snug">${escapeHtml(std.title)}</span>
                      </li>
                    `).join("")}
                  </ul>
                </div>
              `).join("")}
            </div>
          </div>

          <!-- Skala Penskoran 0–4 -->
          <div class="rounded-2xl overflow-hidden bg-white border border-[#c9a84c]/30 shadow-sm">
            <div class="bg-[#0b1f3a] px-4 py-3 flex items-center justify-between gap-2 flex-wrap">
              <span class="text-xs font-bold text-white flex items-center gap-2">
                <span>📊</span> Deskripsi Skala Penskoran SKPM Kualiti@Sekolah (0 – 4)
              </span>
              <span class="font-mono-code text-[10px] text-[#e8c97a] uppercase">Rubrik Rasmi JNJK, KPM</span>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 p-4">
              ${SKALA_PENSKORAN.map((sk) => `
                <div class="rounded-xl p-3 text-white shadow-xs transition hover:scale-[1.02]" style="background:${sk.color}">
                  <div class="flex items-baseline justify-between gap-1">
                    <span class="skpm-serif text-2xl font-black">${sk.n}</span>
                    <span class="text-[10px] font-extrabold uppercase tracking-wider opacity-90">${escapeHtml(sk.label)}</span>
                  </div>
                  <p class="text-[11px] leading-snug text-white/90 mt-1.5">${escapeHtml(sk.desc)}</p>
                </div>
              `).join("")}
            </div>
          </div>
        </div>

        <!-- 5. SEKSYEN TINDAKAN & EVIDEN (NAVY GELAP #0B1F3A — ACCORDION INTERAKTIF) -->
        <div class="bg-[#0b1f3a] px-5 py-7 sm:px-8 space-y-6 text-white">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span class="font-mono-code text-[11px] font-bold uppercase tracking-widest text-[#e8c97a]">SEMAKAN &amp; PEMBUKTIAN</span>
              <h4 class="skpm-serif text-xl sm:text-2xl font-black text-white mt-0.5">Tindakan Penskoran &amp; Rekod Eviden</h4>
              <p class="text-xs text-slate-300 mt-1">
                Klik mana-mana standard di bawah untuk menyemak senarai tindakan penskoran dan bukti eviden SK Ranggu.
                ${editable ? "Anda mempunyai akses penuh untuk menambah atau memadam eviden serta menetapkan skor kendiri bagi unit ini." : "Untuk menambah eviden atau menetapkan skor kendiri, sila log masuk menggunakan Kad Akses SU Pengurusan masing-masing."}
              </p>
            </div>
          </div>

          <!-- Bar Carian & Penapis Eviden -->
          <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 bg-[#112b52]/80 border border-[#c9a84c]/25 rounded-xl p-3">
            <div class="relative flex-1">
              <i class="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-[#e8c97a]/70 text-xs"></i>
              <input type="text" value="${escapeHtml(currentSearchQuery)}" oninput="window.skpmSetSearch(this.value)" placeholder="Cari kod standard (cth: 1.1.1), tindakan atau nama fail eviden..." class="w-full pl-8 pr-3 py-2 rounded-lg bg-[#0b1f3a] border border-white/15 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-[#c9a84c]">
            </div>
            <div class="flex items-center gap-1.5 flex-wrap">
              <button type="button" onclick="window.skpmSetFilter('all')" class="px-3 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition ${currentStatusFilter === "all" ? "bg-[#c9a84c] text-[#0b1f3a]" : "bg-white/10 text-slate-200 hover:bg-white/20"}">Semua</button>
              <button type="button" onclick="window.skpmSetFilter('done')" class="px-3 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition ${currentStatusFilter === "done" ? "bg-emerald-500 text-white" : "bg-white/10 text-slate-200 hover:bg-white/20"}">Ada Eviden</button>
              <button type="button" onclick="window.skpmSetFilter('pending')" class="px-3 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer transition ${currentStatusFilter === "pending" ? "bg-amber-500 text-[#0b1f3a]" : "bg-white/10 text-slate-200 hover:bg-white/20"}">Belum Lengkap</button>
            </div>
          </div>

          <!-- Kumpulan Accordion Mengikut Aspek -->
          <div class="space-y-6">
            ${inst.aspects.map((asp) => {
              const filteredItems = asp.items.filter((std) => {
                const evCount = std.actions.reduce((sum, a) => sum + ((evidenceMap[a.id] || []).length), 0);
                if (currentStatusFilter === "done" && evCount === 0) return false;
                if (currentStatusFilter === "pending" && std.actions.every((a) => (evidenceMap[a.id] || []).length > 0)) return false;
                if (!q) return true;
                const hay = [
                  std.code,
                  std.title,
                  std.tindakanStandard,
                  ...std.actions.flatMap((a) => [a.title, a.desc, ...(evidenceMap[a.id] || []).map((e) => `${e.filename} ${e.note}`)])
                ].join(" ").toLowerCase();
                return hay.includes(q);
              });

              if (!filteredItems.length) return "";

              return `
                <div class="space-y-3">
                  <div class="flex items-center gap-3 flex-wrap pt-1">
                    <span class="px-2.5 py-1 rounded-md bg-[#112b52] border border-[#c9a84c]/40 font-mono-code text-[11px] font-bold text-[#e8c97a]">${escapeHtml(asp.code)}</span>
                    <h5 class="skpm-serif text-lg sm:text-xl font-bold text-white">${escapeHtml(asp.title)}</h5>
                  </div>

                  <div class="space-y-2.5">
                    ${filteredItems.map((std) => {
                      const isOpen = openStandardByAspect[asp.id] === std.code || Boolean(q);
                      const stdEvCount = std.actions.reduce((sum, a) => sum + ((evidenceMap[a.id] || []).length), 0);
                      const stdDoneCount = std.actions.filter((a) => (evidenceMap[a.id] || []).length > 0).length;
                      const currentScore = scoreMap[std.code];

                      return `
                        <div class="rounded-xl border ${isOpen ? "border-[#c9a84c]/60 bg-[#112b52]/85" : "border-white/15 bg-[#152844]/75"} overflow-hidden transition">
                          <button type="button" onclick="window.skpmToggleAccordion('${asp.id}', '${std.code}')" class="w-full text-left px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-white/5 transition cursor-pointer">
                            <div class="flex items-start sm:items-center gap-3 min-w-0">
                              <span class="px-2 py-1 rounded bg-[#0b1f3a] border border-[#c9a84c]/35 font-mono-code text-[11px] font-bold text-[#e8c97a] shrink-0">${escapeHtml(std.code)}</span>
                              <span class="font-heading font-bold text-xs sm:text-sm text-white leading-snug">${escapeHtml(std.title)}</span>
                            </div>
                            <div class="flex items-center gap-2 shrink-0">
                              ${typeof currentScore === "number" ? `<span class="hidden sm:inline-block px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/35 text-emerald-300 font-mono-code text-[10px] font-bold">Skor ${currentScore}</span>` : ""}
                              <span class="px-2.5 py-0.5 rounded-full ${stdEvCount > 0 ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/35" : "bg-white/10 text-slate-300 border border-white/15"} font-mono-code text-[10px] font-bold whitespace-nowrap">
                                ${stdEvCount} eviden (${stdDoneCount}/${std.actions.length})
                              </span>
                              <i class="fa-solid fa-play text-[10px] text-[#e8c97a] transition-transform duration-200 ${isOpen ? "rotate-90" : ""}"></i>
                            </div>
                          </button>

                          ${isOpen ? `
                            <div class="px-4 pb-4 pt-2 border-t border-white/10 space-y-4">
                              <div class="p-3 rounded-lg bg-[#0b1f3a]/75 border-l-2 border-[#c9a84c] text-xs text-slate-200 leading-relaxed">
                                <span class="font-mono-code text-[10px] font-bold uppercase text-[#e8c97a] block mb-1">Tindakan Untuk Mencapai Standard</span>
                                ${escapeHtml(std.tindakanStandard)}
                              </div>

                              <!-- Pemilih Skor Kendiri (Edit hanya untuk SU unit berkaitan) -->
                              <div class="flex items-center justify-between flex-wrap gap-2 bg-[#0b1f3a]/60 rounded-lg px-3 py-2 border border-white/10">
                                <span class="text-[11px] font-bold text-slate-300">Skor Kendiri Standard ${escapeHtml(std.code)}:</span>
                                <div class="flex items-center gap-1.5">
                                  ${[0, 1, 2, 3, 4].map((num) => {
                                    const active = currentScore === num;
                                    if (editable) {
                                      return `<button type="button" onclick="window.skpmSetScore('${std.code}', ${num})" class="w-7 h-7 rounded-lg font-mono-code text-xs font-extrabold transition cursor-pointer ${active ? "bg-[#c9a84c] text-[#0b1f3a] shadow" : "bg-white/10 text-slate-200 hover:bg-white/20"}">${num}</button>`;
                                    }
                                    return `<span class="w-7 h-7 rounded-lg font-mono-code text-xs font-extrabold inline-flex items-center justify-center ${active ? "bg-[#c9a84c] text-[#0b1f3a]" : "bg-white/5 text-slate-500"}">${num}</span>`;
                                  }).join("")}
                                </div>
                              </div>

                              <!-- Senarai Tindakan Penskoran (a, b, c, d) -->
                              <div class="space-y-2.5">
                                ${std.actions.map((act) => {
                                  const evList = evidenceMap[act.id] || [];
                                  return `
                                    <div class="rounded-xl bg-[#0b1f3a]/90 border border-white/10 p-3.5 space-y-3">
                                      <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                                        <div class="flex items-start gap-2.5 min-w-0">
                                          <span class="w-6 h-6 rounded-md bg-[#c9a84c]/20 border border-[#c9a84c]/45 text-[#e8c97a] font-mono-code text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">${escapeHtml(act.letter)}</span>
                                          <div class="min-w-0">
                                            <div class="font-heading font-bold text-xs text-white">${escapeHtml(act.title)}</div>
                                            <p class="text-[11px] text-slate-300 mt-0.5 leading-relaxed">${escapeHtml(act.desc)}</p>
                                          </div>
                                        </div>

                                        ${editable ? `
                                          <button type="button" onclick="window.skpmOpenEvidenceModal('${currentUnitKey}', '${act.id}', '${escapeHtml(std.code + " (" + act.letter + ") — " + act.title).replace(/'/g, "\\'")}')" class="px-3 py-1.5 rounded-lg bg-[#c9a84c] hover:bg-[#e8c97a] text-[#0b1f3a] text-[11px] font-extrabold inline-flex items-center gap-1.5 shrink-0 self-start cursor-pointer transition">
                                            <span>📎 Tambah Eviden</span>
                                            <span class="px-1.5 py-0.2 rounded-full bg-[#0b1f3a] text-[#e8c97a] font-mono-code text-[10px]">${evList.length}</span>
                                          </button>
                                        ` : `
                                          <span class="px-2.5 py-1 rounded-lg bg-white/10 text-slate-200 font-mono-code text-[10px] font-bold shrink-0 self-start">
                                            📎 ${evList.length} Eviden
                                          </span>
                                        `}
                                      </div>

                                      ${evList.length ? `
                                        <div class="space-y-1.5 pl-0 sm:pl-8">
                                          ${evList.map((ev, idx) => `
                                            <div class="rounded-lg bg-emerald-950/50 border border-emerald-400/25 px-3 py-2 flex items-start justify-between gap-2.5 text-xs">
                                              <div class="min-w-0 flex-1">
                                                <div class="flex items-center gap-2 flex-wrap">
                                                  <span>${getFileEmoji(ev.type, ev.filename)}</span>
                                                  ${ev.url ? `
                                                    <a href="${escapeHtml(ev.url)}" target="_blank" rel="noopener noreferrer" class="font-mono-code text-[11px] font-bold text-[#7ee8a2] hover:underline break-all">
                                                      ${escapeHtml(ev.filename || ev.url)} <i class="fa-solid fa-arrow-up-right-from-square text-[9px] ml-0.5"></i>
                                                    </a>
                                                  ` : `
                                                    <span class="font-mono-code text-[11px] font-bold text-[#7ee8a2] break-all">${escapeHtml(ev.filename || "Catatan Eviden")}</span>
                                                  `}
                                                </div>
                                                ${ev.note ? `<p class="text-[11px] text-slate-200 mt-1 leading-relaxed">${escapeHtml(ev.note)}</p>` : ""}
                                                <div class="font-mono-code text-[10px] text-slate-400 mt-1">${escapeHtml(ev.date || "")}</div>
                                              </div>
                                              ${editable ? `
                                                <button type="button" onclick="window.skpmDeleteEvidence('${currentUnitKey}', '${act.id}', ${idx})" class="w-6 h-6 rounded-md bg-red-500/20 hover:bg-red-500 text-red-200 hover:text-white flex items-center justify-center text-[10px] shrink-0 cursor-pointer transition" title="Padam eviden">
                                                  <i class="fa-solid fa-xmark"></i>
                                                </button>
                                              ` : ""}
                                            </div>
                                          `).join("")}
                                        </div>
                                      ` : `
                                        <div class="pl-0 sm:pl-8 text-[11px] italic text-slate-400">Belum ada rekod eviden direkodkan bagi tindakan ini.</div>
                                      `}
                                    </div>
                                  `;
                                }).join("")}
                              </div>
                            </div>
                          ` : ""}
                        </div>
                      `;
                    }).join("")}
                  </div>
                </div>
              `;
            }).join("")}
          </div>

          <div class="pt-4 border-t border-white/10 text-center text-[11px] text-slate-400 space-y-1.5">
            <div><strong class="text-[#e8c97a]">SKPM Kualiti@Sekolah</strong> · ${escapeHtml(inst.titleMain)}: ${escapeHtml(inst.titleGold)} · SK Ranggu Tawau (XBA3037)</div>
            <div>Berdasarkan instrumen SKPM Kualiti@Sekolah — Jemaah Nazir dan Jaminan Kualiti (JNJK), KPM</div>
            <div class="pt-1 text-[10px] text-slate-300 tracking-wide">Designed &amp; Engineered by <strong class="text-[#e8c97a]">Mohammad Fikrey Bin Abdul Gapar</strong></div>
          </div>
        </div>
      </div>
    `;
  };

  function rerenderActive() {
    const host = document.getElementById("unitSkpmContainer");
    if (host) window.renderSkpmUnitSystem(host, currentUnitKey);
  }

  window.skpmToggleAccordion = function (aspectId, stdCode) {
    openStandardByAspect[aspectId] = openStandardByAspect[aspectId] === stdCode ? null : stdCode;
    rerenderActive();
  };

  window.skpmSetSearch = function (val) {
    currentSearchQuery = val || "";
    rerenderActive();
  };

  window.skpmSetFilter = function (filter) {
    currentStatusFilter = filter || "all";
    rerenderActive();
  };

  window.skpmSetScore = function (stdCode, score) {
    if (!canEditUnit(currentUnitKey)) {
      notify("Akses ditolak: Hanya SU pengurusan ini boleh menetapkan skor kendiri.");
      return;
    }
    scoreMap[stdCode] = score;
    saveScoreStorage();
    notify(`Skor kendiri Standard ${stdCode} dikemas kini kepada ${score}.`);
    rerenderActive();
  };

  window.skpmDeleteEvidence = function (unitKey, actionId, idx) {
    if (!canEditUnit(unitKey)) {
      notify("Akses ditolak: Hanya SU pengurusan ini boleh memadam eviden.");
      return;
    }
    const list = evidenceMap[actionId] || [];
    if (idx >= 0 && idx < list.length) {
      list.splice(idx, 1);
      evidenceMap[actionId] = list;
      saveEvidenceStorage();
      notify("Rekod eviden berjaya dipadam.");
      rerenderActive();
    }
  };

  window.skpmExportJson = function (unitKey) {
    const inst = SKPM_INSTRUMENTS[unitKey] || SKPM_INSTRUMENTS.pentadbiran;
    const payload = {
      school: "SK RANGGU TAWAU (XBA3037)",
      exportedAt: new Date().toISOString(),
      standard: `${inst.titleMain}: ${inst.titleGold}`,
      stats: computeUnitStats(inst),
      scores: scoreMap,
      evidence: evidenceMap
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `SKPM-${unitKey}-SKRG-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify("Fail sandaran JSON SK@S berjaya dimuat turun.");
  };

  // =========================================================================
  // MODAL TAMBAH EVIDEN (SERET & LEPAS FAIL + PAUTAN DRIVE + CATATAN)
  // =========================================================================
  function renderStagedFiles() {
    const listEl = document.getElementById("skpmStagedList");
    if (!listEl) return;
    if (!modalState.stagedFiles.length) {
      listEl.innerHTML = "";
      return;
    }
    listEl.innerHTML = modalState.stagedFiles.map((f, i) => `
      <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-emerald-950/60 border border-emerald-400/25 text-xs">
        <div class="flex items-center gap-2 min-w-0">
          <span>${getFileEmoji(f.type, f.name)}</span>
          <span class="font-mono-code text-[#7ee8a2] truncate">${escapeHtml(f.name)}</span>
          <span class="text-[10px] text-slate-400 shrink-0">${formatSize(f.size)}</span>
        </div>
        <button type="button" onclick="window.skpmRemoveStagedFile(${i})" class="text-red-300 hover:text-white px-1 cursor-pointer"><i class="fa-solid fa-xmark"></i></button>
      </div>
    `).join("");
  }

  window.skpmOpenEvidenceModal = function (unitKey, actionId, label) {
    if (!canEditUnit(unitKey)) {
      notify("Akses ditolak: Sila log masuk Kad Akses SU pengurusan ini untuk menambah eviden.");
      return;
    }
    modalState = { unitKey, actionId, actionLabel: label, stagedFiles: [] };
    const modal = document.getElementById("skpmEvidenceModal");
    if (!modal) return;
    const titleEl = document.getElementById("skpmModalTitle");
    const noteEl = document.getElementById("skpmModalNote");
    const urlEl = document.getElementById("skpmModalUrl");
    const fileInput = document.getElementById("skpmFileInput");
    if (titleEl) titleEl.textContent = label || "Tambah Eviden SK@S";
    if (noteEl) { noteEl.value = ""; noteEl.style.borderColor = ""; }
    if (urlEl) urlEl.value = "";
    if (fileInput) fileInput.value = "";
    renderStagedFiles();
    modal.classList.remove("hidden");
    modal.classList.add("flex");
  };

  window.skpmCloseEvidenceModal = function () {
    const modal = document.getElementById("skpmEvidenceModal");
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  };

  window.skpmStageFiles = function (fileList) {
    Array.from(fileList || []).forEach((f) => {
      modalState.stagedFiles.push({ name: f.name, type: f.type || "application/octet-stream", size: f.size || 0 });
    });
    renderStagedFiles();
  };

  window.skpmRemoveStagedFile = function (idx) {
    modalState.stagedFiles.splice(idx, 1);
    renderStagedFiles();
  };

  window.skpmSaveEvidence = function () {
    if (!modalState.unitKey || !canEditUnit(modalState.unitKey)) {
      notify("Akses ditolak: Sesi SU tidak sah.");
      return;
    }
    const noteEl = document.getElementById("skpmModalNote");
    const urlEl = document.getElementById("skpmModalUrl");
    const note = (noteEl?.value || "").trim();
    const url = (urlEl?.value || "").trim();

    if (!modalState.stagedFiles.length && !note && !url) {
      if (noteEl) {
        noteEl.style.borderColor = "#ff8080";
        noteEl.focus();
      }
      notify("Sila pilih fail, masukkan pautan Google Drive, atau tulis catatan eviden.");
      return;
    }

    const list = evidenceMap[modalState.actionId] || [];
    const nowStr = formatNowMalay();

    if (modalState.stagedFiles.length) {
      modalState.stagedFiles.forEach((f) => {
        list.push({
          filename: f.name,
          type: f.type,
          note,
          url,
          date: nowStr
        });
      });
    } else {
      list.push({
        filename: url ? "Pautan Eviden Digital" : "Catatan Eviden Rasmi",
        type: url ? "text/url" : "text/plain",
        note,
        url,
        date: nowStr
      });
    }

    evidenceMap[modalState.actionId] = list;
    saveEvidenceStorage();
    window.skpmCloseEvidenceModal();
    notify("Eviden SK@S berjaya disimpan!");
    rerenderActive();
  };

  // Drag & Drop Zone Binding
  document.addEventListener("DOMContentLoaded", () => {
    loadStorage();
    const dz = document.getElementById("skpmDropZone");
    if (dz) {
      dz.addEventListener("dragover", (e) => {
        e.preventDefault();
        dz.classList.add("border-[#c9a84c]", "bg-[#c9a84c]/15");
      });
      dz.addEventListener("dragleave", () => {
        dz.classList.remove("border-[#c9a84c]", "bg-[#c9a84c]/15");
      });
      dz.addEventListener("drop", (e) => {
        e.preventDefault();
        dz.classList.remove("border-[#c9a84c]", "bg-[#c9a84c]/15");
        if (e.dataTransfer && e.dataTransfer.files) {
          window.skpmStageFiles(e.dataTransfer.files);
        }
      });
    }
  });
})();
