# 04 — Usability Testing & Evaluasi (U-Edu UIKA Bogor)

Dokumen ini berisi protokol pengujian kegunaan (*usability testing*), skenario tugas terstruktur untuk tiga peran pengguna, instrumen pengukuran (**Completion Rate**, **SEQ**, dan **SUS**), serta lembar pencatatan temuan responden untuk penyempurnaan aplikasi **U-Edu**.

---

## 1. Tujuan & Metode Evaluasi

- **Tujuan Pengujian:**
  1. Mengukur kemudahan alur utama mahasiswa dalam melihat tagihan, mengajukan penangguhan pembayaran 4 langkah beserta TTD digital, serta mengakses Kartu Ujian Digital secara mandiri (termasuk saat *offline*).
  2. Memvalidasi kejelasan navigasi lintas layar (*Bottom Nav*, tombol kembali, dan tombol cepat `Beranda`) dan keterbacaan informasi status pengajuan pada halaman *Status & Riwayat Pengajuan*.
  3. Memastikan alur kerja Staf Keuangan (verifikasi satu layar + pengingat tagihan) dan Pengawas Ujian (validasi QR/NIM tanpa mengekspos data finansial mahasiswa) berjalan cepat dan bebas salah tekan (*misclick*).
- **Metode Evaluasi:**
  - **Moderated Task-Based Testing** dengan protokol **Think-Aloud** (responden diminta menyuarakan apa yang dipikirkan saat mencari tombol atau membaca instruksi).
  - **Metrik Objektif:** *Task Completion Rate* (`Berhasil Penuh` / `Berhasil dengan Bantuan` / `Gagal`), jumlah *misclick*, dan *Time-on-Task* (detik).
  - **Metrik Subjektif:**
    - **SEQ (Single Ease Question):** 1 pertanyaan skala **1–7** setelah setiap skenario selesai (*"Seberapa mudah atau sulit tugas ini dilakukan?"*, `1 = Sangat Sulit`, `7 = Sangat Mudah`).
    - **SUS (System Usability Scale):** 10 pertanyaan skala **1–5** setelah seluruh skenario selesai.
- **Target Responden (7 Sesi):**
  - **5 Mahasiswa UIKA Bogor** (menguji skenario `UT-01` s.d. `UT-04`).
  - **1 Simulasi Staf Keuangan / BAAK** (menguji `UT-05`).
  - **1 Simulasi Pengawas Ruang Ujian** (menguji `UT-06`).

---

## 2. Persiapan Perangkat & Tautan Uji

Pengujian dapat dijalankan menggunakan **Figma Prototype** (untuk uji visual dan alur klik) maupun **Web Mobile Prototype** (untuk uji interaksi nyata seperti menggambar TTD digital, mode privasi, simulasi offline, dan sinkronisasi status antar-peran).

1. **Figma Interactive Prototype (49 Layar • 3 Flows • 260 Interaksi)**
   - **Tautan File:** `https://www.figma.com/design/10mFaubBnwKDJYloyeamfK`
   - **Daftar Flow di Sidebar Kiri:** `Alur Mahasiswa`, `Alur Admin Keuangan`, `Alur Pengawas Ujian` (atau pindah langsung dari tombol cepat `Mahasiswa | Admin | Pengawas` di bagian bawah layar Login `UI-01`).
   - **Pengaturan Sebelum Mulai Testing di Preview Figma:**
     - Tekan **`\`** (*backslash*) atau buka menu **Options** (kanan atas) lalu nonaktifkan **"Show Figma UI"** agar bilah `[ < | > ]` tidak menutupi tombol navigasi bawah.
     - Tekan **`R`** untuk mengulang dari layar awal (`UI-OB-01`) setiap pergantian responden.

2. **Web Mobile Prototype (React + TypeScript)**
   - **Alamat Lokal:** `http://localhost:5173` (jalankan `npm run dev` di folder `prototype/`).
   - **Fitur Uji Tambahan:** Panel **Demo Studio** di sisi kanan layar untuk mengganti skenario kondisi (*Tagihan > H-7*, *Pending*, *Perlu Revisi*, *ACC*, *Ditolak*, *Mode Offline*) serta kanvas TTD digital interaktif.

