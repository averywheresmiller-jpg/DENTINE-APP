import React, { useState } from 'react';
import {
  Activity,
  BarChart3,
  BookOpen,
  ClipboardCheck,
  FilePlus2,
  GitBranch,
  Globe2,
  Home,
  Map,
  RotateCcw,
  ShieldCheck,
  SignalLow,
  Stethoscope,
  TrendingUp,
  Users,
  Wifi,
  WifiOff,
  ArrowLeftRight,
  CheckCircle2,
  X,
} from 'lucide-react';
import {
  DentistTab,
  Lang,
  PolicyTab,
  PublicTab,
  Role,
} from '../../types';
import { copy } from '../../data/i18n';

interface PhoneShellProps {
  lang: Lang;
  onToggleLang: () => void;
  offlineMode: boolean;
  onToggleOffline: () => void;
  lowBandwidth: boolean;
  onToggleLowBandwidth: () => void;
  role: Role | null;
  onSelectRole: (r: Role) => void;
  onOpenRoleLanding: () => void;
  onResetIntro: () => void;
  publicTab: PublicTab;
  onPublicTabChange: (t: PublicTab) => void;
  dentistTab: DentistTab;
  onDentistTabChange: (t: DentistTab) => void;
  policyTab: PolicyTab;
  onPolicyTabChange: (t: PolicyTab) => void;
  toastMessage: string | null;
  onDismissToast: () => void;
  showNav?: boolean;
  children: React.ReactNode;
}

