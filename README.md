# Sistem Manajemen Transportasi Berbasis Web

Website ini dikembangkan untuk Dinas Perhubungan Provinsi Riau, fokus pada pengembangan sistem manajemen transportasi berbasis web.

## Struktur Proyek

- `index.html`: Halaman utama website dengan desain responsif menggunakan Bootstrap
- `assets/css/style.css`: File CSS tambahan untuk kustomisasi
- `assets/js/script.js`: File JavaScript untuk interaktivitas
- `assets/images/`: Folder untuk gambar (gunakan placeholder untuk saat ini)

## Fitur Website

- **Navbar dengan Logo**: Navigasi dengan logo Dishub dan link ke semua section
- **Hero Carousel**: Slideshow gambar menarik dengan caption dan call-to-action
- **Pengantar**: Informasi tentang sistem dengan gambar placeholder
- **Video Profil**: Embed video YouTube tentang Dishub Riau
- **Layanan Publik**: Kartu layanan seperti perizinan, SIM/STNK, angkutan umum, pengaduan
- **Fitur Sistem**: Ditampilkan dalam bentuk kartu (cards) Bootstrap
- **Berita & Pengumuman**: Berita terkini dengan gambar, tanggal, dan modal detail
- **Statistik Transportasi**: Data statistik dengan animasi counter
- **Testimoni Masyarakat**: Ulasan dari pengguna layanan
- **Galeri Kegiatan**: Foto kegiatan dengan modal detail
- **FAQ**: Pertanyaan umum dalam accordion
- **Download Dokumen**: Link download formulir (placeholder)
- **Form Feedback**: Form masukan interaktif
- **Pengembangan**: Progress bar menunjukkan status pengembangan
- **Kontak**: Informasi kontak dan form sederhana
- **Footer Lengkap**: Dengan informasi kontak, link cepat, dan ikon sosial media
- **Back to Top**: Tombol kembali ke atas saat scroll
- **Modal Interaktif**: Detail berita dan galeri dalam popup modal

## Teknologi Digunakan

- HTML5
- CSS3 (dengan Bootstrap 5.3.0)
- JavaScript
- Bootstrap CDN untuk styling cepat

## Cara Menjalankan Website

### Menggunakan XAMPP (Direkomendasikan untuk Windows)

1. **Install XAMPP** (jika belum terinstall):
   - Download dari https://www.apachefriends.org/
   - Install di drive C: (default path: C:\xampp)

2. **Jalankan XAMPP Control Panel**:
   - Cari dan buka "XAMPP Control Panel" dari Start Menu atau desktop
   - Klik "Start" pada modul "Apache" (ikon hijau akan muncul)
   - Pastikan modul "MySQL" juga dijalankan jika diperlukan nanti

3. **Akses Website**:
   - Buka browser web (Chrome, Firefox, Edge, dll.)
   - Ketik alamat: `http://localhost/dishub_perizinan/`
   - Website akan terbuka

### Menggunakan Server Lokal Lain

Jika menggunakan server lain seperti WAMP atau server built-in Python:

- Pastikan folder `dishub_perizinan` berada di root directory server web
- Akses melalui `http://localhost/dishub_perizinan/` atau sesuai konfigurasi server

### Menggunakan Browser Langsung (Tidak Direkomendasikan)

- Buka file `index.html` langsung di browser
- Namun, beberapa fitur mungkin tidak berfungsi karena keterbatasan CORS dan path relatif

## Pengembangan Selanjutnya

- Tambahkan backend dengan PHP dan MySQL untuk fitur dinamis
- Integrasikan database untuk menyimpan data perizinan
- Tambahkan autentikasi pengguna
- Implementasikan dashboard admin
- Upload gambar asli ke folder `assets/images/`

## Mengganti Logo

Logo sementara menggunakan ikon Bootstrap (gedung). Untuk mengganti dengan gambar logo asli:

1. Simpan gambar logo Dishub Riau (PNG/JPG) ke folder `assets/images/` dengan nama `logo.png`
2. Ganti kode di `index.html` baris 14-16:
   ```html
   <a class="navbar-brand d-flex align-items-center" href="#">
       <img src="assets/images/logo.png" alt="Logo Dishub Riau" class="me-2 rounded" style="height: 40px;">
       Dishub Riau
   </a>
   ```
3. Jika gambar tidak load, akan muncul ikon sebagai fallback

## Gambar Website

Website menggunakan gambar relevan dari Unsplash untuk tema transportasi:

- **Carousel Hero**: Kantor pemerintah, transportasi modern, keselamatan jalan
- **Section Pengantar**: Gambar transportasi dan kendaraan
- **Berita**: Gambar terkait safety, digital, dan kereta api
- **Modal Detail**: Gambar yang sesuai dengan topik berita

## File Download

Website menyediakan dokumen yang bisa didownload di section Download:

- **formulir-perizinan.txt**: Formulir permohonan perizinan kendaraan
- **panduan-sim.txt**: Panduan pembuatan SIM baru
- **regulasi-transportasi.txt**: Regulasi transportasi Provinsi Riau
- **jadwal-angkutan.txt**: Jadwal angkutan umum

File disimpan di `assets/downloads/` dan bisa diganti dengan file PDF/Word asli.

## Form Pengajuan Online

Section "Pengajuan Online" berisi form interaktif untuk:
- Data pemohon (nama, KTP, alamat, telepon, email)
- Data kendaraan (no polisi, merk, tahun, no rangka, no mesin)
- Upload dokumen (KTP, STNK, BPKB)
- Checkbox persetujuan

Form memberikan nomor pengajuan otomatis setelah submit.

## Progressive Web App (PWA)

Website ini telah dikonfigurasi sebagai PWA sehingga bisa diakses offline di HP:

### Fitur PWA:
- **Install sebagai App**: Di browser mobile, akan muncul prompt install
- **Offline Access**: Halaman utama dan asset tersimpan di cache
- **Fast Loading**: Load dari cache untuk performa lebih cepat
- **Standalone Mode**: Tampil seperti app native tanpa browser UI

### Cara Menggunakan di HP:
1. **Buka di Browser Mobile**: Chrome/Safari di HP
2. **Akses Website**: `http://localhost/dishub_perizinan/` (atau URL hosting)
3. **Install App**: Klik "Add to Home Screen" atau prompt install
4. **Buka Offline**: App bisa dibuka tanpa internet

### File PWA:
- `manifest.json`: Konfigurasi app
- `sw.js`: Service worker untuk cache
- Icon: `assets/images/icon-192.png` dan `icon-512.png`

### Mengganti Icon:
Upload gambar icon PNG (192x192 dan 512x512) ke `assets/images/` dengan nama `icon-192.png` dan `icon-512.png`