import React, { useState } from 'react';
import { CheckCircle2, QrCode, Search, ShieldCheck, XCircle } from 'lucide-react';
import { BackHeader, ProctorBottomNav, StatusBar } from '../components/PhoneShell';
import { useApp } from '../state/AppContext';
import type { ExamAttendanceItem } from '../types';

export const ProctorScheduleScreen: React.FC = () => {
  const { attendanceList, navigate } = useApp();
  const hadirCount = attendanceList.filter((a) => a.status === 'Hadir').length + 26;

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader title="Jadwal Mengawas" fallback="UI-19" />

      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <div className="p-3 rounded-xl bg-[#0A5433] text-white space-y-0.5">
          <div className="font-display font-bold text-[12.5px]">Senin, 14 Desember 2026 • UTS Ganjil</div>
          <div className="text-[10.5px] text-[#D1FAE5]">Pilih ruang ujian untuk membuka kamera Scan QR</div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-[#16A34A] space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#0F7A4A]">08:00 - 09:40 WIB</span>
            <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#16A34A] text-[10px] font-bold">Berlangsung</span>
          </div>
          <div className="font-display font-bold text-[13.5px] text-[#111827]">Pemrograman Bergerak</div>
          <div className="text-[11px] text-[#4B5563]">Gedung B R.304 • 32 Peserta • {hadirCount} Terverifikasi</div>
          <button
            type="button"
            onClick={() => navigate('UI-19')}
            className="w-full h-9 rounded-xl bg-[#0F7A4A] hover:bg-[#0A5433] text-white font-semibold text-[12px] cursor-pointer"
          >
            Mulai Scan QR Ruang ini
          </button>
        </div>

        {[
          ['10:00 - 11:40 WIB', 'User Interface & Experience', 'Gedung A R.202 • 28 Peserta'],
          ['13:00 - 14:40 WIB', 'RPL Lanjut', 'Gedung B R.301 • 30 Peserta'],
        ].map(([tm, mk, rg]) => (
          <div key={mk} className="p-3 rounded-xl bg-white border border-[#E5E7EB] space-y-0.5">
            <div className="text-[10.5px] font-semibold text-[#4B5563]">{tm}</div>
            <div className="font-display font-bold text-[13px] text-[#111827]">{mk}</div>
            <div className="text-[11px] text-[#6B7280]">{rg}</div>
          </div>
        ))}
      </div>

      <ProctorBottomNav active="schedule" />
    </div>
  );
};

