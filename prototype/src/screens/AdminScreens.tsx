import React, { useState } from 'react';
import { CheckCircle2, ChevronRight, Download, FileCheck2, Send } from 'lucide-react';
import { AdminBottomNav, BackHeader, PhoneModal, StatusBar } from '../components/PhoneShell';
import { useApp } from '../state/AppContext';

export const AdminDashboardScreen: React.FC = () => {
  const { billingStatus, application, navigate } = useApp();

  const ahmadStatusLabel =
    billingStatus === 'approved' || billingStatus === 'paid'
      ? 'ACC ✓'
      : billingStatus === 'revision'
        ? 'Perlu Revisi'
        : billingStatus === 'rejected'
          ? 'Ditolak'
          : 'Mendesak • Ujian Besok';

  const ahmadBadgeStyle =
    billingStatus === 'approved' || billingStatus === 'paid'
      ? 'bg-[#DCFCE7] text-[#16A34A]'
      : billingStatus === 'revision'
        ? 'bg-[#FEF3C7] text-[#D97724]'
        : 'bg-[#FEE2E2] text-[#DC2626]';

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <div className="bg-[#0F7A4A] text-white shrink-0">
        <StatusBar light />
        <div className="px-4 pb-3 pt-1 flex items-center justify-between">
          <div>
            <div className="font-display font-bold text-[15px]">U-Edu Admin — Keuangan</div>
            <div className="text-[11px] text-[#D1FAE5]">Panel Verifikasi Penangguhan</div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#E6F4ED] text-[#0A5433] text-[10px] font-bold">BAAK UIKA</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <div className="grid grid-cols-3 gap-2.5">
          {[
            ['12', 'Masuk', 'text-[#2563EB]'],
            ['4', 'Mendesak', 'text-[#DC2626]'],
            [billingStatus === 'approved' ? '10' : '9', 'ACC', 'text-[#16A34A]'],
          ].map(([val, lbl, col]) => (
            <div key={lbl} className="p-2.5 rounded-2xl bg-white border border-[#E5E7EB] text-center">
              <div className={`font-display font-bold text-[18px] ${col}`}>{val}</div>
              <div className="text-[10.5px] font-medium text-[#4B5563]">{lbl}</div>
            </div>
          ))}
        </div>

        <div className="font-display font-bold text-[13px] text-[#111827]">Antrean Prioritas (&lt; 48 Jam Ujian)</div>

        <button
          type="button"
          onClick={() => navigate('UI-18')}
          className="w-full p-3.5 rounded-2xl bg-white border border-[#E5E7EB] hover:border-[#0F7A4A] text-left space-y-1 cursor-pointer transition"
        >
          <div className="flex items-center justify-between gap-2">
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${ahmadBadgeStyle}`}>
              {ahmadStatusLabel}
            </span>
            <span className="text-[11.5px] font-bold text-[#0F7A4A] flex items-center">
              Periksa <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>
          <div className="font-display font-bold text-[13px] text-[#111827]">Ahmad Fauzi • 231106041022</div>
          <div className="text-[11px] text-[#4B5563]">
            Rp 2.450.000 • {application.scheme === 'tunda' ? 'Janji' : 'Cicilan'} {application.promiseDate}
          </div>
        </button>

        {[
          { badge: 'Mendesak • Ujian Lusa', cls: 'bg-[#FEE2E2] text-[#DC2626]', name: 'Siti Nurhaliza • 231106041045', sub: 'Rp 1.800.000 • Janji 15 Jan 2027' },
          { badge: 'Ujian 5 Hari Lagi', cls: 'bg-[#FEF3C7] text-[#D97724]', name: 'Budi Santoso • 231106041088', sub: 'Rp 2.450.000 • Cicilan 2×' },
        ].map((q) => (
          <button
            key={q.name}
            type="button"
            onClick={() => navigate('UI-18')}
            className="w-full p-3.5 rounded-2xl bg-white border border-[#E5E7EB] text-left space-y-1 cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2">
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${q.cls}`}>{q.badge}</span>
              <span className="text-[11.5px] font-bold text-[#0F7A4A] flex items-center">
                Periksa <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
            <div className="font-display font-bold text-[13px] text-[#111827]">{q.name}</div>
            <div className="text-[11px] text-[#4B5563]">{q.sub}</div>
          </button>
        ))}
      </div>

      <AdminBottomNav active="dashboard" />
    </div>
  );
};

