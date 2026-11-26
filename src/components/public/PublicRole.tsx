import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Bell,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Copy,
  Droplets,
  Gamepad2,
  HeartHandshake,
  MapPin,
  RotateCcw,
  Share2,
  Shield,
  Sparkles,
  Stethoscope,
  X,
} from 'lucide-react';
import { Lang, ParticipatingClinic, PublicTab, RiskLevel } from '../../types';
import { copy } from '../../data/i18n';
import {
  ASSETS,
  COMMUNITY_EVENTS,
  DIAGNOSED_CARE_REMINDERS,
  DRY_MOUTH_TIPS,
  LEARN_MODULES,
  PARTICIPATING_CLINICS,
  PATIENT_STORIES,
  PEER_SUPPORT_GROUPS,
  SYMPTOM_QUESTIONS,
} from '../../data/dummyData';
import { ClinicQrSvg, DisclaimerBox } from '../shared/QrAndGauge';

interface PublicRoleProps {
  lang: Lang;
  tab: PublicTab;
  onTabChange: (t: PublicTab) => void;
  lowBandwidth: boolean;
  onToast: (msg: string) => void;
}

export const PublicRole: React.FC<PublicRoleProps> = ({
  lang,
  tab,
  onTabChange,
  lowBandwidth,
  onToast,
}) => {
  const t = copy[lang].public;

  // Clinic finder state
  const [clinicModalOpen, setClinicModalOpen] = useState(false);
  const [selectedClinic, setSelectedClinic] = useState<ParticipatingClinic>(
    PARTICIPATING_CLINICS[0]
  );

  // Symptom self-check state
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [showCheckResult, setShowCheckResult] = useState(false);

  // Learn Hub state
  const [moduleProgress, setModuleProgress] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {};
    LEARN_MODULES.forEach((m) => {
      init[m.id] = m.initialProgress;
    });
    return init;
  });
  const [activeModuleId, setActiveModuleId] = useState<string | null>(null);
  const [gameOpen, setGameOpen] = useState(false);
  const [gameWave, setGameWave] = useState(1);
  const [toothShield, setToothShield] = useState(85);
  const [gameLog, setGameLog] = useState<string>('');

  // Community state
  const [communitySubTab, setCommunitySubTab] = useState<'events' | 'diagnosed'>('events');
  const [remindedIds, setRemindedIds] = useState<Record<string, boolean>>({});
  const [careChecked, setCareChecked] = useState<Record<string, boolean>>({
    'rem-1': true,
  });

  const handleAnswer = (val: boolean) => {
    const q = SYMPTOM_QUESTIONS[qIndex];
    const updated = { ...answers, [q.id]: val };
    setAnswers(updated);
    if (qIndex < SYMPTOM_QUESTIONS.length - 1) {
      setQIndex(qIndex + 1);
    } else {
      setShowCheckResult(true);
    }
  };

  const resetCheck = () => {
    setQIndex(0);
    setAnswers({});
    setShowCheckResult(false);
  };

  const computeCheckResult = () => {
    let score = 0;
    const flagged: typeof SYMPTOM_QUESTIONS = [];
    SYMPTOM_QUESTIONS.forEach((q) => {
      if (answers[q.id]) {
        score += q.weight;
        flagged.push(q);
      }
    });
    let level: RiskLevel = 'low';
    if (score >= 50 || (answers.dryMouth && answers.ulcers && flagged.length >= 3)) {
      level = 'high';
    } else if (score >= 22 || flagged.length >= 2) {
      level = 'moderate';
    }
    return { score: Math.min(100, score), level, flagged };
  };

  const activeModule = LEARN_MODULES.find((m) => m.id === activeModuleId);

  const handleGameAction = (action: 'saliva' | 'fluoride' | 'hydrate') => {
    const bonus = action === 'saliva' ? 12 : action === 'fluoride' ? 15 : 10;
    const nextShield = Math.min(100, Math.max(40, toothShield - 8 + bonus));
    setToothShield(nextShield);
    if (gameWave < 3) {
      setGameWave(gameWave + 1);
      setGameLog(
        lang === 'id'
          ? `Gelombang ${gameWave} berhasil ditahan! Enamel terjaga (${nextShield}%).`
          : `Wave ${gameWave} defended! Enamel shield at ${nextShield}%.`
      );
    } else {
      setGameLog(
        lang === 'id'
          ? `Misi Selesai! Nanobot berhasil melindungi gigi dari kekeringan mulut.`
          : `Mission Complete! Nanobot protected enamel against dry-mouth plaque.`
      );
    }
  };

  return (
    <div className="p-4 pb-6">
      <AnimatePresence mode="wait">
        {/* TAB 1: HOME */}
        {tab === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="space-y-4"
          >
            {/* Hero Banner */}
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
              {!lowBandwidth ? (
                <div className="relative h-44 w-full bg-slate-100">
                  <img
                    src={ASSETS.heroClinic}
                    alt="Konsultasi dokter gigi di klinik OralFlag"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <p className="text-[11px] font-semibold text-teal-200">
                      OralFlag · SLE & Sjögren Early Signal
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between bg-[#0F9D9A] px-4 py-3 text-white">
                  <span className="text-xs font-semibold">
                    OralFlag · Mode Hemat Data
                  </span>
                  <Stethoscope className="h-4 w-4 text-teal-100" />
                </div>
              )}

              <div className="p-4">
                <h1 className="font-display text-lg font-bold leading-snug text-slate-900">
                  {t.heroHeadline}
                </h1>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {t.heroSub}
                </p>

                <div className="mt-4 space-y-2">
                  <button
                    type="button"
                    onClick={() => {
                      resetCheck();
                      onTabChange('check');
                    }}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F9D9A] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0B7C7A] active:scale-[0.99] transition-all cursor-pointer"
                  >
                    <ClipboardCheck className="h-4 w-4" />
                    <span>{t.btnCheck}</span>
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onTabChange('learn')}
                      className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
                    >
                      <BookOpen className="h-4 w-4 text-[#0F9D9A]" />
                      <span>{t.btnLearn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setClinicModalOpen(true)}
                      className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
                    >
                      <MapPin className="h-4 w-4 text-[#FF6B6B]" />
                      <span>{t.btnClinic}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Focus Conditions Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <h2 className="font-display text-sm font-bold text-slate-900">
                {t.focusTitle}
              </h2>
              <p className="mt-1.5 text-xs font-semibold text-[#0B7C7A]">
                {t.focusPrimary}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {t.focusSecondary}
              </p>
            </div>

            {/* Diagnosed Patients Shortcut */}
            <button
              type="button"
              onClick={() => {
                setCommunitySubTab('diagnosed');
                onTabChange('community');
              }}
              className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[#0F9D9A]/30 bg-[#E6F6F6]/70 p-4 text-left hover:bg-[#E6F6F6] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0F9D9A]">
                  <HeartHandshake className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">
                    {t.diagnosedBannerTitle}
                  </p>
                  <p className="text-xs font-semibold text-[#0B7C7A]">
                    {t.diagnosedBannerCta}
                  </p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-[#0F9D9A]" />
            </button>

            <DisclaimerBox lang={lang} compact />
          </motion.div>
        )}

        {/* TAB 2: SYMPTOM SELF-CHECK */}
        {tab === 'check' && (
          <motion.div
            key="check"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="space-y-4"
          >
            {!showCheckResult ? (
              <div className="rounded-3xl border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-semibold text-[#0F9D9A]">
                    {t.checkTitle}
                  </span>
                  <span className="font-mono-num tabular-nums">
                    {t.checkProgress} {qIndex + 1} / {SYMPTOM_QUESTIONS.length}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[#0F9D9A] transition-all duration-200"
                    style={{
                      width: `${((qIndex + 1) / SYMPTOM_QUESTIONS.length) * 100}%`,
                    }}
                  />
                </div>

                <div className="mt-5 min-h-[140px]">
                  <h2 className="font-display text-base font-bold leading-snug text-slate-900">
                    {lang === 'id'
                      ? SYMPTOM_QUESTIONS[qIndex].labelId
                      : SYMPTOM_QUESTIONS[qIndex].labelEn}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {lang === 'id'
                      ? SYMPTOM_QUESTIONS[qIndex].hintId
                      : SYMPTOM_QUESTIONS[qIndex].hintEn}
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleAnswer(true)}
                    className="flex min-h-[52px] items-center justify-center rounded-xl border border-[#0F9D9A] bg-[#E6F6F6] text-sm font-bold text-[#0B7C7A] hover:bg-[#0F9D9A] hover:text-white active:scale-[0.98] transition-all cursor-pointer"
                  >
                    {t.yes}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAnswer(false)}
                    className="flex min-h-[52px] items-center justify-center rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-700 hover:bg-slate-50 active:scale-[0.98] transition-all cursor-pointer"
                  >
                    {t.no}
                  </button>
                </div>

                {qIndex > 0 && (
                  <button
                    type="button"
                    onClick={() => setQIndex(qIndex - 1)}
                    className="mt-3 flex min-h-[40px] items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>{t.back}</span>
                  </button>
                )}
              </div>
            ) : (
              (() => {
                const { level, flagged } = computeCheckResult();
                const levelStyles =
                  level === 'high'
                    ? {
                        bg: 'bg-[#FFF0F0] border-[#FF6B6B]/40',
                        text: 'text-[#C93B3B]',
                        title: t.resultHigh,
                        summary: t.resultSummaryHigh,
                      }
                    : level === 'moderate'
                      ? {
                          bg: 'bg-amber-50 border-amber-300',
                          text: 'text-amber-800',
                          title: t.resultModerate,
                          summary: t.resultSummaryModerate,
                        }
                      : {
                          bg: 'bg-emerald-50 border-emerald-200',
                          text: 'text-emerald-800',
                          title: t.resultLow,
                          summary: t.resultSummaryLow,
                        };

                return (
                  <div className="space-y-4">
                    <div className={`rounded-3xl border p-4 ${levelStyles.bg}`}>
                      <p className={`font-display text-lg font-bold ${levelStyles.text}`}>
                        {levelStyles.title}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                        {levelStyles.summary}
                      </p>
                    </div>

                    {/* Flagged symptoms */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-4">
                      <h3 className="text-xs font-bold text-slate-900">
                        {t.triggeredTitle} ({flagged.length})
                      </h3>
                      {flagged.length === 0 ? (
                        <p className="mt-2 text-xs text-slate-500">
                          {t.noFlagsTriggered}
                        </p>
                      ) : (
                        <ul className="mt-2.5 space-y-2">
                          {flagged.map((f) => (
                            <li
                              key={f.id}
                              className="flex items-start gap-2 text-xs text-slate-700"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F9D9A]" />
                              <span>
                                {lang === 'id' ? f.labelId : f.labelEn}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Mandatory Decision-Support Disclaimer */}
                    <DisclaimerBox lang={lang} />

                    {/* CTA + QR Code to Nearest Participating Clinic */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-4">
                      <button
                        type="button"
                        onClick={() => setClinicModalOpen(true)}
                        className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F9D9A] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0B7C7A] transition-colors cursor-pointer"
                      >
                        <Stethoscope className="h-4 w-4" />
                        <span>{t.visitDentistCta}</span>
                      </button>

                      <div className="mt-4 flex items-center gap-3.5 border-t border-slate-100 pt-4">
                        <ClinicQrSvg code={selectedClinic.qrCodeRef} />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-slate-900">
                            {t.qrTitle}
                          </p>
                          <p className="mt-0.5 text-[11px] font-semibold text-[#0F9D9A]">
                            {selectedClinic.name}
                          </p>
                          <p className="mt-0.5 text-[11px] leading-snug text-slate-500">
                            {t.qrSub}
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard?.writeText(selectedClinic.qrCodeRef);
                              onToast(
                                lang === 'id'
                                  ? `Kode ${selectedClinic.qrCodeRef} disalin`
                                  : `Reference ${selectedClinic.qrCodeRef} copied`
                              );
                            }}
                            className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-slate-700 underline decoration-slate-300 hover:text-[#0F9D9A] cursor-pointer"
                          >
                            <Copy className="h-3 w-3" />
                            <span className="font-mono-num">{selectedClinic.qrCodeRef}</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={resetCheck}
                      className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>{t.resetCheck}</span>
                    </button>
                  </div>
                );
              })()
            )}
          </motion.div>
        )}

        {/* TAB 3: LEARN HUB */}
        {tab === 'learn' && (
          <motion.div
            key="learn"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="space-y-4"
          >
            <div>
              <h1 className="font-display text-lg font-bold text-slate-900">
                {t.learnTitle}
              </h1>
              <p className="mt-0.5 text-xs text-slate-600">{t.learnSub}</p>
            </div>

            <div className="space-y-3">
              {LEARN_MODULES.map((mod) => {
                const prog = moduleProgress[mod.id] ?? 0;
                return (
                  <div
                    key={mod.id}
                    className="rounded-2xl border border-slate-200 bg-white p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2 className="font-display text-sm font-bold text-slate-900">
                          {lang === 'id' ? mod.titleId : mod.titleEn}
                        </h2>
                        <p className="mt-0.5 text-xs text-slate-600">
                          {lang === 'id' ? mod.subtitleId : mod.subtitleEn}
                        </p>
                      </div>
                      <span className="font-mono-num shrink-0 text-[11px] font-semibold text-slate-500 tabular-nums">
                        {mod.durationMin} min
                      </span>
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-[#0F9D9A] transition-all duration-300"
                          style={{ width: `${prog}%` }}
                        />
                      </div>
                      <span className="font-mono-num text-[11px] font-semibold text-slate-600 tabular-nums">
                        {prog}%
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveModuleId(mod.id)}
                      className="mt-3 flex min-h-[40px] w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-800 hover:bg-[#E6F6F6] hover:border-[#0F9D9A]/40 transition-colors cursor-pointer"
                    >
                      <span>{t.openModule}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#0F9D9A]" />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Mini Game: Lindungi Gigimu */}
            <div className="overflow-hidden rounded-3xl border border-[#0F9D9A]/30 bg-white">
              {!lowBandwidth && (
                <div className="relative h-36 w-full bg-[#E6F6F6]">
                  <img
                    src={ASSETS.nanobotGame}
                    alt="Mini Game Lindungi Gigimu nanobot illustration"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
              <div className="p-4">
                <div className="flex items-center justify-between text-[11px] font-semibold text-[#0B7C7A]">
                  <span className="flex items-center gap-1">
                    <Gamepad2 className="h-3.5 w-3.5" />
                    <span>{t.gameBadge}</span>
                  </span>
                  <span>Tower Defense Teaser</span>
                </div>
                <h2 className="mt-1 font-display text-base font-bold text-slate-900">
                  {t.gameTitle}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {t.gameSub}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setGameWave(1);
                    setToothShield(85);
                    setGameLog('');
                    setGameOpen(true);
                  }}
                  className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F9D9A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0B7C7A] cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>{t.gamePlayBtn}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 4: COMMUNITY & DIAGNOSED PATIENTS */}
        {tab === 'community' && (
          <motion.div
            key="community"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="space-y-4"
          >
            <h1 className="font-display text-lg font-bold text-slate-900">
              {t.communityTitle}
            </h1>

            {/* Segmented Sub-Tab */}
            <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-200/70 p-1">
              <button
                type="button"
                onClick={() => setCommunitySubTab('events')}
                className={`min-h-[40px] rounded-lg px-2 text-xs font-semibold transition-colors cursor-pointer ${
                  communitySubTab === 'events'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600'
                }`}
              >
                {t.tabEvents}
              </button>
              <button
                type="button"
                onClick={() => setCommunitySubTab('diagnosed')}
                className={`min-h-[40px] rounded-lg px-2 text-xs font-semibold transition-colors cursor-pointer ${
                  communitySubTab === 'diagnosed'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600'
                }`}
              >
                {t.tabDiagnosed}
              </button>
            </div>

            {communitySubTab === 'events' ? (
              <div className="space-y-4">
                <div>
                  <h2 className="mb-2.5 text-xs font-bold text-slate-700">
                    {t.upcomingEvents}
                  </h2>
                  <div className="space-y-2.5">
                    {COMMUNITY_EVENTS.map((ev) => {
                      const saved = !!remindedIds[ev.id];
                      return (
                        <div
                          key={ev.id}
                          className="rounded-2xl border border-slate-200 bg-white p-3.5"
                        >
                          <div className="flex items-center gap-2 text-[11px] font-semibold text-[#0F9D9A]">
                            <Calendar className="h-3.5 w-3.5" />
                            <span>{lang === 'id' ? ev.dateId : ev.dateEn}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-slate-500">
                              {lang === 'id' ? ev.categoryId : ev.categoryEn}
                            </span>
                          </div>
                          <h3 className="mt-1 font-display text-sm font-bold text-slate-900">
                            {lang === 'id' ? ev.titleId : ev.titleEn}
                          </h3>
                          <p className="mt-1 text-xs text-slate-600">
                            {ev.location}
                          </p>
                          <div className="mt-3 flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setRemindedIds((prev) => ({
                                  ...prev,
                                  [ev.id]: !prev[ev.id],
                                }));
                                onToast(
                                  saved
                                    ? lang === 'id'
                                      ? 'Pengingat dihapus'
                                      : 'Reminder removed'
                                    : lang === 'id'
                                      ? 'Pengingat acara disimpan'
                                      : 'Event reminder saved'
                                );
                              }}
                              className={`flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                                saved
                                  ? 'border-[#0F9D9A] bg-[#E6F6F6] text-[#0B7C7A]'
                                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                              }`}
                            >
                              <Bell className="h-3.5 w-3.5" />
                              <span>{saved ? t.reminded : t.remindMe}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                onToast(
                                  lang === 'id'
                                    ? 'Tautan kampanye disalin untuk dibagikan'
                                    : 'Campaign share link copied'
                                )
                              }
                              className="flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                            >
                              <Share2 className="h-3.5 w-3.5" />
                              <span>{t.share}</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Patient Stories */}
                <div>
                  <h2 className="mb-2.5 text-xs font-bold text-slate-700">
                    {t.patientStories}
                  </h2>
                  <div className="space-y-3">
                    {PATIENT_STORIES.map((st) => (
                      <div
                        key={st.id}
                        className="rounded-2xl border border-slate-200 bg-white p-4"
                      >
                        <div className="flex items-center gap-3">
                          {!lowBandwidth ? (
                            <img
                              src={st.avatar}
                              alt={st.name}
                              referrerPolicy="no-referrer"
                              className="h-11 w-11 rounded-full object-cover border border-slate-200"
                            />
                          ) : (
                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E6F6F6] text-xs font-bold text-[#0F9D9A]">
                              {st.name.slice(0, 2)}
                            </div>
                          )}
                          <div>
                            <h3 className="text-xs font-bold text-slate-900">
                              {st.name} · {st.city}
                            </h3>
                            <p className="text-[11px] font-semibold text-[#0F9D9A]">
                              {lang === 'id' ? st.conditionId : st.conditionEn}
                            </p>
                          </div>
                        </div>
                        <p className="mt-3 text-xs leading-relaxed text-slate-600">
                          “{lang === 'id' ? st.quoteId : st.quoteEn}”
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* Diagnosed Patients Care View */
              <div className="space-y-4">
                {/* Daily Oral Care Reminders */}
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <h2 className="font-display text-sm font-bold text-slate-900">
                    {t.diagnosedCareTitle}
                  </h2>
                  <div className="mt-3 space-y-2">
                    {DIAGNOSED_CARE_REMINDERS.map((r) => {
                      const done = !!careChecked[r.id];
                      return (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() =>
                            setCareChecked((prev) => ({
                              ...prev,
                              [r.id]: !prev[r.id],
                            }))
                          }
                          className={`flex w-full items-start gap-2.5 rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                            done
                              ? 'border-[#0F9D9A]/40 bg-[#E6F6F6]/60'
                              : 'border-slate-200 bg-white'
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                              done
                                ? 'border-[#0F9D9A] bg-[#0F9D9A] text-white'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {done && <Check className="h-3 w-3 stroke-[2.5]" />}
                          </span>
                          <div className="min-w-0 flex-1">
                            <span className="font-mono-num text-[11px] font-semibold text-[#0F9D9A]">
                              {r.time}
                            </span>
                            <p className="text-xs leading-snug text-slate-800">
                              {lang === 'id' ? r.labelId : r.labelEn}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Dry-Mouth Tips */}
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="flex items-center gap-2">
                    <Droplets className="h-4 w-4 text-[#0F9D9A]" />
                    <h2 className="font-display text-sm font-bold text-slate-900">
                      {t.dryMouthTipsTitle}
                    </h2>
                  </div>
                  <div className="mt-3 space-y-3 divide-y divide-slate-100">
                    {DRY_MOUTH_TIPS.map((tip, i) => (
                      <div key={i} className={i > 0 ? 'pt-3' : ''}>
                        <h3 className="text-xs font-bold text-slate-800">
                          {lang === 'id' ? tip.titleId : tip.titleEn}
                        </h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                          {lang === 'id' ? tip.bodyId : tip.bodyEn}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Peer Support Groups */}
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <h2 className="font-display text-sm font-bold text-slate-900">
                    {t.peerSupportTitle}
                  </h2>
                  <div className="mt-3 space-y-2.5">
                    {PEER_SUPPORT_GROUPS.map((g) => (
                      <div
                        key={g.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 p-3"
                      >
                        <div className="min-w-0">
                          <h3 className="text-xs font-bold text-slate-900 truncate">
                            {g.name}
                          </h3>
                          <p className="text-[11px] text-slate-500">
                            {lang === 'id' ? g.scheduleId : g.scheduleEn} ·{' '}
                            {g.members}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            onToast(
                              lang === 'id'
                                ? `Undangan grup ${g.name} dibuka (Dummy)`
                                : `Invite to ${g.name} opened (Dummy)`
                            )
                          }
                          className="shrink-0 rounded-lg bg-[#E6F6F6] px-2.5 py-2 text-[11px] font-semibold text-[#0B7C7A] hover:bg-[#0F9D9A] hover:text-white transition-colors cursor-pointer"
                        >
                          {t.joinGroup}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clinic Finder Bottom Sheet */}
      {clinicModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/45 p-0 md:items-center md:p-4">
          <div className="w-full max-w-[412px] rounded-t-3xl bg-white p-4 pb-6 shadow-2xl md:rounded-3xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-slate-900">
                {t.clinicModalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setClinicModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-600">{t.clinicModalSub}</p>

            <div className="mt-3 space-y-2.5 max-h-[340px] overflow-y-auto">
              {PARTICIPATING_CLINICS.map((cl) => {
                const isSelected = selectedClinic.id === cl.id;
                return (
                  <div
                    key={cl.id}
                    className={`rounded-2xl border p-3 ${
                      isSelected
                        ? 'border-[#0F9D9A] bg-[#E6F6F6]/40'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-xs font-bold text-slate-900">
                          {cl.name}
                        </h4>
                        <p className="text-[11px] text-[#0F9D9A] font-medium">
                          {cl.type}
                        </p>
                      </div>
                      <span className="font-mono-num text-[11px] font-semibold text-slate-700">
                        {cl.distanceKm} km
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-500">
                      {cl.address} · {cl.hours}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedClinic(cl);
                        setClinicModalOpen(false);
                        onToast(
                          lang === 'id'
                            ? `${cl.name} dipilih (${cl.qrCodeRef})`
                            : `Selected ${cl.name} (${cl.qrCodeRef})`
                        );
                      }}
                      className="mt-2.5 flex min-h-[38px] w-full items-center justify-center rounded-xl bg-[#0F9D9A] px-3 text-xs font-semibold text-white hover:bg-[#0B7C7A] cursor-pointer"
                    >
                      {t.bookVisit}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Learn Module Reader Modal */}
      {activeModule && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/45 md:items-center md:p-4">
          <div className="w-full max-w-[412px] rounded-t-3xl bg-white p-4 pb-6 shadow-2xl md:rounded-3xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-slate-900">
                {lang === 'id' ? activeModule.titleId : activeModule.titleEn}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModuleId(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 space-y-3 max-h-[380px] overflow-y-auto">
              {activeModule.cards.map((c, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5"
                >
                  <h4 className="text-xs font-bold text-slate-900">
                    {lang === 'id' ? c.headingId : c.headingEn}
                  </h4>
                  {c.mythId ? (
                    <div className="mt-2 space-y-2 text-xs">
                      <p className="rounded-lg bg-[#FFF0F0] p-2 text-[#C93B3B]">
                        {lang === 'id' ? c.mythId : c.mythEn}
                      </p>
                      <p className="rounded-lg bg-emerald-50 p-2 text-emerald-800">
                        {lang === 'id' ? c.factId : c.factEn}
                      </p>
                    </div>
                  ) : (
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {lang === 'id' ? c.bodyId : c.bodyEn}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setModuleProgress((prev) => ({ ...prev, [activeModule.id]: 100 }));
                setActiveModuleId(null);
                onToast(
                  lang === 'id'
                    ? 'Modul ditandai selesai (100%)'
                    : 'Module marked complete (100%)'
                );
              }}
              className="mt-4 flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#0F9D9A] text-xs font-semibold text-white hover:bg-[#0B7C7A] cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{t.markDone}</span>
            </button>
          </div>
        </div>
      )}

      {/* Mini Game Interactive Teaser Modal */}
      {gameOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/45 md:items-center md:p-4">
          <div className="w-full max-w-[412px] rounded-t-3xl bg-white p-4 pb-6 shadow-2xl md:rounded-3xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold text-[#0F9D9A]">
                  {t.gameBadge}
                </p>
                <h3 className="font-display text-sm font-bold text-slate-900">
                  {t.gameTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setGameOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200 bg-[#E6F6F6]">
              <img
                src={ASSETS.nanobotGame}
                alt="Nanobot Tooth Defense"
                referrerPolicy="no-referrer"
                className="h-36 w-full object-cover"
              />
              <div className="flex items-center justify-between bg-white px-3 py-2 text-xs">
                <span className="font-semibold text-slate-700">
                  {lang === 'id' ? `Gelombang ${gameWave}/3` : `Wave ${gameWave}/3`}
                </span>
                <span className="font-mono-num font-bold text-[#0F9D9A] tabular-nums">
                  Enamel: {toothShield}%
                </span>
              </div>
            </div>

            {gameLog && (
              <p className="mt-2.5 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800">
                {gameLog}
              </p>
            )}

            <div className="mt-3 grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleGameAction('saliva')}
                className="flex min-h-[48px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-2 text-[11px] font-semibold text-slate-800 hover:border-[#0F9D9A] hover:bg-[#E6F6F6] cursor-pointer"
              >
                <Droplets className="mb-1 h-4 w-4 text-[#0F9D9A]" />
                <span>{lang === 'id' ? 'Perisai Saliva' : 'Saliva Shield'}</span>
              </button>
              <button
                type="button"
                onClick={() => handleGameAction('fluoride')}
                className="flex min-h-[48px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-2 text-[11px] font-semibold text-slate-800 hover:border-[#0F9D9A] hover:bg-[#E6F6F6] cursor-pointer"
              >
                <Shield className="mb-1 h-4 w-4 text-[#0F9D9A]" />
                <span>{lang === 'id' ? 'Nanobot Fluor' : 'Fluoride Bot'}</span>
              </button>
              <button
                type="button"
                onClick={() => handleGameAction('hydrate')}
                className="flex min-h-[48px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-2 text-[11px] font-semibold text-slate-800 hover:border-[#0F9D9A] hover:bg-[#E6F6F6] cursor-pointer"
              >
                <Sparkles className="mb-1 h-4 w-4 text-[#0F9D9A]" />
                <span>{lang === 'id' ? 'Hidrasi Aktif' : 'Hydration'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
