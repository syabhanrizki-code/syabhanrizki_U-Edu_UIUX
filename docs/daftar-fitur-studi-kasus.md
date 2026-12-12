# Daftar Fitur Detail Studi Kasus — Aplikasi U-Edu (UIKA Bogor)

Dokumen ini berisi rincian lengkap seluruh fitur aplikasi **U-Edu** yang disiapkan untuk keperluan penulisan laporan manual mata kuliah UI/UX Design.

---

## 1. Gambaran Singkat Konsep U-Edu

**U-Edu** adalah aplikasi akademik terintegrasi (SIAKAD) untuk mahasiswa Universitas Ibn Khaldun (UIKA) Bogor. Aplikasi ini dibuat agar mahasiswa tidak perlu mengunduh aplikasi terpisah hanya untuk mengurus penangguhan biaya atau mengambil kartu ujian.

Agar desain tetap fokus pada penyelesaian masalah studi kasus, fitur di dalam U-Edu dibagi menjadi dua bagian:
- **Fitur Utama Studi Kasus (dibuat lengkap & interaktif):** Pengingat pembayaran & cek status ujian, pengajuan penangguhan/peringanan biaya kuliah secara online, dan kartu ujian digital.
- **Menu Pendukung SIAKAD (sebagai pelengkap navigasi):** Menu akademik umum seperti KRS, KHS/Nilai, Jadwal Kuliah, Presensi QR, Kartu Mahasiswa, dan Info Kampus.

---

## 2. Pembagian Role Pengguna

Aplikasi U-Edu melibatkan **3 role utama** yang saling terhubung dalam alur administrasi ujian:

1. **Mahasiswa** — Pengguna utama yang mengecek tagihan, mengajukan penangguhan pembayaran jika terkendala biaya, dan memakai kartu ujian digital saat UTS/UAS.
2. **Staf Keuangan / BAAK** — Pihak kampus yang memeriksa pengajuan penangguhan, menyetujui/meminta revisi/menolak permohonan, serta mengatur jadwal pengingat pembayaran. *(Kebutuhan pihak pimpinan/birokrasi kampus terwakili melalui laporan rekap dan aturan skema di menu ini).*
3. **Dosen / Pengawas Ujian** — Pihak yang memeriksa kartu ujian mahasiswa di ruang ujian melalui scan QR Code dan mencatat daftar hadir peserta.

---

## 3. Rincian Fitur — Role Mahasiswa

### Akses Awal (Onboarding, Login & Splash)
- **Onboarding (3 Slide):** Pengenalan aplikasi **U-Edu** sebagai sistem akademik terpadu UIKA Bogor (jadwal kuliah, KRS, presensi QR, nilai, pengingat administrasi, dan Kartu Ujian Digital) lewat tiga slide maskot: *Satu Aplikasi untuk Perjalanan Kuliahmu*, *Fokus Belajar, Administrasi Lebih Tenang*, dan *Siap Hadapi Ujian dengan Lebih Lancar*. Dilengkapi tombol **Lewati**, **Lanjut**, dan **Mulai Masuk**.
- **Login NIM SIAKAD:** Mahasiswa masuk menggunakan NIM dan kata sandi akun SIAKAD UIKA, disertai tautan **"Lupa kata sandi? Hubungi BAAK UIKA"** yang mengarah ke halaman Bantuan & Kontak BAAK.
- **Splash Setelah Login:** Layar transisi singkat untuk memuat data akademik sebelum masuk ke Beranda.

### Modul 1: Cek Status Kelayakan Ujian & Pengingat Pembayaran (Beranda & Notifikasi)

#### 1.1 Halaman Beranda & Card Status Kelayakan Ujian
- **Widget Status di Bagian Atas Beranda:** Langsung terlihat saat aplikasi dibuka dan menampilkan kondisi tagihan atau status ujian tanpa memunculkan angka nominal rupiah di halaman depan agar privasi mahasiswa tetap terjaga:
  - **Ada Tagihan Berjalan (Kuning / Oranye):** Menampilkan sisa hari menuju UTS/UAS beserta tombol cepat **"Lihat Tagihan"** dan **"Ajukan Penangguhan"**. Jika ujian masih lebih dari H-7 (`> H-7`), kartu ini dapat disembunyikan sementara menggunakan tombol **`×`**.
  - **Aktif & Layak Ujian (Hijau):** Muncul setelah pembayaran lunas atau pengajuan penangguhan disetujui (ACC), dilengkapi tombol cepat **"Jadwal Ujian"** dan **"Buka Kartu Ujian"**.