export const AdminVerifyScreen: React.FC = () => {
  const { application, adminDecide, showToast } = useApp();
  const [note, setNote] = useState(application.adminNote);
  const [modal, setModal] = useState<'ktm' | 'ttd' | null>(null);

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader title="Verifikasi Pengajuan" fallback="UI-17" />

      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <div className="p-3.5 rounded-2xl bg-white border border-[#FCA5A5] space-y-1">
          <span className="inline-block px-2 py-0.5 rounded-full bg-[#FEE2E2] text-[#DC2626] text-[10px] font-bold">
            Mendesak • Ujian Besok (08:00)
          </span>
          <div className="font-display font-bold text-[14.5px] text-[#111827]">Ahmad Fauzi (231106041022)</div>
          <div className="text-[11px] text-[#4B5563]">
            Tagihan: Rp 2.450.000 | {application.scheme === 'tunda' ? 'Tunda Bayar' : 'Cicilan'}: {application.promiseDate}
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-[#E5E7EB] space-y-2">
          <div className="font-display font-bold text-[12.5px] text-[#111827]">Alasan &amp; Berkas Pendukung</div>
          <p className="text-[11px] text-[#4B5563] leading-snug">Alasan: {application.explanation}</p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setModal('ktm')}
              className="px-2.5 py-1 rounded-full bg-[#DBEAFE] text-[#2563EB] text-[10.5px] font-bold cursor-pointer"
            >
              Lihat KTM / Berkas
            </button>
            <button
              type="button"
              onClick={() => setModal('ttd')}
              className="px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#16A34A] text-[10.5px] font-bold cursor-pointer"
            >
              Surat &amp; TTD Digital ✓
            </button>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-[#E5E7EB] space-y-1.5">
          <label className="block font-display font-bold text-[12px] text-[#111827]">
            Catatan Staf (wajib jika revisi / tolak)
          </label>
          <textarea
            rows={2}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Tulis catatan untuk mahasiswa di sini..."
            className="w-full p-2.5 rounded-xl bg-[#F6F8F7] border border-[#E5E7EB] text-[11.5px] text-[#111827] resize-none focus:outline-none focus:border-[#0F7A4A]"
          />
        </div>

        <button
          type="button"
          onClick={() => adminDecide('approved', note)}
          className="w-full h-[44px] rounded-xl bg-[#0F7A4A] hover:bg-[#0A5433] text-white font-semibold text-[13px] cursor-pointer shadow-sm"
        >
          Setujui (ACC) &amp; Aktifkan Kartu
        </button>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => {
              if (!note.trim()) {
                showToast('Tulis catatan bagian yang perlu direvisi.', 'warn');
                return;
              }
              adminDecide('revision', note);
            }}
            className="h-[40px] rounded-xl bg-white border border-[#D97724] text-[#D97724] font-semibold text-[12.5px] cursor-pointer"
          >
            Minta Revisi
          </button>
          <button
            type="button"
            onClick={() => {
              if (!note.trim()) {
                showToast('Isi alasan penolakan terlebih dahulu.', 'warn');
                return;
              }
              adminDecide('rejected', note);
            }}
            className="h-[40px] rounded-xl bg-white border border-[#DC2626] text-[#DC2626] font-semibold text-[12.5px] cursor-pointer"
          >
            Tolak
          </button>
        </div>
      </div>

      <PhoneModal open={modal === 'ktm'} title="Berkas Mahasiswa (KTM / KTP)" onClose={() => setModal(null)}>
        <div className="p-4 rounded-xl bg-[#0F7A4A] text-white flex items-center gap-3">
          <img src="./assets/profile-avatar-v3.png" alt="KTM" className="w-12 h-14 rounded-lg object-cover border border-white" />
          <div>
            <div className="font-display font-bold text-[14px]">Ahmad Fauzi</div>
            <div className="text-[11px] text-[#D1FAE5]">231106041022 • Teknik Informatika</div>
            <div className="text-[10px] text-[#A7F3D0]">File: {application.ktmFileName || 'ktm_ahmad.jpg'}</div>
          </div>
        </div>
      </PhoneModal>

      <PhoneModal open={modal === 'ttd'} title="Surat Pernyataan & TTD Digital" onClose={() => setModal(null)}>
        <p className="text-[11.5px] text-[#374151] leading-relaxed mb-3">
          Mahasiswa menyetujui komitmen melunasi Rp 2.450.000 paling lambat {application.promiseDate}.
        </p>
        <div className="p-3 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB]">
          <div className="text-[10.5px] font-semibold text-[#4B5563] mb-1">Tanda Tangan Digital:</div>
          {application.signatureDataUrl ? (
            <img src={application.signatureDataUrl} alt="TTD Digital" className="h-16 w-full object-contain" />
          ) : (
            <svg viewBox="0 0 120 34" className="h-12 w-full">
              <path d="M 8 24 Q 26 6 42 20 T 76 14 Q 90 10 108 20" fill="none" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          )}
        </div>
      </PhoneModal>
    </div>
  );
};

