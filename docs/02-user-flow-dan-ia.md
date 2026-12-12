# 02 — Arsitektur Informasi (IA) & Alur Pengguna (User Flow)

Dokumen ini merangkum struktur navigasi aplikasi **U-Edu (Universitas Ibn Khaldun Bogor)**, daftar lengkap **44 layar final** (44 Wireframe Low-Fi dan 44 UI High-Fidelity tanpa tombol buntu), serta **5 alur pengguna utama** untuk ketiga peran pengguna: Mahasiswa, Staf Keuangan / BAAK, dan Dosen / Pengawas Ujian.

---

## 1. Struktur Navigasi (Information Architecture)

### A. Role Mahasiswa

#### Halaman Awal (Di Luar Tab Utama)
- **0.0 Onboarding (3 Slide):** Pengenalan U-Edu sebagai aplikasi akademik UIKA (jadwal kuliah, KRS, presensi QR, nilai, pengingat administrasi, dan Kartu Ujian Digital) dengan tombol *Lewati*, *Lanjut*, dan *Mulai Masuk*.
- **0.0 Login NIM SIAKAD:** Masuk menggunakan NIM dan kata sandi SIAKAD UIKA.
- **0.0b Splash Setelah Login:** Layar transisi singkat memuat data akademik sebelum masuk Beranda.

#### Navigasi Utama (5 Tab Bawah)
1. **1.0 Beranda:** Ringkasan jadwal kuliah hari ini, kartu informasi tagihan berjalan (tanpa menampilkan nominal rupiah dan dapat ditutup sementara selama lebih dari H-7 ujian) beserta pintasan *Lihat Tagihan* & *Ajukan Penangguhan*, serta menu 4×2 layanan U-Edu & SIAKAD.
   - `1.1 Notifikasi & Pengingat`: Pusat notifikasi berkala (Bulanan, H-30, H-7), status pengajuan, dan info akademik.
   - `1.2 Tagihan & No. VA`: Rincian biaya semester, tombol *Sembunyikan* nominal untuk menjaga privasi, nomor Virtual Account (salin cepat), dan pintasan pengajuan penangguhan.
2. **2.0 Akademik (Menu Umum SIAKAD):** Ringkasan IPK/SKS semester berjalan dan akses menuju:
   - `2.1 KRS`, `2.2 KHS & Nilai`, `2.3 Jadwal Kuliah`, `2.4 Presensi QR`, `2.5 Kartu Mahasiswa`, dan `2.6 Info Kampus`.
3. **3.0 Peringanan:** Informasi skema keringanan (Tunda Bayar Sementara / Cicilan Bertahap), estimasi pemeriksaan 1×24 jam kerja, panduan cara pengajuan (4 langkah), serta akses ke panduan lengkap & contoh dokumen.
   - `3.1 Form Pengajuan (4 Langkah)`:
     - `3.1.1 Cek Data & Tagihan` (terisi otomatis dari SIAKAD)
     - `3.1.2 Alasan & Jadwal Bayar` (kategori kendala, penjelasan, pilihan skema, dan tanggal sanggup bayar)
     - `3.1.3 Upload Dokumen` (1. Foto KTM/KTP Mahasiswa — Wajib; 2. Bukti Pendukung Tambahan — Opsional)
     - `3.1.4 Surat & TTD Digital` (surat pernyataan digital tanpa materai + kanvas tanda tangan digital wajib + centang persetujuan)
   - `3.2 Status Pengajuan`: Lacak tahapan pemeriksaan beserta tanggal dan jam (`Terkirim` → `Dicek Staf Keuangan` → `Disetujui / Perlu Revisi / Ditolak`).
     - `3.2.1 Revisi Data & Berkas`: Perbaikan data atau unggah ulang berkas jika diminta staf keuangan.
   - `3.3 Riwayat Pengajuan`: Arsip surat persetujuan dan catatan jadwal pelunasan.
   - `3.4 Panduan & Contoh Dokumen`: Penjelasan langkah pengajuan dan contoh foto berkas yang rapi.