- **Jadwal Kuliah Hari Ini:** Ditampilkan tepat di bawah kartu status/tagihan berisi jam kuliah, nama mata kuliah, gedung, dan ruang kelas beserta tautan ke halaman Jadwal Kuliah lengkap.

#### 1.2 Menu Fitur di Beranda (Card Grid 4×2)
Mengadaptasi kebiasaan mahasiswa yang sudah akrab dengan tampilan grid fitur SIAKAD, dirapikan menjadi 8 menu pilihan dengan warna ikon yang mudah dibedakan serta tautan **"Lihat Semua"** menuju tab Akademik:
- **Baris 1:**
  1. **Exam / Ujian** — Buka kartu ujian digital, jadwal ujian, dan tata tertib ruang ujian.
  2. **Peringanan** — Baca panduan, ajukan penangguhan/cicilan pembayaran, dan lacak status.
  3. **Tagihan & VA** — Lihat rincian tagihan, mode privasi nominal, dan salin nomor Virtual Account.
  4. **Presensi QR** — Scan QR kehadiran kelas secara langsung.
- **Baris 2:**
  5. **Kartu Mhs** — Kartu Tanda Mahasiswa (KTM) digital.
  6. **KRS** — Lihat Kartu Rencana Studi semester berjalan.
  7. **KHS & Nilai** — Lihat IPK, IPS, dan nilai mata kuliah per semester.
  8. **Info Kampus** — Pengumuman resmi akademik, keuangan, dan beasiswa UIKA.

#### 1.3 Halaman Tagihan & Salin Nomor VA
- Menampilkan total tagihan yang harus dibayar beserta rinciannya (SPP Tetap, biaya SKS, dan biaya praktikum) serta tanggal jatuh tempo.
- Menyediakan tombol **"Sembunyikan / Tampilkan"** di sudut kanan atas kartu total untuk menutup seluruh angka nominal menjadi tanda titik (`Rp ••••••••`) saat diakses di tempat umum.
- Menyediakan nomor **Virtual Account (VA)** beserta tombol **"Salin"** satu kali tekan disertai konfirmasi visual (*"Nomor Virtual Account berhasil disalin"*) untuk pembayaran lewat bank atau e-wallet.
- Menyediakan tombol **"Ajukan Penangguhan Pembayaran"** jika mahasiswa belum mampu melunasi saat itu juga.

#### 1.4 Pengingat Pembayaran Berkala & Halaman Notifikasi
- **Pengingat Otomatis Bertahap:** Aplikasi mengirim pengingat sebelum ujian berlangsung agar mahasiswa tidak kaget saat hari ujian sudah dekat (mulai dari bulanan di awal semester → mingguan saat H-30 → harian saat H-7).
- **Halaman Notifikasi Terkategori:** Dibagi menjadi 3 tab yaitu **Keuangan & Pengingat**, **Status Pengajuan**, dan **Info Akademik**. Setiap notifikasi bisa diklik untuk langsung masuk ke halaman yang bersangkutan.
- Bahasa notifikasi dibuat sopan dan menenangkan, tidak memakai kalimat yang menghakimi atau menekan mental mahasiswa.

---

### Modul 2: Menu Peringanan / Penangguhan Pembayaran Mahasiswa

