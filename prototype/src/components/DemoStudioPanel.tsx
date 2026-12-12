import React from 'react';
import { RotateCcw, ShieldCheck, UserCheck, Users, WifiOff } from 'lucide-react';
import { useApp } from '../state/AppContext';
import type { BillingStatus, Role, ScreenId } from '../types';

const SCREEN_GROUPS: Array<{ group: string; items: Array<{ id: ScreenId; label: string }> }> = [
  {
    group: '0. Akses Awal',
    items: [
      { id: 'UI-OB-01', label: 'UI-OB-01 • Onboarding 1 (Akademik)' },
      { id: 'UI-OB-02', label: 'UI-OB-02 • Onboarding 2 (Layanan)' },
      { id: 'UI-OB-03', label: 'UI-OB-03 • Onboarding 3 (Ujian)' },
      { id: 'UI-01', label: 'UI-01 • Login NIM SIAKAD' },
      { id: 'UI-01b', label: 'UI-01b • Splash Setelah Login' },
    ],
  },
  {
    group: '1. Beranda, Notifikasi & Tagihan',
    items: [
      { id: 'UI-02', label: 'UI-02 / 02b • Beranda Mahasiswa' },
      { id: 'UI-03', label: 'UI-03 • Notifikasi & Pengingat' },
      { id: 'UI-04', label: 'UI-04 / 04b • Tagihan & No. VA' },
    ],
  },
  {
    group: '2. Peringanan & Pengajuan (4 Langkah)',
    items: [
      { id: 'UI-05', label: 'UI-05 • Halaman Peringanan' },
      { id: 'UI-05b', label: 'UI-05b • Panduan & Contoh KTM' },
      { id: 'UI-06', label: 'UI-06 • Langkah 1: Cek Data' },
      { id: 'UI-07', label: 'UI-07 • Langkah 2: Alasan & Jadwal' },
      { id: 'UI-08', label: 'UI-08 • Langkah 3: Upload KTM/Bukti' },
      { id: 'UI-09', label: 'UI-09 • Langkah 4: Surat & TTD Digital' },
      { id: 'UI-10', label: 'UI-10 / 10b / 10e • Status Pengajuan' },
      { id: 'UI-10c', label: 'UI-10c • Riwayat & Arsip Surat' },
      { id: 'UI-10d', label: 'UI-10d • Preview Surat PDF' },
    ],
  },
  {
    group: '3. Exam & Kartu Ujian Digital',
    items: [
      { id: 'UI-11', label: 'UI-11 • Exam Kondisi Terkunci' },
      { id: 'UI-12', label: 'UI-12 • Exam Kondisi Aktif' },
      { id: 'UI-13', label: 'UI-13 • Kartu Ujian Digital (Seragam)' },
      { id: 'UI-13b', label: 'UI-13b • Preview Cetak PDF Kartu' },
      { id: 'UI-14', label: 'UI-14 • Jadwal Ujian & Tata Tertib' },
    ],
  },
  {
    group: '4. Akademik SIAKAD & Profil',
    items: [
      { id: 'UI-15', label: 'UI-15 • Akademik (SIAKAD)' },
      { id: 'UI-15a', label: 'UI-15a • KRS' },
      { id: 'UI-15b', label: 'UI-15b • KHS & Nilai' },
      { id: 'UI-15c', label: 'UI-15c • Jadwal Kuliah' },
      { id: 'UI-15d', label: 'UI-15d • Presensi QR' },
      { id: 'UI-15e', label: 'UI-15e • Kartu Mahasiswa Digital' },
      { id: 'UI-15f', label: 'UI-15f • Info Kampus' },
      { id: 'UI-16', label: 'UI-16 • Profil Mahasiswa' },
      { id: 'UI-16b', label: 'UI-16b • Bantuan & Kontak BAAK' },
      { id: 'UI-16c', label: 'UI-16c • Tentang Aplikasi U-Edu' },
    ],
  },
  {
    group: '5. Staf Keuangan / BAAK & Pengawas Ujian',
    items: [
      { id: 'UI-17', label: 'UI-17 • Admin Dashboard & Antrean' },
      { id: 'UI-18', label: 'UI-18 • Admin Verifikasi Satu Layar' },
      { id: 'UI-18b', label: 'UI-18b • Admin Pengingat Bayar' },
      { id: 'UI-18c', label: 'UI-18c • Admin Rekap & Janji Bayar' },
      { id: 'UI-19a', label: 'UI-19a • Pengawas Jadwal Mengawas' },
      { id: 'UI-19', label: 'UI-19 • Pengawas Scan QR & Hadir' },
      { id: 'UI-19b', label: 'UI-19b • Pengawas Cek Manual NIM' },
      { id: 'UI-19c', label: 'UI-19c • Pengawas Rekap Kehadiran' },
    ],
  },
];

