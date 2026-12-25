PANDUAN WEBSITE (UNTUK PEMULA)
==============================
Semua isi website diatur di SATU file: site-config.js
Buka dengan Notepad (Windows) atau TextEdit (Mac), ubah teks di antara tanda kutip "...", lalu simpan.
Jangan menghapus tanda kutip, koma, atau kurung. Setelah menyimpan, refresh index.html di browser.

CATATAN PENTING
- Semua isi awal hanyalah contoh/placeholder. Ganti dengan data asli Anda.
- Testimoni awal bertanda DEMO. Setelah diganti dengan testimoni asli, ubah testimonialsDemo menjadi false.
- Formulir kontak TIDAK mengirim email. Formulir membuka WhatsApp dengan pesan yang sudah tersusun.

1. GANTI NAMA PERUSAHAAN
   Di bagian "A. IDENTITAS PERUSAHAAN", ubah name: "..." (juga tagline, shortDesc, founded).
2. GANTI LOGO
   Simpan logo di assets/images/logo/ dengan nama logo.png (menimpa file lama),
   atau ubah logo: "assets/images/logo/nama-file-anda.png". Favicon: favicon.png.
3. GANTI GAMBAR HERO
   Taruh foto di assets/images/hero/, lalu ubah hero > image dan backgroundImage.
4. GANTI GAMBAR MESIN
   Taruh foto di assets/images/machinery/, lalu ubah image: "..." pada tiap item di machinery.
   Tambah mesin: salin satu blok { ... }, lalu tempel setelah tanda koma.
5. GANTI ABOUT US
   Ubah blok about: description, history, vision, mission, image, imageTech.
6. GANTI TESTIMONI
   Ubah blok testimonials (nama, perusahaan, jabatan, rating 1-5, text). Foto opsional.
7. GANTI NOMOR WHATSAPP
   company > whatsapp, format 62 tanpa + dan spasi. Contoh: "6281234567890" (bukan 081234567890).
8. GANTI ALAMAT DAN INFO LAIN
   company: address, phone, email, hours, website, social (Instagram dst).
   Peta: di Google Maps pilih Bagikan > Sematkan peta, salin isi src="..." ke mapsEmbedUrl.
9. GANTI WARNA
   Blok theme: primary (navy), secondary (charcoal), accent (oranye). Gunakan kode hex, mis. "#0057FF".
10. TAMBAH GAMBAR PROYEK
   Taruh foto di assets/images/projects/, lalu salin satu blok proyek di projects dan ubah isinya.
   Layanan, FAQ, dan "Why Choose Us" ditambah dengan cara yang sama. Untuk menghapus, hapus satu blok { ... }.
   Jika gambar tidak ditemukan, website otomatis menampilkan gambar pengganti.
11. MENJALANKAN WEBSITE
   Klik dua kali index.html. Tidak perlu instalasi apa pun. (Font Barlow dimuat dari internet; jika offline, font bawaan perangkat dipakai.)
12. UPLOAD KE HOSTING
   - cPanel: File Manager > public_html > Upload, lalu ekstrak. index.html harus langsung di public_html.
   - Netlify: login, Add new site > Deploy manually, seret seluruh folder.
   - GitHub Pages: upload semua file ke repository, lalu Settings > Pages > pilih branch main.

DAFTAR GAMBAR YANG PERLU DISIAPKAN
 logo/          logo.png, favicon.png
 hero/          hero-bg.jpg, hero-industrial.jpg
 about/         company.jpg, technician.jpg
 services/      9 foto layanan (nama di site-config.js)
 machinery/     7 foto mesin (nama di site-config.js)
 projects/      project-1.jpg sampai project-3.jpg
 testimonials/  t1.jpg, t2.jpg, t3.jpg (opsional)
 brands/        logo merek PNG (opsional)
 Tips: gunakan JPG, lebar maksimal 1600 px, ukuran di bawah 300 KB agar ringan.
