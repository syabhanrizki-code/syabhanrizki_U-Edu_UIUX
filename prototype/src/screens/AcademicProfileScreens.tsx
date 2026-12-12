import React, { useState } from 'react';
import {
  Award,
  Bell,
  Calendar,
  ChevronRight,
  Download,
  FileText,
  HelpCircle,
  IdCard,
  Info,
  LogOut,
  Megaphone,
  QrCode,
} from 'lucide-react';
import { BackHeader, PhoneModal, QRCodeSvg, StatusBar, StudentBottomNav } from '../components/PhoneShell';
import { useApp } from '../state/AppContext';
import type { ScreenId } from '../types';

export const AcademicHubScreen: React.FC = () => {
  const { navigate } = useApp();
  const tiles: Array<{
    title: string;
    sub: string;
    to: ScreenId;
    bg: string;
    fg: string;
    Icon: React.ComponentType<{ className?: string }>;
  }> = [
    { title: 'KRS', sub: 'Kartu Rencana Studi', to: 'UI-15a', bg: 'bg-[#E6F4ED]', fg: 'text-[#0F7A4A]', Icon: FileText },
    { title: 'KHS & Nilai', sub: 'Hasil studi semester', to: 'UI-15b', bg: 'bg-[#E6F4ED]', fg: 'text-[#0F7A4A]', Icon: Award },
    { title: 'Jadwal Kuliah', sub: 'Jadwal kelas mingguan', to: 'UI-15c', bg: 'bg-[#E6F4ED]', fg: 'text-[#0F7A4A]', Icon: Calendar },
    { title: 'Presensi QR', sub: 'Scan kehadiran kelas', to: 'UI-15d', bg: 'bg-[#E6F4ED]', fg: 'text-[#0F7A4A]', Icon: QrCode },
    { title: 'Kartu Mahasiswa', sub: 'Identitas digital UIKA', to: 'UI-15e', bg: 'bg-[#E6F4ED]', fg: 'text-[#0F7A4A]', Icon: IdCard },
    { title: 'Info Kampus', sub: 'Pengumuman UIKA', to: 'UI-15f', bg: 'bg-[#E6F4ED]', fg: 'text-[#0F7A4A]', Icon: Megaphone },
  ];

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader title="Akademik" />
      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <div className="p-4 rounded-2xl bg-[#0A5433] text-white space-y-1">
          <div className="text-[11px] text-[#D1FAE5]">Ringkasan Akademik</div>
          <div className="font-display font-bold text-[15.5px]">Semester 6 • 2026 Ganjil • IPK 3,72</div>
          <div className="text-[11px] text-[#A7F3D0]">20 SKS diambil • Status Mahasiswa Aktif</div>
        </div>

        <div className="font-display font-bold text-[13.5px] text-[#111827] pt-0.5">Menu Layanan SIAKAD</div>
        <div className="grid grid-cols-2 gap-2.5">
          {tiles.map(({ title, sub, to, bg, fg, Icon }) => (
            <button
              key={title}
              type="button"
              onClick={() => navigate(to)}
              className="p-3.5 rounded-2xl bg-white border border-[#E5E7EB] text-left space-y-2 hover:border-[#0F7A4A] transition cursor-pointer"
            >
              <div className={`w-9 h-9 rounded-xl ${bg} ${fg} flex items-center justify-center`}>
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <div className="font-display font-bold text-[13px] text-[#111827]">{title}</div>
                <div className="text-[10.5px] text-[#6B7280] leading-tight mt-0.5">{sub}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
      <StudentBottomNav active="academic" />
    </div>
  );
};

export const KrsScreen: React.FC = () => {
  const { showToast } = useApp();
  const courses = [
    ['RPL Lanjut', '3 SKS • Reguler B • Dosen C'],
    ['Pemrograman Bergerak', '3 SKS • Praktik Lab • Dosen A'],
    ['User Interface & Experience', '3 SKS • Reguler B • Dosen B'],
    ['Keamanan Jaringan', '3 SKS • Reguler B • Dosen D'],
  ];

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader title="KRS" />
      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <div className="p-3.5 rounded-2xl bg-[#0F7A4A] text-white space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-[#D1FAE5]">Semester 6 • 2026 Ganjil</span>
            <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#0A5433] text-[10px] font-bold">Disetujui Wali ✓</span>
          </div>
          <div className="font-display font-bold text-[16px]">20 SKS Diambil (7 Mata Kuliah)</div>
        </div>

        <div className="space-y-2">
          {courses.map(([nm, desc]) => (
            <div key={nm} className="p-3 rounded-xl bg-white border border-[#E5E7EB] space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display font-bold text-[12.5px] text-[#111827]">{nm}</span>
                <span className="px-2 py-0.5 rounded-full bg-[#E6F4ED] text-[#0F7A4A] text-[10px] font-bold">Terdaftar</span>
              </div>
              <div className="text-[11px] text-[#4B5563]">{desc}</div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => showToast('KRS_Semester_6.pdf berhasil diunduh.', 'success')}
          className="w-full h-[42px] rounded-xl bg-white border border-[#0F7A4A] text-[#0F7A4A] font-semibold text-[12.5px] flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Download className="w-4 h-4" /> Unduh KRS (PDF)
        </button>
      </div>
    </div>
  );
};

export const KhsScreen: React.FC = () => {
  const { showToast } = useApp();
  const [sem, setSem] = useState<'5' | '4' | '3'>('5');
  const map = {
    '5': { ips: '3,78', sks: '112 SKS', list: [['Basis Data Lanjut', '3 SKS • Angka 88', 'A'], ['Rekayasa Perangkat Lunak', '3 SKS • Angka 82', 'A-'], ['Jaringan Komputer', '3 SKS • Angka 86', 'A'], ['Statistika Komputasi', '2 SKS • Angka 78', 'B+']] },
    '4': { ips: '3,68', sks: '92 SKS', list: [['Pemrograman Web', '3 SKS • Angka 85', 'A'], ['Sistem Operasi', '3 SKS • Angka 81', 'A-'], ['Interaksi Manusia & Komputer', '3 SKS • Angka 90', 'A']] },
    '3': { ips: '3,64', sks: '72 SKS', list: [['Struktur Data', '3 SKS • Angka 83', 'A-'], ['Matematika Diskrit', '3 SKS • Angka 79', 'B+'], ['Arsitektur Komputer', '3 SKS • Angka 85', 'A']] },
  }[sem];

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader title="KHS & Nilai" />
      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <div className="p-4 rounded-2xl bg-[#0A5433] text-white space-y-1">
          <div className="text-[11px] text-[#D1FAE5]">Indeks Prestasi Kumulatif (IPK)</div>
          <div className="font-display font-bold text-[28px] leading-tight">3,72</div>
          <div className="text-[11px] text-[#A7F3D0]">IPS Sem. {sem}: {map.ips} • Total Lulus: {map.sks}</div>
        </div>

        <div className="flex gap-2">
          {(['5', '4', '3'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSem(s)}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer ${
                sem === s ? 'bg-[#0F7A4A] text-white' : 'bg-white border border-[#E5E7EB] text-[#4B5563]'
              }`}
            >
              Sem. {s}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          {map.list.map(([mk, det, gr]) => (
            <div key={mk} className="p-3 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-between gap-2">
              <div>
                <div className="font-display font-bold text-[12.5px] text-[#111827]">{mk}</div>
                <div className="text-[10.5px] text-[#4B5563]">{det}</div>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#0F7A4A] text-[11px] font-bold">{gr}</span>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => showToast('Transkrip_Sementara.pdf berhasil diunduh.', 'success')}
          className="w-full h-[42px] rounded-xl bg-white border border-[#0F7A4A] text-[#0F7A4A] font-semibold text-[12.5px] cursor-pointer"
        >
          Unduh Transkrip Sementara
        </button>
      </div>
    </div>
  );
};

export const ClassScheduleScreen: React.FC = () => {
  const [day, setDay] = useState('Min');
  const byDay: Record<string, Array<[string, string, string]>> = {
    Sen: [['08:00 - 09:40 WIB', 'Keamanan Jaringan', 'Gedung B • Ruang 201 • Dosen D']],
    Sel: [['10:00 - 11:40 WIB', 'Pemrograman Bergerak', 'Lab Komputer B.304 • Dosen A']],
    Rab: [['09:40 - 11:20 WIB', 'User Interface & Experience', 'Gedung A • Ruang 105 • Dosen B']],
    Kam: [['13:00 - 14:40 WIB', 'RPL Lanjut', 'Gedung B • Ruang 204 • Dosen C']],
    Jum: [['08:00 - 09:40 WIB', 'Kecerdasan Buatan', 'Gedung B • Ruang 302 • Dosen E']],
    Min: [
      ['09:40 - 11:20 WIB', 'RPL Lanjut', 'Gedung B • Ruang 204 • Dosen C'],
      ['13:00 - 14:40 WIB', 'User Interface & Experience', 'Gedung A • Ruang 105 • Dosen B'],
      ['15:00 - 16:40 WIB', 'Pemrograman Bergerak', 'Lab Komputer B.304 • Dosen A'],
    ],
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader title="Jadwal Kuliah" />
      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <div className="flex gap-1.5 flex-wrap">
          {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Min'].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDay(d)}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer ${
                day === d ? 'bg-[#0F7A4A] text-white' : 'bg-white border border-[#E5E7EB] text-[#4B5563]'
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        <div className="space-y-2.5">
          {byDay[day].map(([tm, mk, loc]) => (
            <div key={mk + tm} className="p-3 rounded-xl bg-white border border-[#E5E7EB] flex items-center gap-3">
              <div className="w-1 h-10 rounded-full bg-[#0F7A4A] shrink-0" />
              <div>
                <div className="text-[10.5px] font-semibold text-[#0F7A4A]">{tm}</div>
                <div className="font-display font-bold text-[13px] text-[#111827]">{mk}</div>
                <div className="text-[11px] text-[#4B5563]">{loc}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-3 rounded-xl bg-[#E6F4ED] border border-[#A7D7BE] text-[11px] font-medium text-[#0A5433]">
          Jadwal tersinkron otomatis dari KRS Semester 6 yang telah disetujui dosen wali.
        </div>
      </div>
    </div>
  );
};

export const ClassQrAttendanceScreen: React.FC = () => {
  const { showToast } = useApp();
  const [logs, setLogs] = useState<Array<[string, string]>>([['RPL Lanjut', '09:42 WIB']]);

  const simulateScan = () => {
    setLogs((prev) => [['Pemrograman Bergerak', 'Baru saja'], ...prev.slice(0, 2)]);
    showToast('Presensi kelas berhasil dicatat!', 'success');
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader title="Presensi QR" />
      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <div className="p-3 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-between">
          <div>
            <div className="text-[10.5px] text-[#4B5563]">Kehadiran Semester 6</div>
            <div className="font-display font-bold text-[12.5px] text-[#111827]">94% (Memenuhi Syarat Ujian)</div>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#16A34A] text-[10px] font-bold">Aman ✓</span>
        </div>

        <div className="p-5 rounded-2xl bg-[#0F172A] flex flex-col items-center justify-center gap-3 text-center">
          <div className="w-32 h-32 rounded-2xl bg-[#1E293B] border-2 border-[#22C55E] flex items-center justify-center text-[11px] font-semibold text-[#86EFAC]">
            [ Pindai QR Dosen ]
          </div>
          <div className="text-[11px] text-[#E2E8F0]">Arahkan kamera ke QR Presensi di proyektor kelas</div>
          <button
            type="button"
            onClick={simulateScan}
            className="px-4 py-1.5 rounded-full bg-[#0F7A4A] hover:bg-[#16A34A] text-white text-[11.5px] font-semibold cursor-pointer"
          >
            Simulasikan Scan QR Kelas
          </button>
        </div>

        <div className="p-3 rounded-xl bg-white border border-[#E5E7EB] space-y-2">
          <div className="font-display font-bold text-[12.5px] text-[#111827]">Riwayat Hadir Hari Ini</div>
          {logs.map(([mk, tm], i) => (
            <div key={`${mk}-${i}`} className="flex items-center justify-between text-[11.5px]">
              <span className="text-[#374151] font-medium">{mk} • {tm}</span>
              <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#16A34A] text-[10px] font-bold">Hadir ✓</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const StudentIdCardScreen: React.FC = () => {
  const { showToast } = useApp();
  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader title="Kartu Mahasiswa" />
      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <div className="p-4 rounded-2xl bg-[#0F7A4A] text-white space-y-3 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="font-display font-bold text-[11.5px]">KARTU MAHASISWA UIKA</span>
            <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#0A5433] text-[10px] font-bold">Aktif</span>
          </div>
          <div className="flex items-center gap-3">
            <img
              src="./assets/profile-avatar-v3.png"
              alt="Ahmad Fauzi"
              className="w-[54px] h-[62px] rounded-xl object-cover border-[1.5px] border-white bg-[#E6F4ED]"
            />
            <div>
              <div className="font-display font-bold text-[15px]">Ahmad Fauzi</div>
              <div className="text-[11.5px] text-[#D1FAE5] font-semibold">NIM: 231106041022</div>
              <div className="text-[10.5px] text-[#A7F3D0]">S1 Teknik Informatika • Fak. Teknik</div>
            </div>
          </div>
          <div className="py-2 rounded-xl bg-white flex justify-center">
            <QRCodeSvg size={86} />
          </div>
        </div>

        <div className="p-3 rounded-xl bg-white border border-[#E5E7EB] text-[11px] text-[#4B5563]">
          Gunakan Kartu Mahasiswa Digital untuk akses perpustakaan, laboratorium, dan layanan administrasi kampus.
        </div>

        <button
          type="button"
          onClick={() => showToast('Kartu Mahasiswa tersimpan ke galeri HP.', 'success')}
          className="w-full h-[42px] rounded-xl bg-[#0F7A4A] text-white font-semibold text-[13px] cursor-pointer"
        >
          Simpan KTM ke Galeri
        </button>
      </div>
    </div>
  );
};

export const CampusInfoScreen: React.FC = () => {
  const [cat, setCat] = useState<'Semua' | 'Akademik' | 'Keuangan'>('Semua');
  const news = [
    { cat: 'Akademik', badge: 'bg-[#DBEAFE] text-[#2563EB]', date: '04 Des 2026', title: 'Jadwal Pelaksanaan UTS Ganjil 2026', body: 'Ujian Tengah Semester berlangsung mulai 14 Desember 2026. Pastikan kartu ujian sudah aktif.' },
    { cat: 'Keuangan', badge: 'bg-[#FEF3C7] text-[#D97724]', date: '03 Des 2026', title: 'Batas Pengajuan Penangguhan UTS', body: 'Mahasiswa yang terkendala biaya dapat mengajukan penangguhan hingga 12 Desember 2026.' },
    { cat: 'Akademik', badge: 'bg-[#DCFCE7] text-[#16A34A]', date: '01 Des 2026', title: 'Beasiswa Prestasi UIKA 2026 Dibuka', body: 'Pendaftaran beasiswa akademik semester genap dibuka lewat BAAK dengan IPK minimal 3,50.' },
  ].filter((n) => (cat === 'Semua' ? true : n.cat === cat));

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader title="Info Kampus" />
      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <div className="flex gap-2">
          {(['Semua', 'Akademik', 'Keuangan'] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer ${
                cat === c ? 'bg-[#0F7A4A] text-white' : 'bg-white border border-[#E5E7EB] text-[#4B5563]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="space-y-2.5">
          {news.map((item) => (
            <div key={item.title} className="p-3.5 rounded-xl bg-white border border-[#E5E7EB] space-y-1.5">
              <div className="flex items-center justify-between">
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${item.badge}`}>{item.cat}</span>
                <span className="text-[10px] text-[#6B7280]">{item.date}</span>
              </div>
              <div className="font-display font-bold text-[12.5px] text-[#111827]">{item.title}</div>
              <p className="text-[11px] text-[#4B5563] leading-snug">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const ProfileScreen: React.FC = () => {
  const { reminderEnabled, toggleReminderEnabled, navigate } = useApp();
  const [logoutConfirm, setLogoutConfirm] = useState(false);

  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader title="Profil" />

      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-2.5">
        <div className="p-3.5 rounded-2xl bg-white border border-[#E5E7EB] flex items-center gap-3">
          <img
            src="./assets/profile-avatar-v3.png"
            alt="Ahmad Fauzi"
            className="w-14 h-14 rounded-full object-cover border-[1.5px] border-[#0F7A4A] bg-[#E6F4ED]"
          />
          <div>
            <div className="font-display font-bold text-[15px] text-[#111827]">Ahmad Fauzi</div>
            <div className="text-[12px] font-semibold text-[#0F7A4A]">231106041022</div>
            <div className="text-[11px] text-[#4B5563]">Teknik Informatika • UIKA Bogor</div>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-[#E5E7EB] flex items-center justify-between">
          <span className="flex items-center gap-2.5 text-[12.5px] font-semibold text-[#111827]">
            <span className="w-8 h-8 rounded-xl bg-[#E6F4ED] text-[#0F7A4A] flex items-center justify-center">
              <Bell className="w-4 h-4" />
            </span>
            Atur Pengingat Pembayaran
          </span>
          <button
            type="button"
            onClick={toggleReminderEnabled}
            className={`w-10 h-6 rounded-full p-1 transition cursor-pointer flex items-center ${
              reminderEnabled ? 'bg-[#0F7A4A] justify-end' : 'bg-[#D1D5DB] justify-start'
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-white shadow-sm" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => navigate('UI-16b')}
          className="w-full p-3.5 rounded-2xl bg-white border border-[#E5E7EB] flex items-center justify-between cursor-pointer hover:bg-[#F9FAFB]"
        >
          <span className="flex items-center gap-2.5 text-[12.5px] font-semibold text-[#111827]">
            <span className="w-8 h-8 rounded-xl bg-[#DBEAFE] text-[#2563EB] flex items-center justify-center">
              <HelpCircle className="w-4 h-4" />
            </span>
            Bantuan &amp; Kontak BAAK
          </span>
          <ChevronRight className="w-4 h-4 text-[#9CA3AF]" />
        </button>

        <button
          type="button"
          onClick={() => navigate('UI-16c')}
          className="w-full p-3.5 rounded-2xl bg-white border border-[#E5E7EB] flex items-center justify-between cursor-pointer hover:bg-[#F9FAFB]"
        >
          <span className="flex items-center gap-2.5 text-[12.5px] font-semibold text-[#111827]">
            <span className="w-8 h-8 rounded-xl bg-[#FEF3C7] text-[#D97724] flex items-center justify-center">
              <Info className="w-4 h-4" />
            </span>
            Tentang Aplikasi U-Edu
          </span>
          <ChevronRight className="w-4 h-4 text-[#9CA3AF]" />
        </button>

        <button
          type="button"
          onClick={() => setLogoutConfirm(true)}
          className="w-full p-3.5 rounded-2xl bg-white border border-[#E5E7EB] flex items-center justify-between cursor-pointer hover:bg-[#FEF2F2]"
        >
          <span className="flex items-center gap-2.5 text-[12.5px] font-semibold text-[#DC2626]">
            <span className="w-8 h-8 rounded-xl bg-[#FEE2E2] text-[#DC2626] flex items-center justify-center">
              <LogOut className="w-4 h-4" />
            </span>
            Keluar Akun
          </span>
          <ChevronRight className="w-4 h-4 text-[#9CA3AF]" />
        </button>
      </div>

      <StudentBottomNav active="profile" />

      <PhoneModal open={logoutConfirm} title="Keluar dari Akun?" onClose={() => setLogoutConfirm(false)}>
        <p className="text-[12px] text-[#4B5563] mb-4">
          Kamu akan kembali ke halaman Login NIM SIAKAD. Data Kartu Ujian offline tetap aman.
        </p>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setLogoutConfirm(false)}
            className="h-10 rounded-xl bg-[#F3F4F6] font-semibold text-[12.5px] text-[#374151] cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() => {
              setLogoutConfirm(false);
              navigate('UI-01', { replace: true });
            }}
            className="h-10 rounded-xl bg-[#DC2626] font-semibold text-[12.5px] text-white cursor-pointer"
          >
            Ya, Keluar
          </button>
        </div>
      </PhoneModal>
    </div>
  );
};

export const HelpBaakScreen: React.FC = () => {
  const { showToast } = useApp();
  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader title="Bantuan & Kontak BAAK" fallback="UI-16" />
      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <div className="p-3.5 rounded-2xl bg-[#FFFBEB] border border-[#F59E0B] space-y-1">
          <div className="font-display font-bold text-[13px] text-[#92400E]">Lupa Kata Sandi Akun SIAKAD?</div>
          <p className="text-[11.2px] text-[#78350F] leading-relaxed">
            Kunjungi loket BAAK / PTI UIKA dengan membawa KTM untuk pengaturan ulang kata sandi mahasiswa.
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-[#E5E7EB] space-y-2">
          <div className="font-display font-bold text-[13px] text-[#111827]">Kontak Resmi UIKA Bogor</div>
          {[
            ['WhatsApp BAAK', '0812-8800-2026'],
            ['Email Keuangan', 'keuangan@uika-bogor.ac.id'],
            ['Lokasi & Jam', 'Rektorat Lt. 1 • 08:00–16:00'],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between text-[11px]">
              <span className="text-[#4B5563]">{k}</span>
              <span className="font-semibold text-[#0F7A4A]">{v}</span>
            </div>
          ))}
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-[#E5E7EB] space-y-2">
          <div className="font-display font-bold text-[13px] text-[#111827]">Pertanyaan Umum</div>
          <div className="text-[11px] text-[#374151] leading-relaxed">
            <strong>• Berapa lama proses verifikasi?</strong><br />
            Maksimal 1×24 jam kerja, antrean ujian &lt; 48 jam diprioritaskan.
          </div>
          <div className="text-[11px] text-[#374151] leading-relaxed">
            <strong>• Apakah wajib surat keterangan orang tua?</strong><br />
            Tidak wajib. Cukup foto KTM/KTP serta TTD digital.
          </div>
        </div>

        <button
          type="button"
          onClick={() => showToast('Menghubungkan ke WhatsApp BAAK UIKA...', 'info')}
          className="w-full h-[42px] rounded-xl bg-[#0F7A4A] text-white font-semibold text-[13px] cursor-pointer"
        >
          Hubungi WhatsApp BAAK
        </button>
      </div>
    </div>
  );
};

export const AboutAppScreen: React.FC = () => {
  const { showToast } = useApp();
  return (
    <div className="flex-1 flex flex-col bg-[#F6F8F7] min-h-0">
      <StatusBar />
      <BackHeader title="Tentang Aplikasi" fallback="UI-16" />
      <div className="flex-1 overflow-y-auto phone-scroll p-4 space-y-3">
        <div className="p-4 rounded-2xl bg-white border border-[#E5E7EB] flex flex-col items-center text-center space-y-1.5">
          <img src="./assets/app-icon-v3.png" alt="U-Edu" className="w-16 h-16 rounded-2xl object-cover shadow-sm" />
          <div className="font-display font-bold text-[18px] text-[#0A5433]">U-Edu</div>
          <div className="text-[11.5px] text-[#4B5563]">Aplikasi Akademik &amp; Layanan Ujian UIKA Bogor</div>
          <span className="px-2.5 py-0.5 rounded-full bg-[#E6F4ED] text-[#0F7A4A] text-[10.5px] font-bold">Versi 1.0.0</span>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-[#E5E7EB] space-y-1.5">
          <div className="font-display font-bold text-[13px] text-[#111827]">Layanan Utama U-Edu</div>
          <ul className="text-[11px] text-[#374151] space-y-1">
            <li>• Layanan SIAKAD terpadu (KRS, KHS, Jadwal, Presensi QR)</li>
            <li>• Pengingat tagihan berkala &amp; mode privasi nominal</li>
            <li>• Pengajuan penangguhan online 4 langkah + TTD digital</li>
            <li>• Kartu Ujian Digital seragam, offline &amp; cetak PDF</li>
          </ul>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-[#E5E7EB] divide-y divide-[#F3F4F6]">
          {['Kebijakan Privasi', 'Syarat & Ketentuan Layanan', 'Universitas Ibn Khaldun Bogor'].map((lbl) => (
            <button
              key={lbl}
              type="button"
              onClick={() => showToast(`Membuka halaman ${lbl}.`, 'info')}
              className="w-full py-2 first:pt-0 last:pb-0 flex items-center justify-between text-[11.5px] font-medium text-[#111827] cursor-pointer"
            >
              <span>{lbl}</span>
              <ChevronRight className="w-4 h-4 text-[#9CA3AF]" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