> **Aturan Moderator Selama Sesi:** Jangan langsung menunjuk tombol yang benar sebelum responden mencoba sendiri selama minimal 15–20 detik. Catat setiap keraguan atau salah ketuk pada log observasi.

---

## 3. Daftar Skenario Tugas (*Task Scenarios*)

### A. Peran Mahasiswa (`R1` – `R5`)

#### `UT-01` — Onboarding, Login & Cek Tagihan dengan Privasi
- **Konteks yang dibacakan:** *"Bayangkan kamu baru mengunduh aplikasi U-Edu sebelum UTS. Buka aplikasi, masuk menggunakan akun SIAKAD, lalu cek total tagihan semester berjalan dan salin Nomor Virtual Account sambil memastikan nominal tidak terlihat orang di sebelahmu."*
- **Alur Ideal:** `UI-OB-01` → `UI-OB-02` → `UI-OB-03` → `UI-01` → (`UI-01b` →) `UI-02` → klik `Lihat Tagihan` / `Tagihan & VA` (`UI-04`) → ketuk `Sembunyikan` & `Salin` (`UI-04b`).
- **Kriteria Berhasil:** Responden melewati onboarding (atau memakai tombol `Lewati`), masuk ke Beranda, menemukan menu tagihan, mengaktifkan mode sembunyikan nominal, dan menyalin No. VA tanpa kebingungan.

#### `UT-02` — Membaca Panduan & Mengajukan Penangguhan 4 Langkah
- **Konteks yang dibacakan:** *"Kamu belum bisa melunasi tagihan sebelum jadwal UTS, jadi kamu ingin mengajukan penangguhan pembayaran. Pelajari dulu contoh foto KTM yang benar, lalu selesaikan pengisian pengajuan sampai terkirim dan kembali ke halaman awal layanan."*
- **Alur Ideal:** Dari `UI-02` ketuk `Ajukan Penangguhan` / tab `Peringanan` (`UI-05`) → buka `Panduan Lengkap & Contoh Dokumen` (`UI-05b`) → ketuk `Mengerti & Mulai Ajukan` → Langkah 1 Cek Data (`UI-06`) → Langkah 2 pilih alasan/skema (`UI-07` / `UI-07b`) → Langkah 3 cek KTM `Lihat` (`UI-08`) → Langkah 4 bubuhkan TTD digital & centang pernyataan (`UI-09`) → ketuk `Kirim Pengajuan` → kembali ke Halaman Awal Peringanan (`UI-05c`).
- **Kriteria Berhasil:** Responden memahami syarat dokumen dari panduan, berhasil melangkah 1 s.d. 4, menandatangani surat pernyataan digital, mengirim pengajuan, dan menyadari status pengajuan aktif muncul di Halaman Awal Peringanan.

#### `UT-03` — Melacak Status Pengajuan via Riwayat & Kembali ke Beranda
- **Konteks yang dibacakan:** *"Misalkan beberapa jam kemudian kamu membuka aplikasi lagi untuk mengecek hasil pengajuanmu. Cari status pengajuan tersebut lewat menu Riwayat, lihat catatan revisi dari staf keuangan, lalu kembali ke halaman Beranda."*
- **Alur Ideal:** `UI-02` → tab `Peringanan` (`UI-05` / `UI-05c`) → ketuk `Status & Riwayat Pengajuan` (`UI-10c`) → pada kartu pengajuan aktif paling atas ketuk `Lacak Status Pengajuan ›` (`UI-10`) → baca catatan revisi → ketuk tombol `Beranda` di header kanan atas atau `Kembali ke Beranda` di bawah (`UI-02`).
- **Kriteria Berhasil:** Responden berhasil menemukan status pengajuan dari dalam halaman Riwayat Pengajuan tanpa harus melakukan pengajuan ulang, lalu kembali ke Beranda dalam 1 ketukan.

