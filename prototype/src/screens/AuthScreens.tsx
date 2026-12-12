import React, { useEffect, useState } from 'react';
import { Eye, EyeOff, Lock, User } from 'lucide-react';
import { StatusBar } from '../components/PhoneShell';
import { useApp } from '../state/AppContext';
import type { ScreenId } from '../types';

export const OnboardingScreen: React.FC<{ step: 1 | 2 | 3 }> = ({ step }) => {
  const { navigate } = useApp();
  const slides = {
    1: {
      img: './assets/pose-sapa.png',
      title: 'Satu Aplikasi untuk Perjalanan Kuliahmu',
      desc: 'Kelola jadwal kuliah, KRS, presensi QR, hingga perkembangan nilai semester langsung dari genggamanmu di UIKA Bogor.',
      next: 'UI-OB-02' as ScreenId,
      cta: 'Lanjut',
    },
    2: {
      img: './assets/pose-belajar.png',
      title: 'Fokus Belajar, Administrasi Lebih Tenang',
      desc: 'Pantau agenda perkuliahan dan pengingat administrasi lebih awal, lengkap dengan layanan bantuan kampus secara online.',
      next: 'UI-OB-03' as ScreenId,
      cta: 'Lanjut',
    },
    3: {
      img: './assets/pose-sukses.png',
      title: 'Siap Hadapi Ujian dengan Lebih Lancar',
      desc: 'Akses jadwal dan Kartu Ujian Digital secara praktis kapan saja, bahkan saat offline, agar kamu fokus meraih hasil terbaik.',
      next: 'UI-01' as ScreenId,
      cta: 'Mulai Masuk',
    },
  }[step];

  return (
    <div className="flex-1 flex flex-col bg-white">
      <StatusBar />
      <div className="h-10 px-5 flex items-center justify-end">
        {step < 3 && (
          <button
            type="button"
            onClick={() => navigate('UI-01')}
            className="text-[13px] font-semibold text-[#4B5563] hover:text-[#0F7A4A] cursor-pointer"
          >
            Lewati
          </button>
        )}
      </div>

      <div className="flex-1 px-7 flex flex-col items-center justify-center text-center">
        <div className="w-[184px] h-[184px] rounded-[34px] bg-[#E6F4ED] p-3 flex items-center justify-center mb-7 shadow-sm">
          <img
            src={slides.img}
            alt={slides.title}
            className="w-full h-full object-contain rounded-[24px] bg-[#FAF8F1]"
          />
        </div>
        <h1 className="font-display font-bold text-[21px] leading-[1.3] text-[#111827] mb-3">{slides.title}</h1>
        <p className="text-[13px] leading-[1.55] text-[#4B5563]">{slides.desc}</p>
      </div>

      <div className="px-6 pb-7 flex flex-col items-center gap-5">
        <div className="flex items-center gap-2">
          {[1, 2, 3].map((dot) => {
            const target: ScreenId = dot === 1 ? 'UI-OB-01' : dot === 2 ? 'UI-OB-02' : 'UI-OB-03';
            return (
              <button
                key={dot}
                type="button"
                onClick={() => navigate(target)}
                aria-label={`Slide ${dot}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  dot === step ? 'w-6 bg-[#0F7A4A]' : 'w-2 bg-[#D1D5DB]'
                }`}
              />
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => navigate(slides.next)}
          className="w-full h-[48px] rounded-2xl bg-[#0F7A4A] hover:bg-[#0A5433] text-white font-semibold text-[14px] transition cursor-pointer shadow-sm"
        >
          {slides.cta}
        </button>
      </div>
    </div>
  );
};

export const LoginScreen: React.FC = () => {
  const { navigate, switchRole, showToast } = useApp();
  const [nim, setNim] = useState('231106041022');
  const [pwd, setPwd] = useState('uika2026');
  const [showPwd, setShowPwd] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nim.trim() || !pwd.trim()) {
      showToast('Isi NIM dan kata sandi SIAKAD terlebih dahulu.', 'warn');
      return;
    }
    navigate('UI-01b');
  };

  return (
    <div className="flex-1 flex flex-col bg-gradient-to-b from-[#E6F4ED] via-white to-white">
      <StatusBar />
      <form onSubmit={handleSubmit} className="flex-1 px-6 pt-8 pb-6 flex flex-col justify-between">
        <div>
          <div className="flex justify-center mb-6">
            <img
              src="./assets/brand-logo-horizontal.png"
              alt="U-Edu Aplikasi Akademik UIKA"
              className="h-[68px] object-contain"
            />
          </div>

          <h1 className="font-display font-bold text-[22px] text-[#111827] text-center">Masuk ke Akunmu</h1>
          <p className="text-[12.5px] text-[#4B5563] text-center mt-1 mb-6">
            Gunakan NIM &amp; kata sandi SIAKAD UIKA
          </p>

          <div className="space-y-3.5">
            <div>
              <label className="block text-[12px] font-semibold text-[#111827] mb-1.5">
                Nomor Induk Mahasiswa (NIM)
              </label>
              <div className="h-[46px] px-3.5 rounded-xl bg-[#F3F4F6] border border-[#E5E7EB] focus-within:border-[#0F7A4A] focus-within:bg-white flex items-center gap-2.5">
                <User className="w-4 h-4 text-[#6B7280] shrink-0" />
                <input
                  type="text"
                  value={nim}
                  onChange={(e) => setNim(e.target.value)}
                  placeholder="Contoh: 231106041022"
                  className="w-full bg-transparent text-[13.5px] text-[#111827] font-medium focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#111827] mb-1.5">Kata Sandi</label>
              <div className="h-[46px] px-3.5 rounded-xl bg-[#F3F4F6] border border-[#E5E7EB] focus-within:border-[#0F7A4A] focus-within:bg-white flex items-center gap-2.5">
                <Lock className="w-4 h-4 text-[#6B7280] shrink-0" />
                <input
                  type={showPwd ? 'text' : 'password'}
                  value={pwd}
                  onChange={(e) => setPwd(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="w-full bg-transparent text-[13.5px] text-[#111827] font-medium focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className="text-[#6B7280] hover:text-[#111827] cursor-pointer"
                >
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full h-[46px] mt-1 rounded-xl bg-[#0F7A4A] hover:bg-[#0A5433] text-white font-semibold text-[14px] transition cursor-pointer shadow-sm"
            >
              Masuk
            </button>

            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => navigate('UI-16b')}
                className="text-[12px] font-semibold text-[#0F7A4A] hover:underline cursor-pointer"
              >
                Lupa kata sandi? Hubungi BAAK UIKA
              </button>
            </div>
          </div>
        </div>

        {/* Pintasan Login Demo untuk Peran Staf & Pengawas */}
        <div className="pt-4 border-t border-[#E5E7EB]">
          <div className="text-[10.5px] font-semibold text-[#6B7280] text-center mb-2">
            Atau coba masuk sebagai petugas kampus (Demo):
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => switchRole('admin', 'UI-17')}
              className="py-2 px-2.5 rounded-xl bg-[#F6F8F7] border border-[#D1D5DB] text-[11px] font-semibold text-[#0A5433] hover:bg-[#E6F4ED] cursor-pointer"
            >
              Staf Keuangan / BAAK
            </button>
            <button
              type="button"
              onClick={() => switchRole('pengawas', 'UI-19a')}
              className="py-2 px-2.5 rounded-xl bg-[#F6F8F7] border border-[#D1D5DB] text-[11px] font-semibold text-[#0A5433] hover:bg-[#E6F4ED] cursor-pointer"
            >
              Dosen / Pengawas
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export const SplashScreen: React.FC = () => {
  const { navigate } = useApp();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      navigate('UI-02', { replace: true });
    }, 1050);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="flex-1 flex flex-col bg-[#FAFBF9]">
      <StatusBar />
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <div className="w-[144px] h-[144px] rounded-full bg-white border-4 border-[#E6F4ED] shadow-sm flex items-center justify-center p-2 mb-5">
          <img
            src="./assets/mascot-head.jpg"
            alt="Maskot Rusa UIKA"
            className="w-full h-full object-contain rounded-full"
          />
        </div>
        <div className="font-display font-bold text-[26px] text-[#0F7A4A]">U-Edu</div>
        <div className="text-[12.5px] font-medium text-[#4B5563] mt-0.5 mb-8">Kuliah Tenang, Ujian Lancar</div>

        <button
          type="button"
          onClick={() => navigate('UI-02', { replace: true })}
          className="flex flex-col items-center gap-3 cursor-pointer"
        >
          <span className="w-8 h-8 rounded-full border-[3px] border-[#DCFCE7] border-t-[#0F7A4A] animate-spin" />
          <span className="text-[12px] text-[#6B7280]">Menyiapkan data akademikmu...</span>
        </button>
      </div>
      <div className="pb-6 text-center text-[11.5px] font-medium text-[#9CA3AF]">Universitas Ibn Khaldun Bogor</div>
    </div>
  );
};