export const ProctorScanScreen: React.FC = () => {
  const { attendanceList, isExamUnlocked, markStudentPresent, navigate, showToast } = useApp();
  const [lastScanned, setLastScanned] = useState<ExamAttendanceItem | null>(
    attendanceList.find((s) => s.nim === '231106041045') || null
  );

  const verifiedCount = attendanceList.filter((s) => s.status === 'Hadir').length + 26;

  const handleSimulateScan = (nim: string) => {
    const res = markStudentPresent(nim);
    if (res) {
      setLastScanned(res);
      if (res.eligible) {
        showToast(`${res.name} tercatat hadir (${res.scanTime})`, 'success');
      } else {
        showToast(`${res.name} belum memenuhi syarat ujian — arahkan ke BAAK.`, 'warn');
      }
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader title="Scan QR • R.304" fallback="UI-19a" />

      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <div className="p-4 rounded-2xl bg-[#0F172A] flex flex-col items-center justify-center gap-2.5 text-center">
          <div className="w-32 h-24 rounded-xl border-2 border-dashed border-[#22C55E] flex items-center justify-center">
            <QrCode className="w-10 h-10 text-[#22C55E]" />
          </div>
          <div className="text-[11.5px] text-white font-medium">Arahkan ke QR Kartu Ujian (HP / PDF Cetak)</div>
          <div className="flex flex-wrap justify-center gap-1.5 pt-1">
            <button
              type="button"
              onClick={() => handleSimulateScan('231106041022')}
              className="px-2.5 py-1 rounded-full bg-[#0F7A4A] hover:bg-[#16A34A] text-white text-[10.5px] font-semibold cursor-pointer"
            >
              Scan QR Ahmad Fauzi {isExamUnlocked ? '(Aktif)' : '(Terkunci)'}
            </button>
            <button
              type="button"
              onClick={() => handleSimulateScan('231106041091')}
              className="px-2.5 py-1 rounded-full bg-[#334155] hover:bg-[#475569] text-[#E2E8F0] text-[10.5px] font-semibold cursor-pointer"
            >
              Scan Rina (Belum Layak)
            </button>
          </div>
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={() => navigate('UI-19b')}
            className="text-[12px] font-bold text-[#0F7A4A] hover:underline cursor-pointer"
          >
            QR tidak terbaca? Cek Manual Pakai NIM ›
          </button>
        </div>

        {lastScanned && (
          <div
            className={`p-3.5 rounded-2xl border space-y-1.5 ${
              lastScanned.eligible ? 'bg-[#ECFDF5] border-[#16A34A]' : 'bg-[#FEF2F2] border-[#DC2626]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  lastScanned.eligible ? 'bg-[#DCFCE7] text-[#16A34A]' : 'bg-[#FEE2E2] text-[#DC2626]'
                }`}
              >
                {lastScanned.eligible ? 'Layak Ujian ✓' : 'Belum Layak Ujian ✕'}
              </span>
              <span className="text-[10.5px] font-semibold text-[#374151]">
                {lastScanned.scanTime ? `Masuk: ${lastScanned.scanTime}` : 'Menunggu ke BAAK'}
              </span>
            </div>
            <div className="font-display font-bold text-[13.5px] text-[#111827]">
              {lastScanned.name} • {lastScanned.nim}
            </div>
            <div className="text-[11px] text-[#0A5433]">
              Hanya tampil identitas &amp; kelayakan (tanpa info dispensasi/keuangan)
            </div>
          </div>
        )}

        <div className="p-3 rounded-xl bg-white border border-[#E5E7EB] space-y-1.5">
          <div className="text-[11.5px] font-bold text-[#111827]">
            Daftar Hadir R.304: {verifiedCount} / 32 Terverifikasi
          </div>
          <div className="w-full h-2 rounded-full bg-[#E5E7EB] overflow-hidden">
            <div
              className="h-full bg-[#0F7A4A] rounded-full transition-all"
              style={{ width: `${Math.min(100, Math.round((verifiedCount / 32) * 100))}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate('UI-19c')}
          className="w-full h-[42px] rounded-xl bg-[#0F7A4A] hover:bg-[#0A5433] text-white font-semibold text-[13px] cursor-pointer"
        >
          Simpan &amp; Kirim Rekap Kehadiran
        </button>
      </div>

      <ProctorBottomNav active="scan" />
    </div>
  );
};

export const ProctorManualNimScreen: React.FC = () => {
  const { attendanceList, isExamUnlocked, markStudentPresent, showToast } = useApp();
  const [nimInput, setNimInput] = useState('231106041022');
  const [found, setFound] = useState<ExamAttendanceItem | null>(null);

  const handleLookup = () => {
    const clean = nimInput.trim();
    const item = attendanceList.find((s) => s.nim === clean);
    if (!item) {
      setFound(null);
      showToast('NIM tidak terdaftar di Ruang 304.', 'danger');
      return;
    }
    const effectiveEligible = item.nim === '231106041022' ? isExamUnlocked : item.eligible;
    setFound({ ...item, eligible: effectiveEligible });
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader title="Cek Manual Pakai NIM" fallback="UI-19" />

      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <div className="p-3 rounded-xl bg-[#E6F4ED] border border-[#A7D7BE] text-[11px] font-medium text-[#0A5433] flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>Pemeriksaan hanya menampilkan identitas &amp; status Layak Ujian tanpa status keuangan mahasiswa.</span>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-[#E5E7EB] space-y-2.5">
          <label className="block text-[11.5px] font-semibold text-[#374151]">Masukkan NIM Mahasiswa</label>
          <div className="flex items-center gap-2 px-3 h-10 rounded-xl bg-[#F9FAFB] border border-[#D1D5DB]">
            <Search className="w-4 h-4 text-[#6B7280]" />
            <input
              type="text"
              value={nimInput}
              onChange={(e) => setNimInput(e.target.value)}
              placeholder="Contoh: 231106041022"
              className="w-full bg-transparent text-[13px] font-bold text-[#111827] focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-1.5 text-[10px]">
            {[
              ['Ahmad Fauzi', '231106041022'],
              ['Rina (Belum Layak)', '231106041091'],
            ].map(([lbl, n]) => (
              <button
                key={n}
                type="button"
                onClick={() => setNimInput(n)}
                className="px-2 py-0.5 rounded-full bg-[#F3F4F6] text-[#374151] font-medium cursor-pointer"
              >
                {lbl}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={handleLookup}
            className="w-full h-10 rounded-xl bg-[#0F7A4A] text-white font-semibold text-[12.5px] cursor-pointer"
          >
            Cek Kelayakan Ujian
          </button>
        </div>

        {found && (
          <div
            className={`p-3.5 rounded-2xl border space-y-2 ${
              found.eligible ? 'bg-[#ECFDF5] border-[#16A34A]' : 'bg-[#FEF2F2] border-[#DC2626]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 ${
                  found.eligible ? 'bg-[#DCFCE7] text-[#16A34A]' : 'bg-[#FEE2E2] text-[#DC2626]'
                }`}
              >
                {found.eligible ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                {found.eligible ? 'Layak Ujian' : 'Belum Layak Ujian'}
              </span>
              <span className="text-[11px] font-semibold text-[#0A5433]">{found.seat} • R.304</span>
            </div>
            <div className="font-display font-bold text-[13.5px] text-[#111827]">
              {found.name} • {found.nim}
            </div>
            <div className="text-[11px] text-[#374151]">{found.prodi} • Pemrograman Bergerak</div>
            {found.eligible && (
              <button
                type="button"
                onClick={() => {
                  markStudentPresent(found.nim);
                  showToast(`${found.name} dicatat hadir ke daftar ruang!`, 'success');
                }}
                className="w-full h-9 rounded-xl bg-[#0F7A4A] text-white font-semibold text-[12px] cursor-pointer"
              >
                Catat Hadir Sekarang
              </button>
            )}
          </div>
        )}

        <div className="p-3 rounded-xl bg-[#FFFBEB] border border-[#F59E0B] text-[11px] text-[#92400E]">
          Jika hasil menyatakan belum layak ujian, arahkan mahasiswa menghubungi loket BAAK / Keuangan.
        </div>
      </div>
    </div>
  );
};

export const ProctorRecapScreen: React.FC = () => {
  const { attendanceList, showToast } = useApp();
  const [sent, setSent] = useState(false);

  const hadirExtra = attendanceList.filter((s) => s.status === 'Hadir').length + 26;
  const belumCount = Math.max(0, 32 - hadirExtra);

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader title="Rekap Kehadiran • R.304" fallback="UI-19" />

      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <div className="p-3.5 rounded-2xl bg-white border border-[#E5E7EB] space-y-2">
          <div className="font-display font-bold text-[12.5px] text-[#111827]">Pemrograman Bergerak • Gedung B R.304</div>
          <div className="grid grid-cols-3 gap-2">
            {[
              [String(hadirExtra), 'Hadir', 'text-[#16A34A]'],
              [String(belumCount), 'Belum', 'text-[#D97724]'],
              ['32', 'Total', 'text-[#111827]'],
            ].map(([v, l, c]) => (
              <div key={l} className="py-2 rounded-xl bg-[#F6F8F7] text-center">
                <div className={`font-display font-bold text-[15px] ${c}`}>{v}</div>
                <div className="text-[10px] font-medium text-[#4B5563]">{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-[#E5E7EB] space-y-2">
          <div className="font-display font-bold text-[12.5px] text-[#111827]">Daftar Hadir Peserta Ujian</div>
          {attendanceList.map((p) => (
            <div key={p.nim} className="px-2.5 py-2 rounded-xl bg-[#F9FAFB] flex items-center justify-between gap-2">
              <div>
                <div className="text-[11.5px] font-semibold text-[#111827]">{p.name}</div>
                <div className="text-[10px] text-[#6B7280]">{p.nim} • {p.scanTime || '-'}</div>
              </div>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  p.status === 'Hadir' ? 'bg-[#DCFCE7] text-[#16A34A]' : 'bg-[#FEF3C7] text-[#D97724]'
                }`}
              >
                {p.status === 'Hadir' ? 'Hadir ✓' : 'Belum'}
              </span>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setSent(true);
            showToast('Berita acara kehadiran R.304 berhasil dikirim!', 'success');
          }}
          className={`w-full h-[42px] rounded-xl font-semibold text-[13px] cursor-pointer ${
            sent ? 'bg-[#0A5433] text-[#DCFCE7]' : 'bg-[#0F7A4A] hover:bg-[#0A5433] text-white'
          }`}
        >
          {sent ? 'Berita Acara Terkirim ✓' : 'Kirim Berita Acara Kehadiran'}
        </button>
      </div>

      <ProctorBottomNav active="recap" />
    </div>
  );
};
