import { useEffect, useState } from 'react';
import {
  DentistTab,
  Lang,
  PatientRecord,
  PolicyTab,
  PublicTab,
  Role,
} from './types';
import { INITIAL_PATIENTS } from './data/dummyData';
import { PhoneShell } from './components/shared/PhoneShell';
import {
  OnboardingSlides,
  PrivacyConsentScreen,
  RoleLandingScreen,
} from './components/onboarding/ConsentAndOnboarding';
import { PublicRole } from './components/public/PublicRole';
import { DentistRole } from './components/dentist/DentistRole';
import { PolicyRole } from './components/policy/PolicyRole';

type AppPhase = 'consent' | 'onboarding' | 'roleSelect' | 'app';

export default function App() {
  const [lang, setLang] = useState<Lang>('id');
  const [phase, setPhase] = useState<AppPhase>('consent');
  const [role, setRole] = useState<Role | null>(null);

  // Offline & Low-bandwidth simulated indicators
  const [offlineMode, setOfflineMode] = useState<boolean>(true);
  const [lowBandwidth, setLowBandwidth] = useState<boolean>(false);

  // Role tab states
  const [publicTab, setPublicTab] = useState<PublicTab>('home');
  const [dentistTab, setDentistTab] = useState<DentistTab>('patients');
  const [policyTab, setPolicyTab] = useState<PolicyTab>('overview');

  // Shared clinician patient list state (starts from DUMMY DATA)
  const [patients, setPatients] = useState<PatientRecord[]>(INITIAL_PATIENTS);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => setToastMessage(msg);

  const handleSelectRole = (selected: Role) => {
    setRole(selected);
    setPhase('app');
  };

  const handleToggleOffline = () => {
    const next = !offlineMode;
    setOfflineMode(next);
    showToast(
      next
        ? lang === 'id'
          ? 'Mode Offline Aktif — Skrining disimpan lokal di perangkat.'
          : 'Offline Mode Active — Screenings cached locally on device.'
        : lang === 'id'
          ? 'Terhubung — Sinkronisasi antrean skrining selesai (Dummy).'
          : 'Connected — Offline screening queue synced (Dummy).'
    );
  };

  const handleToggleLowBandwidth = () => {
    const next = !lowBandwidth;
    setLowBandwidth(next);
    showToast(
      next
        ? lang === 'id'
          ? 'Mode Hemat Data aktif — Gambar berat disembunyikan.'
          : 'Low-Bandwidth Mode active — Heavy images minimized.'
        : lang === 'id'
          ? 'Tampilan Standar aktif.'
          : 'Standard media mode active.'
    );
  };

  return (
    <PhoneShell
      lang={lang}
      onToggleLang={() => setLang((prev) => (prev === 'id' ? 'en' : 'id'))}
      offlineMode={offlineMode}
      onToggleOffline={handleToggleOffline}
      lowBandwidth={lowBandwidth}
      onToggleLowBandwidth={handleToggleLowBandwidth}
      role={phase === 'app' ? role : null}
      onSelectRole={handleSelectRole}
      onOpenRoleLanding={() => setPhase('roleSelect')}
      onResetIntro={() => {
        setRole(null);
        setPhase('consent');
      }}
      publicTab={publicTab}
      onPublicTabChange={setPublicTab}
      dentistTab={dentistTab}
      onDentistTabChange={setDentistTab}
      policyTab={policyTab}
      onPolicyTabChange={setPolicyTab}
      toastMessage={toastMessage}
      onDismissToast={() => setToastMessage(null)}
      showNav={phase === 'app'}
    >
      {phase === 'consent' && (
        <PrivacyConsentScreen
          lang={lang}
          onAccept={() => setPhase('onboarding')}
        />
      )}

      {phase === 'onboarding' && (
        <OnboardingSlides
          lang={lang}
          onFinish={() => setPhase('roleSelect')}
        />
      )}

      {phase === 'roleSelect' && (
        <RoleLandingScreen
          lang={lang}
          onSelectRole={handleSelectRole}
          onReplayIntro={() => setPhase('consent')}
        />
      )}

      {phase === 'app' && role === 'public' && (
        <PublicRole
          lang={lang}
          tab={publicTab}
          onTabChange={setPublicTab}
          lowBandwidth={lowBandwidth}
          onToast={showToast}
        />
      )}

      {phase === 'app' && role === 'dentist' && (
        <DentistRole
          lang={lang}
          tab={dentistTab}
          onTabChange={setDentistTab}
          patients={patients}
          onAddPatient={(p) => setPatients((prev) => [p, ...prev])}
          onUpdatePatient={(updated) =>
            setPatients((prev) =>
              prev.map((p) => (p.id === updated.id ? updated : p))
            )
          }
          onToast={showToast}
        />
      )}

      {phase === 'app' && role === 'policy' && (
        <PolicyRole
          lang={lang}
          tab={policyTab}
          onTabChange={setPolicyTab}
        />
      )}
    </PhoneShell>
  );
}