#### `UT-04` — Mengakses Kartu Ujian Digital Offline & Menu `My Academic`
- **Konteks yang dibacakan:** *"Pengajuanmu sudah disetujui (ACC). Tunjukkan Kartu Ujian Digital yang siap dicetak atau dipakai di ruang ujian, lalu cek jadwal kuliah hari Selasa di menu akademik."*
- **Alur Ideal:** Status ACC (`UI-02b` / `UI-10b` / tab `Exam` `UI-12`) → `Buka Kartu Ujian Digital` (`UI-13`) → `Unduh / Cetak PDF Mandiri` (`UI-13b`) → kembali dan buka `My Academic` (`UI-15` / ikon `Jadwal` di `UI-02`) → `Jadwal Kuliah` (`UI-15c`) → pilih tab hari `Sel` (`UI-15c-2`).
- **Kriteria Berhasil:** Responden menemukan QR Kartu Ujian, halaman siap cetak PDF, dan dapat berpindah hari di jadwal kuliah.

---

### B. Peran Staf Keuangan / BAAK (`R6`)

#### `UT-05` — Verifikasi Satu Layar & Pengaturan Pengingat Otomatis
- **Konteks yang dibacakan:** *"Kamu berperan sebagai Staf Keuangan UIKA. Masuk ke panel Admin dari layar Login, periksa permohonan mahasiswa yang ujiannya paling mendesak (cek foto KTM dan surat pernyataan), setujui (ACC), lalu matikan salah satu pengingat otomatis dan kirim pengumuman manual."*
- **Alur Ideal:** `UI-01` pilih tombol cepat `Admin` → `UI-17` pilih antrean prioritas Ahmad Fauzi → `UI-18` cek `Lihat KTM / Berkas` & `Surat & TTD Digital ✓` → ketuk `Setujui (ACC) & Aktifkan Kartu` (`UI-18c`) → pindah ke tab `Pengingat` (`UI-18b`) → ubah sakelar (*toggle*) jadwal otomatis & ketuk `Kirim Pengingat Sekarang`.
- **Kriteria Berhasil:** Admin dapat meninjau dokumen, memutuskan ACC/Revisi/Tolak dari satu layar, mengoperasikan switch pengingat, dan mengirim pengingat tanpa kesulitan.

---

### C. Peran Pengawas Ruang Ujian (`R7`)

#### `UT-06` — Validasi Kehadiran Ruang Ujian via Scan QR & Cek Manual NIM
- **Konteks yang dibacakan:** *"Kamu adalah Pengawas Ujian di Ruang 304. Pilih jadwal mengawas, lakukan simulasi pemindaian QR peserta, lalu coba cari mahasiswa secara manual lewat NIM dan kirim berita acara kehadiran."*
- **Alur Ideal:** `UI-01` pilih tombol cepat `Pengawas` → `UI-19a` ketuk `Mulai Scan QR Ruang ini` → `UI-19` ketuk area kamera QR (`OV-Toast-QR`) → buka `QR tidak terbaca? Cek Manual Pakai NIM ›` (`UI-19b`) → ketuk `Cek Kelayakan Ujian` lalu `Catat Hadir Sekarang` (`UI-19c`) → `Kirim Berita Acara Kehadiran`.
- **Kriteria Berhasil:** Pengawas dapat memverifikasi kelayakan peserta secara cepat (hanya tampil identitas + status *Layak Ujian*, tanpa nominal tagihan atau alasan dispensasi) dan mengirim rekap ruangan.

---

## 4. Instrumen Kuesioner Akhir (*System Usability Scale* / SUS)

Dibagikan kepada setiap responden setelah seluruh skenario selesai dengan skala **1 (Sangat Tidak Setuju)** hingga **5 (Sangat Setuju)**:

| No | Pernyataan SUS (Bahasa Indonesia) | Skala (1–5) |
| --- | --- | --- |
| 1 | Saya pikir saya akan sering menggunakan aplikasi U-Edu ini lagi. | 1 · 2 · 3 · 4 · 5 |
| 2 | Saya merasa aplikasi ini terlalu rumit untuk digunakan. | 1 · 2 · 3 · 4 · 5 |
| 3 | Saya merasa aplikasi ini mudah digunakan. | 1 · 2 · 3 · 4 · 5 |
| 4 | Saya merasa membutuhkan bantuan orang teknis agar dapat memakai aplikasi ini. | 1 · 2 · 3 · 4 · 5 |
| 5 | Saya menemukan berbagai fitur dalam aplikasi ini terintegrasi dengan baik. | 1 · 2 · 3 · 4 · 5 |
| 6 | Saya pikir terlalu banyak ketidakkonsistenan pada tampilan/alur aplikasi ini. | 1 · 2 · 3 · 4 · 5 |
| 7 | Saya membayangkan sebagian besar mahasiswa akan cepat belajar menggunakan aplikasi ini. | 1 · 2 · 3 · 4 · 5 |
| 8 | Saya merasa aplikasi ini sangat canggung/membingungkan saat digunakan. | 1 · 2 · 3 · 4 · 5 |
| 9 | Saya merasa sangat percaya diri saat menggunakan aplikasi ini. | 1 · 2 · 3 · 4 · 5 |
| 10 | Saya perlu mempelajari banyak hal terlebih dahulu sebelum bisa menggunakan aplikasi ini. | 1 · 2 · 3 · 4 · 5 |

**Rumus Skor SUS:**
- Untuk nomor **ganjil (1, 3, 5, 7, 9):** `skor = nilai - 1`
- Untuk nomor **genap (2, 4, 6, 8, 10):** `skor = 5 - nilai`
- **Total SUS Responden** = `(jumlah 10 skor) × 2.5` (rentang **0–100**).
- **Target Kelulusan:** Rata-rata SUS **≥ 68** (*Above Average*) dan ideal **≥ 80** (*Grade A / Excellent*).

---

## 5. Log Observasi & Feedback Responden

| Responden | Peran | Task | Status (`Berhasil` / `Bantuan` / `Gagal`) | Waktu (dtk) | Misclick | Skor SEQ (1–7) | Catatan Observasi & Feedback |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `R1` | Mahasiswa | `UT-01`..`UT-04` | - | - | - | - | *(Isi saat pengujian)* |
| `R2` | Mahasiswa | `UT-01`..`UT-04` | - | - | - | - | |
| `R3` | Mahasiswa | `UT-01`..`UT-04` | - | - | - | - | |
| `R4` | Mahasiswa | `UT-01`..`UT-04` | - | - | - | - | |
| `R5` | Mahasiswa | `UT-01`..`UT-04` | - | - | - | - | |
| `R6` | Admin Keuangan | `UT-05` | - | - | - | - | |
| `R7` | Pengawas Ujian | `UT-06` | - | - | - | - | |

### Ringkasan Skor SUS Responden

| Responden | Skor SUS | Kategori (*Grade*) |
| --- | --- | --- |
| `R1` – `R7` | *(Isi setelah kuesioner direkap)* | - |
| **Rata-rata** | **-** | **Target: ≥ 68 (Good/Excellent)** |

---

## 6. Daftar Temuan & Rencana Revisi Pasca-Testing

| Prioritas | Layar Terkait | Temuan / Kendala Responden | Solusi Perbaikan | Status |
| --- | --- | --- | --- | --- |
| `P0` (Kritis) | - | *(Diisi setelah sesi testing selesai)* | - | [ ] |
| `P1` (Penting) | - | - | - | [ ] |
| `P2` (Polesan) | - | - | - | [ ] |
