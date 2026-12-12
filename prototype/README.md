# Prototype Interaktif U-Edu (UIKA Bogor)

Folder ini berisi source code **prototipe interaktif berbasis web mobile** untuk aplikasi **U-Edu** yang dibangun dengan **React + TypeScript + Vite + Tailwind CSS**, mencakup seluruh **44 layar final**, **3 peran pengguna yang saling tersinkronisasi**, serta semua kondisi utama studi kasus.

---

## Cara Menjalankan di Lokal

```bash
cd prototype
npm install
npm run dev
```

Setelah dijalankan, buka **`http://localhost:5173`** di browser.

Untuk memeriksa build produksi:

```bash
npm run build
```

---

## Fitur Interaktif yang Sudah Berjalan

1. **Panel Demo Studio (Sebelah Kanan Bingkai HP):**
   - **Pindah 3 Peran Langsung:** `Mahasiswa (Ahmad Fauzi)` ↔ `Staf Keuangan / BAAK` ↔ `Dosen / Pengawas Ujian`.
   - **7 Kondisi Status Mahasiswa:** `Tagihan > H-7`, `Tagihan ≤ H-7`, `Menunggu Verifikasi`, `Perlu Revisi`, `Ditolak`, `Disetujui (ACC)`, dan `Sudah Lunas (VA)`.
   - **Simulasi Mode Offline:** Menunjukkan bahwa **Kartu Ujian Digital** tetap terbuka rapi saat koneksi dimatikan.
   - **Lompat Langsung ke 44 Layar:** Menu dropdown lengkap dari `UI-OB-01` hingga `UI-19c`.
2. **Alur Lintas Peran Nyata:**
   - Ajukan penangguhan 4 langkah + unggah KTM + **goreskan TTD Digital langsung di kanvas** (`UI-09`), lalu buka peran **Staf Keuangan** (`UI-18`) untuk menyetujui (ACC) → **Kartu Ujian Digital mahasiswa langsung aktif otomatis** dan menerima notifikasi.
   - Buka peran **Pengawas Ujian** (`UI-19`) untuk simulasi **Scan QR** atau **Cek Manual NIM** → menampilkan status **Layak Ujian** tanpa menampilkan info keuangan/dispensasi, dan status kehadiran langsung tersinkron ke halaman **Exam** mahasiswa (`UI-12`).
   - Tombol **Sembunyikan / Tampilkan nominal**, salin **No. VA**, simulasi bayar lunas, serta seluruh menu SIAKAD (`KRS`, `KHS`, `Jadwal Kuliah`, `Presensi QR`, `Kartu Mahasiswa`, `Info Kampus`).

---

## Struktur File Utama

- `src/types.ts` — Definisi tipe data 44 layar, peran, pengajuan, notifikasi, dan daftar hadir
- `src/state/AppContext.tsx` — State global lintas 3 peran & 7 kondisi status
- `src/components/PhoneShell.tsx` — Bingkai HP `360×800`, status bar, header kembali, & floating nav
- `src/components/SignatureCanvas.tsx` — Kanvas tanda tangan digital interaktif (HTML5 Canvas)
- `src/components/DemoStudioPanel.tsx` — Panel pengatur peran, kondisi, offline, & pintasan layar
- `src/screens/` — Seluruh modul layar (`AuthScreens`, `HomeBillingScreens`, `DefermentScreens`, `ExamScreens`, `AcademicProfileScreens`, `AdminScreens`, `ProctorScreens`)