4. **4.0 Exam / Ujian:** Pintu akses utama menuju Kartu Ujian Digital (kondisi terkunci jika masih bermasalah vs aktif jika sudah lunas atau disetujui penangguhannya) serta ringkasan ujian hari ini.
   - `4.1 Kartu Ujian Digital (Penuh)`: Tampilan depan seragam berwarna hijau emerald dan putih untuk semua peserta layak ujian (tanpa tulisan *Dispensasi* atau *Kartu Pengganti*), memuat foto mahasiswa, identitas, status *Aktif & Layak Ujian*, QR Code, tanda *Tersedia Offline*, dan tombol `4.1.1 Unduh / Cetak PDF Mandiri`.
   - `4.2 Jadwal Ujian`: Daftar jadwal UTS, UAS, dan ujian yang telah selesai lengkap dengan jam, ruang, jenis ujian, dan dosen pengampu.
   - `4.3 Tata Tertib Ujian`: Aturan ruang ujian dan ketentuan penggunaan kartu digital atau cetak PDF.
5. **5.0 Profil:** Identitas mahasiswa dan pengaturan akun.
   - `5.1 Atur Pengingat Pembayaran`: Sakelar aktif/nonaktif pengingat tagihan.
   - `5.2 Bantuan & Kontak BAAK`: Panduan layanan dan kontak bagian keuangan/akademik UIKA.
   - `5.3 Tentang Aplikasi U-Edu`: Informasi aplikasi dan versi.
   - `5.4 Keluar Akun`: Keluar dari sesi pengguna.

---

### B. Role Staf Keuangan / BAAK (4 Bagian Utama)
- **1.0 Dashboard & Antrean:** Ringkasan jumlah pengajuan masuk, mendesak, dan disetujui, serta daftar antrean prioritas mahasiswa dengan jadwal ujian kurang dari 48 jam.
- **2.0 Verifikasi:** Filter status pengajuan (`2.1`) dan Halaman Verifikasi Satu Layar (`2.2`) untuk memeriksa data mahasiswa, nominal tagihan, alasan, foto KTM/berkas pendukung, serta surat & tanda tangan digital dalam satu tampilan dengan aksi `2.2.1 Setujui (ACC)`, `2.2.2 Minta Revisi + Catatan`, atau `2.2.3 Tolak + Alasan`.
- **3.0 Pengingat Bayar:** Pengaturan jadwal notifikasi otomatis (Bulanan, H-30, H-7), kirim pesan pengumuman manual, dan riwayat pengiriman.
- **4.0 Rekap & Akun:** Daftar janji pelunasan mahasiswa, ekspor laporan (PDF/Excel), dan akun staf.

---

### C. Role Dosen / Pengawas Ujian (3 Tab Utama)
- **1.0 Jadwal Mengawas:** Daftar mata kuliah yang diawasi hari ini, detail ruang (`1.1`), dan daftar hadir peserta ujian (`1.2`).
- **2.0 Scan QR Ujian:** Kamera pemindai QR Kartu Ujian (`2.1`), hasil pemeriksaan kelayakan (`2.2`) yang hanya menampilkan foto, nama, NIM, dan status *Layak Ujian* (tanpa informasi status keuangan/dispensasi), serta cek manual pakai NIM (`2.3`) jika QR gagal terbaca.
- **3.0 Rekap & Akun:** Simpan dan kirim rekap kehadiran kelas (`3.1`) serta keluar akun (`3.2`).

---

## 2. Daftar Lengkap 44 Layar Final (Wireframe & UI High-Fi)

