import React, { useState } from 'react';
import { Calendar, CheckCircle2, ChevronRight, Download, Lock, Printer, ShieldCheck, Star } from 'lucide-react';
import { BackHeader, QRCodeSvg, StatusBar, StudentBottomNav } from '../components/PhoneShell';
import { useApp } from '../state/AppContext';

export const ExamLockedScreen: React.FC = () => {
  const { navigate } = useApp();
  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader title="Exam / Ujian" />

      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <div className="p-6 rounded-2xl bg-[#F3F4F6] border border-[#D1D5DB] text-center space-y-2">
          <div className="w-11 h-11 rounded-full bg-[#FEE2E2] text-[#DC2626] flex items-center justify-center mx-auto">
            <Lock className="w-5 h-5" />
          </div>
          <div className="font-display font-bold text-[15px] text-[#111827]">Kartu Ujian Belum Aktif</div>
          <p className="text-[11.5px] text-[#6B7280]">
            Otomatis terbuka setelah lunas atau pengajuan penangguhan disetujui.
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#FFFBEB] border border-[#F59E0B] text-[11.5px] text-[#374151] leading-relaxed">
          Kartu ujian belum aktif karena masih ada tagihan berjalan. Selesaikan pembayaran atau ajukan penangguhan di sini.
        </div>

        <button
          type="button"
          onClick={() => navigate('UI-05')}
          className="w-full h-[46px] rounded-xl bg-[#0F7A4A] hover:bg-[#0A5433] text-white font-semibold text-[13.5px] cursor-pointer"
        >
          Ajukan Penangguhan
        </button>
        <button
          type="button"
          onClick={() => navigate('UI-04')}
          className="w-full h-[44px] rounded-xl bg-white border border-[#0F7A4A] text-[#0F7A4A] font-semibold text-[13px] cursor-pointer"
        >
          Lihat Tagihan &amp; No. VA
        </button>
      </div>

      <StudentBottomNav active="exam" />
    </div>
  );
};