#### 2.1 Halaman Utama Peringanan, Panduan & Informasi Syarat
- Menjelaskan pilihan skema keringanan yang tersedia dari kampus, yaitu **Tunda Bayar Sementara** atau **Cicilan Bertahap**.
- Menampilkan perkiraan lama pemeriksaan berkas secara terbuka (maksimal **1×24 jam kerja**).
- Menyediakan **Panduan Cara Pengajuan (4 Langkah)** dan halaman **Panduan Lengkap & Contoh Dokumen** yang menampilkan perbandingan visual **Contoh Foto KTM Benar vs yang Harus Dihindari** (terang dan utuh vs gelap/buram/terpotong) sebelum mengisi formulir.
- Menampilkan tombol **"Buat Pengajuan Baru"**. Jika mahasiswa sudah memiliki pengajuan yang sedang berjalan, tombol ini otomatis nonaktif agar tidak terjadi pengajuan ganda.

#### 2.2 Formulir Pengajuan Bertahap (4 Langkah)
Formulir dibuat bertahap agar pengisian terasa ringan dan menggantikan proses antre antar meja di kampus:
- **Langkah 1 — Cek Data & Tagihan:** Nama, NIM, program studi, dan jumlah tagihan terisi otomatis dari data SIAKAD sehingga mahasiswa tinggal memeriksa kebenarannya.
- **Langkah 2 — Alasan Kendala & Jadwal Bayar:** Mahasiswa memilih kategori kendala ekonomi, menulis penjelasan singkat, lalu memilih tanggal kesanggupan bayar atau skema cicilan lewat pemilih tanggal.
- **Langkah 3 — Upload Dokumen Pendukung:** Menampilkan slot unggah yang jelas dengan pratinjau (*preview*) sebelum dikirim (maks. 5 MB per berkas dalam format JPG, PNG, atau PDF):
  1. **Foto KTM / KTP Mahasiswa** *(Wajib)*
  2. **Bukti Pendukung Tambahan** *(Opsional, misalnya slip gaji, surat keterangan kerja, atau bukti kendala lainnya jika ada)*
- **Langkah 4 — Surat Pernyataan & Tanda Tangan Digital (TTD Digital):** Menampilkan ringkasan janji pembayaran, isi **Surat Pernyataan Digital**, kotak **Kanvas Tanda Tangan Digital** (bisa digores langsung di layar dengan tombol *Ulangi*), serta kotak centang persetujuan. Fitur ini menggantikan formulir kertas dan pembelian materai fisik.

#### 2.3 Halaman Status Pengajuan & Hasil Verifikasi
- Menampilkan alur proses pemeriksaan secara berurutan: **Terkirim → Dicek Staf Keuangan → Hasil Verifikasi**, lengkap dengan keterangan jam dan tanggal pada tiap tahap:
  - **Disetujui (ACC):** Menampilkan konfirmasi bahwa Kartu Ujian Digital sudah aktif otomatis, ringkasan komitmen bayar, serta tombol langsung **"Buka Kartu Ujian Digital"** dan **"Lihat Surat Persetujuan (PDF)"**.
  - **Perlu Revisi Berkas / Jadwal:** Menampilkan catatan bagian mana yang harus diperbaiki oleh mahasiswa lewat halaman **Revisi Mandiri** tanpa harus datang ke loket kampus.
  - **Ditolak (+ Alasan):** Menampilkan alasan penolakan yang jelas dari staf keuangan beserta tombol **"Ajukan Ulang dengan Jadwal Baru"** atau **"Hubungi BAAK UIKA"**.

#### 2.4 Riwayat Pengajuan, Preview Surat & Pengingat Pelunasan
- Menyimpan daftar riwayat seluruh pengajuan (status **Disetujui ACC** maupun **Sudah Lunas**) lengkap dengan filter serta halaman **Preview Surat Persetujuan (PDF)** yang memuat kop surat kampus, identitas, rincian komitmen, TTD digital mahasiswa, dan stempel verifikasi staf keuangan untuk diunduh kapan saja.
- Menampilkan pengingat sisa hari menuju tanggal janji pelunasan setelah ujian selesai.

---

### Modul 3: Menu Exam / Ujian (Kartu Ujian Digital & Jadwal)