| Kode Layar | Kode Sitemap | Nama Layar | Role | Fungsi Utama | State Penting |
| --- | --- | --- | --- | --- | --- |
| `UI-OB-01` | `0.0` | Onboarding 1 (Akademik) | Mahasiswa | Memperkenalkan layanan akademik SIAKAD terpadu di U-Edu | Default, Lewati |
| `UI-OB-02` | `0.0` | Onboarding 2 (Belajar & Layanan) | Mahasiswa | Menjelaskan pantauan agenda kuliah, pengingat awal, dan layanan online | Default, Lewati |
| `UI-OB-03` | `0.0` | Onboarding 3 (Ujian Lancar) | Mahasiswa | Menjelaskan akses jadwal & Kartu Ujian Digital yang siap dipakai offline | Akhir Slide (Mulai Masuk) |
| `UI-01` | `0.0` | Login NIM SIAKAD | Mahasiswa | Autentikasi mahasiswa menggunakan NIM & kata sandi SIAKAD | Kosong, Terisi, Error Login |
| `UI-01b` | `0.0b` | Splash Setelah Login | Mahasiswa | Transisi singkat menyiapkan data akademik sebelum masuk Beranda | Loading |
| `UI-02` | `1.0` | Beranda (Home — Ada Tagihan) | Mahasiswa | Menampilkan card info tagihan (tanpa nominal), jadwal hari ini, & menu 4×2 | Ada Tagihan (> H-7 / H-7) |
| `UI-02b` | `1.0` | Beranda (Kartu Ujian Aktif) | Mahasiswa | Menampilkan kartu status aktif & layak ujian beserta pintasan ke Kartu Ujian/Jadwal | Lunas / ACC |
| `UI-03` | `1.1` | Notifikasi & Pengingat | Mahasiswa | Menampilkan pengingat pembayaran (H-30, H-7), status pengajuan, & info akademik | Belum Dibaca, Filter Tab |
| `UI-04` | `1.2` | Tagihan & No. VA | Mahasiswa | Menampilkan rincian biaya semester, privasi nominal, salin No. VA, & tombol keringanan | Nominal Tampil |
| `UI-04b` | `1.2` | Tagihan (Privasi & VA Disalin) | Mahasiswa | Menampilkan nominal tertutup (`Rp ••••••••`), tombol Tampilkan, & toast VA berhasil disalin | Nominal Disembunyikan, Toast Salin |
| `UI-05` | `3.0` | Halaman Peringanan | Mahasiswa | Menampilkan skema keringanan, panduan 4 langkah, contoh dokumen, & riwayat | Siap Ajukan, Ada Pengajuan Aktif |
| `UI-05b` | `3.4` | Panduan & Contoh Dokumen | Mahasiswa | Menampilkan ringkasan 4 langkah serta perbandingan contoh foto KTM benar vs yang dihindari | Default |
| `UI-06` | `3.1.1` | Form Langkah 1: Cek Data & Tagihan | Mahasiswa | Memastikan data diri & total tagihan dari SIAKAD sudah benar | Otomatis Terisi |
| `UI-07` | `3.1.2` | Form Langkah 2: Alasan & Jadwal Bayar | Mahasiswa | Memilih kategori kendala, mengisi alasan, skema bayar, & tanggal kesanggupan | Terisi, Validasi Kosong |
| `UI-08` | `3.1.3` | Form Langkah 3: Upload Dokumen | Mahasiswa | Mengunggah foto KTM/KTP (wajib) & bukti pendukung tambahan (opsional) | Belum Unggah, Siap Kirim |
| `UI-09` | `3.1.4` | Form Langkah 4: Surat & TTD Digital | Mahasiswa | Membaca surat pernyataan, menandatangani di kanvas digital, & menyetujui | Belum TTD, Siap Kirim |
| `UI-10` | `3.2` | Status Pengajuan (Perlu Revisi) | Mahasiswa | Memantau progres verifikasi, membaca catatan revisi staf, & tombol perbaiki data | Terkirim, Dicek, Perlu Revisi |
| `UI-10b` | `3.2` | Status Pengajuan (Disetujui / ACC) | Mahasiswa | Menampilkan konfirmasi persetujuan, timeline selesai, & tombol buka Kartu Ujian Digital | Disetujui (ACC) |
| `UI-10c` | `3.3` | Riwayat & Arsip Surat | Mahasiswa | Menampilkan daftar arsip pengajuan disetujui/lunas serta tombol unduh surat persetujuan | Filter Semua, Disetujui, Lunas |
| `UI-10d` | `3.1.4 & 3.3` | Preview Surat Persetujuan (PDF) | Mahasiswa | Menampilkan dokumen surat penangguhan lengkap beserta TTD digital & cap verifikasi | Siap Unduh, Bagikan |
| `UI-10e` | `3.2` | Status Pengajuan (Ditolak) | Mahasiswa | Menampilkan alasan penolakan dari staf keuangan dan tombol ajukan ulang jadwal baru | Ditolak + Alasan |
| `UI-11` | `4.0` | Exam — Kondisi Terkunci | Mahasiswa | Menampilkan kartu terkunci saat masih ada tagihan berjalan tanpa pengajuan ACC | Terkunci + Pintasan Tagihan/Peringanan |
| `UI-12` | `4.0` | Exam — Kondisi Aktif | Mahasiswa | Menampilkan ringkasan kartu aktif, ujian hari ini, & akses jadwal/tata tertib | Aktif (Lunas / Penangguhan ACC) |
| `UI-13` | `4.1` | Kartu Ujian Digital (Penuh) | Mahasiswa | Menampilkan kartu ujian seragam, QR Code, status offline, & cetak PDF mandiri | Online, Tersedia Offline |
| `UI-13b` | `4.1.1` | Preview Cetak PDF Kartu Ujian | Mahasiswa | Menampilkan pratinjau cetak kertas kartu ujian seragam & jadwal ujian tercetak | Siap Simpan PDF / Cetak |
| `UI-14` | `4.2 & 4.3` | Jadwal Ujian & Tata Tertib | Mahasiswa | Menampilkan tab jadwal UTS/UAS/Selesai beserta tata tertib ruang ujian | Tab UTS, UAS, Selesai |
| `UI-15` | `2.0` | Akademik (SIAKAD) | Mahasiswa | Menampilkan ringkasan semester & 6 menu layanan akademik (KRS, KHS, dll.) | Default |
| `UI-15a` | `2.1` | KRS (Kartu Rencana Studi) | Mahasiswa | Menampilkan status persetujuan dosen wali, total SKS, & daftar mata kuliah diambil | Disetujui Wali, Unduh PDF |
| `UI-15b` | `2.2` | KHS & Nilai | Mahasiswa | Menampilkan IPK kumulatif, IPS, pemilihan semester, & daftar nilai huruf per mata kuliah | Filter Semester 3–5 |
| `UI-15c` | `2.3` | Jadwal Kuliah | Mahasiswa | Menampilkan jadwal kuliah harian berdasarkan hari beserta gedung & ruang kelas | Tab Hari (Sen–Min) |
| `UI-15d` | `2.4` | Presensi QR | Mahasiswa | Menampilkan persentase kehadiran semester, kamera pemindai QR kelas, & riwayat hari ini | Scan QR, Riwayat Hadir |
| `UI-15e` | `2.5` | Kartu Mahasiswa Digital | Mahasiswa | Menampilkan KTM digital berisi foto mahasiswa, identitas UIKA, & QR akses kampus | Aktif, Simpan ke Galeri |
| `UI-15f` | `2.6` | Info Kampus | Mahasiswa | Menampilkan pengumuman resmi akademik, keuangan, dan beasiswa UIKA Bogor | Filter Semua, Akademik, Keuangan |
| `UI-16` | `5.0` | Profil Mahasiswa | Mahasiswa | Menampilkan data mahasiswa, toggle pengingat bayar, bantuan BAAK, tentang, & keluar | Pengingat Aktif / Nonaktif |
| `UI-16b` | `5.2` | Bantuan & Kontak BAAK | Mahasiswa | Menampilkan panduan lupa sandi, kontak resmi WhatsApp/email BAAK, & FAQ layanan | Default |
| `UI-16c` | `5.3` | Tentang Aplikasi U-Edu | Mahasiswa | Menampilkan logo U-Edu, versi aplikasi, daftar layanan utama, & informasi legal | Default |
| `UI-17` | `1.0` | Admin Dashboard & Antrean | Staf Keuangan | Menampilkan ringkasan harian & antrean prioritas ujian < 48 jam | Default |
| `UI-18` | `2.2` | Admin Verifikasi Satu Layar | Staf Keuangan | Memeriksa data, tagihan, berkas KTM, & surat TTD digital untuk ACC / Revisi / Tolak | ACC, Minta Revisi, Tolak |
| `UI-18b` | `3.0` | Admin Pengingat Bayar | Staf Keuangan | Mengatur jadwal pengingat otomatis (Bulanan, H-30, H-7) & kirim pengumuman manual | Jadwal Aktif, Kirim Manual |
| `UI-18c` | `4.0` | Admin Rekap & Janji Bayar | Staf Keuangan | Memantau jumlah & daftar janji pelunasan mahasiswa serta ekspor laporan PDF/Excel | Janji Aktif, Lunas, Ekspor |
| `UI-19a` | `1.0` | Pengawas Jadwal Mengawas | Pengawas Ujian | Menampilkan daftar mata kuliah & ruang ujian hari ini untuk memulai sesi scan QR | Berlangsung, Mendatang |
| `UI-19` | `2.0` | Pengawas Scan QR & Daftar Hadir | Pengawas Ujian | Memindai QR kartu ujian, verifikasi layak ujian, cek NIM manual, & kirim rekap hadir | Scan Valid, Cek NIM Manual |
| `UI-19b` | `2.3` | Pengawas Cek Manual NIM | Pengawas Ujian | Memeriksa kelayakan ujian mahasiswa menggunakan input NIM bila QR tidak terbaca | Layak Ujian, Tidak Layak |
| `UI-19c` | `3.0` | Pengawas Rekap Kehadiran | Pengawas Ujian | Menampilkan jumlah hadir/belum, daftar peserta ruang ujian, & kirim berita acara | Terverifikasi, Belum Hadir |

