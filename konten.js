/* == FILE KONTEN BKD — ADMIN EDIT DI SINI == */
/*
 * FILE KONTEN WEBSITE BKD
 * -----------------------
 * Semua teks dan data website ada di file ini, di dalam objek window.BKD_KONTEN.
 * Untuk memperbarui website, admin cukup mengedit file ini saja — TIDAK perlu
 * membuka index.html. Setelah disimpan dan diunggah, halaman otomatis memakai
 * isi terbaru dari file ini.
 *
 * Catatan:
 * - Tanda {instansi}, {pemerintah}, {kepala}, {alamatSingkat} di dalam teks
 *   akan diganti otomatis dengan nilai dari bagian "identitas" di bawah.
 * - Panel "Sesuaikan Template" di website tetap bisa menimpa identitas secara
 *   per-browser; nilai di file inilah bawaannya, dan tombol reset di panel
 *   mengembalikan tampilan ke nilai di file ini.
 */
window.BKD_KONTEN = {

  /* ---------- IDENTITAS INSTANSI ---------- */
  identitas: {
    instansi: "Badan Kepegawaian Daerah",
    pemerintah: "Pemerintah Kota Bandar Lampung",
    pemerintahSingkat: "Pemkot Bandar Lampung",
    kepala: "Nama Kepala Badan",
    alamat: "Jl. Merdeka No. 1, Kota Bandar Lampung",
    telepon: "(0721) 000-000",
    email: "bkd@bandarlampungkota.go.id"
  },

  /* ---------- HERO (BAGIAN PALING ATAS) ---------- */
  hero: {
    judul: "Melayani ASN dengan <em>cepat, transparan,</em> dan akuntabel",
    lead: "Selamat datang di portal {instansi} {pemerintah}. Temukan layanan kepegawaian, pengumuman seleksi, jadwal, dan dokumen resmi dalam satu tempat.",
    keteranganFoto: "Kantor {instansi} — {alamatSingkat}"
  },

  /* ---------- STATISTIK RINGKAS (ANGKA DI BAWAH HERO) ---------- */
  statistik: [
    { angka: 4852, label: "Total ASN (PNS & PPPK)" },
    { angka: 96, label: "Perangkat Daerah Dilayani" },
    { angka: 1240, label: "Usulan Diproses Tahun Ini" },
    { angka: 98, akhiran: "%", label: "Indeks Kepuasan Layanan" }
  ],

  /* ---------- PROFIL ---------- */
  profilIntro: "Mengenal {instansi} — tugas, visi, dan struktur organisasinya.",

  sambutan: {
    kutipan: "“Pengelolaan kepegawaian yang profesional adalah fondasi birokrasi yang melayani. Kami berkomitmen menghadirkan layanan yang mudah diakses, pasti waktunya, dan bebas pungutan.”",
    paragraf: [
      "Assalamu’alaikum warahmatullahi wabarakatuh. Selamat datang di portal resmi {instansi} {pemerintah}. Website ini kami hadirkan sebagai sarana informasi dan layanan bagi seluruh Aparatur Sipil Negara serta masyarakat.",
      "Melalui portal ini, ASN dapat memantau pengumuman kenaikan pangkat, mutasi, pensiun, hingga seleksi PPPK secara terbuka. Kritik dan saran Anda sangat kami harapkan demi perbaikan layanan ke depan."
    ]
  },

  visiMisi: {
    visi: "“Terwujudnya Aparatur Sipil Negara yang profesional, berintegritas, dan berorientasi pada pelayanan publik di lingkungan {pemerintah}.”",
    misi: [
      "Menyelenggarakan manajemen ASN berbasis sistem merit secara transparan dan akuntabel.",
      "Meningkatkan kompetensi dan kesejahteraan aparatur melalui pengembangan karier yang terencana.",
      "Menghadirkan layanan kepegawaian digital yang cepat, mudah, dan pasti.",
      "Memperkuat data dan informasi kepegawaian yang akurat dan terpadu."
    ]
  },

  tugasFungsi: {
    tugas: "{instansi} mempunyai tugas membantu Kepala Daerah dalam penyusunan kebijakan dan pengoordinasian administratif terhadap pelaksanaan tugas perangkat daerah di bidang kepegawaian.",
    fungsi: [
      "Perumusan kebijakan teknis bidang pengadaan, pengembangan, mutasi, dan pemberhentian ASN.",
      "Pelaksanaan pengadaan, kenaikan pangkat, mutasi, dan pensiun pegawai.",
      "Pembinaan disiplin, penilaian kinerja, dan pemberian penghargaan bagi ASN.",
      "Pengelolaan sistem informasi dan data kepegawaian daerah.",
      "Pelaksanaan administrasi dan kesekretariatan badan."
    ]
  },

  struktur: {
    intro: "Susunan organisasi {instansi} berdasarkan peraturan daerah tentang pembentukan dan susunan perangkat daerah:",
    baris: [
      [
        { judul: "Kepala Badan", keterangan: "{kepala}", utama: true }
      ],
      [
        { judul: "Sekretariat", keterangan: "Sekretaris Badan" }
      ],
      [
        { judul: "Bidang Pengadaan & Informasi", keterangan: "Pengadaan, data & SIMPEG" },
        { judul: "Bidang Mutasi & Promosi", keterangan: "Mutasi, kepangkatan, pensiun" },
        { judul: "Bidang Pengembangan Kompetensi", keterangan: "Diklat & penilaian kinerja" },
        { judul: "Bidang Pembinaan & Disiplin", keterangan: "Disiplin & penghargaan" }
      ],
      [
        { judul: "Subbagian Umum & Kepegawaian", keterangan: "Di bawah Sekretariat" },
        { judul: "Subbagian Perencanaan & Keuangan", keterangan: "Di bawah Sekretariat" },
        { judul: "Kelompok Jabatan Fungsional", keterangan: "Analis SDM Aparatur, dsb." }
      ]
    ]
  },

  /* ---------- LAYANAN KEPEGAWAIAN ---------- */
  layanan: [
    { id: "kp", icon: "pangkat", nama: "Kenaikan Pangkat", kata: "kenaikan pangkat kp reguler pilihan golongan",
      ringkas: "Pengusulan kenaikan pangkat reguler dan pilihan bagi PNS sesuai periode April dan Oktober.",
      waktu: "14 hari kerja", biaya: "Gratis",
      syarat: ["SK pangkat terakhir", "SKP dua tahun terakhir bernilai baik", "Fotokopi ijazah terakhir (untuk KP penyesuaian ijazah)", "Surat pengantar dari perangkat daerah asal", "Daftar riwayat hidup singkat"],
      alur: ["ASN menyerahkan berkas ke pengelola kepegawaian perangkat daerah.", "Perangkat daerah mengusulkan secara kolektif melalui aplikasi kepegawaian.", "BKD memverifikasi kelengkapan dan mengusulkan ke BKN/Kanreg.", "SK kenaikan pangkat diterbitkan dan diserahkan melalui perangkat daerah."] },
    { id: "mutasi", icon: "mutasi", nama: "Mutasi Pegawai", kata: "mutasi pindah tugas antar perangkat daerah rotasi",
      ringkas: "Perpindahan tugas antar perangkat daerah maupun antar daerah, termasuk mutasi masuk dan keluar.",
      waktu: "10 hari kerja", biaya: "Gratis",
      syarat: ["Surat permohonan mutasi bermeterai", "Persetujuan pimpinan perangkat daerah asal dan tujuan", "SK pangkat dan SK jabatan terakhir", "Penilaian prestasi kerja satu tahun terakhir", "Surat keterangan tidak sedang menjalani hukuman disiplin"],
      alur: ["Pemohon mengajukan permohonan melalui perangkat daerah asal.", "BKD melakukan telaahan kebutuhan dan formasi.", "Rapat tim penilai kinerja/baperjakat untuk mutasi jabatan.", "SK mutasi diterbitkan oleh Pejabat Pembina Kepegawaian."] },
    { id: "pensiun", icon: "pensiun", nama: "Usul Pensiun", kata: "pensiun bup batas usia pensiun janda duda taspen",
      ringkas: "Pengusulan pensiun BUP, pensiun janda/duda, dan pensiun atas permintaan sendiri bagi PNS.",
      waktu: "15 hari kerja", biaya: "Gratis",
      syarat: ["Surat pengantar perangkat daerah (diusulkan 12 bulan sebelum BUP)", "Fotokopi SK CPNS, SK PNS, dan SK pangkat terakhir", "Fotokopi KTP, KK, dan buku nikah", "Daftar susunan keluarga", "Pas foto terbaru ukuran 3×4 sebanyak 5 lembar"],
      alur: ["Perangkat daerah mengusulkan calon pensiun ke BKD.", "BKD memverifikasi masa kerja dan kelengkapan berkas.", "Usulan diteruskan ke BKN untuk penetapan pertimbangan teknis.", "SK pensiun diterbitkan; hak pensiun diproses melalui PT Taspen."] },
    { id: "cuti", icon: "cuti", nama: "Cuti Pegawai", kata: "cuti tahunan sakit melahirkan alasan penting besar cltn",
      ringkas: "Fasilitasi cuti tahunan, cuti besar, cuti sakit, cuti melahirkan, dan cuti karena alasan penting.",
      waktu: "3 hari kerja", biaya: "Gratis",
      syarat: ["Formulir permintaan cuti yang ditandatangani atasan langsung", "Surat keterangan dokter (untuk cuti sakit lebih dari 2 hari)", "Surat keterangan kelahiran (untuk cuti melahirkan)", "Dokumen pendukung alasan penting sesuai ketentuan"],
      alur: ["ASN mengisi formulir cuti dan meminta persetujuan atasan langsung.", "Pengelola kepegawaian mencatat sisa hak cuti.", "Untuk cuti besar dan CLTN, persetujuan melalui BKD.", "Surat izin cuti diterbitkan dan diarsipkan pada data kepegawaian."] },
    { id: "karpeg", icon: "karpeg", nama: "Kartu Pegawai & Karis/Karsu", kata: "karpeg karis karsu kartu pegawai istri suami hilang rusak",
      ringkas: "Pembuatan kartu pegawai baru, penggantian kartu hilang/rusak, serta kartu istri (Karis) dan kartu suami (Karsu).",
      waktu: "7 hari kerja", biaya: "Gratis",
      syarat: ["Fotokopi SK CPNS dan SK PNS", "Pas foto terbaru 3×4 sebanyak 3 lembar", "Surat keterangan kehilangan dari kepolisian (bila kartu hilang)", "Fotokopi buku nikah dan KK (untuk Karis/Karsu)"],
      alur: ["Pemohon menyerahkan berkas ke loket BKD atau melalui perangkat daerah.", "BKD memverifikasi data pada sistem informasi kepegawaian.", "Kartu dicetak/diusulkan ke BKN sesuai kewenangan.", "Kartu diserahkan kepada pemohon dengan tanda terima."] },
    { id: "diklat", icon: "diklat", nama: "Pengembangan Kompetensi", kata: "diklat pelatihan bimbingan teknis bimtek tugas belajar izin belajar kompetensi",
      ringkas: "Pendaftaran pelatihan kepemimpinan, pelatihan teknis/fungsional, bimbingan teknis, serta fasilitasi tugas belajar dan izin belajar.",
      waktu: "5 hari kerja", biaya: "Gratis",
      syarat: ["Surat usulan dari perangkat daerah", "Analisis kebutuhan pengembangan kompetensi", "Fotokopi SK pangkat terakhir dan ijazah terakhir", "Surat pernyataan kesediaan mengikuti ketentuan tugas belajar (bila relevan)"],
      alur: ["Perangkat daerah mengusulkan peserta sesuai kuota dan kebutuhan.", "BKD menyeleksi dan menetapkan peserta pelatihan.", "Peserta mengikuti pelatihan di lembaga penyelenggara terakreditasi.", "Sertifikat dicatat dalam riwayat pengembangan kompetensi ASN."] },
    { id: "penghargaan", icon: "disiplin", nama: "Penghargaan & Disiplin", kata: "satyalancana penghargaan disiplin hukuman sanksi satya lencana karya satya",
      ringkas: "Pengusulan Satyalancana Karya Satya, tanda kehormatan, serta konsultasi pembinaan dan penegakan disiplin ASN.",
      waktu: "10 hari kerja", biaya: "Gratis",
      syarat: ["Daftar riwayat hidup dan riwayat jabatan", "Fotokopi SK pangkat terakhir", "Surat pernyataan tidak pernah dijatuhi hukuman disiplin sedang/berat", "SKP dua tahun terakhir"],
      alur: ["Perangkat daerah mengusulkan calon penerima penghargaan.", "BKD memverifikasi masa kerja dan rekam jejak disiplin.", "Usulan diteruskan sesuai jenjang kewenangan pemberian penghargaan.", "Penyematan dilakukan pada upacara resmi yang ditentukan."] },
    { id: "simpeg", icon: "data", nama: "Data & Informasi Kepegawaian", kata: "simpeg data peremajaan myasn sapk perubahan data informasi",
      ringkas: "Peremajaan data ASN, perubahan elemen data, dan bantuan kendala akses aplikasi MyASN/SIASN.",
      waktu: "3 hari kerja", biaya: "Gratis",
      syarat: ["Fotokopi dokumen pendukung perubahan data (ijazah, KK, akta, dsb.)", "Tangkapan layar kendala aplikasi (bila melaporkan gangguan)", "Surat pengantar perangkat daerah untuk perubahan data pokok"],
      alur: ["ASN mengajukan permohonan melalui pengelola kepegawaian atau loket BKD.", "Petugas memvalidasi dokumen pendukung.", "Data diperbarui pada sistem informasi kepegawaian daerah dan diteruskan ke SIASN.", "Pemohon menerima konfirmasi perubahan data."] }
  ],

  /* ---------- PENGUMUMAN RESMI ---------- */
  pengumuman: [
    { tgl: "25", bln: "Nov 2026", badge: "seleksi", label: "Seleksi",
      judul: "Hasil Seleksi Administrasi Pengadaan PPPK Tahun Anggaran 2026",
      isi: "Peserta yang dinyatakan lulus seleksi administrasi dapat mencetak kartu ujian melalui akun SSCASN masing-masing. Masa sanggah dibuka selama tiga hari sejak pengumuman ini diterbitkan.",
      surat: "Nomor: 810/000/BKD/XI/2026" },
    { tgl: "18", bln: "Nov 2026", badge: "layanan", label: "Layanan",
      judul: "Batas Akhir Pengusulan Kenaikan Pangkat Periode 1 April 2027",
      isi: "Perangkat daerah diminta menyampaikan usul kenaikan pangkat periode 1 April 2027 paling lambat tanggal 15 Desember 2026 melalui aplikasi kepegawaian. Usulan yang masuk setelah batas waktu diproses pada periode berikutnya.",
      surat: "Nomor: 823/000/BKD/XI/2026" },
    { tgl: "10", bln: "Nov 2026", badge: "umum", label: "Umum",
      judul: "Jadwal Pemeriksaan Kesehatan Berkala bagi ASN Tahun 2026",
      isi: "Pemeriksaan kesehatan berkala dilaksanakan di RSUD setempat sesuai jadwal per perangkat daerah. ASN wajib membawa kartu pegawai dan hasil pemeriksaan tahun sebelumnya.",
      surat: "Nomor: 440/000/BKD/XI/2026" },
    { tgl: "02", bln: "Nov 2026", badge: "layanan", label: "Layanan",
      judul: "Pemutakhiran Data Keluarga pada Aplikasi MyASN",
      isi: "Seluruh ASN diminta memeriksa dan memutakhirkan data keluarga (pasangan dan anak) pada aplikasi MyASN paling lambat akhir bulan ini, sebagai dasar pembayaran tunjangan dan penerbitan Karis/Karsu.",
      surat: "Nomor: 800/000/BKD/XI/2026" }
  ],

  /* ---------- BERITA & KEGIATAN ---------- */
  beritaIntro: "Dokumentasi kegiatan dan informasi terbaru dari {instansi}.",

  berita: [
    { img: "assets/berita-apel.jpg", alt: "Barisan ASN berseragam khaki mengikuti apel pagi di halaman kantor",
      tanggal: "24 November 2026", judul: "Apel Pagi Gabungan: Kepala BKD Tekankan Disiplin dan Netralitas ASN",
      ringkas: "Apel pagi gabungan diikuti ratusan ASN dari seluruh perangkat daerah. Dalam arahannya, Kepala BKD menekankan disiplin jam kerja dan netralitas ASN dalam setiap tahapan pelayanan publik.",
      isi: ["Apel pagi gabungan dilaksanakan di halaman kantor bupati dan diikuti ASN dari seluruh perangkat daerah. Kegiatan ini menjadi sarana konsolidasi sekaligus pengingat komitmen pelayanan kepada masyarakat.",
            "Dalam arahannya, Kepala BKD menyampaikan tiga hal: kedisiplinan kehadiran sebagai cerminan integritas, percepatan layanan administrasi kepegawaian, serta kewajiban menjaga netralitas ASN.",
            "“Setiap berkas yang masuk adalah amanah. Selesaikan tepat waktu, layani dengan ramah, dan jangan pernah meminta imbalan dalam bentuk apa pun,” tegasnya di hadapan peserta apel.",
            "Apel ditutup dengan penyerahan simbolis SK kenaikan pangkat kepada perwakilan ASN yang naik pangkat pada periode berjalan."] },
    { img: "assets/berita-rapat.jpg", alt: "Rapat koordinasi pejabat pemerintah daerah di ruang rapat dengan lambang Garuda",
      tanggal: "17 November 2026", judul: "Rapat Koordinasi Manajemen ASN Bahas Pemetaan Talenta Daerah",
      ringkas: "BKD menggelar rapat koordinasi dengan seluruh pengelola kepegawaian perangkat daerah untuk menyelaraskan pemetaan talenta dan rencana suksesi jabatan.",
      isi: ["Badan Kepegawaian Daerah menggelar rapat koordinasi manajemen ASN yang dihadiri pengelola kepegawaian dari seluruh perangkat daerah. Agenda utama rapat adalah pemetaan talenta dan penyusunan rencana suksesi jabatan pimpinan tinggi serta administrator.",
            "Pemetaan talenta dilakukan dengan menggabungkan hasil penilaian kinerja, rekam jejak kompetensi, dan hasil uji kompetensi yang telah diikuti ASN. Hasilnya menjadi dasar penempatan pegawai sesuai prinsip sistem merit.",
            "Selain itu, rapat membahas percepatan peremajaan data pada SIASN serta persiapan pengusulan kenaikan pangkat periode berikutnya agar tidak ada ASN yang terlambat diproses haknya.",
            "Rapat koordinasi serupa dijadwalkan berlangsung setiap triwulan sebagai forum evaluasi bersama."] },
    { img: "assets/berita-rapat2.jpg", alt: "Peserta bimbingan teknis kepegawaian mengikuti sesi materi di ruang pertemuan",
      tanggal: "9 November 2026", judul: "Bimtek Pengelola Kepegawaian: Percepatan Layanan Digital di Perangkat Daerah",
      ringkas: "Sebanyak 60 pengelola kepegawaian mengikuti bimbingan teknis pemanfaatan aplikasi layanan digital, termasuk penanganan kendala MyASN dan peremajaan data.",
      isi: ["Sebanyak 60 pengelola kepegawaian dari perangkat daerah dan kecamatan mengikuti bimbingan teknis (bimtek) layanan kepegawaian digital yang diselenggarakan BKD selama dua hari.",
            "Materi bimtek meliputi tata cara pengusulan kenaikan pangkat secara elektronik, peremajaan data pada SIASN, penanganan kendala akses MyASN, serta standar pelayanan dan pengelolaan arsip digital.",
            "Para peserta juga melakukan praktik langsung menyelesaikan studi kasus layanan yang paling sering diajukan ASN, seperti perubahan data keluarga dan penggantian kartu pegawai.",
            "Melalui bimtek ini, waktu penyelesaian layanan di tingkat perangkat daerah diharapkan semakin singkat dan seragam."] }
  ],

  /* ---------- AGENDA TERDEKAT ---------- */
  agenda: [
    { tgl: "09", bln: "Des", judul: "Ujian dinas & ujian penyesuaian ijazah", detail: "Aula BKD · pukul 08.00 WIB" },
    { tgl: "12", bln: "Des", judul: "Sosialisasi penilaian kinerja ASN (e-Kinerja)", detail: "Daring melalui Zoom · pukul 09.00 WIB" },
    { tgl: "15", bln: "Des", judul: "Batas usul kenaikan pangkat periode April 2027", detail: "Melalui aplikasi kepegawaian · pukul 23.59 WIB" },
    { tgl: "19", bln: "Des", judul: "Penyerahan SK pensiun periode Januari 2027", detail: "Aula BKD · pukul 09.00 WIB" }
  ],

  /* ---------- UNDUHAN & FORMULIR ---------- */
  unduhan: [
    { nama: "Formulir Usul Kenaikan Pangkat", meta: "Dokumen teks · format F-KP-01" },
    { nama: "Formulir Permintaan dan Pemberian Cuti", meta: "Dokumen teks · format F-CT-01" },
    { nama: "Formulir Usul Pensiun BUP", meta: "Dokumen teks · format F-PN-01" },
    { nama: "Daftar Riwayat Hidup (DRH) ASN", meta: "Dokumen teks · format F-DRH-01" },
    { nama: "Surat Pernyataan Tidak Sedang Menjalani Hukuman Disiplin", meta: "Dokumen teks · format F-PD-01" },
    { nama: "Standar Pelayanan BKD (Maklumat Pelayanan)", meta: "Dokumen teks · SP-BKD-2026" }
  ],

  /* ---------- DATA GRAFIK ASN PER GOLONGAN ---------- */
  golongan: [
    { label: "Gol. I", nilai: 214, warna: "#1a5296" },
    { label: "Gol. II", nilai: 1186, warna: "#1a5296" },
    { label: "Gol. III", nilai: 2438, warna: "#1a5296" },
    { label: "Gol. IV", nilai: 786, warna: "#1a5296" },
    { label: "PPPK", nilai: 228, warna: "#c19a2e" }
  ]
};
