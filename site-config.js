/* ==========================================================
   SITE-CONFIG.JS  -  PUSAT PENGATURAN WEBSITE
   Ubah teks di antara tanda kutip "..." lalu simpan file ini.
   Jangan hapus tanda koma (,) dan kutip. Semua isi di bawah
   adalah CONTOH. Ganti dengan data asli perusahaan Anda.
   Path gambar relatif terhadap index.html.
   ========================================================== */
window.SITE = {

  /* A. IDENTITAS PERUSAHAAN */
  company: {
    name: "CV Global Internusa Teknik",
    logo: "assets/images/logo/logo.png",
    favicon: "assets/images/logo/favicon.png",
    tagline: "Inverter Service & Industrial Automation",
    shortDesc: "Kami melakukan perbaikan cepat, akurat, dan bergaransi untuk semua merek industri agar produksi anda tetap berjalan tanpa downtime berkepanjangan.",
    founded: "2010",                       /* contoh: "2010" (kosong = disembunyikan) */
    address: "Jl. Raya Mastrip No. 61 RT01/RW01 Warugunung, Karangpilang, 60221, Surabaya, Jawa Timur",
    phone: "",                         /* contoh: "+62 31 0000 0000" */
    whatsapp: "6282144853636",         /* format 62..., tanpa + dan tanpa spasi. GANTI! */
    email: "globalinternusa61@gmail.com",
    website: "serviceinverterservo.com",
    hours: "Senin - Jumat, 08.00 - 17.00 WIB",
    mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.0465618121907!2d112.67760607454707!3d-7.3486685722946605!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fd61d59b9d3b%3A0x2214ebfc36f22e3e!2sPusat%20Service%20Inverter!5e0!3m2!1sen!2sus!4v1797775968845!5m2!1sen!2sus",                  /* Google Maps > Bagikan > Sematkan peta > salin isi src="..." */
    mapsUrl: "https://maps.app.goo.gl/ZBEbQ4E2k6NMnyYq9",
    social: { instagram: "", facebook: "", linkedin: "", youtube: "" }
  },

  /* B. TAMPILAN (warna dalam kode hex) */
  theme: {
    primary: "#0E2238",    /* biru navy */
    secondary: "#15181C",  /* charcoal */
    accent: "#E8600C",     /* oranye */
    background: "#FFFFFF",
    steel: "#8794A3",
    fontFamily: "'IBM Plex Sans', 'Segoe UI', Roboto, Arial, sans-serif"
  },

  /* C. HERO */
  hero: {
    kicker: "Service inverter semua merek",
    title: "Inverter Trouble? Kami Bantu Normalkan Kembali",
    subtitle: "Perbaikan inverter, otomasi industri, dan panel kontrol",
    description: "Kami melakukan perbaikan cepat, akurat, dan bergaransi untuk semua merek industri agar produksi anda tetap berjalan tanpa downtime berkepanjangan.",
    backgroundImage: "assets/images/hero/hero-bg.jpg",
    image: "assets/images/hero/hero-industrial.jpg",
    badge: "15+ tahun pengalaman",                          /* contoh: "15+ tahun pengalaman" (kosong = disembunyikan) */
    btnWhatsapp: "Hubungi Kami",
    btnWhatsappMessage: "Halo, saya ingin konsultasi service/otomasi industri.",
    btnServices: "Our Services",
    /* Papan nama di hero: baris "label: nilai". Ubah / tambah / hapus bebas. Isi dengan data ASLI Anda. */
  },

  /* Brand partner (logo di assets/images/brands/) */
  brandsTitle: "Merek yang kami tangani",
  brands: [
    { name: "Siemens",    image: "assets/images/brands/siemens.png" },
    { name: "Mitsubishi", image: "assets/images/brands/mitsubishi.png" },
    { name: "Delta",      image: "assets/images/brands/delta.png" },
    { name: "Schneider",  image: "assets/images/brands/schneider.png" },
    { name: "Omron",      image: "assets/images/brands/omron.png" },
    { name: "Yaskawa",    image: "assets/images/brands/yaskawa.png" },
    { name: "Lain-lainnya",    image: "assets/images/brands/yaskawa.png" }
  ],

  /* D. ABOUT US */
  about: {
    title: "About Us",
    name: "CV Global Internusa Teknik",
    description: "Isi deskripsi perusahaan.",
    history: "Berdiri sejak tahun 2010 di Kota Surabaya, CV Global Internusa telah berkembang menjadi perusahaan tepercaya berskala nasional yang berfokus penuh pada penyediaan solusi Jasa Service, Perbaikan (Repair), dan Pengadaan Elektronik Industri. Dengan komitmen tinggi, profesionalisme, serta dukungan tim teknisi yang ahli dan berpengalaman di bidangnya, kami bangga telah menjadi mitra andalan bagi berbagai perusahaan nasional, baik instansi pemerintah (BUMN), sektor swasta, maupun industri manufaktur di seluruh Indonesia.",
    vision: "Menjadi perusahaan penyedia solusi teknologi industri yang terpercaya dan profesional dalam bidang perbaikan, perawatan, serta penyediaan perangkat electrical dan automation, dengan mengutamakan kualitas, inovasi, dan kepuasan pelanggan.",
    mission: ["Menyediakan jasa perbaikan, perawatan, dan troubleshooting inverter serta perangkat automation industri secara profesional, tepat, dan berkualitas.", "Menyediakan produk dan solusi electrical serta automation yang berkualitas untuk mendukung efisiensi, produktivitas, dan keberlangsungan operasional industri.", "Mengutamakan kepuasan pelanggan melalui pelayanan responsif, tenaga teknis kompeten, serta hubungan kerja sama jangka panjang yang saling menguntungkan."],
    image: "assets/images/about/company.jpg",
    imageTech: "assets/images/about/technician.jpg"
  },

  /* Statistik (kosongkan "value" untuk menyembunyikan satu item) */
  stats: [
    { value: "15+", label: "Tahun pengalaman" },
    { value: "200+", label: "Proyek selesai" },
    { value: "150+", label: "Pelanggan" },
    { value: "",  label: "Teknisi" }
  ],

  /* E. SERVICES - tambah/hapus blok { ... }, */
  servicesLead: "Dari perbaikan unit hingga sistem otomasi lengkap.",
  services: [
    { name: "Inverter Repair & Maintenance", icon: "bolt",  image: "assets/images/services/inverterservice.jpg",   desc: "Perbaikan dan perawatan inverter/VFD berbagai merek." },
    { name: "Soft-Stater Service & Setting", icon: "search",image: "assets/images/services/softstaterservice.jpg", desc: "Analisis penyebab fault dan solusi cepat di lokasi." },
    { name: "PLC Service & Programming",               icon: "cpu",   image: "assets/images/services/plcservice.jpg",   desc: "Pemrograman dan modifikasi program PLC." },
    { name: "HMI Service & Setting",               icon: "screen",image: "assets/images/services/hmiservice.jpg",   desc: "Perancangan tampilan HMI untuk operator." },
    { name: "Servo-Drive Service & Setting",            icon: "gear",  image: "assets/images/services/servoservice.jpg",      desc: "Perbaikan servo drive dan motor servo." },
    { name: "Panel Electrical",      icon: "panel", image: "assets/images/services/controlpanel.jpg",     desc: "Pembuatan dan modifikasi panel kontrol seperti LVMDP, Kapasitor Bank, ATS, dll." } 
  ],
  serviceButton: "Konsultasi",

  /* G. MACHINERY GALLERY */
  machineryLead: "Perangkat yang sering kami tangani.",
  machinery: [
    { name: "Toshiba",   brand: "Toshiba",    model: "-",      category: "Inverter",    image: "assets/images/machinery/toshiba-inverter.jpg",       desc: "..." },
    { name: "ABB",   brand: "ABB",    model: "-",      category: "Inverter",    image: "assets/images/machinery/ABB-inverter.jpg",       desc: "..." },
    { name: "Allen Bradley",   brand: "Allen Bradley",    model: "-",      category: "Inverter",    image: "assets/images/machinery/allen-inverter.jpg",       desc: "..." },
    { name: "Baumuller",   brand: "Baumuller",    model: "-",      category: "Inverter",    image: "assets/images/machinery/baumuller-inverter.jpg",       desc: "..." },
    { name: "Commander",   brand: "Commander",    model: "-",      category: "Inverter",    image: "assets/images/machinery/commander-inverter.jpg",       desc: "..." },
    { name: "Cutes",   brand: "Cutes",    model: "-",      category: "Inverter",    image: "assets/images/machinery/Cutes-inverter.jpg",       desc: "..." },
    { name: "Danfoss",   brand: "Danfoss",    model: "-",      category: "Inverter",    image: "assets/images/machinery/danfoss-inverter.jpg",       desc: "..." },
    { name: "Emerson",   brand: "Emerson",    model: "-",      category: "Inverter",    image: "assets/images/machinery/Emerson-inverter.jpg",       desc: "..." },
    { name: "Eric-drive",   brand: "Eric",    model: "-",      category: "Inverter",    image: "assets/images/machinery/eric-inverter.jpg",       desc: "..." },
    { name: "Eurotherm",   brand: "Eurotherm",    model: "-",      category: "Inverter",    image: "assets/images/machinery/eurotherm-inverter.jpg",       desc: "..." },
    { name: "Hitachi",   brand: "Hitachi",    model: "-",      category: "Inverter",    image: "assets/images/machinery/hitachi-inverter.jpg",       desc: "..." },
    { name: "INVT",   brand: "INVT",    model: "-",      category: "Inverter",    image: "assets/images/machinery/invt-inverter.jpg",       desc: "..." },
    { name: "LS",   brand: "LS Electric",    model: "-",      category: "Inverter",    image: "assets/images/machinery/ls-inverter.jpg",       desc: "..." },
    { name: "Parker",   brand: "Parker",    model: "-",      category: "Inverter",    image: "assets/images/machinery/parker-inverter.jpg",       desc: "..." },
    { name: "Mitsubishi",        brand: "Mitsubishi", model: "FR-E800",  category: "Inverter",    image: "assets/images/machinery/mitsubishi-inverter.jpg", desc: "..." },
    { name: "Delta",          brand: "Delta",      model: "MS300",    category: "Inverter",    image: "assets/images/machinery/delta-inverter.jpg",       desc: "..." },
    { name: "Altivar",        brand: "Schneider",  model: "Altivar",  category: "Inverter",    image: "assets/images/machinery/schneider-altivar.jpg", desc: "..." },
    { name: "Fuji",        brand: "Fuji Electric",  model: "-",  category: "Inverter",    image: "assets/images/machinery/fuji-inverter.jpg", desc: "..." },
    { name: "Teco",        brand: "Teco",  model: "-",  category: "Inverter",    image: "assets/images/machinery/teco-inverter.jpg", desc: "..." },
    { name: "Lenze",        brand: "Lenze",  model: "-",  category: "Inverter",    image: "assets/images/machinery/lenze-inverter.jpg", desc: "..." },
    { name: "Omron PLC",      brand: "Omron",      model: "-",        category: "PLC",         image: "assets/images/machinery/omron-plc.jpg",         desc: "..." },
    { name: "Mitsubishi PLC", brand: "Mitsubishi", model: "-",        category: "PLC",         image: "assets/images/machinery/mitsubishi-plc.jpg",    desc: "..." },
    { name: "Allen PLC", brand: "Allen Bradley", model: "-",        category: "PLC",         image: "assets/images/machinery/allen-plc.jpg",    desc: "..." },
    { name: "Schneider PLC", brand: "Schneider", model: "-",        category: "PLC",         image: "assets/images/machinery/schneider-plc.jpg",    desc: "..." },
    { name: "Panasonic PLC", brand: "Panasonic", model: "-",        category: "PLC",         image: "assets/images/machinery/panasonic-plc.jpg",    desc: "..." },
    { name: "Sharp PLC", brand: "Sharp", model: "-",        category: "PLC",         image: "assets/images/machinery/sharp-plc.jpg",    desc: "..." },
    { name: "Siemens PLC", brand: "Siemens", model: "-",        category: "PLC",         image: "assets/images/machinery/siemens-plc.jpg",    desc: "..." },
    { name: "Toshiba PLC", brand: "Toshiba", model: "-",        category: "PLC",         image: "assets/images/machinery/toshiba-plc.jpg",    desc: "..." },
    { name: "Yaskawa PLC", brand: "Mitsubishi", model: "-",        category: "PLC",         image: "assets/images/machinery/yaskawa-plc.jpg",    desc: "..." },
    { name: "Yaskawa Servo Drive",    brand: "Yaskawa",    model: "-",        category: "Servo Drive", image: "assets/images/machinery/servo-Yaskawa.jpg",     desc: "..." },
    { name: "ABB Servo Drive",    brand: "ABB",    model: "-",        category: "Servo Drive", image: "assets/images/machinery/servo-abb.jpg",     desc: "..." },
    { name: "Allen Bradley Servo Drive",    brand: "Allen Bradley",    model: "-",        category: "Servo Drive", image: "assets/images/machinery/servo-allen.jpg",     desc: "..." },
    { name: "Delta Servo Drive",    brand: "Delta",    model: "-",        category: "Servo Drive", image: "assets/images/machinery/servo-delta.jpg",     desc: "..." },
    { name: "LS Servo Drive",    brand: "LS Electric",    model: "-",        category: "Servo Drive", image: "assets/images/machinery/servo-ls.jpg",     desc: "..." },
    { name: "Mitsubishi Servo Drive",    brand: "Mitsubishi",    model: "-",        category: "Servo Drive", image: "assets/images/machinery/servo-mitsubishi.jpg",     desc: "..." },
    { name: "Omron Servo Drive",    brand: "Omron",    model: "-",        category: "Servo Drive", image: "assets/images/machinery/servo-omron.jpg",     desc: "..." },
    { name: "Siemens Servo Drive",    brand: "Siemens",    model: "-",        category: "Servo Drive", image: "assets/images/machinery/servo-siemens.jpg",     desc: "..." },
    { name: "Siemens HMI",    brand: "Siemens",    model: "-",        category: "HMI Panel View", image: "assets/images/machinery/hmi-siemens.jpg",     desc: "..." },
    { name: "Allen Bradley HMI",    brand: "Allen Bradley",    model: "-",        category: "HMI Panel View", image: "assets/images/machinery/hmi-allen.jpg",     desc: "..." },
    { name: "fanuc HMI",    brand: "Fanuc",    model: "-",        category: "HMI Panel View", image: "assets/images/machinery/hmi-fanuc.jpg",     desc: "..." },
    { name: "Proface HMI",    brand: "Proface",    model: "-",        category: "HMI Panel View", image: "assets/images/machinery/hmi-proface.jpg",     desc: "..." },
    { name: "Keyence HMI",    brand: "Keyence",    model: "-",        category: "HMI Panel View", image: "assets/images/machinery/hmi-keyence.jpg",     desc: "..." },
    { name: "Rovema HMI",    brand: "Rovema",    model: "-",        category: "HMI Panel View", image: "assets/images/machinery/hmi-rovema.jpg",     desc: "..." },
    { name: "Schneider HMI",    brand: "Schneider",    model: "-",        category: "HMI Panel View", image: "assets/images/machinery/hmi-schneider.jpg",     desc: "..." },
    { name: "Weintek HMI",    brand: "Weintek",    model: "-",        category: "HMI Panel View", image: "assets/images/machinery/hmi-weintek.jpg",     desc: "..." },
    { name: "ABB Soft-Starter",    brand: "ABB",    model: "-",        category: "Soft-Starter", image: "assets/images/machinery/soft-starter-abb.jpg",     desc: "..." },
    { name: "Danfoss Soft-Starter",    brand: "Danfoss",    model: "-",        category: "Soft-Starter", image: "assets/images/machinery/soft-starter-danfoss.jpg",     desc: "..." },
    { name: "Schneider Soft-Starter",    brand: "Schneider",    model: "-",        category: "Soft-Starter", image: "assets/images/machinery/soft-starter-schneider.jpg",     desc: "..." },
    { name: "Siemens Soft-Starter",    brand: "Siemens",    model: "-",        category: "Soft-Starter", image: "assets/images/machinery/soft-starter-siemens.jpg",     desc: "..." },
    { name: "Eurotherm DC-Driver",    brand: "Eurotherm",    model: "-",        category: "DC-Driver", image: "assets/images/machinery/dc-drive-Eurotherm.jpg",     desc: "..." },
    { name: "Siemens DC-Driver",    brand: "Siemens",    model: "-",        category: "DC-Driver", image: "assets/images/machinery/dc-drive-siemens.jpg",     desc: "..." },
    { name: "ABB DC-Driver",    brand: "ABB",    model: "-",        category: "DC-Driver", image: "assets/images/machinery/dc-drive-abb.jpg",     desc: "..." },
    { name: "Parker DC Driver",    brand: "Parker",    model: "-",        category: "DC-Driver", image: "assets/images/machinery/dc-drive-parker.jpg",     desc: "..." }
],

  /* H. WHY CHOOSE US */
  why: [
    { icon: "users",  title: "Experienced Engineering Team", desc: "Tim teknisi yang terbiasa menangani sistem industri." },
    { icon: "headset",title: "Professional Technical Support", desc: "Pendampingan teknis sebelum dan sesudah service." },
    { icon: "tool",   title: "Reliable Repair Service", desc: "Perbaikan terstruktur dengan pengujian sebelum serah terima." },
    { icon: "shield", title: "Quality Assurance", desc: "Setiap pekerjaan diperiksa sebelum dikembalikan." },
    { icon: "tag",    title: "Competitive Pricing", desc: "Penawaran jelas sesuai kebutuhan." },
    { icon: "clock",  title: "Fast Response", desc: "Permintaan Anda ditanggapi secepat mungkin." },
    { icon: "check",  title: "Original and Quality Spare Parts", desc: "Suku cadang dengan kualitas yang dapat dipertanggungjawabkan." }
  ],

  /* I. GALERI FOTO & VIDEO - tambah/hapus blok { ... },
     type: "photo"   -> foto. Isi src dengan path gambar.
     type: "video"   -> video file (mp4). Isi src dengan path video, poster = gambar sampul (disarankan).
     type: "youtube" -> video YouTube. Isi youtube dengan KODE video saja
                        (dari youtube.com/watch?v=KODE). Sampul otomatis, atau isi poster sendiri. */
  galleryLead: "Dokumentasi pekerjaan dan peralatan kami.",
  gallery: [
    { type: "photo", src: "assets/images/gallery/foto-1.jpg" },
    { type: "video", src: "assets/videos/video-1.mp4", poster: "" },
    { type: "video", src: "assets/videos/video-2.mp4", poster: "" },
    { type: "video", src: "assets/videos/video-3.mp4", poster: "" },
    { type: "photo", src: "assets/images/gallery/foto-2.jpg" },
    { type: "photo", src: "assets/images/gallery/foto-3.jpg" },
    { type: "photo", src: "assets/images/gallery/foto-4.jpg" },
    { type: "photo", src: "assets/images/gallery/foto-5.jpg" },
    { type: "photo", src: "assets/images/gallery/foto-6.jpg" },
	{ type: "video", src: "assets/videos/video-4.mp4", poster: "" },
    { type: "video", src: "assets/videos/video-5.mp4", poster: "" },
    { type: "video", src: "assets/videos/video-6.mp4", poster: "" },
    { type: "video", src: "assets/videos/video-7.mp4", poster: "" },
    { type: "video", src: "assets/videos/video-8.mp4", poster: "" },
    { type: "photo", src: "assets/images/gallery/foto-7.jpg" },
    { type: "photo", src: "assets/images/gallery/foto-8.jpg" },
    { type: "photo", src: "assets/images/gallery/foto-9.jpg" },
	{ type: "photo", src: "assets/images/gallery/foto-10.jpg" },
	{ type: "video", src: "assets/videos/video-9.mp4", poster: "" },
    { type: "video", src: "assets/videos/video-10.mp4", poster: "" },
    { type: "video", src: "assets/videos/video-11.mp4", poster: "" },
    { type: "video", src: "assets/videos/video-12.mp4", poster: "" },
    { type: "youtube", youtube: "Mv5hHXmB2WM?si=guP-E-5jR-rPR2nm", poster: "" },
    { type: "photo", src: "assets/images/gallery/foto-3.jpg" },
	    { type: "photo", src: "assets/images/gallery/foto-3.jpg" },
    { type: "photo", src: "assets/images/gallery/foto-11.jpg" },
    { type: "photo", src: "assets/images/gallery/foto-12.jpg" },
    { type: "photo", src: "assets/images/gallery/foto-13.jpg" },
    { type: "photo", src: "assets/images/gallery/foto-14.jpg" },
    { type: "photo", src: "assets/images/gallery/foto-15.jpg" },
    { type: "photo", src: "assets/images/gallery/foto-16.jpg" },
    { type: "photo", src: "assets/images/gallery/foto-17.jpg" },
    { type: "photo", src: "assets/images/gallery/foto-18.jpg" },
    { type: "photo", src: "assets/images/gallery/foto-19.jpg" },
    { type: "photo", src: "assets/images/gallery/foto-20.jpg" },
  ],

  /* I. PROJECTS */
  projects: [
    { image: "assets/images/projects/project-1.jpg" },
    { name: "Nama Proyek 2", image: "assets/images/projects/project-2.jpg", location: "Lokasi", type: "Jenis pekerjaan", year: "2024", desc: "Contoh: isi deskripsi proyek asli." },
    { name: "Nama Proyek 2", image: "assets/images/projects/project-2.jpg", location: "Lokasi", type: "Jenis pekerjaan", year: "2024", desc: "Contoh: isi deskripsi proyek asli." },
    { name: "Nama Proyek 2", image: "assets/images/projects/project-2.jpg", location: "Lokasi", type: "Jenis pekerjaan", year: "2024", desc: "Contoh: isi deskripsi proyek asli." },
    { name: "Nama Proyek 2", image: "assets/images/projects/project-2.jpg", location: "Lokasi", type: "Jenis pekerjaan", year: "2024", desc: "Contoh: isi deskripsi proyek asli." },
    { name: "Nama Proyek 2", image: "assets/images/projects/project-2.jpg", location: "Lokasi", type: "Jenis pekerjaan", year: "2024", desc: "Contoh: isi deskripsi proyek asli." },
    { name: "Nama Proyek 2", image: "assets/images/projects/project-2.jpg", location: "Lokasi", type: "Jenis pekerjaan", year: "2024", desc: "Contoh: isi deskripsi proyek asli." },
    { name: "Nama Proyek 2", image: "assets/images/projects/project-2.jpg", location: "Lokasi", type: "Jenis pekerjaan", year: "2024", desc: "Contoh: isi deskripsi proyek asli." },
    { name: "Nama Proyek 3", image: "assets/images/projects/project-3.jpg", location: "Lokasi", type: "Jenis pekerjaan", year: "2024", desc: "Contoh: isi deskripsi proyek asli." }
  ],

  /* K. FAQ */
  faq: [
    { q: "Apakah perusahaan menerima service inverter semua merek?", a: "Kami menerima semua jenis merek inverter, contohnya seperti Toshiba, ABB, Altivar, Mitsubishi, dll." },
    { q: "Apakah menerima perbaikan inverter?", a: "Ya, kami menerima perbaikan inverter selama prosedur pengecekan dan konsultasi telah diberlakukan." },
    { q: "Apakah tersedia konsultasi teknis?", a: "Ada. sebelum dilakukan pengecekan atau perbaikan, kami biasanya akan melakukan konsultasi terlebih dahulu agar kami dapat mengetahui masalah yang terjadi pada mesin anda." },
    { q: "Apakah melayani kunjungan ke lokasi pelanggan?", a: "Ya, kami akan melakukan kunjungan di daerah Surabaya dan daerah lainnya." },
    { q: "Apakah menyediakan spare parts?", a: "Kami menyediakan spare parts yang dibutuhkan di workshop kami. Jikapun ada kendala maupun kekurangan pada spare parts, kami akan menginfokan kepada anda." },
    { q: "Bagaimana cara meminta penawaran harga?", a: "Isi formulir di bagian Contact atau chat WhatsApp kami, sertakan merek, tipe, dan keluhan unit. Perlu diperhatikan bahwa kami akan melakukan analisa dan pengecekan secara total terlebih dahulu untuk memastikan kerusakan unit tersebut. setelah itu akan kami putuskan penawaran Harga sesuai dengan kerusakan." },
    { q: "Bagaimana prosedur yang dilakukan perusahaan sebelum melakukan jasa service?", a: "Chat terlebih dulu lalu kirim barangnya atau datang langsung setelah menginformasikan kami terlebih dahulu, dengan alamat yang kami sertakan lalu dilakukan proses pengecekan: 1. Diagnosa Awal – Kami akan memeriksa kondisi perangkat dan mencari penyebab masalahnya. 2. Estimasi Biaya & Persetujuan – Setelah diagnosa, kami akan memberikan estimasi biaya sebelum pengerjaan dimulai. 3. Perbaikan & Penggantian Komponen – Jika disetujui, kami mulai proses repair dan penggantian suku cadang jika diperlukan. 4. Pengujian & Quality Control – Setelah diperbaiki, kami melakukan uji coba untuk memastikan perangkat bekerja optimal.  5. Pengiriman Kembali – Jika perangkat sudah lolos uji coba, kami akan kirim kembali." }
  ],

  /* L. FORMULIR - pilihan "Jenis kebutuhan" */
  needs: ["Service / perbaikan inverter", "Troubleshooting", "PLC / HMI", "Panel kontrol", "Spare parts", "Preventive maintenance", "Lainnya"]
};
