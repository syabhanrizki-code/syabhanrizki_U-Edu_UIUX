import React, { createContext, useContext, useState } from 'react';
import type {
  BillingStatus,
  DefermentApplication,
  ExamAttendanceItem,
  HistoryRecord,
  NotificationItem,
  Role,
  ScreenId,
  ToastState,
} from '../types';

interface AppContextValue {
  role: Role;
  screen: ScreenId;
  history: ScreenId[];
  billingStatus: BillingStatus;
  daysToExam: number;
  bannerDismissed: boolean;
  hideNominal: boolean;
  vaCopied: boolean;
  offlineMode: boolean;
  reminderEnabled: boolean;
  application: DefermentApplication;
  historyRecords: HistoryRecord[];
  notifications: NotificationItem[];
  adminAutoReminders: { bulanan: boolean; h30: boolean; h7: boolean };
  attendanceList: ExamAttendanceItem[];
  selectedQueueStudent: string;
  toast: ToastState | null;
  isExamUnlocked: boolean;

  navigate: (to: ScreenId, options?: { replace?: boolean }) => void;
  goBack: (fallback?: ScreenId) => void;
  switchRole: (nextRole: Role, targetScreen?: ScreenId) => void;
  applyScenario: (status: BillingStatus, targetScreen?: ScreenId) => void;
  dismissBanner: () => void;
  toggleHideNominal: () => void;
  copyVaNumber: () => void;
  toggleOfflineMode: () => void;
  toggleReminderEnabled: () => void;
  updateApplication: (patch: Partial<DefermentApplication>) => void;
  submitApplication: () => void;
  submitRevision: () => void;
  payViaVaSimulation: () => void;
  adminDecide: (decision: 'approved' | 'revision' | 'rejected', note: string) => void;
  toggleAdminReminder: (key: 'bulanan' | 'h30' | 'h7') => void;
  sendManualReminder: (msg: string) => void;
  markStudentPresent: (nim: string) => ExamAttendanceItem | null;
  markAllNotificationsRead: () => void;
  readNotification: (id: string, target: ScreenId) => void;
  showToast: (message: string, tone?: ToastState['tone']) => void;
  resetDemo: () => void;
}

const initialApplication: DefermentApplication = {
  id: '#PEN-2026-084',
  reasonCategory: 'Pendapatan orang tua / usaha sedang turun',
  explanation:
    'Pembayaran UKT tertunda sementara karena pemasukan usaha keluarga bulan ini belum mencukupi.',
  scheme: 'tunda',
  promiseDate: '10 Januari 2027',
  ktmFileName: 'ktm_ahmad.jpg',
  ktmFileSize: '420 KB',
  extraFileName: null,
  signatureDataUrl: null,
  agreed: true,
  adminNote: 'Foto KTM kurang terbaca. Mohon unggah ulang berkas yang lebih jelas agar pengajuanmu segera disetujui.',
  submittedAt: '07 Des 2026, 09:15 WIB',
  checkedAt: null,
  decidedAt: null,
};

const initialNotifications: NotificationItem[] = [
  {
    id: 'n1',
    tab: 'keuangan',
    title: 'Pengingat Pembayaran H-7 UTS',
    time: 'Baru saja',
    body: 'Tagihan semester berjalan belum lunas. Yuk cek rincian atau ajukan penangguhan agar kartu ujian siap.',
    ctaLabel: 'Lihat Tagihan ›',
    targetScreen: 'UI-04',
    unread: true,
    tone: 'warn',
  },
  {
    id: 'n2',
    tab: 'keuangan',
    title: 'Pengingat H-30 Persiapan Ujian',
    time: 'Kemarin, 09:00',
    body: 'Cek rincian biaya kuliah lebih awal agar persiapan ujianmu nanti lebih tenang.',
    ctaLabel: 'Buka Menu Tagihan ›',
    targetScreen: 'UI-04',
    unread: true,
    tone: 'info',
  },
  {
    id: 'n3',
    tab: 'pengajuan',
    title: 'Info Pengajuan Penangguhan',
    time: '03 Des 2026',
    body: 'Pengajuan penangguhan akan diperiksa bagian keuangan maksimal 1×24 jam kerja.',
    ctaLabel: 'Lihat Panduan ›',
    targetScreen: 'UI-05b',
    unread: false,
    tone: 'success',
  },
  {
    id: 'n4',
    tab: 'akademik',
    title: 'Jadwal UTS Ganjil 2026 Dirilis',
    time: '01 Des 2026',
    body: 'Ujian Tengah Semester dimulai Senin, 14 Desember 2026. Cek ruang ujian di menu Exam.',
    ctaLabel: 'Buka Jadwal Ujian ›',
    targetScreen: 'UI-14',
    unread: false,
    tone: 'info',
  },
];