---

## 3. Alur Pengguna Utama (User Flow)

1. **User Flow 1 — Cek Status Ujian & Pengingat Pembayaran (Mahasiswa):** Masuk lewat notifikasi atau aplikasi (Onboarding → Login NIM → Splash → Beranda), cek status kelayakan ujian dan tagihan, lalu pilih melunasi lewat No. VA atau lanjut mengajukan penangguhan.
2. **User Flow 2 — Pengajuan Penangguhan Pembayaran (Mahasiswa):** Dari menu Peringanan, baca skema & panduan 4 langkah, isi formulir 4 tahap (Cek Data → Alasan & Jadwal → Upload KTM/KTP & Bukti Opsional → Surat & TTD Digital), pantau status pemeriksaan, perbaiki data jika diminta revisi, hingga kartu ujian aktif otomatis saat ACC.
3. **User Flow 3 — Kartu Ujian Digital & Masuk Ruang Ujian (Mahasiswa):** Buka menu Exam, buka Kartu Ujian Digital seragam (berfungsi offline) atau cetak PDF mandiri jika HP dilarang, lalu scan QR ke pengawas saat masuk ruangan.
4. **User Flow Admin — Verifikasi Pengajuan & Pengingat Pembayaran (Staf Keuangan):** Prioritaskan antrean ujian < 48 jam, periksa seluruh data + berkas KTM + surat TTD digital pada satu layar, lalu putuskan Setujui (ACC), Minta Revisi + Catatan, atau Tolak + Alasan, serta kelola jadwal pengingat tagihan.
5. **User Flow Pengawas — Scan QR Kartu Ujian & Daftar Hadir (Dosen/Pengawas):** Pilih ruang ujian, pindai QR peserta (atau cek manual NIM), lihat status *Layak Ujian* tanpa informasi keuangan mahasiswa, lalu simpan dan kirim rekap kehadiran kelas.

