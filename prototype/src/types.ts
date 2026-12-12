export type Role = 'mahasiswa' | 'admin' | 'pengawas';

export type BillingStatus =
  | 'unpaid_gt7'
  | 'unpaid_h7'
  | 'pending'
  | 'revision'
  | 'rejected'
  | 'approved'
  | 'paid';

export type ScreenId =
  | 'UI-OB-01'
  | 'UI-OB-02'
  | 'UI-OB-03'
  | 'UI-01'
  | 'UI-01b'
  | 'UI-02'
  | 'UI-03'
  | 'UI-04'
  | 'UI-05'
  | 'UI-05b'
  | 'UI-06'
  | 'UI-07'
  | 'UI-08'
  | 'UI-09'
  | 'UI-10'
  | 'UI-10c'
  | 'UI-10d'
  | 'UI-11'
  | 'UI-12'
  | 'UI-13'
  | 'UI-13b'
  | 'UI-14'
  | 'UI-15'
  | 'UI-15a'
  | 'UI-15b'
  | 'UI-15c'
  | 'UI-15d'
  | 'UI-15e'
  | 'UI-15f'
  | 'UI-16'
  | 'UI-16b'
  | 'UI-16c'
  | 'UI-17'
  | 'UI-18'
  | 'UI-18b'
  | 'UI-18c'
  | 'UI-19a'
  | 'UI-19'
  | 'UI-19b'
  | 'UI-19c';

export type DefermentScheme = 'tunda' | 'cicilan';

export interface TimelineEntry {
  title: string;
  time: string;
  state: 'done' | 'warn' | 'error' | 'wait';
}

export interface DefermentApplication {
  id: string;
  reasonCategory: string;
  explanation: string;
  scheme: DefermentScheme;
  promiseDate: string;
  ktmFileName: string;
  ktmFileSize: string;
  extraFileName: string | null;
  signatureDataUrl: string | null;
  agreed: boolean;
  adminNote: string;
  submittedAt: string;
  checkedAt: string | null;
  decidedAt: string | null;
}

export interface NotificationItem {
  id: string;
  tab: 'keuangan' | 'pengajuan' | 'akademik';
  title: string;
  time: string;
  body: string;
  ctaLabel: string;
  targetScreen: ScreenId;
  unread: boolean;
  tone: 'warn' | 'info' | 'success' | 'danger';
}

export interface HistoryRecord {
  id: string;
  semester: string;
  scheme: string;
  nominal: string;
  promiseDate: string;
  status: 'Disetujui (ACC)' | 'Sudah Lunas';
  note?: string;
}

export interface ExamAttendanceItem {
  name: string;
  nim: string;
  prodi: string;
  seat: string;
  status: 'Hadir' | 'Belum';
  scanTime: string | null;
  eligible: boolean;
}

export interface ToastState {
  id: number;
  message: string;
  tone: 'success' | 'info' | 'warn' | 'danger';
}
