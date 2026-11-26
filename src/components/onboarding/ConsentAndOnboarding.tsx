import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronRight,
  GitBranch,
  Lock,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
} from 'lucide-react';
import { Lang, Role } from '../../types';
import { copy } from '../../data/i18n';

interface PrivacyConsentProps {
  lang: Lang;
  onAccept: () => void;
}

export const PrivacyConsentScreen: React.FC<PrivacyConsentProps> = ({
  lang,
  onAccept,
}) => {
  const t = copy[lang].consent;
  const [consentCore, setConsentCore] = useState(true);
  const [consentAnalytics, setConsentAnalytics] = useState(true);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="flex min-h-full flex-col justify-between p-5"
    >
      <div>
        <div className="mb-4 flex items-center gap-2 text-xs font-semibold text-[#0B7C7A]">
          <ShieldCheck className="h-4 w-4 text-[#0F9D9A]" />
          <span>{t.badge}</span>
        </div>

        <h1 className="font-display text-2xl font-bold leading-snug text-slate-900">
          {t.title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {t.subtitle}
        </p>

        <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
            <Lock className="h-4 w-4 text-[#0F9D9A]" />
            <span>{t.pdpTitle}</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            {t.pdpBody}
          </p>
        </div>

        <div className="mt-4 space-y-3">
          <button
            type="button"
            onClick={() => setConsentCore(!consentCore)}
            className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition-colors cursor-pointer ${
              consentCore
                ? 'border-[#0F9D9A] bg-[#E6F6F6]/60'
                : 'border-slate-200 bg-white'
            }`}
          >
            <span
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                consentCore
                  ? 'border-[#0F9D9A] bg-[#0F9D9A] text-white'
                  : 'border-slate-300 bg-white'
              }`}
            >
              {consentCore && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
            </span>
            <span className="text-xs leading-relaxed text-slate-800">
              {t.check1}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setConsentAnalytics(!consentAnalytics)}
            className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition-colors cursor-pointer ${
              consentAnalytics
                ? 'border-[#0F9D9A]/60 bg-white'
                : 'border-slate-200 bg-white'
            }`}
          >
            <span
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                consentAnalytics
                  ? 'border-[#0F9D9A] bg-[#0F9D9A] text-white'
                  : 'border-slate-300 bg-white'
              }`}
            >
              {consentAnalytics && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
            </span>
            <span className="text-xs leading-relaxed text-slate-600">
              {t.check2}
            </span>
          </button>
        </div>
      </div>

      <div className="pt-6">
        <button
          type="button"
          disabled={!consentCore}
          onClick={onAccept}
          className={`flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
            consentCore
              ? 'bg-[#0F9D9A] text-white hover:bg-[#0B7C7A] active:scale-[0.99] cursor-pointer'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          <span>{t.agreeBtn}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
        <p className="mt-2.5 text-center text-[11px] text-slate-500">
          {t.skipNote}
        </p>
      </div>
    </motion.div>
  );
};

interface OnboardingSlidesProps {
  lang: Lang;
  onFinish: () => void;
}

export const OnboardingSlides: React.FC<OnboardingSlidesProps> = ({
  lang,
  onFinish,
}) => {
  const t = copy[lang].onboarding;
  const [slideIdx, setSlideIdx] = useState(0);
  const slide = t.slides[slideIdx];

  const loopSteps =
    lang === 'id'
      ? ['Sadar', 'Deteksi', 'Rujukan', 'Pantau', 'Kebijakan']
      : ['Awareness', 'Detection', 'Referral', 'Follow-up', 'Policy'];

  const slideIcons = [Sparkles, GitBranch, BarChart3];
  const ActiveIcon = slideIcons[slideIdx];

  return (
    <div className="flex min-h-full flex-col justify-between p-5">
      <div>
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#0F9D9A]">
            {t.loopLabel}
          </span>
          <button
            type="button"
            onClick={onFinish}
            className="min-h-[36px] px-2 text-xs font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
          >
            {t.skip}
          </button>
        </div>

        {/* Continuous Loop Indicator */}
        <div className="mt-4 flex items-center justify-between gap-1 rounded-2xl border border-slate-200 bg-white px-2.5 py-2.5">
          {loopSteps.map((st, idx) => {
            const active =
              (slideIdx === 0 && idx <= 1) ||
              (slideIdx === 1 && idx >= 1 && idx <= 2) ||
              (slideIdx === 2 && idx >= 3);
            return (
              <React.Fragment key={st}>
                <span
                  className={`text-[10px] font-semibold whitespace-nowrap ${
                    active ? 'text-[#0F9D9A]' : 'text-slate-400'
                  }`}
                >
                  {st}
                </span>
                {idx < loopSteps.length - 1 && (
                  <ChevronRight className="h-3 w-3 shrink-0 text-slate-300" />
                )}
              </React.Fragment>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={slideIdx}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.18 }}
            className="mt-6 rounded-3xl border border-slate-200 bg-white p-5"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6F6F6] text-[#0F9D9A]">
              <ActiveIcon className="h-6 w-6" />
            </div>

            <p className="mt-4 text-xs font-semibold text-[#0F9D9A]">
              {slide.step}
            </p>
            <h2 className="mt-1 font-display text-xl font-bold leading-snug text-slate-900">
              {slide.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {slide.body}
            </p>

            <div className="mt-5 border-t border-slate-100 pt-3 text-xs font-semibold text-slate-800">
              {slide.highlight}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="pt-6">
        {/* Progress Dots */}
        <div className="mb-4 flex items-center justify-center gap-2">
          {t.slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setSlideIdx(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                i === slideIdx ? 'w-7 bg-[#0F9D9A]' : 'w-2 bg-slate-300'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            if (slideIdx < t.slides.length - 1) {
              setSlideIdx(slideIdx + 1);
            } else {
              onFinish();
            }
          }}
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F9D9A] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0B7C7A] active:scale-[0.99] transition-all cursor-pointer"
        >
          <span>
            {slideIdx < t.slides.length - 1 ? t.next : t.start}
          </span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

interface RoleLandingProps {
  lang: Lang;
  onSelectRole: (role: Role) => void;
  onReplayIntro: () => void;
}

export const RoleLandingScreen: React.FC<RoleLandingProps> = ({
  lang,
  onSelectRole,
  onReplayIntro,
}) => {
  const t = copy[lang].roleSelect;
  const full = copy[lang];

  const iconMap: Record<Role, React.ElementType> = {
    public: Users,
    dentist: Stethoscope,
    policy: BarChart3,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="flex min-h-full flex-col justify-between p-4 pb-6"
    >
      <div>
        <div className="rounded-2xl bg-[#0F9D9A] p-4 text-white">
          <p className="text-xs font-medium text-teal-100">
            {full.appTagline}
          </p>
          <h1 className="mt-1 font-display text-xl font-bold leading-snug">
            {t.title}
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-teal-50">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-4 space-y-3">
          {t.roles.map((r) => {
            const Icon = iconMap[r.id];
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => onSelectRole(r.id)}
                className="group flex w-full flex-col rounded-2xl border border-slate-200 bg-white p-4 text-left transition-all hover:border-[#0F9D9A] hover:bg-[#E6F6F6]/30 active:scale-[0.99] cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E6F6F6] text-[#0F9D9A] group-hover:bg-[#0F9D9A] group-hover:text-white transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-display text-sm font-bold text-slate-900">
                      {r.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {r.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs font-semibold text-[#0F9D9A]">
                  <span>{r.cta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 space-y-2.5">
        <p className="text-center text-[11px] leading-relaxed text-slate-500">
          {full.disclaimerShort}
        </p>
        <button
          type="button"
          onClick={onReplayIntro}
          className="flex min-h-[44px] w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
        >
          {t.replayIntro}
        </button>
      </div>
    </motion.div>
  );
};