### Diagram Ringkas Alur Mahasiswa

```mermaid
flowchart LR
    Start[Mulai] --> Entry{Masuk dari?}
    Entry -->|Pengguna Baru| OB[UI-OB-01..03 Onboarding]
    OB --> Login[UI-01 Login NIM & UI-01b Splash]
    Entry -->|Notifikasi| Notif[UI-03 Notifikasi]
    Login --> Home[UI-02 Beranda]
    Notif --> Tagihan[UI-04 Tagihan & No. VA]
    Home -->|Ada Tagihan| Tagihan
    Tagihan -->|Bayar VA| Exam[UI-12 & UI-13 Kartu Ujian Aktif]
    Tagihan -->|Ajukan Penangguhan| Form[UI-05..09 Peringanan 4 Langkah + TTD Digital]
    Form --> Status[UI-10 Status Pengajuan]
    Status -->|Revisi| Form
    Status -->|Disetujui ACC| Exam
    Exam --> Scan[UI-19 Scan QR Pengawas & Masuk Ruang]
```

### Tautan File Diagram Lengkap (`assets/sitemap-dan-user-flow/`)
- [01-sitemap-u-edu-ixdf.png](file:///c:/Users/Saban/.gemini/antigravity/scratch/tugas-akhir-mobile-app/assets/sitemap-dan-user-flow/01-sitemap-u-edu-ixdf.png) — Sitemap Mahasiswa
- [02-user-flow-1-status-dan-reminder.png](file:///c:/Users/Saban/.gemini/antigravity/scratch/tugas-akhir-mobile-app/assets/sitemap-dan-user-flow/02-user-flow-1-status-dan-reminder.png) — User Flow 1 (Status & Pengingat)
- [03-user-flow-2-pengajuan-peringanan.png](file:///c:/Users/Saban/.gemini/antigravity/scratch/tugas-akhir-mobile-app/assets/sitemap-dan-user-flow/03-user-flow-2-pengajuan-peringanan.png) — User Flow 2 (Pengajuan Penangguhan)
- [04-user-flow-3-e-exam-card.png](file:///c:/Users/Saban/.gemini/antigravity/scratch/tugas-akhir-mobile-app/assets/sitemap-dan-user-flow/04-user-flow-3-e-exam-card.png) — User Flow 3 (Kartu Ujian Digital)
- [05-sitemap-admin-keuangan.png](file:///c:/Users/Saban/.gemini/antigravity/scratch/tugas-akhir-mobile-app/assets/sitemap-dan-user-flow/05-sitemap-admin-keuangan.png) — Sitemap Admin Keuangan / BAAK
- [06-user-flow-admin-verifikasi-dan-reminder.png](file:///c:/Users/Saban/.gemini/antigravity/scratch/tugas-akhir-mobile-app/assets/sitemap-dan-user-flow/06-user-flow-admin-verifikasi-dan-reminder.png) — User Flow Admin Verifikasi & Pengingat
- [07-sitemap-pengawas-ujian.png](file:///c:/Users/Saban/.gemini/antigravity/scratch/tugas-akhir-mobile-app/assets/sitemap-dan-user-flow/07-sitemap-pengawas-ujian.png) — Sitemap Dosen / Pengawas Ujian
- [08-user-flow-pengawas-scan-qr.png](file:///c:/Users/Saban/.gemini/antigravity/scratch/tugas-akhir-mobile-app/assets/sitemap-dan-user-flow/08-user-flow-pengawas-scan-qr.png) — User Flow Pengawas Scan QR