export const PhoneShell: React.FC<PhoneShellProps> = ({
  lang,
  onToggleLang,
  offlineMode,
  onToggleOffline,
  lowBandwidth,
  onToggleLowBandwidth,
  role,
  onSelectRole,
  onOpenRoleLanding,
  onResetIntro,
  publicTab,
  onPublicTabChange,
  dentistTab,
  onDentistTabChange,
  policyTab,
  onPolicyTabChange,
  toastMessage,
  onDismissToast,
  showNav = true,
  children,
}) => {
  const t = copy[lang];
  const [roleSheetOpen, setRoleSheetOpen] = useState(false);

  const navItems =
    role === 'public'
      ? [
          { id: 'home', label: t.nav.public.home, icon: Home, active: publicTab === 'home', onClick: () => onPublicTabChange('home') },
          { id: 'check', label: t.nav.public.check, icon: ClipboardCheck, active: publicTab === 'check', onClick: () => onPublicTabChange('check') },
          { id: 'learn', label: t.nav.public.learn, icon: BookOpen, active: publicTab === 'learn', onClick: () => onPublicTabChange('learn') },
          { id: 'community', label: t.nav.public.community, icon: Users, active: publicTab === 'community', onClick: () => onPublicTabChange('community') },
        ]
      : role === 'dentist'
        ? [
            { id: 'patients', label: t.nav.dentist.patients, icon: Users, active: dentistTab === 'patients', onClick: () => onDentistTabChange('patients') },
            { id: 'screen', label: t.nav.dentist.screen, icon: FilePlus2, active: dentistTab === 'screen', onClick: () => onDentistTabChange('screen') },
            { id: 'referral', label: t.nav.dentist.referral, icon: GitBranch, active: dentistTab === 'referral', onClick: () => onDentistTabChange('referral') },
            { id: 'followup', label: t.nav.dentist.followup, icon: Activity, active: dentistTab === 'followup', onClick: () => onDentistTabChange('followup') },
          ]
        : [
            { id: 'overview', label: t.nav.policy.overview, icon: BarChart3, active: policyTab === 'overview', onClick: () => onPolicyTabChange('overview') },
            { id: 'trends', label: t.nav.policy.trends, icon: TrendingUp, active: policyTab === 'trends', onClick: () => onPolicyTabChange('trends') },
            { id: 'funnel', label: t.nav.policy.funnel, icon: GitBranch, active: policyTab === 'funnel', onClick: () => onPolicyTabChange('funnel') },
            { id: 'regions', label: t.nav.policy.regions, icon: Map, active: policyTab === 'regions', onClick: () => onPolicyTabChange('regions') },
          ];

  const roleShortLabel =
    role === 'public'
      ? lang === 'id' ? 'Publik' : 'Public'
      : role === 'dentist'
        ? lang === 'id' ? 'Nakes' : 'Clinician'
        : lang === 'id' ? 'Kebijakan' : 'Policy';

  return (
    <div className="min-h-dvh w-full bg-[#E8F1F1] md:flex md:flex-col md:items-center md:justify-center md:py-5 md:px-4">
      {/* Subtle Desktop Prototype Switcher Bar outside the phone frame */}
      <div className="hidden md:flex mb-3 w-full max-w-[420px] items-center justify-between gap-2 px-1 text-xs text-slate-600">
        <div className="flex items-center gap-1.5">
          <span className="font-semibold text-slate-800">OralFlag</span>
          <span aria-hidden="true">·</span>
          <span>Mobile Prototype</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenRoleLanding}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {t.switchRole}
          </button>
          <button
            type="button"
            onClick={onResetIntro}
            title={t.roleSelect.replayIntro}
            className="rounded-lg border border-slate-300 bg-white p-1.5 text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
            aria-label={t.roleSelect.replayIntro}
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Mobile Viewport / Desktop Phone Frame */}
      <div className="relative flex h-dvh w-full flex-col overflow-hidden bg-[#F6FAFA] md:h-[832px] md:max-h-[89vh] md:w-[412px] md:rounded-[40px] md:border-[10px] md:border-slate-900 md:shadow-2xl">
        {/* Top App Bar */}
        <header className="sticky top-0 z-30 flex h-[54px] shrink-0 items-center justify-between gap-2 border-b border-slate-200/80 bg-white/95 px-3 backdrop-blur-md">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={onOpenRoleLanding}
              className="flex items-center gap-1.5 text-left focus-visible:outline-none cursor-pointer shrink-0"
              title={t.switchRole}
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0F9D9A] text-white font-display text-xs font-bold">
                OF
              </span>
              <span className="font-display text-sm font-bold tracking-tight text-slate-900 whitespace-nowrap">
                OralFlag
              </span>
            </button>

            {role && (
              <button
                type="button"
                onClick={() => setRoleSheetOpen(true)}
                className="flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeftRight className="h-3 w-3 text-[#0F9D9A]" />
                <span>{roleShortLabel}</span>
              </button>
            )}
          </div>

          {/* Right Status & Language Controls */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onToggleOffline}
              title={offlineMode ? t.offlineActive : t.onlineMode}
              className={`flex items-center gap-1 rounded-md px-1.5 py-1 text-[10px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                offlineMode
                  ? 'bg-[#E6F6F6] text-[#0B7C7A] border border-[#0F9D9A]/30'
                  : 'bg-slate-100 text-slate-600 border border-slate-200'
              }`}
            >
              {offlineMode ? (
                <WifiOff className="h-3 w-3 shrink-0" />
              ) : (
                <Wifi className="h-3 w-3 shrink-0" />
              )}
              <span className="hidden xs:inline sm:inline">
                {offlineMode ? t.offlineActive : t.onlineMode}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleLowBandwidth}
              title={lowBandwidth ? t.lowBwActive : t.standardBw}
              className={`flex items-center gap-0.5 rounded-md px-1.5 py-1 text-[10px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                lowBandwidth
                  ? 'bg-amber-50 text-amber-800 border border-amber-300'
                  : 'bg-slate-100 text-slate-600 border border-slate-200'
              }`}
              aria-label="Low bandwidth toggle"
            >
              <SignalLow className="h-3 w-3 shrink-0" />
              <span>{lowBandwidth ? 'Lite' : 'HD'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleLang}
              className="flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-bold text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
              aria-label="Toggle language EN/ID"
            >
              <Globe2 className="h-3 w-3 text-[#0F9D9A]" />
              <span>{lang.toUpperCase()}</span>
            </button>
          </div>
        </header>

        {/* Scrollable Content Viewport */}
        <main className="phone-scroll flex-1 overflow-y-auto overflow-x-hidden">
          {children}
        </main>

        {/* Bottom Navigation Bar */}
        {showNav && role && (
          <nav
            aria-label="Primary bottom navigation"
            className="grid h-[62px] shrink-0 grid-cols-4 items-center border-t border-slate-200 bg-white/95 px-1 backdrop-blur-md"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.onClick}
                  className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 transition-colors cursor-pointer ${
                    item.active
                      ? 'text-[#0F9D9A] font-semibold'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 ${item.active ? 'stroke-[2.4]' : 'stroke-[1.8]'}`}
                  />
                  <span className="text-[10px] leading-tight whitespace-nowrap truncate max-w-full">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>
        )}

        {/* Toast Notification */}
        {toastMessage && (
          <div className="pointer-events-auto absolute bottom-20 left-3 right-3 z-50 flex items-center justify-between gap-2 rounded-xl bg-slate-900 px-3.5 py-2.5 text-xs font-medium text-white shadow-lg">
            <div className="flex items-center gap-2 min-w-0">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2DD4BF]" />
              <span className="leading-snug">{toastMessage}</span>
            </div>
            <button
              type="button"
              onClick={onDismissToast}
              className="shrink-0 p-1 text-slate-400 hover:text-white cursor-pointer"
              aria-label="Close notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Quick Role Switcher Bottom Sheet */}
        {roleSheetOpen && (
          <div className="absolute inset-0 z-50 flex items-end bg-slate-900/45 backdrop-blur-[1px]">
            <div className="w-full rounded-t-3xl bg-white p-4 pb-6 shadow-xl">
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-200" />
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  {t.roleSelect.title}
                </h3>
                <button
                  type="button"
                  onClick={() => setRoleSheetOpen(false)}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="space-y-2">
                {[
                  { id: 'public' as Role, icon: Users, title: t.roleSelect.roles[0].title },
                  { id: 'dentist' as Role, icon: Stethoscope, title: t.roleSelect.roles[1].title },
                  { id: 'policy' as Role, icon: BarChart3, title: t.roleSelect.roles[2].title },
                ].map((r) => {
                  const Icon = r.icon;
                  const active = role === r.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => {
                        onSelectRole(r.id);
                        setRoleSheetOpen(false);
                      }}
                      className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-[#0F9D9A] bg-[#E6F6F6]/60 text-slate-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                          active ? 'bg-[#0F9D9A] text-white' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="text-xs font-semibold">{r.title}</span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    setRoleSheetOpen(false);
                    onResetIntro();
                  }}
                  className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2.5 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#0F9D9A]" />
                  <span>{t.roleSelect.replayIntro}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