const SCENARIOS: Array<{ id: BillingStatus; label: string; desc: string }> = [
  { id: 'unpaid_gt7', label: '1. Tagihan > H-7', desc: 'Kartu kuning di Beranda bisa ditutup (×)' },
  { id: 'unpaid_h7', label: '2. Tagihan ≤ H-7', desc: 'Mendekati ujian — kartu wajib tampil' },
  { id: 'pending', label: '3. Menunggu Verifikasi', desc: 'Sedang dicek Staf Keuangan' },
  { id: 'revision', label: '4. Perlu Revisi', desc: 'Ada catatan revisi berkas dari Admin' },
  { id: 'rejected', label: '5. Ditolak', desc: 'Ada alasan penolakan & ajukan ulang' },
  { id: 'approved', label: '6. Disetujui (ACC)', desc: 'Kartu Ujian aktif otomatis (seragam!)' },
  { id: 'paid', label: '7. Sudah Lunas (VA)', desc: 'Kartu Ujian identik 100% dengan ACC' },
];

export const DemoStudioPanel: React.FC = () => {
  const {
    role,
    screen,
    billingStatus,
    offlineMode,
    switchRole,
    applyScenario,
    toggleOfflineMode,
    resetDemo,
  } = useApp();

  const roles: Array<{ id: Role; label: string; sub: string; Icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'mahasiswa', label: 'Mahasiswa', sub: 'Ahmad Fauzi', Icon: Users },
    { id: 'admin', label: 'Staf Keuangan', sub: 'Panel BAAK', Icon: ShieldCheck },
    { id: 'pengawas', label: 'Pengawas Ujian', sub: 'Scan QR R.304', Icon: UserCheck },
  ];

  const handleJump = (nextScreen: ScreenId) => {
    if (nextScreen.startsWith('UI-17') || nextScreen.startsWith('UI-18')) {
      switchRole('admin', nextScreen);
    } else if (nextScreen.startsWith('UI-19')) {
      switchRole('pengawas', nextScreen);
    } else {
      switchRole('mahasiswa', nextScreen);
    }
  };

  return (
    <aside className="w-full max-w-[380px] bg-white border border-[#E5E7EB] rounded-3xl p-5 shadow-[0_12px_36px_rgba(15,23,42,0.06)] flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#F1F5F9]">
        <div className="flex items-center gap-3">
          <img src="./assets/app-icon-v3.png" alt="U-Edu" className="w-10 h-10 rounded-xl object-cover shadow-sm" />
          <div>
            <h1 className="font-display font-bold text-[15px] text-[#0A5433] leading-tight">U-Edu Demo Studio</h1>
            <p className="text-[11px] text-[#6B7280]">Simulasi 3 Peran &amp; 44 Layar Interaktif</p>
          </div>
        </div>
        <button
          type="button"
          onClick={resetDemo}
          className="px-2.5 py-1.5 rounded-lg bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[11px] font-semibold text-[#374151] flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      {/* Switch Role */}
      <div>
        <div className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280] mb-2">1. Pilih Peran Pengguna</div>
        <div className="grid grid-cols-3 gap-2">
          {roles.map(({ id, label, sub, Icon }) => {
            const act = role === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => switchRole(id)}
                className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${
                  act
                    ? 'bg-[#E6F4ED] border-[#0F7A4A] text-[#0A5433]'
                    : 'bg-[#F9FAFB] border-[#E5E7EB] text-[#374151] hover:bg-[#F3F4F6]'
                }`}
              >
                <Icon className={`w-4 h-4 mb-1 ${act ? 'text-[#0F7A4A]' : 'text-[#6B7280]'}`} />
                <div className="text-[11.5px] font-bold leading-tight">{label}</div>
                <div className="text-[9.5px] text-[#6B7280] mt-0.5">{sub}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Scenario Conditions */}
      <div>
        <div className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280] mb-2">2. Kondisi Status Mahasiswa</div>
        <div className="grid grid-cols-2 gap-1.5">
          {SCENARIOS.map((sc) => {
            const act = billingStatus === sc.id;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => applyScenario(sc.id, 'UI-02')}
                title={sc.desc}
                className={`px-2.5 py-2 rounded-xl border text-left transition cursor-pointer ${
                  act
                    ? 'bg-[#0F7A4A] border-[#0F7A4A] text-white'
                    : 'bg-white border-[#E5E7EB] text-[#111827] hover:bg-[#F6F8F7]'
                }`}
              >
                <div className="text-[11px] font-bold leading-tight">{sc.label}</div>
                <div className={`text-[9.5px] leading-tight mt-0.5 ${act ? 'text-[#D1FAE5]' : 'text-[#6B7280]'}`}>{sc.desc}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Offline & Quick Screen Switcher */}
      <div className="flex flex-col gap-2.5 pt-2 border-t border-[#F1F5F9]">
        <button
          type="button"
          onClick={toggleOfflineMode}
          className={`w-full px-3 py-2 rounded-xl border flex items-center justify-between text-[12px] font-semibold transition cursor-pointer ${
            offlineMode
              ? 'bg-[#FEF3C7] border-[#D97724] text-[#92400E]'
              : 'bg-[#F9FAFB] border-[#E5E7EB] text-[#374151] hover:bg-[#F3F4F6]'
          }`}
        >
          <span className="flex items-center gap-2">
            <WifiOff className="w-4 h-4" /> Simulasi Tanpa Internet (Offline)
          </span>
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${offlineMode ? 'bg-[#D97724] text-white' : 'bg-[#E5E7EB] text-[#4B5563]'}`}>
            {offlineMode ? 'ON' : 'OFF'}
          </span>
        </button>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-[#6B7280] mb-1">
            3. Lompat Langsung ke Layar (44 Layar)
          </label>
          <select
            value={screen}
            onChange={(e) => handleJump(e.target.value as ScreenId)}
            className="w-full px-3 py-2 rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] text-[12px] font-medium text-[#111827] focus:outline-none focus:border-[#0F7A4A]"
          >
            {SCREEN_GROUPS.map((grp) => (
              <optgroup key={grp.group} label={grp.group}>
                {grp.items.map((it) => (
                  <option key={it.id} value={it.id}>
                    {it.label}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>

        <div className="p-2.5 rounded-xl bg-[#E6F4ED] border border-[#A7D7BE] text-[11px] text-[#0A5433] leading-relaxed">
          <strong>Tips Demo Lengkap:</strong> Mulai dari Onboarding → Login → Ajukan Peringanan + TTD Digital → pindah ke <strong>Staf Keuangan</strong> untuk klik <strong>Setujui (ACC)</strong> → cek <strong>Kartu Ujian Digital</strong> → pindah ke <strong>Pengawas</strong> untuk Scan QR.
        </div>

        <button
          type="button"
          onClick={() => switchRole('mahasiswa', 'UI-13')}
          className="text-[11.5px] font-semibold text-[#0F7A4A] hover:underline text-left cursor-pointer"
        >
          Buka langsung Kartu Ujian Digital ({role === 'mahasiswa' ? 'Pratinjau' : 'Pindah ke Mahasiswa'}) ›
        </button>
      </div>
    </aside>
  );
};
