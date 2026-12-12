# 03 — Design System & Token (U-Edu UIKA Bogor)

Dokumen ini menjadi acuan sinkron antara desain di **Figma (`02 — Design System`)** dan implementasi kode pada folder **`prototype/`**.

---

## 1. Palet Warna (Brand, Netral & Semantik)

| Token | Nama di Figma | Nilai Hex | Kegunaan |
| --- | --- | --- | --- |
| `color.brand.primary` | `Emerald UIKA` | `#0F7A4A` | Tombol utama, header beranda, tab aktif, tombol aksi kartu ujian |
| `color.brand.deep` | `Deep Forest` | `#0A5433` | Judul bagian di kanvas Figma, header kartu ujian, penekanan tombol salin |
| `color.brand.mint` | `Mint Tint` | `#E6F4ED` | Latar banner info, pill tab aktif, latar lembut avatar mahasiswa |
| `color.brand.karamel` | `Karamel Rusa` | `#D97724` | Warna utama maskot rusa UIKA & indikator perlu perhatian |
| `color.brand.gold` | `Emas Toga` | `#F5B700` | Rumbai toga maskot & bintang kartu ujian |
| `color.text.primary` | `Charcoal Ink` | `#111827` | Judul utama, angka tagihan, isi teks penting |
| `color.text.secondary` | `Slate Gray` | `#4B5563` | Subjudul, keterangan daftar, label formulir |
| `color.text.muted` | `Muted Gray` | `#9CA3AF` | Teks pendukung ringan & label nonaktif |
| `color.bg.surface` | `Soft Surface` | `#F6F8F7` | Latar belakang utama layar aplikasi di bawah header |
| `color.bg.white` | `Pure White` | `#FFFFFF` | Permukaan kartu, modal, dan bingkai layar utama |
| `color.semantic.success` | `Success` | `#16A34A` | Status kartu aktif, pengajuan disetujui (ACC), scan QR layak |
| `color.semantic.successTint` | `Success Tint` | `#DCFCE7` | Latar badge status aktif & centang selesai |
| `color.semantic.warning` | `Warning` | `#D97724` | Status perlu revisi berkas & pengingat tagihan |
| `color.semantic.danger` | `Danger` | `#DC2626` | Kondisi terkunci, penolakan pengajuan, tombol keluar akun |
| `color.semantic.info` | `Info` | `#2563EB` | Badge informasi akademik & antrean masuk |

---

## 2. Skala Tipografi

Menggunakan kombinasi **`Plus Jakarta Sans`** untuk judul yang tegas dan ramah serta **`Inter`** untuk isi teks agar tetap nyaman dibaca di layar mobile.

| Level | Font & Weight | Ukuran | Kegunaan |
| --- | --- | --- | --- |
| `Display H1` | Plus Jakarta Sans Bold | `24px` | Judul halaman login, splash, dan nominal total tagihan |
| `Heading H2` | Plus Jakarta Sans Bold | `20px` | Judul besar halaman & judul kelompok layar |
| `Subheading H3` | Plus Jakarta Sans Bold | `16px` | Judul blok fitur & modal utama |
| `Card Title` | Plus Jakarta Sans Bold / SemiBold | `13px–14px` | Judul kartu, sub-menu, dan header formulir |
| `Body Regular` | Inter Regular / Medium | `12px–14px` | Penjelasan fitur, formulir, riwayat, & teks kartu |
| `Caption` | Inter Regular / Medium | `11px–12px` | Jadwal jam, ruang kuliah, waktu verifikasi |
| `Micro / Badge` | Inter Semi Bold | `10.5px` | Pill status, label wajib/opsional, badge navigasi |

---

## 3. Tata Letak, Grid & Safe Area

- **Viewport Acuan:** `360 × 800 px` (layar mobile standar)
- **Unit Spasi Dasar:** `4pt / 8pt` (`4, 8, 12, 16, 20, 24, 32`)
- **Padding Horizontal Layar:** `16px` (sisi kiri dan kanan badan layar)
- **Jarak Antarkartu:** `11px–12px`
- **Safe Area:** Status Bar atas `30px` (`09:41`), header navigasi kembali `52px`, dan jarak aman bawah untuk Floating Bottom Nav `82px`

---

## 4. Sudut Membulat (Radius) & Elevasi

- **Input, Tombol & Miniatur Kartu:** `8px–12px`
- **Kartu Utama & Banner Info:** `12px–14px`
- **Bingkai Layar & Kontainer Baris:** `20px–28px`
- **Pill Badge, Avatar & Floating Nav Bar:** `99px` (membulat penuh)
- **Garis Pembatas (Stroke):** `1px–1.2px` `#E5E7EB` (netral), `#A7D7BE` (mint lembut), atau `#16A34A` (status aktif/ACC)

---

## 5. Komponen Inti yang Tersedia

- [x] **Button Primary & Secondary** (`UI/ButtonPrimary`, `UI/ButtonSecondary`)
- [x] **Floating Bottom Navigation Bar** (5 tab Mahasiswa ala pil mengambang + nav 4 tab Admin & 3 tab Pengawas)
- [x] **Status Bar & Back Header** (`UI/StatusBarDark`, header kembali `< ...`)
- [x] **Tagihan & Status Highlight Card** (kondisi ada tagihan kuning vs aktif hijau)
- [x] **Stepper Formulir 4 Langkah** (aktif, selesai, dan langkah berikutnya)
- [x] **Kartu Ujian Digital Seragam** (tampilan depan identik untuk peserta lunas & penangguhan ACC + QR Code)
- [x] **Kanvas Tanda Tangan Digital & Kartu Perbandingan Contoh KTM**

---

## 6. Aset Branding & Maskot (`assets/branding/`)

- **App Icon (Tegak Simetris):** [app-icon-v3.png](file:///c:/Users/Saban/.gemini/antigravity/scratch/tugas-akhir-mobile-app/assets/branding/app-icon-v3.png)
- **Profile Avatar Mahasiswa UIKA:** [profile-avatar-v3.png](file:///c:/Users/Saban/.gemini/antigravity/scratch/tugas-akhir-mobile-app/assets/branding/profile-avatar-v3.png)
- **Logo Brand Horizontal (Login):** [brand-logo-horizontal.png](file:///c:/Users/Saban/.gemini/antigravity/scratch/tugas-akhir-mobile-app/assets/branding/brand-logo-horizontal.png)
- **Maskot Onboarding (3 Pose):** [pose-sapa.png](file:///c:/Users/Saban/.gemini/antigravity/scratch/tugas-akhir-mobile-app/assets/branding/pose-sapa.png), [pose-belajar.png](file:///c:/Users/Saban/.gemini/antigravity/scratch/tugas-akhir-mobile-app/assets/branding/pose-belajar.png), [pose-sukses.png](file:///c:/Users/Saban/.gemini/antigravity/scratch/tugas-akhir-mobile-app/assets/branding/pose-sukses.png)
- **Ekspor Papan Design System:** [00-design-system-u-edu.png](file:///c:/Users/Saban/.gemini/antigravity/scratch/tugas-akhir-mobile-app/assets/ui-design/00-design-system-u-edu.png)