#### 3.1 Kartu Ujian Digital (Tampilan Seragam)
- **Kondisi Terkunci & Terbuka Otomatis:** Jika masih ada tunggakan dan belum ada persetujuan, kartu ujian tampil terkunci/buram disertai pesan ramah dan tombol menuju menu Tagihan atau Peringanan. Begitu pembayaran lunas atau pengajuan penangguhan disetujui, kartu langsung aktif otomatis di HP mahasiswa tanpa perlu mengambil "kartu pengganti" ke loket TU/BAAK.
- **Aturan Desain Seragam:** Tampilan depan Kartu Ujian Digital dibuat **100% sama persis** (memakai warna Hijau Emerald dan Putih dengan status **"Aktif & Layak Ujian"**) baik bagi mahasiswa yang sudah lunas maupun penerima dispensasi. Tidak ada warna pembeda atau tulisan *"Dispensasi"* / *"Kartu Pengganti"* di layar kartu ujian agar mahasiswa tidak merasa malu saat masuk ruangan.
- **Identitas & QR Code:** Menampilkan foto mahasiswa, nama, NIM, program studi, periode ujian (UTS/UAS), serta **QR Code** sebagai pengganti tanda tangan/paraf fisik panitia.
- **Mode Offline Otomatis:** Data kartu ujian dan jadwal tersimpan otomatis di HP (ditandai keterangan **"Tersedia Offline"**) agar tetap bisa dibuka meski sinyal di gedung ujian sedang lemah.
- **Opsi Unduh / Cetak PDF Mandiri:** Mahasiswa bisa membuka halaman **Preview Cetak PDF Kartu Ujian** dan mencetaknya sendiri jika ada dosen atau pengawas yang tidak memperbolehkan HP dibawa ke ruang ujian (tampilan cetak tetap seragam).

#### 3.2 Sorotan "Ujian Hari Ini"
- Menampilkan jadwal ujian terdekat paling atas di halaman Exam (nama mata kuliah, jam mulai, gedung, ruang, dan nomor kursi).
- Menampilkan status kehadiran peserta (**"Belum Hadir"** → berubah menjadi **"Terverifikasi + Jam Masuk"** setelah QR di-scan oleh pengawas).

#### 3.3 Jadwal Ujian Lengkap & Tata Tertib
- Tab filter untuk melihat jadwal **UTS**, **UAS**, atau ujian yang sudah **Selesai**, beserta nama dosen pengampu dan jenis ujian (tertulis/praktik/online).
- Ringkasan tata tertib peserta ujian di dalam ruangan.

---

### Menu Pendukung SIAKAD (Navigasi Dasar)

- **Menu Navigasi Bawah (5 Tab):** `Beranda` | `Akademik` | `Peringanan` | `Exam` | `Profil`.
- **Tab Akademik:** Berisi layanan `KRS`, `KHS & Nilai`, `Jadwal Kuliah`, `Presensi QR`, `Kartu Mahasiswa Digital`, dan `Info Kampus` beserta masing-masing halaman detailnya.
- **Tab Profil:** Berisi data diri mahasiswa, sakelar **Atur Pengingat Pembayaran**, halaman **Bantuan & Kontak BAAK** (panduan lupa sandi, kontak WhatsApp/email resmi UIKA, dan FAQ), halaman **Tentang Aplikasi U-Edu**, dan tombol **Keluar Akun**.

---

## 4. Rincian Fitur — Role Staf Keuangan / BAAK

Role ini dibuat untuk mempermudah staf keuangan memeriksa permohonan tanpa tumpukan kertas dan antrean loket:

1. **Dashboard Antrean & Prioritas Mendesak:** Menampilkan jumlah permohonan masuk hari ini. Pengajuan dari mahasiswa yang jadwal ujiannya kurang dari **48 jam** otomatis diletakkan di urutan paling atas agar segera ditangani.
2. **Halaman Verifikasi Satu Layar:** Dalam satu tampilan, staf dapat melihat data mahasiswa, nominal tunggakan, alasan kendala, tanggal kesanggupan bayar, **foto KTM/KTP & berkas pendukung**, serta **surat & TTD digital**, lalu memilih 1 dari 3 aksi:
   - **Setujui (ACC):** Otomatis mengaktifkan Kartu Ujian Digital di HP mahasiswa dan mengirim notifikasi.
   - **Minta Revisi:** Mengirim catatan bagian mana yang harus diperbaiki mahasiswa lewat aplikasi.
   - **Tolak:** Wajib mengisi alasan penolakan yang jelas agar mahasiswa paham tindak lanjutnya.