const initialHistory: HistoryRecord[] = [
  {
    id: '#PEN-2025-119',
    semester: 'Semester 4 • 2025 Genap',
    scheme: 'Cicilan 2×',
    nominal: 'Rp 2.200.000',
    promiseDate: '14 Juni 2025',
    status: 'Sudah Lunas',
  },
];

const initialAttendance: ExamAttendanceItem[] = [
  { name: 'Ahmad Fauzi', nim: '231106041022', prodi: 'Teknik Informatika', seat: 'Kursi 12', status: 'Belum', scanTime: null, eligible: true },
  { name: 'Siti Nurhaliza', nim: '231106041045', prodi: 'Teknik Informatika', seat: 'Kursi 14', status: 'Hadir', scanTime: '07:54 WIB', eligible: true },
  { name: 'Budi Santoso', nim: '231106041088', prodi: 'Teknik Informatika', seat: 'Kursi 15', status: 'Hadir', scanTime: '07:55 WIB', eligible: true },
  { name: 'Rina Lestari', nim: '231106041091', prodi: 'Teknik Informatika', seat: 'Kursi 18', status: 'Belum', scanTime: null, eligible: false },
];

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<Role>('mahasiswa');
  const [screen, setScreen] = useState<ScreenId>('UI-OB-01');
  const [history, setHistory] = useState<ScreenId[]>([]);
  const [billingStatus, setBillingStatus] = useState<BillingStatus>('unpaid_gt7');
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [hideNominal, setHideNominal] = useState(false);
  const [vaCopied, setVaCopied] = useState(false);
  const [offlineMode, setOfflineMode] = useState(false);
  const [reminderEnabled, setReminderEnabled] = useState(true);
  const [application, setApplication] = useState<DefermentApplication>(initialApplication);
  const [historyRecords, setHistoryRecords] = useState<HistoryRecord[]>(initialHistory);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const [adminAutoReminders, setAdminAutoReminders] = useState({ bulanan: true, h30: true, h7: true });
  const [attendanceList, setAttendanceList] = useState<ExamAttendanceItem[]>(initialAttendance);
  const [toast, setToast] = useState<ToastState | null>(null);

  const daysToExam = billingStatus === 'unpaid_h7' ? 5 : 12;
  const isExamUnlocked = billingStatus === 'approved' || billingStatus === 'paid';

  const showToast = (message: string, tone: ToastState['tone'] = 'success') => {
    const id = Date.now();
    setToast({ id, message, tone });
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 2800);
  };

  const navigate = (to: ScreenId, options?: { replace?: boolean }) => {
    if (to === screen) return;
    if (options?.replace) {
      setScreen(to);
      return;
    }
    setHistory((prev) => [...prev.slice(-14), screen]);
    setScreen(to);
  };

  const goBack = (fallback: ScreenId = 'UI-02') => {
    setHistory((prev) => {
      if (prev.length === 0) {
        setScreen(fallback);
        return prev;
      }
      const nextScreen = prev[prev.length - 1];
      setScreen(nextScreen);
      return prev.slice(0, -1);
    });
  };

  const switchRole = (nextRole: Role, targetScreen?: ScreenId) => {
    setRole(nextRole);
    setHistory([]);
    if (targetScreen) {
      setScreen(targetScreen);
      return;
    }
    if (nextRole === 'mahasiswa') setScreen('UI-02');
    else if (nextRole === 'admin') setScreen('UI-17');
    else setScreen('UI-19');
  };

  const applyScenario = (status: BillingStatus, targetScreen?: ScreenId) => {
    setBillingStatus(status);
    setBannerDismissed(false);
    setRole('mahasiswa');
    if (status === 'pending') {
      setApplication((p) => ({
        ...p,
        submittedAt: '07 Des 2026, 09:15 WIB',
        checkedAt: '07 Des 2026, 11:20 WIB',
        decidedAt: null,
      }));
    } else if (status === 'revision') {
      setApplication((p) => ({
        ...p,
        submittedAt: '07 Des 2026, 09:15 WIB',
        checkedAt: '07 Des 2026, 11:20 WIB',
        decidedAt: '07 Des 2026, 13:05 WIB',
        adminNote:
          'Foto KTM kurang terbaca. Mohon unggah ulang berkas yang lebih jelas agar pengajuanmu segera disetujui.',
      }));
    } else if (status === 'rejected') {
      setApplication((p) => ({
        ...p,
        id: '#PEN-2026-081',
        submittedAt: '04 Des 2026, 08:40 WIB',
        checkedAt: '04 Des 2026, 13:10 WIB',
        decidedAt: '04 Des 2026, 15:00 WIB',
        adminNote:
          'Tanggal sanggup bayar melewati batas akhir semester berjalan (maksimal 30 hari setelah ujian).',
      }));
    } else if (status === 'approved') {
      setApplication((p) => ({
        ...p,
        id: '#PEN-2026-084',
        submittedAt: '07 Des 2026, 09:15 WIB',
        checkedAt: '07 Des 2026, 11:20 WIB',
        decidedAt: '07 Des 2026, 14:05 WIB',
      }));
      setHistoryRecords((prev) => {
        if (prev.some((r) => r.id === '#PEN-2026-084')) return prev;
        return [
          {
            id: '#PEN-2026-084',
            semester: 'Semester 6 • 2026 Ganjil',
            scheme: 'Tunda Bayar Sementara',
            nominal: 'Rp 2.450.000',
            promiseDate: '10 Januari 2027',
            status: 'Disetujui (ACC)',
          },
          ...prev,
        ];
      });
    }
    if (targetScreen) {
      setHistory([]);
      setScreen(targetScreen);
    }
  };

  const dismissBanner = () => {
    if (billingStatus !== 'unpaid_gt7') {
      showToast('Kartu pengingat tidak dapat ditutup saat mendekati ujian (≤ H-7).', 'warn');
      return;
    }
    setBannerDismissed(true);
    showToast('Pengingat disembunyikan sementara (> H-7 ujian).', 'info');
  };

  const toggleHideNominal = () => {
    setHideNominal((v) => {
      const next = !v;
      showToast(next ? 'Nominal tagihan disembunyikan' : 'Nominal tagihan ditampilkan', 'info');
      return next;
    });
  };

  const copyVaNumber = () => {
    try {
      navigator.clipboard?.writeText('8810023456789012');
    } catch {
      // Clipboard API optional in simulated preview
    }
    setVaCopied(true);
    showToast('✓ Nomor Virtual Account berhasil disalin', 'success');
    window.setTimeout(() => setVaCopied(false), 3200);
  };

  const toggleOfflineMode = () => {
    setOfflineMode((v) => {
      const next = !v;
      showToast(
        next ? 'Mode Offline aktif — Kartu Ujian tetap tersedia!' : 'Koneksi internet kembali aktif.',
        next ? 'warn' : 'success'
      );
      return next;
    });
  };

  const toggleReminderEnabled = () => {
    setReminderEnabled((v) => {
      const next = !v;
      showToast(next ? 'Pengingat pembayaran diaktifkan' : 'Pengingat pembayaran dimatikan', 'info');
      return next;
    });
  };

  const updateApplication = (patch: Partial<DefermentApplication>) => {
    setApplication((prev) => ({ ...prev, ...patch }));
  };

  const submitApplication = () => {
    const nowTime = '07 Des 2026, 09:15 WIB';
    setApplication((prev) => ({
      ...prev,
      id: '#PEN-2026-084',
      submittedAt: nowTime,
      checkedAt: '07 Des 2026, 11:20 WIB',
      decidedAt: null,
    }));
    setBillingStatus('pending');
    setBannerDismissed(false);
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        tab: 'pengajuan',
        title: 'Pengajuan Penangguhan Terkirim',
        time: 'Baru saja',
        body: 'Permohonan #PEN-2026-084 sedang diperiksa staf keuangan (maks. 1×24 jam kerja).',
        ctaLabel: 'Lacak Status ›',
        targetScreen: 'UI-10',
        unread: true,
        tone: 'info',
      },
      ...prev,
    ]);
    showToast('Pengajuan berhasil dikirim! Cek antrean di Role Admin.', 'success');
    navigate('UI-05');
  };

  const submitRevision = () => {
    setApplication((prev) => ({
      ...prev,
      ktmFileName: prev.ktmFileName || 'ktm_ahmad_revisi.jpg',
      ktmFileSize: '510 KB',
      checkedAt: '07 Des 2026, 13:30 WIB',
      decidedAt: null,
    }));
    setBillingStatus('pending');
    showToast('Perbaikan berkas terkirim ulang ke Staf Keuangan!', 'success');
    navigate('UI-05');
  };

  const payViaVaSimulation = () => {
    setBillingStatus('paid');
    setBannerDismissed(false);
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        tab: 'keuangan',
        title: 'Pembayaran Semester 6 Terverifikasi',
        time: 'Baru saja',
        body: 'Pembayaran Rp 2.450.000 melalui Virtual Account berhasil. Kartu Ujian Digital otomatis aktif.',
        ctaLabel: 'Buka Kartu Ujian ›',
        targetScreen: 'UI-13',
        unread: true,
        tone: 'success',
      },
      ...prev,
    ]);
    showToast('Pembayaran lunas! Kartu Ujian Digital otomatis aktif.', 'success');
    navigate('UI-12');
  };

  const adminDecide = (decision: 'approved' | 'revision' | 'rejected', note: string) => {
    setApplication((prev) => ({
      ...prev,
      adminNote: note || prev.adminNote,
      checkedAt: '07 Des 2026, 11:20 WIB',
      decidedAt: '07 Des 2026, 14:05 WIB',
    }));
    setBillingStatus(decision);
    setBannerDismissed(false);

    if (decision === 'approved') {
      setHistoryRecords((prev) => [
        {
          id: application.id,
          semester: 'Semester 6 • 2026 Ganjil',
          scheme: application.scheme === 'tunda' ? 'Tunda Bayar Sementara' : 'Cicilan Bertahap',
          nominal: 'Rp 2.450.000',
          promiseDate: application.promiseDate,
          status: 'Disetujui (ACC)',
        },
        ...prev.filter((r) => r.id !== application.id),
      ]);
      setNotifications((prev) => [
        {
          id: `n-${Date.now()}`,
          tab: 'pengajuan',
          title: 'Pengajuan Disetujui (ACC)',
          time: 'Baru saja',
          body: `Pengajuan ${application.id} disetujui. Kartu Ujian Digital Ahmad Fauzi sekarang aktif otomatis!`,
          ctaLabel: 'Buka Kartu Ujian ›',
          targetScreen: 'UI-13',
          unread: true,
          tone: 'success',
        },
        ...prev,
      ]);
      showToast('Pengajuan Ahmad Fauzi disetujui! Kartu ujian mahasiswa aktif otomatis.', 'success');
    } else if (decision === 'revision') {
      setNotifications((prev) => [
        {
          id: `n-${Date.now()}`,
          tab: 'pengajuan',
          title: 'Pengajuan Perlu Revisi Berkas',
          time: 'Baru saja',
          body: note || 'Mohon periksa catatan dari staf keuangan dan unggah ulang dokumen.',
          ctaLabel: 'Perbaiki Sekarang ›',
          targetScreen: 'UI-10',
          unread: true,
          tone: 'warn',
        },
        ...prev,
      ]);
      showToast('Permintaan revisi dikirim ke aplikasi mahasiswa.', 'warn');
    } else {
      setNotifications((prev) => [
        {
          id: `n-${Date.now()}`,
          tab: 'pengajuan',
          title: 'Pengajuan Belum Dapat Disetujui',
          time: 'Baru saja',
          body: note || 'Tanggal janji bayar melewati batas akhir semester berjalan.',
          ctaLabel: 'Lihat Alasan ›',
          targetScreen: 'UI-10',
          unread: true,
          tone: 'danger',
        },
        ...prev,
      ]);
      showToast('Status pengajuan ditolak dan notifikasi dikirim.', 'danger');
    }
    navigate('UI-17');
  };

  const toggleAdminReminder = (key: 'bulanan' | 'h30' | 'h7') => {
    setAdminAutoReminders((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      showToast('Pengaturan pengingat otomatis diperbarui.', 'info');
      return next;
    });
  };

  const sendManualReminder = (msg: string) => {
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        tab: 'keuangan',
        title: 'Pengumuman Bagian Keuangan UIKA',
        time: 'Baru saja',
        body: msg,
        ctaLabel: 'Lihat Tagihan ›',
        targetScreen: 'UI-04',
        unread: true,
        tone: 'warn',
      },
      ...prev,
    ]);
    showToast('Pengingat manual terkirim ke 142 mahasiswa belum lunas.', 'success');
  };

  const markStudentPresent = (nim: string): ExamAttendanceItem | null => {
    const clean = nim.trim();
    let matched: ExamAttendanceItem | null = null;
    const nowStr = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';
    setAttendanceList((prev) =>
      prev.map((item) => {
        if (item.nim !== clean) return item;
        const canEnter = item.nim === '231106041022' ? isExamUnlocked : item.eligible;
        const updated: ExamAttendanceItem = {
          ...item,
          eligible: canEnter,
          status: canEnter ? 'Hadir' : 'Belum',
          scanTime: canEnter ? nowStr : null,
        };
        matched = updated;
        return updated;
      })
    );
    return matched;
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    showToast('Semua notifikasi ditandai sudah dibaca.', 'info');
  };

  const readNotification = (id: string, target: ScreenId) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)));
    navigate(target);
  };

  const resetDemo = () => {
    setRole('mahasiswa');
    setScreen('UI-OB-01');
    setHistory([]);
    setBillingStatus('unpaid_gt7');
    setBannerDismissed(false);
    setHideNominal(false);
    setVaCopied(false);
    setOfflineMode(false);
    setReminderEnabled(true);
    setApplication(initialApplication);
    setHistoryRecords(initialHistory);
    setNotifications(initialNotifications);
    setAttendanceList(initialAttendance);
    showToast('Demo direset ke kondisi awal.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        role,
        screen,
        history,
        billingStatus,
        daysToExam,
        bannerDismissed,
        hideNominal,
        vaCopied,
        offlineMode,
        reminderEnabled,
        application,
        historyRecords,
        notifications,
        adminAutoReminders,
        attendanceList,
        selectedQueueStudent: 'Ahmad Fauzi',
        toast,
        isExamUnlocked,
        navigate,
        goBack,
        switchRole,
        applyScenario,
        dismissBanner,
        toggleHideNominal,
        copyVaNumber,
        toggleOfflineMode,
        toggleReminderEnabled,
        updateApplication,
        submitApplication,
        submitRevision,
        payViaVaSimulation,
        adminDecide,
        toggleAdminReminder,
        sendManualReminder,
        markStudentPresent,
        markAllNotificationsRead,
        readNotification,
        showToast,
        resetDemo,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
