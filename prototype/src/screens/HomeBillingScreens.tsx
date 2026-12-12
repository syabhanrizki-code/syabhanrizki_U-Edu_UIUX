import React, { useState } from 'react';
import {
  Award,
  Bell,
  Calendar,
  CheckCircle2,
  Copy,
  CreditCard,
  Eye,
  EyeOff,
  FileText,
  HeartHandshake,
  IdCard,
  Megaphone,
  QrCode,
  X,
} from 'lucide-react';
import { BackHeader, StatusBar, StudentBottomNav } from '../components/PhoneShell';
import { useApp } from '../state/AppContext';
import type { ScreenId } from '../types';

export const HomeScreen: React.FC = () => {
  const {
    billingStatus,
    daysToExam,
    bannerDismissed,
    notifications,
    isExamUnlocked,
    navigate,
    dismissBanner,
  } = useApp();

  const unreadCount = notifications.filter((n) => n.unread).length;

  const menuTiles: Array<{
    label: string;
    to: ScreenId;
    bg: string;
    fg: string;
    Icon: React.ComponentType<{ className?: string }>;
  }> = [
    { label: 'Exam / Ujian', to: isExamUnlocked ? 'UI-12' : 'UI-11', bg: 'bg-[#E6F4ED]', fg: 'text-[#0F7A4A]', Icon: IdCard },
    { label: 'Peringanan', to: 'UI-05', bg: 'bg-[#E6F4ED]', fg: 'text-[#0F7A4A]', Icon: HeartHandshake },
    { label: 'Tagihan & VA', to: 'UI-04', bg: 'bg-[#E6F4ED]', fg: 'text-[#0F7A4A]', Icon: CreditCard },
    { label: 'Presensi QR', to: 'UI-15d', bg: 'bg-[#E6F4ED]', fg: 'text-[#0F7A4A]', Icon: QrCode },
    { label: 'Kartu Mhs', to: 'UI-15e', bg: 'bg-[#E6F4ED]', fg: 'text-[#0F7A4A]', Icon: IdCard },
    { label: 'KRS', to: 'UI-15a', bg: 'bg-[#E6F4ED]', fg: 'text-[#0F7A4A]', Icon: FileText },
    { label: 'KHS & Nilai', to: 'UI-15b', bg: 'bg-[#E6F4ED]', fg: 'text-[#0F7A4A]', Icon: Award },
    { label: 'Info Kampus', to: 'UI-15f', bg: 'bg-[#E6F4ED]', fg: 'text-[#0F7A4A]', Icon: Megaphone },
  ];

  const renderTopCard = () => {
    if (bannerDismissed && billingStatus === 'unpaid_gt7') return null;

    if (billingStatus === 'approved' || billingStatus === 'paid') {
      return (
        <div className="p-3.5 rounded-2xl bg-[#ECFDF5] border border-[#16A34A]/60 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#0F7A4A] text-[10.5px] font-bold">
                Aktif &amp; Layak Ujian
              </span>
              <span className="text-[11px] font-bold text-[#0A5433]">UTS {daysToExam} Hari Lagi</span>
            </div>
          </div>
          <p className="text-[11.5px] font-medium text-[#111827] leading-snug">
            Status ujianmu sudah aktif. Kartu Ujian Digital siap digunakan online maupun offline.
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => navigate('UI-14')}
              className="h-9 rounded-xl bg-white border border-[#0F7A4A] text-[#0F7A4A] font-semibold text-[12px] cursor-pointer hover:bg-[#F0FDF4]"
            >
              Jadwal Ujian
            </button>
            <button
              type="button"
              onClick={() => navigate('UI-13')}
              className="h-9 rounded-xl bg-[#0F7A4A] text-white font-semibold text-[12px] cursor-pointer hover:bg-[#0A5433]"
            >
              Buka Kartu Ujian
            </button>
          </div>
        </div>
      );
    }

    if (billingStatus === 'pending' || billingStatus === 'revision') {
      const isRev = billingStatus === 'revision';
      return (
        <div className="p-3.5 rounded-2xl bg-[#FFFBEB] border border-[#D97724]/60 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#FEF3C7] text-[#92400E] text-[10.5px] font-bold">
              {isRev ? 'Perlu Revisi Berkas' : 'Pengajuan Diproses'}
            </span>
            <span className="text-[11px] font-bold text-[#92400E]">UTS {daysToExam} Hari Lagi</span>
          </div>
          <p className="text-[11.5px] font-medium text-[#111827] leading-snug">
            {isRev
              ? 'Staf keuangan meminta perbaikan berkas KTM. Yuk perbaiki agar kartu ujian segera aktif.'
              : 'Permohonan penangguhanmu sedang diperiksa staf keuangan (maks. 1×24 jam kerja).'}
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => navigate('UI-04')}
              className="h-9 rounded-xl bg-white border border-[#0F7A4A] text-[#0F7A4A] font-semibold text-[12px] cursor-pointer"
            >
              Lihat Tagihan
            </button>
            <button
              type="button"
              onClick={() => navigate('UI-10')}
              className="h-9 rounded-xl bg-[#0F7A4A] text-white font-semibold text-[12px] cursor-pointer"
            >
              {isRev ? 'Perbaiki Berkas' : 'Lacak Status'}
            </button>
          </div>
        </div>
      );
    }

    if (billingStatus === 'rejected') {
      return (
        <div className="p-3.5 rounded-2xl bg-[#FEF2F2] border border-[#DC2626]/60 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#FEE2E2] text-[#991B1B] text-[10.5px] font-bold">
              Pengajuan Ditolak
            </span>
            <span className="text-[11px] font-bold text-[#991B1B]">UTS {daysToExam} Hari Lagi</span>
          </div>
          <p className="text-[11.5px] font-medium text-[#111827] leading-snug">
            Pengajuan sebelumnya belum disetujui. Cek alasan atau ajukan ulang dengan jadwal baru.
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => navigate('UI-10')}
              className="h-9 rounded-xl bg-white border border-[#DC2626] text-[#DC2626] font-semibold text-[12px] cursor-pointer"
            >
              Lihat Alasan
            </button>
            <button
              type="button"
              onClick={() => navigate('UI-06')}
              className="h-9 rounded-xl bg-[#0F7A4A] text-white font-semibold text-[12px] cursor-pointer"
            >
              Ajukan Ulang
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="p-3.5 rounded-2xl bg-[#FFFBEB] border border-[#F59E0B]/70 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#FEF3C7] text-[#92400E] text-[10.5px] font-bold">
              Ada Tagihan Berjalan
            </span>
            <span className="text-[11px] font-bold text-[#92400E]">UTS {daysToExam} Hari Lagi</span>
          </div>
          {billingStatus === 'unpaid_gt7' && (
            <button
              type="button"
              onClick={dismissBanner}
              title="Sembunyikan sementara (> H-7)"
              className="w-5 h-5 rounded-full bg-white border border-[#E5E7EB] flex items-center justify-center text-[#6B7280] hover:text-[#111827] cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
        <p className="text-[11.5px] font-medium text-[#111827] leading-snug">
          Masih ada tagihan semester berjalan. Selesaikan atau ajukan penangguhan agar kartu ujian aktif.
        </p>
        {billingStatus === 'unpaid_gt7' ? (
          <p className="text-[9.5px] text-[#92400E]">Ketuk × untuk sembunyikan sementara (&gt; H-7)</p>
        ) : (
          <p className="text-[9.5px] font-semibold text-[#DC2626]">Sudah ≤ H-7 ujian — segera selesaikan agar tidak terhambat.</p>
        )}
        <div className="grid grid-cols-2 gap-2 pt-0.5">
          <button
            type="button"
            onClick={() => navigate('UI-04')}
            className="h-9 rounded-xl bg-white border border-[#0F7A4A] text-[#0F7A4A] font-semibold text-[12px] cursor-pointer hover:bg-[#F0FDF4]"
          >
            Lihat Tagihan
          </button>
          <button
            type="button"
            onClick={() => navigate('UI-05')}
            className="h-9 rounded-xl bg-[#0F7A4A] text-white font-semibold text-[12px] cursor-pointer hover:bg-[#0A5433]"
          >
            Ajukan Penangguhan
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      {/* Emerald Header */}
      <div className="bg-[#0F7A4A] text-white shrink-0">
        <StatusBar light />
        <div className="px-4 pb-4 pt-1.5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate('UI-16')}
            className="flex items-center gap-3 text-left cursor-pointer"
          >
            <img
              src="./assets/profile-avatar-v3.png"
              alt="Ahmad Fauzi"
              className="w-11 h-11 rounded-full object-cover border-2 border-white bg-[#E6F4ED]"
            />
            <div>
              <div className="font-display font-bold text-[15px] leading-tight">Halo, Ahmad Fauzi</div>
              <div className="text-[11px] text-[#D1FAE5]">Teknik Informatika • Sem. 6</div>
            </div>
          </button>
          <button
            type="button"
            onClick={() => navigate('UI-03')}
            className="relative px-3 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center gap-1.5 cursor-pointer"
          >
            <Bell className="w-4 h-4 text-white" />
            {unreadCount > 0 && (
              <span className="px-1.5 py-[1px] rounded-full bg-[#DC2626] text-white text-[10px] font-bold">
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        {renderTopCard()}

        {/* Jadwal Hari Ini */}
        <div className="p-3.5 rounded-2xl bg-[#EEF7F2] border border-[#C6E6D6] space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[12.5px] font-bold text-[#0A5433]">
              <span className="w-6 h-6 rounded-lg bg-white border border-[#C6E6D6] flex items-center justify-center shrink-0">
                <Calendar className="w-3.5 h-3.5 text-[#0F7A4A]" />
              </span>
              <span>Jadwal Hari Ini • Sen, 07 Des</span>
            </div>
            <button
              type="button"
              onClick={() => navigate('UI-15c')}
              className="px-2.5 py-0.5 rounded-full bg-white border border-[#C6E6D6] text-[11px] font-semibold text-[#0F7A4A] hover:bg-[#E6F4ED] cursor-pointer"
            >
              Jadwal ›
            </button>
          </div>
          <div className="rounded-xl bg-white border border-[#D9ECE2] border-l-[3px] border-l-[#0F7A4A] px-3 py-2">
            <div className="text-[12px] font-bold text-[#111827]">09:40 - 11:20 WIB • RPL Lanjut</div>
            <div className="text-[11px] text-[#4B5563]">Gedung B • Ruang 204 • Reguler B</div>
          </div>
        </div>

        {/* Grid Menu 4x2 */}
        <div className="p-3.5 rounded-2xl bg-white border border-[#E5E7EB] space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-display font-bold text-[13.5px] text-[#111827]">My Academic</div>
              <div className="text-[10.5px] text-[#6B7280]">Akses cepat layanan ujian dan menu akademik UIKA.</div>
            </div>
            <button
              type="button"
              onClick={() => navigate('UI-15')}
              className="text-[11.5px] font-semibold text-[#0F7A4A] hover:underline shrink-0 cursor-pointer"
            >
              Lihat Semua ›
            </button>
          </div>

          <div className="grid grid-cols-4 gap-y-3 gap-x-1.5">
            {menuTiles.map(({ label, to, bg, fg, Icon }) => (
              <button
                key={label}
                type="button"
                onClick={() => navigate(to)}
                className="flex flex-col items-center gap-1.5 group cursor-pointer"
              >
                <div className={`w-11 h-11 rounded-2xl ${bg} ${fg} flex items-center justify-center group-hover:scale-105 transition`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[10.5px] font-semibold text-[#374151] text-center leading-tight">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <StudentBottomNav active="home" />
    </div>
  );
};

export const NotificationScreen: React.FC = () => {
  const { notifications, markAllNotificationsRead, readNotification } = useApp();
  const [tab, setTab] = useState<'keuangan' | 'pengajuan' | 'akademik'>('keuangan');

  const countByTab = (t: typeof tab) => notifications.filter((n) => n.tab === t).length;
  const filtered = notifications.filter((n) => n.tab === tab);

  const badgeTone: Record<string, string> = {
    warn: 'border-[#F59E0B] bg-[#FFFBEB]',
    info: 'border-[#E5E7EB] bg-white',
    success: 'border-[#A7D7BE] bg-[#F0FDF4]',
    danger: 'border-[#FCA5A5] bg-[#FEF2F2]',
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader
        title="Notifikasi"
        right={
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="text-[11.5px] font-semibold text-[#0F7A4A] hover:underline cursor-pointer"
          >
            Tandai dibaca
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <div className="flex items-center gap-2">
          {([
            ['keuangan', `Keuangan (${countByTab('keuangan')})`],
            ['pengajuan', `Pengajuan (${countByTab('pengajuan')})`],
            ['akademik', `Akademik (${countByTab('akademik')})`],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`px-3 py-1.5 rounded-full text-[11.5px] font-semibold transition cursor-pointer ${
                tab === key
                  ? 'bg-[#0F7A4A] text-white'
                  : 'bg-white text-[#4B5563] border border-[#E5E7EB] hover:bg-[#F9FAFB]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="space-y-2.5">
          {filtered.map((item) => (
            <div key={item.id} className={`p-3.5 rounded-2xl border ${badgeTone[item.tone]} space-y-1.5`}>
              <div className="flex items-start justify-between gap-2">
                <div className="font-display font-bold text-[13px] text-[#111827] flex items-center gap-1.5">
                  {item.unread && <span className="w-2 h-2 rounded-full bg-[#0F7A4A] shrink-0" />}
                  <span>{item.title}</span>
                </div>
                <span className="text-[10px] text-[#6B7280] shrink-0">{item.time}</span>
              </div>
              <p className="text-[11.5px] text-[#4B5563] leading-relaxed">{item.body}</p>
              <button
                type="button"
                onClick={() => readNotification(item.id, item.targetScreen)}
                className="text-[12px] font-bold text-[#0F7A4A] hover:underline cursor-pointer"
              >
                {item.ctaLabel}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const BillingScreen: React.FC = () => {
  const {
    billingStatus,
    hideNominal,
    vaCopied,
    toggleHideNominal,
    copyVaNumber,
    navigate,
    payViaVaSimulation,
  } = useApp();

  const isSettled = billingStatus === 'paid';

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader title="Tagihan & No. VA" />

      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        {/* Total Card */}
        <div className="p-4 rounded-2xl bg-[#0F7A4A] text-white space-y-2 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] text-[#D1FAE5] font-medium">Total Tagihan Berjalan</span>
            <button
              type="button"
              onClick={toggleHideNominal}
              className="px-2.5 py-1 rounded-full bg-white/15 hover:bg-white/25 text-white text-[11px] font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              {hideNominal ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span>{hideNominal ? 'Tampilkan' : 'Sembunyikan'}</span>
            </button>
          </div>
          <div className="font-display font-bold text-[26px] tracking-tight">
            {isSettled ? 'Rp 0 (Lunas ✓)' : hideNominal ? 'Rp ••••••••' : 'Rp 2.450.000'}
          </div>
          <div className="text-[11px] text-[#D1FAE5]">
            {isSettled ? 'Seluruh kewajiban Semester 6 sudah lunas.' : 'Jatuh tempo: 15 Desember 2026'}
          </div>
        </div>

        {/* Rincian Biaya */}
        <div className="p-4 rounded-2xl bg-white border border-[#E5E7EB] space-y-2.5">
          <div className="font-display font-bold text-[13px] text-[#111827]">Rincian Biaya Semester 6</div>
          {[
            ['SPP Tetap Semester 6', 'Rp 1.500.000'],
            ['Biaya SKS (20 SKS)', 'Rp 750.000'],
            ['Biaya Praktikum', 'Rp 200.000'],
          ].map(([label, val]) => (
            <div key={label} className="flex items-center justify-between text-[12px]">
              <span className="text-[#4B5563]">{label}</span>
              <span className="font-semibold text-[#111827]">{hideNominal ? 'Rp •••••••' : val}</span>
            </div>
          ))}
        </div>

        {/* Virtual Account */}
        <div className="p-4 rounded-2xl bg-white border border-[#E5E7EB] space-y-2.5">
          <div className="text-[11.5px] font-semibold text-[#4B5563]">Nomor Virtual Account (BSI / BNI)</div>
          <div className="px-3 py-2.5 rounded-xl bg-[#F6F8F7] border border-[#E5E7EB] flex items-center justify-between gap-2">
            <span className="font-display font-bold text-[14.5px] text-[#111827] tracking-wide">
              8810 0234 5678 9012
            </span>
            <button
              type="button"
              onClick={copyVaNumber}
              className={`px-3 py-1.5 rounded-lg text-[11.5px] font-semibold text-white flex items-center gap-1 cursor-pointer transition ${
                vaCopied ? 'bg-[#0A5433]' : 'bg-[#0F7A4A] hover:bg-[#0A5433]'
              }`}
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{vaCopied ? 'Disalin ✓' : 'Salin'}</span>
            </button>
          </div>
          <p className="text-[10.5px] text-[#4B5563]">
            Bayar lewat mobile banking atau e-wallet, status otomatis diperbarui.
          </p>
          {!isSettled && (
            <button
              type="button"
              onClick={payViaVaSimulation}
              className="w-full py-2 rounded-xl bg-[#E6F4ED] hover:bg-[#DCFCE7] text-[#0A5433] font-semibold text-[11.5px] flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" /> Simulasikan Pembayaran Lunas Sekarang
            </button>
          )}
        </div>

        {/* Ajukan Penangguhan */}
        {!isSettled && (
          <div className="p-4 rounded-2xl bg-[#FFFBEB] border border-[#F59E0B]/70 space-y-2.5">
            <div className="font-display font-bold text-[12.5px] text-[#111827]">
              Belum bisa melunasi sebelum ujian?
            </div>
            <button
              type="button"
              onClick={() => navigate('UI-05')}
              className="w-full h-[42px] rounded-xl bg-white border border-[#0F7A4A] text-[#0F7A4A] font-semibold text-[13px] hover:bg-[#F0FDF4] cursor-pointer"
            >
              Ajukan Penangguhan Pembayaran
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
