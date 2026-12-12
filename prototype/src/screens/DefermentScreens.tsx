import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Download,
  FileText,
  Info,
  Share2,
  Trash2,
  Upload,
  XCircle,
} from 'lucide-react';
import { BackHeader, PhoneModal, StatusBar, StudentBottomNav } from '../components/PhoneShell';
import { SignatureCanvas } from '../components/SignatureCanvas';
import { useApp } from '../state/AppContext';

const Stepper: React.FC<{ current: 1 | 2 | 3 | 4 }> = ({ current }) => (
  <div className="flex items-center justify-between px-2 pb-1">
    {[1, 2, 3, 4].map((step, idx) => {
      const done = step < current;
      const active = step === current;
      return (
        <React.Fragment key={step}>
          <div
            className={`w-7 h-7 rounded-full flex items-center justify-center text-[11.5px] font-bold shrink-0 ${
              done || active
                ? 'bg-[#0F7A4A] text-white'
                : 'bg-white border border-[#D1D5DB] text-[#6B7280]'
            }`}
          >
            {done ? <Check className="w-3.5 h-3.5" /> : step}
          </div>
          {idx < 3 && (
            <div className={`flex-1 h-[2px] mx-1.5 ${step < current ? 'bg-[#0F7A4A]' : 'bg-[#E5E7EB]'}`} />
          )}
        </React.Fragment>
      );
    })}
  </div>
);

