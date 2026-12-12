import React from 'react';
import {
  Bell,
  BookOpen,
  Calendar,
  ChevronLeft,
  ClipboardCheck,
  FileText,
  HeartHandshake,
  Home,
  IdCard,
  LayoutDashboard,
  QrCode,
  User,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import { useApp } from '../state/AppContext';
import type { ScreenId } from '../types';

export const StatusBar: React.FC<{ light?: boolean }> = ({ light = false }) => {
  const { offlineMode } = useApp();
  const fg = light ? 'text-white' : 'text-[#111827]';
  const barFill = light ? 'bg-white' : 'bg-[#111827]';
  const mutedBar = light ? 'bg-white/35' : 'bg-[#D1D5DB]';

  return (
    <div className={`h-[30px] px-5 flex items-center justify-between text-[11px] font-semibold shrink-0 ${fg}`}>
      <div className="flex items-center gap-1.5">
        <span>09:41</span>
        {offlineMode && (
          <span className="px-1.5 py-[1px] rounded-full text-[9px] font-bold bg-[#FEF3C7] text-[#92400E] flex items-center gap-1">
            <WifiOff className="w-2.5 h-2.5" /> Offline
          </span>
        )}
      </div>
      <div className="flex items-center gap-1.5">
        <div className="flex items-end gap-[2px] h-2.5">
          <span className={`w-[2.5px] h-[4px] rounded-full ${barFill}`} />
          <span className={`w-[2.5px] h-[6px] rounded-full ${barFill}`} />
          <span className={`w-[2.5px] h-[8px] rounded-full ${barFill}`} />
          <span className={`w-[2.5px] h-[10px] rounded-full ${offlineMode ? mutedBar : barFill}`} />
        </div>
        {offlineMode ? <WifiOff className="w-3 h-3 opacity-80" /> : <Wifi className="w-3 h-3" />}
        <div className={`w-[19px] h-[10px] rounded-[3px] border p-[1.5px] flex items-center ${light ? 'border-white/80' : 'border-[#111827]/75'}`}>
          <div className={`h-full w-3/4 rounded-[1.5px] ${barFill}`} />
        </div>
      </div>
    </div>
  );
};

export const BackHeader: React.FC<{
  title: string;
  fallback?: ScreenId;
  right?: React.ReactNode;
}> = ({ title, fallback = 'UI-02', right }) => {
  const { goBack } = useApp();
  return (
    <div className="h-[52px] px-4 bg-white border-b border-[#F1F5F9] flex items-center justify-between shrink-0">
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          type="button"
          onClick={() => goBack(fallback)}
          className="w-8 h-8 rounded-[10px] bg-[#F3F4F6] hover:bg-[#E5E7EB] flex items-center justify-center text-[#111827] transition cursor-pointer shrink-0"
          aria-label="Kembali"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <h2 className="font-display font-bold text-[15.5px] text-[#111827] truncate">{title}</h2>
      </div>
      {right}
    </div>
  );
};

export const StudentBottomNav: React.FC<{ active: 'home' | 'academic' | 'deferment' | 'exam' | 'profile' }> = ({ active }) => {
  const { navigate, isExamUnlocked } = useApp();
  const items: Array<{ key: typeof active; label: string; to: ScreenId; Icon: React.ComponentType<{ className?: string }> }> = [
    { key: 'home', label: 'Beranda', to: 'UI-02', Icon: Home },
    { key: 'academic', label: 'Akademik', to: 'UI-15', Icon: BookOpen },
    { key: 'deferment', label: 'Peringanan', to: 'UI-05', Icon: HeartHandshake },
    { key: 'exam', label: 'Exam', to: isExamUnlocked ? 'UI-12' : 'UI-11', Icon: IdCard },
    { key: 'profile', label: 'Profil', to: 'UI-16', Icon: User },
  ];
  return (
    <div
      data-floating-nav="true"
      className="pointer-events-none relative z-30 -mt-[74px] px-3 pb-2.5 pt-1 bg-transparent shrink-0"
    >
      <div className="pointer-events-auto bg-white/65 backdrop-blur-xl border border-white/80 ring-1 ring-[#0F7A4A]/10 rounded-[28px] p-1.5 shadow-[0_8px_28px_rgba(15,23,42,0.12)] grid grid-cols-5 gap-1">
        {items.map(({ key, label, to, Icon }) => {
          const isAct = key === active;
          return (
            <button
              key={key}
              type="button"
              onClick={() => navigate(to)}
              className={`py-1.5 rounded-[22px] flex flex-col items-center justify-center gap-0.5 transition cursor-pointer ${
                isAct ? 'bg-[#0F7A4A]/12 text-[#0F7A4A]' : 'text-[#6B7280] hover:bg-white/50'
              }`}
            >
              <Icon className="w-[17px] h-[17px]" />
              <span className={`text-[10px] leading-tight ${isAct ? 'font-bold' : 'font-medium'}`}>{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const AdminBottomNav: React.FC<{ active: 'dashboard' | 'verify' | 'reminder' | 'recap' }> = ({ active }) => {
  const { navigate } = useApp();
  const items: Array<{ key: typeof active; label: string; to: ScreenId; Icon: React.ComponentType<{ className?: string }> }> = [
    { key: 'dashboard', label: 'Dashboard', to: 'UI-17', Icon: LayoutDashboard },
    { key: 'verify', label: 'Verifikasi', to: 'UI-18', Icon: ClipboardCheck },
    { key: 'reminder', label: 'Pengingat', to: 'UI-18b', Icon: Bell },
    { key: 'recap', label: 'Rekap', to: 'UI-18c', Icon: FileText },
  ];
  return (
    <div
      data-floating-nav="true"
      className="pointer-events-none relative z-30 -mt-[74px] px-3 pb-2.5 pt-1 bg-transparent shrink-0"
    >
      <div className="pointer-events-auto bg-white/65 backdrop-blur-xl border border-white/80 ring-1 ring-[#0F7A4A]/10 rounded-[28px] p-1.5 shadow-[0_8px_28px_rgba(15,23,42,0.12)] grid grid-cols-4 gap-1">
        {items.map(({ key, label, to, Icon }) => {
          const isAct = key === active;
          return (
            <button
              key={key}
              type="button"
              onClick={() => navigate(to)}
              className={`py-1.5 rounded-[22px] flex flex-col items-center justify-center gap-0.5 transition cursor-pointer ${
                isAct ? 'bg-[#0F7A4A]/12 text-[#0F7A4A]' : 'text-[#6B7280] hover:bg-white/50'
              }`}
            >
              <Icon className="w-[17px] h-[17px]" />
              <span className={`text-[10px] leading-tight ${isAct ? 'font-bold' : 'font-medium'}`}>{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const ProctorBottomNav: React.FC<{ active: 'schedule' | 'scan' | 'recap' }> = ({ active }) => {
  const { navigate } = useApp();
  const items: Array<{ key: typeof active; label: string; to: ScreenId; Icon: React.ComponentType<{ className?: string }> }> = [
    { key: 'schedule', label: 'Jadwal', to: 'UI-19a', Icon: Calendar },
    { key: 'scan', label: 'Scan QR', to: 'UI-19', Icon: QrCode },
    { key: 'recap', label: 'Rekap', to: 'UI-19c', Icon: FileText },
  ];
  return (
    <div
      data-floating-nav="true"
      className="pointer-events-none relative z-30 -mt-[74px] px-3 pb-2.5 pt-1 bg-transparent shrink-0"
    >
      <div className="pointer-events-auto bg-white/65 backdrop-blur-xl border border-white/80 ring-1 ring-[#0F7A4A]/10 rounded-[28px] p-1.5 shadow-[0_8px_28px_rgba(15,23,42,0.12)] grid grid-cols-3 gap-1">
        {items.map(({ key, label, to, Icon }) => {
          const isAct = key === active;
          return (
            <button
              key={key}
              type="button"
              onClick={() => navigate(to)}
              className={`py-1.5 rounded-[22px] flex flex-col items-center justify-center gap-0.5 transition cursor-pointer ${
                isAct ? 'bg-[#0F7A4A]/12 text-[#0F7A4A]' : 'text-[#6B7280] hover:bg-white/50'
              }`}
            >
              <Icon className="w-[17px] h-[17px]" />
              <span className={`text-[10px] leading-tight ${isAct ? 'font-bold' : 'font-medium'}`}>{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const QRCodeSvg: React.FC<{ size?: number }> = ({ size = 132 }) => {
  const matrix = [
    [1, 1, 1, 0, 1, 0, 1, 1, 1],
    [1, 0, 1, 0, 0, 1, 1, 0, 1],
    [1, 1, 1, 0, 1, 0, 1, 1, 1],
    [0, 0, 0, 1, 0, 1, 0, 0, 0],
    [1, 0, 1, 1, 1, 0, 1, 1, 0],
    [0, 1, 0, 0, 1, 1, 0, 0, 1],
    [1, 1, 1, 0, 1, 0, 1, 0, 1],
    [1, 0, 1, 0, 0, 1, 0, 1, 0],
    [1, 1, 1, 0, 1, 1, 1, 0, 1],
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 90 90" className="block">
      <rect width="90" height="90" rx="6" fill="#FFFFFF" />
      {matrix.map((row, y) =>
        row.map((bit, x) =>
          bit ? (
            <rect
              key={`${x}-${y}`}
              x={6 + x * 8.6}
              y={6 + y * 8.6}
              width="7.2"
              height="7.2"
              rx="1.5"
              fill="#111827"
            />
          ) : null
        )
      )}
    </svg>
  );
};

export const PhoneModal: React.FC<{
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}> = ({ open, title, onClose, children }) => {
  if (!open) return null;
  return (
    <div className="absolute inset-0 z-40 bg-black/45 flex items-end justify-center p-3">
      <div className="w-full bg-white rounded-2xl border border-[#E5E7EB] shadow-2xl overflow-hidden animate-[fadeIn_0.15s_ease-out]">
        <div className="px-4 py-3 border-b border-[#F1F5F9] flex items-center justify-between">
          <h3 className="font-display font-bold text-[14px] text-[#111827]">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-[#F3F4F6] flex items-center justify-center text-[#4B5563] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-4 max-h-[520px] overflow-y-auto phone-scroll">{children}</div>
      </div>
    </div>
  );
};

export const PhoneShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { toast } = useApp();
  const toneStyles: Record<string, string> = {
    success: 'bg-[#0A5433] text-white',
    info: 'bg-[#1F2937] text-white',
    warn: 'bg-[#92400E] text-white',
    danger: 'bg-[#991B1B] text-white',
  };

  return (
    <div className="relative w-[360px] h-[min(680px,calc(100vh-32px))] bg-[#F6F8F7] rounded-[34px] border-[7px] border-[#111827] shadow-[0_24px_60px_rgba(15,23,42,0.22)] overflow-hidden flex flex-col shrink-0">
      {children}
      {toast && (
        <div className="pointer-events-none absolute left-4 right-4 bottom-[92px] z-50 flex justify-center">
          <div className={`px-3.5 py-2.5 rounded-xl text-[11.5px] font-semibold shadow-lg text-center ${toneStyles[toast.tone]}`}>
            {toast.message}
          </div>
        </div>
      )}
    </div>
  );
};