3. **Pengaturan Pengingat Pembayaran:** Mengatur jadwal kirim notifikasi pengingat tagihan otomatis ke mahasiswa (bulanan, H-30, H-7) atau mengirim pengumuman tagihan secara manual.
4. **Rekap & Laporan Penangguhan:** Memantau daftar mahasiswa dengan janji pelunasan pascaujian dan mengekspor laporan dalam format PDF/Excel untuk kebutuhan arsip dan pimpinan kampus.

---

## 5. Rincian Fitur — Role Dosen / Pengawas Ujian

Role ini dipakai saat pelaksanaan UTS/UAS di ruang ujian untuk menggantikan pemeriksaan kartu kertas dan tanda tangan manual:

1. **Jadwal Mengawas Hari Ini:** Menampilkan daftar mata kuliah, ruangan, jam ujian, dan jumlah peserta yang sudah hadir maupun belum hadir.
2. **Kamera Scan QR Kartu Ujian:** Pengawas memindai QR Code dari layar HP mahasiswa (berfungsi juga pada hasil cetak PDF). Jika QR sulit terbaca, tersedia fitur **Cek Manual Pakai NIM**.
3. **Menjaga Privasi Mahasiswa:** Saat QR di-scan, layar pengawas **hanya menampilkan Foto, Nama, NIM, dan keterangan "Layak Ujian"**—tidak menampilkan apakah mahasiswa tersebut sudah lunas atau sedang menjalani penangguhan pembayaran.
4. **Daftar Hadir & Kirim Rekap:** Setiap scan yang berhasil langsung mencatat jam masuk mahasiswa ke daftar hadir kelas, lalu pengawas dapat menyimpan dan mengirim rekap kehadiran di akhir sesi ujian.

---

## 6. Ringkasan Keterkaitan Masalah Riset dengan Fitur Solusi

| Tahap / Pihak | Masalah Utama di Lapangan | Fitur Solusi di U-Edu |
| :--- | :--- | :--- |
| **1. Cek Status (Mahasiswa)** | Cemas dan baru tahu ada tunggakan saat sudah dekat ujian. | Widget Status Kelayakan Ujian di Beranda + Hitung Mundur + Pengingat Pembayaran Berkala sejak awal semester. |
| **2. Pengurusan Dispensasi (Mahasiswa)** | Antre panjang di banyak meja, wajib beli materai fisik, malu, dan tidak tahu kapan ACC. | Form Pengajuan Online 4 Langkah + Surat Pernyataan Digital + Lacak Status Pengajuan & Revisi Mandiri. |
| **3. Ambil Kartu Ujian (Mahasiswa)** | Bergantung pada jam buka loket TU/BAAK untuk mengambil kartu pengganti; berisiko telat ujian. | Kartu Ujian Digital langsung aktif otomatis saat ACC, bisa dibuka offline, dan tersedia cetak PDF mandiri. |
| **4. Masuk Ruang Ujian (Mahasiswa)** | Malu dan tertekan karena memegang "kartu pengganti" yang berbeda dari teman sekelas. | Desain Kartu Ujian Digital 100% seragam tanpa tulisan pembeda + verifikasi cepat lewat Scan QR. |
| **5. Pemeriksaan Berkas (Staf Keuangan)** | Berkas menumpuk di loket, sulit menyaring mahasiswa yang ujiannya sudah mepet. | Dashboard prioritas otomatis (< 48 jam) + Halaman Verifikasi Satu Layar (ACC / Revisi / Tolak). |
| **6. Pemeriksaan di Ruang Ujian (Pengawas)** | Harus memeriksa kertas kartu ujian dan memberi paraf satu per satu secara manual. | Kamera Scan QR Kartu Ujian (HP/PDF) + daftar hadir tercatat otomatis tanpa menampilkan status dispensasi. |