export const ExamActiveScreen: React.FC = () => {
  const { attendanceList, navigate } = useApp();
  const ahmad = attendanceList.find((s) => s.nim === '231106041022');
  const verified = ahmad?.status === 'Hadir';

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader title="Exam / Ujian" />

      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        {/* Ringkasan Kartu Aktif — Identik baik Lunas maupun Penangguhan ACC */}
        <button
          type="button"
          onClick={() => navigate('UI-13')}
          className="w-full p-4 rounded-2xl bg-[#0A5433] text-white text-left space-y-2 shadow-sm hover:bg-[#0F7A4A] transition cursor-pointer"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10.5px] font-bold tracking-wider text-[#D1FAE5]">KARTU UJIAN UTS 2026</span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#16A34A] text-white text-[10px] font-bold">
              Aktif &amp; Layak Ujian
            </span>
          </div>
          <div className="font-display font-bold text-[15px]">Ahmad Fauzi • 231106041022</div>
          <div className="text-[11px] text-[#A7F3D0]">Ketuk untuk buka layar penuh &amp; QR Code ›</div>
        </button>

        {/* Ujian Hari Ini */}
        <div className="p-3.5 rounded-2xl bg-white border border-[#E5E7EB] space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-display font-bold text-[13px] text-[#111827]">Ujian Hari Ini</span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                verified ? 'bg-[#DCFCE7] text-[#16A34A]' : 'bg-[#FEF3C7] text-[#D97724]'
              }`}
            >
              {verified ? `Terverifikasi • ${ahmad?.scanTime}` : 'Belum Hadir'}
            </span>
          </div>
          <div className="pl-3 border-l-[3px] border-[#0F7A4A]">
            <div className="text-[12.5px] font-bold text-[#111827]">Pemrograman Perangkat Bergerak</div>
            <div className="text-[11px] text-[#4B5563]">08:00 - 09:40 WIB • Gedung B R.304 • Kursi 12</div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate('UI-14')}
          className="w-full px-3.5 py-3.5 rounded-2xl bg-white border border-[#E5E7EB] flex items-center justify-between cursor-pointer hover:bg-[#F9FAFB]"
        >
          <span className="flex items-center gap-2.5 text-[12.5px] font-semibold text-[#111827]">
            <Calendar className="w-4 h-4 text-[#0F7A4A]" /> Jadwal Ujian Lengkap (UTS / UAS)
          </span>
          <ChevronRight className="w-4 h-4 text-[#9CA3AF]" />
        </button>

        <button
          type="button"
          onClick={() => navigate('UI-14')}
          className="w-full px-3.5 py-3.5 rounded-2xl bg-white border border-[#E5E7EB] flex items-center justify-between cursor-pointer hover:bg-[#F9FAFB]"
        >
          <span className="flex items-center gap-2.5 text-[12.5px] font-semibold text-[#111827]">
            <ShieldCheck className="w-4 h-4 text-[#2563EB]" /> Tata Tertib Ruang Ujian
          </span>
          <ChevronRight className="w-4 h-4 text-[#9CA3AF]" />
        </button>
      </div>

      <StudentBottomNav active="exam" />
    </div>
  );
};

export const DigitalExamCardScreen: React.FC = () => {
  const { offlineMode, navigate } = useApp();

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader title="Kartu Ujian Digital" />

      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3 flex flex-col items-center">
        <div className="px-3.5 py-1.5 rounded-full bg-[#DCFCE7] border border-[#A7D7BE] text-[#0A5433] text-[11px] font-semibold flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />
          <span>{offlineMode ? 'Mode Offline Aktif (Tetap Siap Digunakan)' : 'Tersedia Offline (Tersimpan di HP)'}</span>
        </div>

        {/* Kartu Ujian Digital — 100% Seragam untuk Lunas & Penangguhan ACC */}
        <div className="w-full rounded-2xl bg-white border border-[#E5E7EB] shadow-sm overflow-hidden">
          <div className="px-4 py-3 bg-[#0A5433] text-white flex items-center justify-between">
            <div>
              <div className="font-display font-bold text-[13px]">KARTU UJIAN UTS 2026</div>
              <div className="text-[10px] text-[#D1FAE5]">UNIVERSITAS IBN KHALDUN BOGOR</div>
            </div>
            <Star className="w-4 h-4 fill-[#F5B700] text-[#F5B700]" />
          </div>

          <div className="p-4 flex items-center gap-3 border-b border-dashed border-[#D1D5DB]">
            <img
              src="./assets/profile-avatar-v3.png"
              alt="Ahmad Fauzi"
              className="w-[58px] h-[66px] rounded-xl object-cover border border-[#A7D7BE] bg-[#E6F4ED] shrink-0"
            />
            <div className="space-y-0.5 min-w-0">
              <div className="font-display font-bold text-[15px] text-[#111827] truncate">Ahmad Fauzi</div>
              <div className="text-[11.5px] font-medium text-[#4B5563]">NIM: 231106041022</div>
              <div className="text-[11.5px] text-[#4B5563]">Teknik Informatika</div>
              <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#0F7A4A] text-[10.5px] font-bold">
                Aktif &amp; Layak Ujian
              </span>
            </div>
          </div>

          <div className="py-5 px-4 flex flex-col items-center gap-2.5 bg-white">
            <QRCodeSvg size={136} />
            <div className="text-[11px] text-[#4B5563] text-center">Tunjukkan QR ke pengawas saat masuk ruangan</div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate('UI-13b')}
          className="w-full h-[44px] rounded-xl bg-white border-[1.5px] border-[#0F7A4A] text-[#0F7A4A] font-semibold text-[13px] hover:bg-[#F0FDF4] cursor-pointer"
        >
          Unduh / Cetak PDF Mandiri
        </button>
      </div>
    </div>
  );
};

export const ExamCardPdfPreviewScreen: React.FC = () => {
  const { showToast } = useApp();
  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader title="Cetak PDF Kartu Ujian" />
      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <div className="p-3 rounded-xl bg-[#E6F4ED] border border-[#A7D7BE] text-[11px] font-medium text-[#0A5433]">
          Siap dicetak jika HP dilarang di ruang ujian. Tampilan seragam untuk semua peserta.
        </div>

        <div className="printable-area p-3 rounded-xl bg-white border border-[#D1D5DB] space-y-2.5 shadow-sm">
          <div className="px-3 py-2 rounded-lg bg-[#0F7A4A] text-white">
            <div className="font-display font-bold text-[11.5px]">KARTU UJIAN UTS 2026</div>
            <div className="text-[9px] text-[#D1FAE5]">UNIVERSITAS IBN KHALDUN BOGOR</div>
          </div>

          <div className="flex items-center gap-2.5">
            <img
              src="./assets/profile-avatar-v3.png"
              alt="Ahmad Fauzi"
              className="w-12 h-14 rounded-lg object-cover border border-[#A7D7BE] shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="font-display font-bold text-[12.5px] text-[#111827]">Ahmad Fauzi</div>
              <div className="text-[10px] text-[#4B5563]">NIM: 231106041022 • TI</div>
              <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#0F7A4A] text-[9.5px] font-bold">
                Aktif &amp; Layak Ujian
              </span>
            </div>
            <QRCodeSvg size={60} />
          </div>

          <div className="p-2.5 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] space-y-1 text-[10px] text-[#374151]">
            <div className="font-bold text-[#111827]">Daftar Mata Ujian Tercetak</div>
            <div>• Sen, 14 Des (08:00) — Pemrograman Bergerak • R.304</div>
            <div>• Sel, 15 Des (10:00) — User Interface &amp; UX • R.202</div>
            <div>• Kam, 17 Des (13:00) — RPL Lanjut • R.301</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => showToast('Kartu_Ujian_Ahmad_Fauzi.pdf tersimpan di HP.', 'success')}
            className="h-[42px] rounded-xl bg-[#0F7A4A] text-white font-semibold text-[12.5px] flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Download className="w-4 h-4" /> Simpan PDF ke HP
          </button>
          <button
            type="button"
            onClick={() => {
              showToast('Membuka dialog cetak...', 'info');
              window.print();
            }}
            className="h-[42px] rounded-xl bg-white border border-[#0F7A4A] text-[#0F7A4A] font-semibold text-[12.5px] flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4" /> Cetak
          </button>
        </div>
      </div>
    </div>
  );
};

export const ExamScheduleScreen: React.FC = () => {
  const [tab, setTab] = useState<'UTS' | 'UAS' | 'Selesai'>('UTS');
  const data = {
    UTS: [
      { dt: 'Senin, 14 Des • 08:00', mk: 'Pemrograman Bergerak', desc: 'Gedung B R.304 • Praktik • Dosen A', tag: 'Terdekat', bg: 'bg-[#DCFCE7] text-[#16A34A]' },
      { dt: 'Selasa, 15 Des • 10:00', mk: 'User Interface & Experience', desc: 'Gedung A R.202 • Tertulis • Dosen B', tag: 'Hari ke-2', bg: 'bg-[#DBEAFE] text-[#2563EB]' },
      { dt: 'Kamis, 17 Des • 13:00', mk: 'RPL Lanjut', desc: 'Gedung B R.301 • Tertulis • Dosen C', tag: 'Hari ke-4', bg: 'bg-[#DBEAFE] text-[#2563EB]' },
    ],
    UAS: [
      { dt: 'Senin, 25 Jan • 08:00', mk: 'Pemrograman Bergerak', desc: 'Gedung B R.304 • Proyek • Dosen A', tag: 'Terjadwal', bg: 'bg-[#F3F4F6] text-[#374151]' },
      { dt: 'Rabu, 27 Jan • 10:00', mk: 'User Interface & Experience', desc: 'Gedung A R.202 • Presentasi • Dosen B', tag: 'Terjadwal', bg: 'bg-[#F3F4F6] text-[#374151]' },
    ],
    Selesai: [
      { dt: 'Jumat, 13 Jun • 09:00', mk: 'Basis Data Lanjut', desc: 'Gedung B R.201 • Terverifikasi ✓', tag: 'Selesai', bg: 'bg-[#DCFCE7] text-[#16A34A]' },
    ],
  }[tab];

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader title="Jadwal Ujian" />
      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <div className="flex items-center gap-2">
          {([
            ['UTS', 'UTS (3)'],
            ['UAS', 'UAS'],
            ['Selesai', 'Selesai'],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`px-3.5 py-1 rounded-full text-[11.5px] font-semibold cursor-pointer ${
                tab === key ? 'bg-[#0F7A4A] text-white' : 'bg-white border border-[#E5E7EB] text-[#4B5563]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="space-y-2.5">
          {data.map((row) => (
            <div key={row.mk + row.dt} className="p-3.5 rounded-2xl bg-white border border-[#E5E7EB] space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[#4B5563]">{row.dt}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${row.bg}`}>{row.tag}</span>
              </div>
              <div className="font-display font-bold text-[13.5px] text-[#111827]">{row.mk}</div>
              <div className="text-[11px] text-[#6B7280]">{row.desc}</div>
            </div>
          ))}
        </div>

        <div className="p-3.5 rounded-2xl bg-[#E6F4ED] border border-[#A7D7BE] space-y-1.5">
          <div className="flex items-center gap-1.5 font-display font-bold text-[12px] text-[#0A5433]">
            <ShieldCheck className="w-4 h-4" /> Tata Tertib Ruang Ujian
          </div>
          <ol className="text-[11px] text-[#0A5433] space-y-1 pl-4 list-decimal">
            <li>Hadir 15 menit sebelum ujian dimulai.</li>
            <li>Siapkan Kartu Ujian Digital (atau PDF cetak jika HP dilarang).</li>
            <li>Berpakaian rapi sesuai aturan kampus UIKA.</li>
          </ol>
        </div>
      </div>
    </div>
  );
};