export const AdminReminderScreen: React.FC = () => {
  const { adminAutoReminders, toggleAdminReminder, sendManualReminder, showToast } = useApp();
  const [msg, setMsg] = useState(
    'UTS dimulai 12 hari lagi. Segera selesaikan tagihan atau ajukan penangguhan lewat menu Peringanan.'
  );

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <div className="bg-[#0F7A4A] text-white shrink-0">
        <StatusBar light />
        <div className="px-4 pb-3 pt-1 flex items-center justify-between">
          <div>
            <div className="font-display font-bold text-[15px]">Pengingat Bayar</div>
            <div className="text-[11px] text-[#D1FAE5]">Atur Notifikasi Tagihan Mahasiswa</div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#E6F4ED] text-[#0A5433] text-[10px] font-bold">BAAK UIKA</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <div className="p-3.5 rounded-2xl bg-white border border-[#E5E7EB] space-y-2.5">
          <div className="font-display font-bold text-[13px] text-[#111827]">Jadwal Pengingat Otomatis</div>
          {([
            ['bulanan', 'Pengingat Bulanan', 'Terkirim otomatis setiap tanggal 1'],
            ['h30', 'Pengingat H-30 Ujian', 'Kirim sebelum masa pengajuan'],
            ['h7', 'Pengingat H-7 Ujian', 'Prioritas mahasiswa belum lunas'],
          ] as const).map(([key, title, sub]) => {
            const on = adminAutoReminders[key];
            return (
              <div key={key} className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-[11.5px] font-semibold text-[#111827]">{title}</div>
                  <div className="text-[10px] text-[#6B7280]">{sub}</div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleAdminReminder(key)}
                  className={`w-10 h-5.5 rounded-full p-0.5 transition cursor-pointer flex items-center ${
                    on ? 'bg-[#0F7A4A] justify-end' : 'bg-[#D1D5DB] justify-start'
                  }`}
                >
                  <span className="w-4 h-4 rounded-full bg-white" />
                </button>
              </div>
            );
          })}
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-[#E5E7EB] space-y-2">
          <div className="font-display font-bold text-[13px] text-[#111827]">Kirim Pengumuman Manual</div>
          <div className="px-3 py-2 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] flex items-center justify-between text-[11px]">
            <span className="text-[#374151] font-medium">Target: Mahasiswa Belum Lunas</span>
            <span className="font-bold text-[#0F7A4A]">142 Mhs</span>
          </div>
          <textarea
            rows={3}
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            className="w-full p-2.5 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] text-[11px] text-[#374151] resize-none focus:outline-none focus:border-[#0F7A4A]"
          />
          <button
            type="button"
            onClick={() => {
              if (!msg.trim()) {
                showToast('Isi pesan terlebih dahulu.', 'warn');
                return;
              }
              sendManualReminder(msg);
            }}
            className="w-full h-9 rounded-xl bg-[#0F7A4A] text-white font-semibold text-[12px] flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" /> Kirim Pengingat Sekarang
          </button>
        </div>

        <div className="px-3.5 py-2.5 rounded-xl bg-[#E6F4ED] border border-[#A7D7BE] flex items-center justify-between">
          <span className="text-[11px] font-medium text-[#0A5433]">Terakhir dikirim: H-7 UTS (07 Des)</span>
          <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#16A34A] text-[10px] font-bold flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> Terkirim
          </span>
        </div>
      </div>

      <AdminBottomNav active="reminder" />
    </div>
  );
};