export const DefermentHomeScreen: React.FC = () => {
  const { billingStatus, navigate } = useApp();
  const hasActiveApplication = billingStatus === 'pending' || billingStatus === 'approved';

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader title="Peringanan Pembayaran" />

      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <div className="p-3.5 rounded-2xl bg-[#E6F4ED] border border-[#A7D7BE] space-y-1.5">
          <div className="flex items-center gap-2 font-display font-bold text-[12.5px] text-[#0A5433]">
            <Clock className="w-4 h-4 text-[#0F7A4A]" /> Skema Keringanan &amp; Estimasi
          </div>
          <p className="text-[11.5px] text-[#0A5433] leading-relaxed">
            • Tunda Bayar Sementara / Cicilan Bertahap<br />
            • Dicek maks. <strong>1×24 jam kerja</strong> • Kartu ujian aktif otomatis saat ACC
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-[#E5E7EB] space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="font-display font-bold text-[13px] text-[#111827]">Panduan Cara Pengajuan</span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#E6F4ED] text-[#0F7A4A] text-[10px] font-bold">4 Langkah</span>
          </div>
          {[
            ['1', 'Cek data diri & tagihan (otomatis dari SIAKAD)'],
            ['2', 'Pilih alasan kendala & tanggal sanggup bayar'],
            ['3', 'Unggah foto KTM/KTP (& bukti tambahan jika ada)'],
            ['4', 'Tanda tangan surat pernyataan digital (tanpa materai)'],
          ].map(([num, txt]) => (
            <div key={num} className="flex items-start gap-2.5 text-[11.5px] text-[#374151]">
              <span className="w-5 h-5 rounded-full bg-[#0F7A4A] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                {num}
              </span>
              <span className="leading-snug">{txt}</span>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => navigate('UI-05b')}
          className="w-full px-3.5 py-3 rounded-2xl bg-white border border-[#E5E7EB] flex items-center justify-between text-[12.5px] font-semibold text-[#0F7A4A] hover:bg-[#F9FAFB] cursor-pointer"
        >
          <span>Panduan Lengkap &amp; Contoh Dokumen</span>
          <ChevronRight className="w-4 h-4 text-[#9CA3AF]" />
        </button>

        {hasActiveApplication ? (
          <div className="p-3.5 rounded-2xl bg-[#FFFBEB] border border-[#F59E0B]/60 space-y-2">
            <div className="text-[11.5px] font-semibold text-[#92400E]">
              Kamu sudah memiliki pengajuan aktif ({billingStatus === 'approved' ? 'Disetujui ACC' : 'Sedang Diproses'}).
            </div>
            <button
              type="button"
              onClick={() => navigate('UI-10')}
              className="w-full h-[42px] rounded-xl bg-[#0F7A4A] text-white font-semibold text-[13px] cursor-pointer"
            >
              Lihat Status Pengajuan (#PEN-2026-084)
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => navigate('UI-06')}
            className="w-full h-[46px] rounded-xl bg-[#0F7A4A] hover:bg-[#0A5433] text-white font-semibold text-[13.5px] cursor-pointer shadow-sm"
          >
            Buat Pengajuan Baru
          </button>
        )}

        <button
          type="button"
          onClick={() => navigate('UI-10c')}
          className="w-full px-3.5 py-3 rounded-2xl bg-white border border-[#E5E7EB] flex items-center justify-between text-[12.5px] font-semibold text-[#111827] hover:bg-[#F9FAFB] cursor-pointer"
        >
          <span>Status &amp; Riwayat Pengajuan</span>
          <ChevronRight className="w-4 h-4 text-[#9CA3AF]" />
        </button>
      </div>

      <StudentBottomNav active="deferment" />
    </div>
  );
};

export const DefermentGuideScreen: React.FC = () => {
  const { navigate } = useApp();
  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader title="Panduan Peringanan" />

      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <div className="p-3 rounded-xl bg-[#E6F4ED] border border-[#A7D7BE] text-[11.5px] font-medium text-[#0A5433]">
          Pengajuan 100% online tanpa formulir kertas dan tanpa surat keterangan orang tua.
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-[#E5E7EB] space-y-2">
          <div className="font-display font-bold text-[13px] text-[#111827]">Alur Pengajuan (4 Langkah)</div>
          {[
            ['1', 'Cek Data & Tagihan otomatis dari SIAKAD'],
            ['2', 'Pilih alasan kendala & tanggal sanggup bayar'],
            ['3', 'Unggah foto KTM / KTP mahasiswa (wajib)'],
            ['4', 'Baca surat pernyataan & tanda tangan digital'],
          ].map(([n, t]) => (
            <div key={n} className="flex items-center gap-2.5 text-[11.5px] text-[#374151]">
              <span className="w-5 h-5 rounded-full bg-[#0F7A4A] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                {n}
              </span>
              <span>{t}</span>
            </div>
          ))}
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-[#E5E7EB] space-y-2.5">
          <div className="font-display font-bold text-[13px] text-[#111827]">Contoh Foto KTM / KTP</div>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-2.5 rounded-xl bg-[#F0FDF4] border border-[#16A34A] space-y-2">
              <span className="inline-block px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#16A34A] text-[10px] font-bold">
                ✓ Foto Benar
              </span>
              <div className="p-2 rounded-lg bg-white border border-[#A7D7BE] space-y-1.5">
                <div className="px-1.5 py-0.5 rounded bg-[#0F7A4A] text-white text-[7px] font-bold">KARTU MAHASISWA</div>
                <div className="flex items-center gap-1.5">
                  <div className="w-4 h-5 rounded bg-[#E6F4ED] border border-[#0F7A4A]" />
                  <div className="space-y-1 flex-1">
                    <div className="h-1 w-full rounded bg-[#111827]" />
                    <div className="h-1 w-2/3 rounded bg-[#9CA3AF]" />
                  </div>
                </div>
              </div>
              <p className="text-[10.5px] font-medium text-[#166534]">Terang, tajam &amp; seluruh sisi terlihat</p>
            </div>

            <div className="p-2.5 rounded-xl bg-[#FEF2F2] border border-[#DC2626] space-y-2">
              <span className="inline-block px-2 py-0.5 rounded-full bg-[#FEE2E2] text-[#DC2626] text-[10px] font-bold">
                ✕ Hindari
              </span>
              <div className="p-2 rounded-lg bg-[#E5E7EB] border border-[#FCA5A5] space-y-1.5 opacity-80">
                <div className="px-1.5 py-0.5 rounded bg-[#6B7280] text-[#D1D5DB] text-[7px] font-bold">GELAP / BURAM</div>
                <div className="flex items-center gap-1.5">
                  <div className="w-4 h-5 rounded bg-[#9CA3AF]" />
                  <div className="space-y-1 flex-1">
                    <div className="h-1 w-4/5 rounded bg-[#9CA3AF]" />
                    <div className="h-1 w-1/2 rounded bg-[#D1D5DB]" />
                  </div>
                </div>
              </div>
              <p className="text-[10.5px] font-medium text-[#991B1B]">Buram, gelap, atau sudut terpotong</p>
            </div>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-[#E5E7EB] space-y-1">
          <div className="font-display font-bold text-[12.5px] text-[#111827]">Bukti Pendukung (Opsional)</div>
          <p className="text-[11px] text-[#4B5563] leading-relaxed">
            Boleh melampirkan slip gaji atau bukti kondisi ekonomi jika tersedia, namun tidak wajib.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('UI-06')}
          className="w-full h-[44px] rounded-xl bg-[#0F7A4A] hover:bg-[#0A5433] text-white font-semibold text-[13px] cursor-pointer"
        >
          Mengerti &amp; Mulai Ajukan
        </button>
      </div>
    </div>
  );
};

export const DefermentStep1Screen: React.FC = () => {
  const { navigate } = useApp();
  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader title="Ajukan Penangguhan" />
      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <Stepper current={1} />
        <div className="font-display font-bold text-[14px] text-[#111827]">Langkah 1: Cek Data &amp; Tagihan</div>
        <div className="p-2.5 rounded-xl bg-[#E6F4ED] border border-[#A7D7BE] text-[11px] font-medium text-[#0A5433]">
          Data diri dan rincian tagihan terisi otomatis dari SIAKAD UIKA.
        </div>

        {[
          ['Nama Lengkap', 'Ahmad Fauzi'],
          ['Nomor Induk Mahasiswa (NIM)', '231106041022'],
          ['Program Studi', 'Teknik Informatika (Reguler B)'],
        ].map(([lbl, val]) => (
          <div key={lbl} className="p-3 rounded-xl bg-white border border-[#E5E7EB]">
            <div className="text-[10.5px] text-[#6B7280]">{lbl}</div>
            <div className="text-[13px] font-bold text-[#111827] mt-0.5">{val}</div>
          </div>
        ))}

        <div className="p-3.5 rounded-xl bg-[#F0FDF4] border border-[#16A34A]/50">
          <div className="text-[10.5px] font-semibold text-[#0A5433]">Total Tagihan Berjalan</div>
          <div className="font-display font-bold text-[18px] text-[#111827] mt-0.5">Rp 2.450.000</div>
        </div>

        <button
          type="button"
          onClick={() => navigate('UI-07')}
          className="w-full h-[44px] rounded-xl bg-[#0F7A4A] hover:bg-[#0A5433] text-white font-semibold text-[13.5px] cursor-pointer"
        >
          Lanjut ke Langkah 2
        </button>
      </div>
    </div>
  );
};

export const DefermentStep2Screen: React.FC = () => {
  const { application, updateApplication, navigate, showToast } = useApp();

  const handleNext = () => {
    if (!application.explanation.trim()) {
      showToast('Mohon tuliskan penjelasan singkat kendalamu.', 'warn');
      return;
    }
    navigate('UI-08');
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader title="Ajukan Penangguhan" />
      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <Stepper current={2} />
        <div className="font-display font-bold text-[14px] text-[#111827]">Langkah 2: Alasan &amp; Jadwal Bayar</div>

        <div className="p-3 rounded-xl bg-white border border-[#E5E7EB] space-y-1">
          <label className="text-[11px] font-semibold text-[#4B5563]">Kategori Alasan Kendala</label>
          <select
            value={application.reasonCategory}
            onChange={(e) => updateApplication({ reasonCategory: e.target.value })}
            className="w-full text-[12.5px] font-semibold text-[#111827] bg-transparent focus:outline-none"
          >
            <option>Pendapatan orang tua / usaha sedang turun</option>
            <option>Keterlambatan pencairan gaji / penghasilan</option>
            <option>Kondisi darurat keluarga / kesehatan</option>
          </select>
        </div>

        <div className="p-3 rounded-xl bg-white border border-[#E5E7EB] space-y-1">
          <label className="text-[11px] font-semibold text-[#4B5563]">Penjelasan Singkat</label>
          <textarea
            rows={2}
            value={application.explanation}
            onChange={(e) => updateApplication({ explanation: e.target.value })}
            className="w-full text-[12px] text-[#111827] bg-transparent resize-none focus:outline-none leading-snug"
          />
        </div>

        <div className="p-3 rounded-xl bg-white border border-[#E5E7EB] space-y-2">
          <div className="text-[11px] font-semibold text-[#4B5563]">Pilih Skema Pembayaran</div>
          {[
            ['tunda', 'Tunda Bayar Sementara (Lunas setelah ujian)'],
            ['cicilan', 'Cicilan Bertahap (2–3 kali angsuran)'],
          ].map(([key, label]) => {
            const act = application.scheme === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => updateApplication({ scheme: key as 'tunda' | 'cicilan' })}
                className={`w-full px-3 py-2 rounded-xl border text-left text-[11.5px] font-semibold flex items-center gap-2 cursor-pointer ${
                  act ? 'bg-[#E6F4ED] border-[#0F7A4A] text-[#0A5433]' : 'bg-[#F9FAFB] border-[#E5E7EB] text-[#374151]'
                }`}
              >
                <span className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center ${act ? 'border-[#0F7A4A]' : 'border-[#9CA3AF]'}`}>
                  {act && <span className="w-1.5 h-1.5 rounded-full bg-[#0F7A4A]" />}
                </span>
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <div className="p-3 rounded-xl bg-white border border-[#E5E7EB] space-y-1">
          <label className="text-[11px] font-semibold text-[#4B5563]">Tanggal Kesanggupan Bayar</label>
          <select
            value={application.promiseDate}
            onChange={(e) => updateApplication({ promiseDate: e.target.value })}
            className="w-full text-[12.5px] font-bold text-[#111827] bg-transparent focus:outline-none"
          >
            <option>10 Januari 2027</option>
            <option>15 Januari 2027</option>
            <option>22 Januari 2027</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => navigate('UI-06')}
            className="h-[42px] rounded-xl bg-white border border-[#0F7A4A] text-[#0F7A4A] font-semibold text-[13px] cursor-pointer"
          >
            Kembali
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="h-[42px] rounded-xl bg-[#0F7A4A] hover:bg-[#0A5433] text-white font-semibold text-[13px] cursor-pointer"
          >
            Lanjut
          </button>
        </div>
      </div>
    </div>
  );
};

export const DefermentStep3Screen: React.FC = () => {
  const { application, billingStatus, updateApplication, navigate, submitRevision, showToast } = useApp();
  const [previewOpen, setPreviewOpen] = useState(false);

  const handleContinue = () => {
    if (!application.ktmFileName) {
      showToast('Foto KTM / KTP Mahasiswa wajib diunggah.', 'warn');
      return;
    }
    if (billingStatus === 'revision') {
      submitRevision();
      return;
    }
    navigate('UI-09');
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader title="Ajukan Penangguhan" />

      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <Stepper current={3} />
        <div className="font-display font-bold text-[14px] text-[#111827]">Langkah 3: Upload Dokumen</div>
        <p className="text-[11px] text-[#4B5563]">
          Pastikan foto atau file PDF terbaca jelas (maks. 5 MB per berkas).
        </p>

        {/* Slot 1: KTM/KTP (Wajib) */}
        <div className="p-3.5 rounded-2xl bg-white border border-[#E5E7EB] space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-bold text-[#111827]">1. Foto KTM / KTP Mahasiswa</span>
            <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#0F7A4A] text-[10px] font-bold">Wajib</span>
          </div>

          {application.ktmFileName ? (
            <div className="p-2.5 rounded-xl bg-[#F0FDF4] border border-[#A7D7BE] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-[#DCFCE7] text-[#0F7A4A] flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[12px] font-bold text-[#111827] truncate">{application.ktmFileName}</div>
                  <div className="text-[10px] text-[#16A34A] font-medium">{application.ktmFileSize} • Siap dikirim</div>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setPreviewOpen(true)}
                  className="text-[#0F7A4A] hover:underline cursor-pointer"
                >
                  Lihat
                </button>
                <button
                  type="button"
                  onClick={() => updateApplication({ ktmFileName: '', ktmFileSize: '' })}
                  className="text-[#DC2626] hover:underline cursor-pointer"
                >
                  Hapus
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                updateApplication({ ktmFileName: 'ktm_ahmad_jelas.jpg', ktmFileSize: '480 KB' });
                showToast('Foto KTM berhasil diunggah.', 'success');
              }}
              className="w-full py-4 rounded-xl border border-dashed border-[#0F7A4A] bg-[#F0FDF4]/60 flex flex-col items-center gap-1 text-[#0F7A4A] cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span className="text-[11.5px] font-semibold">Ketuk untuk Unggah Foto KTM / KTP</span>
            </button>
          )}
        </div>

        {/* Slot 2: Bukti Pendukung (Opsional) */}
        <div className="p-3.5 rounded-2xl bg-white border border-[#E5E7EB] space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-bold text-[#111827]">2. Bukti Pendukung Tambahan</span>
            <span className="px-2 py-0.5 rounded-full bg-[#F3F4F6] text-[#4B5563] text-[10px] font-semibold">Opsional</span>
          </div>

          {application.extraFileName ? (
            <div className="p-2.5 rounded-xl bg-[#F9FAFB] border border-[#D1D5DB] flex items-center justify-between">
              <span className="text-[12px] font-semibold text-[#111827]">{application.extraFileName}</span>
              <button
                type="button"
                onClick={() => updateApplication({ extraFileName: null })}
                className="text-[#DC2626] cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                updateApplication({ extraFileName: 'surat_penghasilan_usaha.pdf' });
                showToast('Bukti tambahan ditambahkan.', 'info');
              }}
              className="w-full py-4 px-3 rounded-xl border border-dashed border-[#9CA3AF] bg-[#F9FAFB] hover:bg-[#F3F4F6] flex flex-col items-center gap-1 text-[#4B5563] cursor-pointer"
            >
              <Upload className="w-4 h-4 text-[#0F7A4A]" />
              <span className="text-[11px] font-medium text-center">Unggah Foto / PDF (Slip gaji / bukti lainnya, jika ada)</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => navigate('UI-07')}
            className="h-[42px] rounded-xl bg-white border border-[#0F7A4A] text-[#0F7A4A] font-semibold text-[13px] cursor-pointer"
          >
            Kembali
          </button>
          <button
            type="button"
            onClick={handleContinue}
            className="h-[42px] rounded-xl bg-[#0F7A4A] hover:bg-[#0A5433] text-white font-semibold text-[13px] cursor-pointer"
          >
            {billingStatus === 'revision' ? 'Kirim Ulang Berkas' : 'Lanjut'}
          </button>
        </div>
      </div>

      <PhoneModal open={previewOpen} title="Pratinjau Foto KTM / KTP" onClose={() => setPreviewOpen(false)}>
        <div className="p-4 rounded-xl bg-[#0F7A4A] text-white space-y-2.5">
          <div className="text-[10.5px] font-bold tracking-wider text-[#D1FAE5]">KARTU TANDA MAHASISWA — UIKA BOGOR</div>
          <div className="flex items-center gap-3">
            <img src="./assets/profile-avatar-v3.png" alt="KTM" className="w-12 h-14 rounded-lg object-cover border border-white bg-[#E6F4ED]" />
            <div>
              <div className="font-display font-bold text-[14px]">Ahmad Fauzi</div>
              <div className="text-[11px] text-[#D1FAE5]">NIM: 231106041022</div>
              <div className="text-[10.5px] text-[#A7F3D0]">S1 Teknik Informatika</div>
            </div>
          </div>
        </div>
        <p className="text-[11px] text-[#4B5563] mt-3">Foto terbaca terang, tajam, dan keempat sudut kartu terlihat jelas.</p>
      </PhoneModal>
    </div>
  );
};

export const DefermentStep4Screen: React.FC = () => {
  const { application, updateApplication, submitApplication, navigate, showToast } = useApp();

  const handleSubmit = () => {
    if (!application.signatureDataUrl) {
      showToast('Goreskan tanda tangan digital terlebih dahulu di kotak TTD.', 'warn');
      return;
    }
    if (!application.agreed) {
      showToast('Centang kotak persetujuan surat pernyataan terlebih dahulu.', 'warn');
      return;
    }
    submitApplication();
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader title="Ajukan Penangguhan" />

      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <Stepper current={4} />
        <div className="font-display font-bold text-[14px] text-[#111827]">Langkah 4: Surat Pernyataan &amp; TTD Digital</div>

        <div className="p-3 rounded-xl bg-white border border-[#E5E7EB] space-y-1">
          <div className="text-[11.5px] font-bold text-[#111827]">Ringkasan Komitmen Pembayaran</div>
          <div className="text-[11px] text-[#4B5563]">
            Tagihan: Rp 2.450.000 | Skema: {application.scheme === 'tunda' ? 'Tunda Bayar' : 'Cicilan'}<br />
            Janji Pelunasan: {application.promiseDate}
          </div>
        </div>

        <div className="p-3 rounded-xl bg-[#F0FDF4] border border-[#A7D7BE] space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] font-bold text-[#0A5433]">Surat Pernyataan Digital</span>
            <button
              type="button"
              onClick={() => navigate('UI-10d')}
              className="px-2 py-0.5 rounded-full bg-white text-[#0F7A4A] border border-[#A7D7BE] text-[10px] font-semibold cursor-pointer"
            >
              Lihat Penuh
            </button>
          </div>
          <p className="text-[11px] text-[#374151] leading-snug">
            Saya menyatakan data yang diisi benar dan berkomitmen melunasi tagihan sesuai jadwal di atas sebagai pengganti formulir kertas &amp; materai.
          </p>
        </div>

        <div className="p-3 rounded-xl bg-white border border-[#E5E7EB] space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] font-bold text-[#111827]">Tanda Tangan Digital (Wajib)</span>
            <button
              type="button"
              onClick={() => updateApplication({ signatureDataUrl: null })}
              className="text-[11px] font-semibold text-[#D97724] hover:underline cursor-pointer"
            >
              Ulangi
            </button>
          </div>
          <SignatureCanvas
            value={application.signatureDataUrl}
            onChange={(url) => updateApplication({ signatureDataUrl: url })}
          />
        </div>

        <label className="p-2.5 rounded-xl bg-white border border-[#E5E7EB] flex items-center gap-2.5 text-[11.5px] font-medium text-[#111827] cursor-pointer">
          <input
            type="checkbox"
            checked={application.agreed}
            onChange={(e) => updateApplication({ agreed: e.target.checked })}
            className="w-4 h-4 accent-[#0F7A4A] rounded cursor-pointer"
          />
          <span>Saya menyetujui surat pernyataan &amp; TTD digital ini</span>
        </label>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => navigate('UI-08')}
            className="h-[42px] rounded-xl bg-white border border-[#0F7A4A] text-[#0F7A4A] font-semibold text-[13px] cursor-pointer"
          >
            Kembali
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="h-[42px] rounded-xl bg-[#0F7A4A] hover:bg-[#0A5433] text-white font-semibold text-[13px] cursor-pointer"
          >
            Kirim Pengajuan
          </button>
        </div>
      </div>
    </div>
  );
};

export const DefermentStatusScreen: React.FC = () => {
  const { billingStatus, application, navigate } = useApp();

  const isApproved = billingStatus === 'approved' || billingStatus === 'paid';
  const isRejected = billingStatus === 'rejected';
  const isRevision = billingStatus === 'revision';

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader
        title="Status Pengajuan"
        right={
          <button
            type="button"
            onClick={() => navigate('UI-02')}
            className="px-2.5 py-1 rounded-lg bg-[#E6F4ED] border border-[#A7D7BE] text-[11px] font-semibold text-[#0F7A4A] hover:bg-[#DCFCE7] cursor-pointer shrink-0"
          >
            Beranda
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        {isApproved && (
          <div className="p-4 rounded-2xl bg-[#ECFDF5] border border-[#16A34A] text-center space-y-1.5">
            <div className="w-10 h-10 rounded-full bg-[#16A34A] text-white flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div className="font-display font-bold text-[15px] text-[#0A5433]">Pengajuan Disetujui (ACC)</div>
            <p className="text-[11.5px] text-[#166534]">Kartu Ujian Digital kamu sudah aktif otomatis dan siap dipakai ujian.</p>
          </div>
        )}

        {isRejected && (
          <div className="p-4 rounded-2xl bg-[#FEF2F2] border border-[#DC2626] text-center space-y-1.5">
            <div className="w-10 h-10 rounded-full bg-[#DC2626] text-white flex items-center justify-center mx-auto">
              <XCircle className="w-5 h-5" />
            </div>
            <div className="font-display font-bold text-[14.5px] text-[#991B1B]">Pengajuan Belum Disetujui</div>
            <p className="text-[11.5px] text-[#7F1D1D]">Periksa alasan di bawah ini lalu ajukan ulang sesuai ketentuan semester.</p>
          </div>
        )}

        {/* Timeline */}
        <div className="p-4 rounded-2xl bg-white border border-[#E5E7EB] space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-display font-bold text-[13px] text-[#111827]">Lacak Proses Pengajuan</span>
            <span className="text-[11px] font-semibold text-[#6B7280]">{application.id}</span>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center gap-2.5">
              <span className="w-5 h-5 rounded-full bg-[#16A34A] text-white flex items-center justify-center shrink-0">
                <Check className="w-3 h-3" />
              </span>
              <div>
                <div className="text-[12px] font-semibold text-[#111827]">Pengajuan Terkirim</div>
                <div className="text-[10.5px] text-[#6B7280]">{application.submittedAt}</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                billingStatus === 'pending' ? 'bg-[#FEF3C7] text-[#D97724]' : 'bg-[#16A34A] text-white'
              }`}>
                {billingStatus === 'pending' ? <Clock className="w-3 h-3" /> : <Check className="w-3 h-3" />}
              </span>
              <div>
                <div className="text-[12px] font-semibold text-[#111827]">Dicek Staf Keuangan</div>
                <div className="text-[10.5px] text-[#6B7280]">
                  {billingStatus === 'pending' ? 'Sedang dalam antrean pemeriksaan (1×24 jam)' : application.checkedAt || '07 Des 2026, 11:20 WIB'}
                </div>
              </div>
            </div>

            {(isApproved || isRevision || isRejected) && (
              <div className="flex items-center gap-2.5">
                <span className={`w-5 h-5 rounded-full text-white flex items-center justify-center shrink-0 ${
                  isApproved ? 'bg-[#16A34A]' : isRevision ? 'bg-[#D97724]' : 'bg-[#DC2626]'
                }`}>
                  {isApproved ? <Check className="w-3 h-3" /> : isRevision ? <Info className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                </span>
                <div>
                  <div className="text-[12px] font-semibold text-[#111827]">
                    {isApproved ? 'Disetujui (ACC)' : isRevision ? 'Perlu Revisi Berkas' : 'Belum Dapat Disetujui'}
                  </div>
                  <div className="text-[10.5px] text-[#6B7280]">{application.decidedAt || '07 Des 2026, 13:05 WIB'}</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Catatan / Komitmen */}
        {isApproved ? (
          <>
            <div className="p-3.5 rounded-2xl bg-white border border-[#E5E7EB] space-y-1.5 text-[11.5px]">
              <div className="font-display font-bold text-[12.5px] text-[#111827]">Ringkasan Komitmen</div>
              <div className="flex justify-between"><span className="text-[#4B5563]">Skema Bayar</span><span className="font-semibold">{application.scheme === 'tunda' ? 'Tunda Bayar Sementara' : 'Cicilan Bertahap'}</span></div>
              <div className="flex justify-between"><span className="text-[#4B5563]">Nominal Tagihan</span><span className="font-semibold">Rp 2.450.000</span></div>
              <div className="flex justify-between"><span className="text-[#4B5563]">Janji Pelunasan</span><span className="font-semibold">{application.promiseDate}</span></div>
            </div>
            <button
              type="button"
              onClick={() => navigate('UI-13')}
              className="w-full h-[44px] rounded-xl bg-[#0F7A4A] text-white font-semibold text-[13px] cursor-pointer"
            >
              Buka Kartu Ujian Digital
            </button>
            <button
              type="button"
              onClick={() => navigate('UI-10d')}
              className="w-full h-[42px] rounded-xl bg-white border border-[#0F7A4A] text-[#0F7A4A] font-semibold text-[13px] cursor-pointer"
            >
              Lihat Surat Persetujuan (PDF)
            </button>
          </>
        ) : isRevision ? (
          <>
            <div className="p-3.5 rounded-2xl bg-[#FFFBEB] border border-[#F59E0B] space-y-1">
              <div className="font-display font-bold text-[12.5px] text-[#92400E]">Catatan dari Staf Keuangan:</div>
              <p className="text-[11.5px] text-[#78350F]">{application.adminNote}</p>
            </div>
            <button
              type="button"
              onClick={() => navigate('UI-08')}
              className="w-full h-[44px] rounded-xl bg-[#0F7A4A] text-white font-semibold text-[13px] cursor-pointer"
            >
              Perbaiki Data &amp; Berkas
            </button>
          </>
        ) : isRejected ? (
          <>
            <div className="p-3.5 rounded-2xl bg-[#FFFBEB] border border-[#F59E0B] space-y-1">
              <div className="font-display font-bold text-[12.5px] text-[#92400E]">Alasan dari Staf Keuangan:</div>
              <p className="text-[11.5px] text-[#78350F]">{application.adminNote}</p>
            </div>
            <button
              type="button"
              onClick={() => navigate('UI-06')}
              className="w-full h-[44px] rounded-xl bg-[#0F7A4A] text-white font-semibold text-[13px] cursor-pointer"
            >
              Ajukan Ulang dengan Jadwal Baru
            </button>
            <button
              type="button"
              onClick={() => navigate('UI-16b')}
              className="w-full h-[42px] rounded-xl bg-white border border-[#0F7A4A] text-[#0F7A4A] font-semibold text-[13px] cursor-pointer"
            >
              Hubungi BAAK UIKA
            </button>
          </>
        ) : (
          <div className="p-3.5 rounded-2xl bg-[#E6F4ED] border border-[#A7D7BE] text-[11.5px] text-[#0A5433]">
            Kamu dapat berpindah ke peran <strong>Staf Keuangan / BAAK</strong> di panel Demo Studio untuk langsung menyetujui (ACC) pengajuan ini.
          </div>
        )}

        <button
          type="button"
          onClick={() => navigate('UI-10c')}
          className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-between text-[12px] font-semibold text-[#111827] cursor-pointer"
        >
          <span>Status &amp; Riwayat Pengajuan</span>
          <ChevronRight className="w-4 h-4 text-[#9CA3AF]" />
        </button>

        <button
          type="button"
          onClick={() => navigate('UI-02')}
          className="w-full h-[42px] rounded-xl bg-white border border-[#0F7A4A] text-[#0F7A4A] font-semibold text-[13px] hover:bg-[#E6F4ED]/50 cursor-pointer"
        >
          Kembali ke Beranda
        </button>
      </div>
    </div>
  );
};

export const DefermentHistoryScreen: React.FC = () => {
  const { billingStatus, application, historyRecords, navigate, showToast } = useApp();
  const [filter, setFilter] = useState<'Semua' | 'Disetujui (ACC)' | 'Sudah Lunas'>('Semua');

  const hasActiveApp = ['pending', 'revision', 'approved', 'rejected'].includes(billingStatus);
  const items = historyRecords.filter((h) => (filter === 'Semua' ? true : h.status === filter));

  const activeBadge =
    billingStatus === 'approved'
      ? { text: 'Disetujui (ACC)', cls: 'bg-[#DCFCE7] text-[#16A34A]', cardCls: 'bg-[#ECFDF5] border-[#16A34A]/60', subCls: 'text-[#166534]' }
      : billingStatus === 'revision'
        ? { text: 'Perlu Revisi', cls: 'bg-[#FEF3C7] text-[#92400E]', cardCls: 'bg-[#FFFBEB] border-[#F59E0B]', subCls: 'text-[#92400E]' }
        : billingStatus === 'rejected'
          ? { text: 'Belum Disetujui', cls: 'bg-[#FEE2E2] text-[#B91C1C]', cardCls: 'bg-[#FEF2F2] border-[#EF4444]/70', subCls: 'text-[#991B1B]' }
          : { text: 'Sedang Diproses', cls: 'bg-[#E6F4ED] text-[#0F7A4A]', cardCls: 'bg-[#E6F4ED]/70 border-[#0F7A4A]/60', subCls: 'text-[#0A5433]' };

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader
        title="Riwayat Pengajuan"
        right={
          <button
            type="button"
            onClick={() => navigate('UI-02')}
            className="px-2.5 py-1 rounded-lg bg-[#E6F4ED] border border-[#A7D7BE] text-[11px] font-semibold text-[#0F7A4A] hover:bg-[#DCFCE7] cursor-pointer shrink-0"
          >
            Beranda
          </button>
        }
      />
      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <div className="flex items-center gap-2">
          {(['Semua', 'Disetujui (ACC)', 'Sudah Lunas'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer ${
                filter === f ? 'bg-[#0F7A4A] text-white' : 'bg-white border border-[#E5E7EB] text-[#4B5563]'
              }`}
            >
              {f === 'Semua' ? `Semua (${historyRecords.length + (hasActiveApp ? 1 : 0)})` : f}
            </button>
          ))}
        </div>

        {hasActiveApp && filter === 'Semua' && (
          <div className={`p-3.5 rounded-2xl border space-y-2 ${activeBadge.cardCls}`}>
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-bold text-[#111827]">{application.id}</span>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${activeBadge.cls}`}>
                {activeBadge.text}
              </span>
            </div>
            <div>
              <div className="font-display font-bold text-[13px] text-[#111827]">
                Semester 6 • {application.scheme === 'tunda' ? 'Tunda Bayar' : 'Cicilan'} • Rp 2.450.000
              </div>
              <div className={`text-[11px] mt-0.5 ${activeBadge.subCls}`}>
                {billingStatus === 'revision'
                  ? `Catatan: ${application.adminNote}`
                  : `Diajukan: ${application.submittedAt}`}
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('UI-10')}
              className="w-full h-9 rounded-xl bg-[#0F7A4A] hover:bg-[#0A5433] text-white text-[12px] font-semibold cursor-pointer"
            >
              Lacak Status Pengajuan ›
            </button>
          </div>
        )}

        {items.map((rec) => (
          <div key={rec.id} className="p-3.5 rounded-2xl bg-white border border-[#A7D7BE] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-bold text-[#0A5433]">{rec.id}</span>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                rec.status === 'Disetujui (ACC)' ? 'bg-[#DCFCE7] text-[#16A34A]' : 'bg-[#F3F4F6] text-[#374151]'
              }`}>
                {rec.status}
              </span>
            </div>
            <div>
              <div className="font-display font-bold text-[13.5px] text-[#111827]">{rec.semester}</div>
              <div className="text-[11.5px] text-[#4B5563]">{rec.scheme} • {rec.nominal}</div>
              <div className="text-[11.5px] text-[#0F7A4A] mt-0.5">
                {rec.status === 'Sudah Lunas' ? `Dilunasi pada: ${rec.promiseDate}` : `Janji Pelunasan: ${rec.promiseDate}`}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => navigate('UI-10d')}
                className="h-9 rounded-xl bg-white border border-[#0F7A4A] text-[#0F7A4A] text-[12px] font-semibold cursor-pointer"
              >
                Lihat Detail
              </button>
              <button
                type="button"
                onClick={() => showToast(`Surat ${rec.id}.pdf berhasil diunduh.`, 'success')}
                className="h-9 rounded-xl bg-[#0F7A4A] text-white text-[12px] font-semibold cursor-pointer"
              >
                Unduh Surat PDF
              </button>
            </div>
          </div>
        ))}

        <div className="p-3 rounded-xl bg-[#E6F4ED] border border-[#A7D7BE] text-[11px] font-medium text-[#0A5433]">
          Seluruh arsip surat persetujuan tersimpan aman dan dapat diunduh ulang kapan saja.
        </div>

        <button
          type="button"
          onClick={() => navigate('UI-02')}
          className="w-full h-[42px] rounded-xl bg-white border border-[#0F7A4A] text-[#0F7A4A] font-semibold text-[13px] hover:bg-[#E6F4ED]/50 cursor-pointer"
        >
          Kembali ke Beranda
        </button>
      </div>
    </div>
  );
};

export const DefermentLetterPreviewScreen: React.FC = () => {
  const { application, billingStatus, navigate, showToast } = useApp();
  const isAcc = billingStatus === 'approved' || billingStatus === 'paid';

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader
        title="Surat Persetujuan"
        right={
          <button
            type="button"
            onClick={() => navigate('UI-02')}
            className="px-2.5 py-1 rounded-lg bg-[#E6F4ED] border border-[#A7D7BE] text-[11px] font-semibold text-[#0F7A4A] hover:bg-[#DCFCE7] cursor-pointer shrink-0"
          >
            Beranda
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <div className="printable-area p-3.5 rounded-2xl bg-white border border-[#D1D5DB] space-y-3 shadow-sm">
          <div className="p-2.5 rounded-lg bg-[#0A5433] text-white">
            <div className="font-display font-bold text-[10.5px]">UNIVERSITAS IBN KHALDUN BOGOR</div>
            <div className="text-[9px] text-[#D1FAE5]">SURAT PERSETUJUAN PENANGGUHAN BIAYA</div>
          </div>

          <div className="flex items-center justify-between text-[11px]">
            <span className="font-bold text-[#111827]">No: {application.id}</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
              isAcc ? 'bg-[#DCFCE7] text-[#16A34A]' : 'bg-[#FEF3C7] text-[#92400E]'
            }`}>
              {isAcc ? 'Disetujui ✓' : 'Draft Pernyataan'}
            </span>
          </div>

          <div className="space-y-1 text-[10.5px]">
            {[
              ['Nama Mahasiswa', 'Ahmad Fauzi'],
              ['NIM / Prodi', '231106041022 • TI'],
              ['Skema Bayar', application.scheme === 'tunda' ? 'Tunda Bayar Sementara' : 'Cicilan Bertahap'],
              ['Nominal Tagihan', 'Rp 2.450.000'],
              ['Janji Pelunasan', application.promiseDate],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between">
                <span className="text-[#4B5563]">{k}</span>
                <span className="font-semibold text-[#111827]">{v}</span>
              </div>
            ))}
          </div>

          <p className="text-[10.5px] text-[#4B5563] leading-relaxed">
            Mahasiswa berkomitmen melunasi sesuai jadwal di atas sebagai dasar aktifnya Kartu Ujian Digital.
          </p>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <div className="p-2 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] space-y-1">
              <div className="text-[9.5px] font-semibold text-[#4B5563]">TTD Digital Mahasiswa</div>
              {application.signatureDataUrl ? (
                <img src={application.signatureDataUrl} alt="TTD" className="h-8 w-full object-contain" />
              ) : (
                <svg viewBox="0 0 100 28" className="h-7 w-full">
                  <path d="M 6 22 Q 24 4 38 19 T 70 12 Q 82 8 94 18" fill="none" stroke="#111827" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              )}
              <div className="text-[9.5px] font-medium text-[#111827]">Ahmad Fauzi</div>
            </div>

            <div className="p-2 rounded-lg bg-[#F0FDF4] border border-[#A7D7BE] flex flex-col justify-between">
              <div className="text-[9.5px] font-semibold text-[#0A5433]">Staf Keuangan / BAAK</div>
              <span className="inline-block px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#0F7A4A] text-[9px] font-bold w-fit">
                {isAcc ? 'TERVERIFIKASI ✓' : 'MENUNGGU ACC'}
              </span>
              <div className="text-[9px] text-[#166534]">07 Des 2026 • 14:05</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => showToast(`Surat ${application.id}.pdf disimpan ke HP.`, 'success')}
            className="h-[42px] rounded-xl bg-[#0F7A4A] text-white font-semibold text-[12.5px] flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Download className="w-4 h-4" /> Unduh PDF
          </button>
          <button
            type="button"
            onClick={() => showToast('Tautan surat berhasil disiapkan untuk dibagikan.', 'info')}
            className="h-[42px] rounded-xl bg-white border border-[#0F7A4A] text-[#0F7A4A] font-semibold text-[12.5px] flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Share2 className="w-4 h-4" /> Bagikan
          </button>
        </div>
      </div>
    </div>
  );
};
