import React from 'react';
import { AppProvider, useApp } from './state/AppContext';
import { DemoStudioPanel } from './components/DemoStudioPanel';
import { PhoneShell } from './components/PhoneShell';
import { LoginScreen, OnboardingScreen, SplashScreen } from './screens/AuthScreens';
import { BillingScreen, HomeScreen, NotificationScreen } from './screens/HomeBillingScreens';
import {
  DefermentGuideScreen,
  DefermentHistoryScreen,
  DefermentHomeScreen,
  DefermentLetterPreviewScreen,
  DefermentStatusScreen,
  DefermentStep1Screen,
  DefermentStep2Screen,
  DefermentStep3Screen,
  DefermentStep4Screen,
} from './screens/DefermentScreens';
import {
  DigitalExamCardScreen,
  ExamActiveScreen,
  ExamCardPdfPreviewScreen,
  ExamLockedScreen,
  ExamScheduleScreen,
} from './screens/ExamScreens';
import {
  AboutAppScreen,
  AcademicHubScreen,
  CampusInfoScreen,
  ClassQrAttendanceScreen,
  ClassScheduleScreen,
  HelpBaakScreen,
  KhsScreen,
  KrsScreen,
  ProfileScreen,
  StudentIdCardScreen,
} from './screens/AcademicProfileScreens';
import {
  AdminDashboardScreen,
  AdminRecapScreen,
  AdminReminderScreen,
  AdminVerifyScreen,
} from './screens/AdminScreens';
import {
  ProctorManualNimScreen,
  ProctorRecapScreen,
  ProctorScanScreen,
  ProctorScheduleScreen,
} from './screens/ProctorScreens';

const ScreenRouter: React.FC = () => {
  const { screen, isExamUnlocked } = useApp();

  switch (screen) {
    case 'UI-OB-01':
      return <OnboardingScreen step={1} />;
    case 'UI-OB-02':
      return <OnboardingScreen step={2} />;
    case 'UI-OB-03':
      return <OnboardingScreen step={3} />;
    case 'UI-01':
      return <LoginScreen />;
    case 'UI-01b':
      return <SplashScreen />;
    case 'UI-02':
      return <HomeScreen />;
    case 'UI-03':
      return <NotificationScreen />;
    case 'UI-04':
      return <BillingScreen />;
    case 'UI-05':
      return <DefermentHomeScreen />;
    case 'UI-05b':
      return <DefermentGuideScreen />;
    case 'UI-06':
      return <DefermentStep1Screen />;
    case 'UI-07':
      return <DefermentStep2Screen />;
    case 'UI-08':
      return <DefermentStep3Screen />;
    case 'UI-09':
      return <DefermentStep4Screen />;
    case 'UI-10':
      return <DefermentStatusScreen />;
    case 'UI-10c':
      return <DefermentHistoryScreen />;
    case 'UI-10d':
      return <DefermentLetterPreviewScreen />;
    case 'UI-11':
      return isExamUnlocked ? <ExamActiveScreen /> : <ExamLockedScreen />;
    case 'UI-12':
      return isExamUnlocked ? <ExamActiveScreen /> : <ExamLockedScreen />;
    case 'UI-13':
      return isExamUnlocked ? <DigitalExamCardScreen /> : <ExamLockedScreen />;
    case 'UI-13b':
      return isExamUnlocked ? <ExamCardPdfPreviewScreen /> : <ExamLockedScreen />;
    case 'UI-14':
      return <ExamScheduleScreen />;
    case 'UI-15':
      return <AcademicHubScreen />;
    case 'UI-15a':
      return <KrsScreen />;
    case 'UI-15b':
      return <KhsScreen />;
    case 'UI-15c':
      return <ClassScheduleScreen />;
    case 'UI-15d':
      return <ClassQrAttendanceScreen />;
    case 'UI-15e':
      return <StudentIdCardScreen />;
    case 'UI-15f':
      return <CampusInfoScreen />;
    case 'UI-16':
      return <ProfileScreen />;
    case 'UI-16b':
      return <HelpBaakScreen />;
    case 'UI-16c':
      return <AboutAppScreen />;
    case 'UI-17':
      return <AdminDashboardScreen />;
    case 'UI-18':
      return <AdminVerifyScreen />;
    case 'UI-18b':
      return <AdminReminderScreen />;
    case 'UI-18c':
      return <AdminRecapScreen />;
    case 'UI-19a':
      return <ProctorScheduleScreen />;
    case 'UI-19':
      return <ProctorScanScreen />;
    case 'UI-19b':
      return <ProctorManualNimScreen />;
    case 'UI-19c':
      return <ProctorRecapScreen />;
    default:
      return <HomeScreen />;
  }
};

export function App() {
  return (
    <AppProvider>
      <main className="min-h-screen w-full py-6 px-4 flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8">
        <PhoneShell>
          <ScreenRouter />
        </PhoneShell>
        <DemoStudioPanel />
      </main>
    </AppProvider>
  );
}

export default App;