export const AdminRecapScreen: React.FC = () => {
  const { billingStatus, application, switchRole, showToast } = useApp();
  const ahmadStatus = billingStatus === 'paid' ? 'Lunas' : billingStatus === 'approved' ? 'ACC' : 'Proses';

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <div className="bg-[#0F7A4A] text-white shrink-0">
        <StatusBar light />
        <div className="px-4 pb-3 pt-1 flex items-center justify-between">
          <div>
            <div className="font-display font-bold text-[15px]">Rekap &amp; Akun Staf</div>
            <div className="text-[11px] text-[#D1FAE5]">Pantau Janji Pelunasan Mahasiswa</div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#E6F4ED] text-[#0A5433] text-[10px] font-bold">BAAK UIKA</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <div className="grid grid-cols-2 gap-2.5">
          <div className="p-3 rounded-2xl bg-white border border-[#E5E7EB] text-center">
            <div className="font-display font-bold text-[20px] text-[#D97724]">24</div>
            <div className="text-[11px] font-medium text-[#4B5563]">Janji Aktif</div>
          </div>
          <div className="p-3 rounded-2xl bg-white border border-[#E5E7EB] text-center">
            <div className="font-display font-bold text-[20px] text-[#16A34A]">18</div>
            <div className="text-[11px] font-medium text-[#4B5563]">Sudah Lunas</div>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-[#E5E7EB] space-y-2">
          <div className="font-display font-bold text-[13px] text-[#111827]">Daftar Janji Pelunasan</div>
          {[
            ['Ahmad Fauzi', `Rp 2.450.000 • Janji ${application.promiseDate}`, ahmadStatus, ahmadStatus === 'Lunas' ? 'bg-[#DBEAFE] text-[#2563EB]' : 'bg-[#DCFCE7] text-[#16A34A]'],
            ['Siti Nurhaliza', 'Rp 1.800.000 • Janji 15 Jan 2027', 'ACC', 'bg-[#DCFCE7] text-[#16A34A]'],
            ['Budi Santoso', 'Rp 2.450.000 • Lunas Cicilan', 'Lunas', 'bg-[#DBEAFE] text-[#2563EB]'],
          ].map(([nm, desc, st, cls]) => (
            <div key={nm} className="p-2.5 rounded-xl bg-[#F9FAFB] flex items-center justify-between gap-2">
              <div>
                <div className="text-[11.5px] font-bold text-[#111827]">{nm}</div>
                <div className="text-[10.5px] text-[#4B5563]">{desc}</div>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${cls}`}>{st}</span>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => showToast('Laporan_Penangguhan_UIKA.xlsx berhasil diekspor.', 'success')}
          className="w-full h-[40px] rounded-xl bg-[#0F7A4A] text-white font-semibold text-[12.5px] flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Download className="w-4 h-4" /> Ekspor Laporan (PDF / Excel)
        </button>

        <button
          type="button"
          onClick={() => switchRole('mahasiswa', 'UI-01')}
          className="w-full p-3 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-between text-[12px] font-semibold text-[#DC2626] cursor-pointer"
        >
          <span className="flex items-center gap-2"><FileCheck2 className="w-4 h-4" /> Keluar Akun Staf Keuangan</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <AdminBottomNav active="recap" />
    </div>
  );
};
