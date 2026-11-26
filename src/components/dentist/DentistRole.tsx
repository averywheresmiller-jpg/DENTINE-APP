import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  Building2,
  Camera,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  FileUp,
  GitBranch,
  MapPin,
  PhoneCall,
  Plus,
  Search,
  Stethoscope,
  UserCheck,
} from 'lucide-react';
import {
  DentistTab,
  FollowUpStage,
  Lang,
  OralFlags,
  PatientRecord,
  RiskContext,
  RiskLevel,
} from '../../types';
import { copy } from '../../data/i18n';
import { ASSETS, REFERRAL_FACILITIES } from '../../data/dummyData';
import { DisclaimerBox, RiskScoreGauge } from '../shared/QrAndGauge';

interface DentistRoleProps {
  lang: Lang;
  tab: DentistTab;
  onTabChange: (t: DentistTab) => void;
  patients: PatientRecord[];
  onAddPatient: (p: PatientRecord) => void;
  onUpdatePatient: (p: PatientRecord) => void;
  onToast: (msg: string) => void;
}

const STAGES_ORDER: FollowUpStage[] = [
  'screened',
  'referred',
  'booked',
  'seen',
  'diagnosed',
];

export const DentistRole: React.FC<DentistRoleProps> = ({
  lang,
  tab,
  onTabChange,
  patients,
  onAddPatient,
  onUpdatePatient,
  onToast,
}) => {
  const t = copy[lang].dentist;
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // List filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [riskFilter, setRiskFilter] = useState<'all' | RiskLevel>('all');

  // Active patient for Result / Referral
  const [activePatientId, setActivePatientId] = useState<string>(
    patients[0]?.id ?? ''
  );
  const [showingResult, setShowingResult] = useState(false);

  // New Screening Form State
  const [name, setName] = useState('');
  const [age, setAge] = useState('32');
  const [sex, setSex] = useState<'F' | 'M'>('F');
  const [bpjsNumber, setBpjsNumber] = useState('');
  const [flags, setFlags] = useState<OralFlags>({
    xerostomia: true,
    recurrentUlcers: true,
    discoidLesions: false,
    rampantCaries: false,
    parotidSwelling: false,
  });
  const [context, setContext] = useState<RiskContext>({
    age: 32,
    sex: 'F',
    photosensitivity: false,
    jointPain: true,
    familyHistory: false,
  });
  const [photoPreview, setPhotoPreview] = useState<string | undefined>(undefined);

  const activePatient =
    patients.find((p) => p.id === activePatientId) ?? patients[0];

  const flagDefinitions: {
    key: keyof OralFlags;
    labelId: string;
    labelEn: string;
    descId: string;
    descEn: string;
    weight: number;
  }[] = [
    {
      key: 'xerostomia',
      labelId: 'Xerostomia / Mulut Kering Kronis',
      labelEn: 'Xerostomia / Chronic Dry Mouth',
      descId: 'Saliva berbusa/kental, tanda kaca mulut menempel (>3 bulan)',
      descEn: 'Scanty/frothy saliva, dental mirror sticks to buccal mucosa (>3 mo)',
      weight: 22,
    },
    {
      key: 'recurrentUlcers',
      labelId: 'Ulkus Rekuren / Sariawan Berulang',
      labelEn: 'Recurrent Oral Ulcers',
      descId: 'Sariawan palatum/mukosa berulang (>2 minggu atau >3x/tahun)',
      descEn: 'Palatal or mucosal ulcers lasting >2 weeks or >3x/year',
      weight: 20,
    },
    {
      key: 'discoidLesions',
      labelId: 'Lesi Diskoid / Likhenoid Oral',
      labelEn: 'Oral Discoid / Lichenoid Lesions',
      descId: 'Plak eritema sentral dengan striae putih radiasi (curiga SLE/OLP)',
      descEn: 'Erythematous plaque with radiating white striae (SLE/OLP suspect)',
      weight: 22,
    },
    {
      key: 'rampantCaries',
      labelId: 'Karies Servikal Rampan',
      labelEn: 'Rampant Cervical Caries',
      descId: 'Karies cepat di garis gusi meski kebersihan mulut cukup',
      descEn: 'Rapid gumline decay despite adequate oral hygiene',
      weight: 16,
    },
    {
      key: 'parotidSwelling',
      labelId: 'Pembengkakan Kelenjar Parotis',
      labelEn: 'Parotid Gland Swelling',
      descId: 'Pembesaran bilateral/unilateral kelenjar ludah depan telinga',
      descEn: 'Bilateral or unilateral swelling of pre-auricular salivary glands',
      weight: 18,
    },
  ];

  const calculateScreening = (f: OralFlags, ctx: RiskContext) => {
    let score = 0;
    flagDefinitions.forEach((def) => {
      if (f[def.key]) score += def.weight;
    });
    if (ctx.sex === 'F' && ctx.age >= 15 && ctx.age <= 50) score += 8;
    if (ctx.photosensitivity) score += 10;
    if (ctx.jointPain) score += 8;
    if (ctx.familyHistory) score += 8;
    const clamped = Math.min(98, score);

    const flagCount = Object.values(f).filter(Boolean).length;
    let level: RiskLevel = 'low';
    if (clamped >= 60 || flagCount >= 3) {
      level = 'high';
    } else if (clamped >= 30 || flagCount >= 2) {
      level = 'moderate';
    }
    return { score: clamped, level };
  };

  const handleCreateScreening = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAge = Math.max(1, Math.min(110, parseInt(age, 10) || 30));
    const ctx: RiskContext = { ...context, age: parsedAge, sex };
    const { score, level } = calculateScreening(flags, ctx);

    const newPatient: PatientRecord = {
      id: `OF-2026-0${Math.floor(170 + Math.random() * 800)}`,
      name: name.trim() || (lang === 'id' ? 'Pasien Baru' : 'New Patient'),
      age: parsedAge,
      sex,
      bpjsNumber: bpjsNumber.trim() || '0001-9210-4482',
      city: 'Jakarta Pusat',
      screenedDate: '2026-05-12',
      riskLevel: level,
      riskScore: score,
      flags: { ...flags },
      context: ctx,
      photoAttached: photoPreview,
      stage: 'screened',
      daysSinceUpdate: 0,
      overdue: false,
      selectedFacilityId: 'fac-1',
    };

    onAddPatient(newPatient);
    setActivePatientId(newPatient.id);
    setShowingResult(true);
    setName('');
    setBpjsNumber('');
    onToast(
      lang === 'id'
        ? 'Skrining tersimpan di perangkat (Siap rujuk)'
        : 'Screening saved locally (Ready for referral)'
    );
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const riskBadge = (level: RiskLevel) => {
    if (level === 'high') {
      return (
        <span className="inline-flex items-center gap-1 rounded-md bg-[#FFF0F0] border border-[#FF6B6B]/40 px-2 py-0.5 text-[11px] font-bold text-[#C93B3B] whitespace-nowrap">
          <AlertCircle className="h-3 w-3" />
          <span>{t.riskHigh}</span>
        </span>
      );
    }
    if (level === 'moderate') {
      return (
        <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 border border-amber-300 px-2 py-0.5 text-[11px] font-bold text-amber-800 whitespace-nowrap">
          <Clock className="h-3 w-3" />
          <span>{t.riskMod}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[11px] font-bold text-emerald-800 whitespace-nowrap">
        <CheckCircle2 className="h-3 w-3" />
        <span>{t.riskLow}</span>
      </span>
    );
  };

  const getTriggeredList = (p: PatientRecord) => {
    const list: string[] = [];
    flagDefinitions.forEach((d) => {
      if (p.flags[d.key]) list.push(lang === 'id' ? d.labelId : d.labelEn);
    });
    if (p.context.photosensitivity) {
      list.push(lang === 'id' ? 'Fotosensitivitas / Ruam Malar' : 'Photosensitivity / Malar Rash');
    }
    if (p.context.jointPain) {
      list.push(lang === 'id' ? 'Nyeri Sendi / Artralgia' : 'Joint Pain / Arthralgia');
    }
    if (p.context.familyHistory) {
      list.push(lang === 'id' ? 'Riwayat Autoimun Keluarga' : 'Family Autoimmune History');
    }
    return list;
  };

  const filteredPatients = patients.filter((p) => {
    const matchRisk = riskFilter === 'all' || p.riskLevel === riskFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.bpjsNumber.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q);
    return matchRisk && matchQuery;
  });

  const selectedFacility =
    REFERRAL_FACILITIES.find(
      (f) => f.id === (activePatient?.selectedFacilityId ?? 'fac-1')
    ) ?? REFERRAL_FACILITIES[0];

  return (
    <div className="p-4 pb-6">
      <AnimatePresence mode="wait">
        {/* TAB 1: PATIENT LIST */}
        {tab === 'patients' && (
          <motion.div
            key="patients"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="space-y-3.5"
          >
            <div className="flex items-center justify-between gap-2">
              <h1 className="font-display text-lg font-bold text-slate-900">
                {t.patientListTitle}
              </h1>
              <button
                type="button"
                onClick={() => {
                  setShowingResult(false);
                  onTabChange('screen');
                }}
                className="flex min-h-[40px] items-center gap-1 rounded-xl bg-[#0F9D9A] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0B7C7A] cursor-pointer whitespace-nowrap"
              >
                <Plus className="h-4 w-4" />
                <span>{t.newScreeningBtn}</span>
              </button>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#0F9D9A] focus:outline-none"
              />
            </div>

            {/* Filter Segmented Bar */}
            <div className="grid grid-cols-4 gap-1 rounded-xl bg-slate-200/70 p-1">
              {(
                [
                  { id: 'all', label: t.filterAll },
                  { id: 'high', label: t.filterHigh },
                  { id: 'moderate', label: t.filterMod },
                  { id: 'low', label: t.filterLow },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setRiskFilter(f.id)}
                  className={`min-h-[36px] rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                    riskFilter === f.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Patient Rows */}
            <div className="space-y-2.5">
              {filteredPatients.map((p) => {
                const flaggedCount = Object.values(p.flags).filter(Boolean).length;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setActivePatientId(p.id);
                      setShowingResult(true);
                      onTabChange('screen');
                    }}
                    className="flex w-full flex-col rounded-2xl border border-slate-200 bg-white p-3.5 text-left hover:border-[#0F9D9A] transition-colors cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h2 className="text-sm font-bold text-slate-900 truncate">
                          {p.name}
                        </h2>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          {p.age} th · {p.sex === 'F' ? t.female : t.male} · BPJS{' '}
                          <span className="font-mono-num">{p.bpjsNumber}</span>
                        </p>
                      </div>
                      {riskBadge(p.riskLevel)}
                    </div>

                    <div className="mt-2.5 flex items-center justify-between border-t border-slate-100 pt-2 text-[11px] text-slate-600">
                      <span>
                        {flaggedCount} red flag · {t.stages[p.stage]}
                      </span>
                      {p.overdue ? (
                        <span className="font-semibold text-[#C93B3B]">
                          {t.overdueTag} ({p.daysSinceUpdate}h)
                        </span>
                      ) : (
                        <span className="font-mono-num font-semibold text-[#0F9D9A]">
                          Skor {p.riskScore}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* TAB 2: NEW SCREENING OR RESULT */}
        {tab === 'screen' && !showingResult && (
          <motion.form
            key="screen-form"
            onSubmit={handleCreateScreening}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="space-y-4"
          >
            <div>
              <h1 className="font-display text-lg font-bold text-slate-900">
                {t.screeningTitle}
              </h1>
              <p className="mt-0.5 text-xs text-slate-600">{t.screeningSub}</p>
            </div>

            {/* Patient Info */}
            <div className="rounded-2xl border border-slate-200 bg-white p-3.5 space-y-3">
              <h2 className="text-xs font-bold text-slate-900">
                {t.patientInfoSection}
              </h2>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  {t.nameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="cth. Nurul Hidayah"
                  className="min-h-[42px] w-full rounded-xl border border-slate-200 px-3 text-xs text-slate-900 focus:border-[#0F9D9A] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    {t.ageLabel}
                  </label>
                  <input
                    type="number"
                    min={5}
                    max={100}
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="min-h-[42px] w-full rounded-xl border border-slate-200 px-3 text-xs text-slate-900 focus:border-[#0F9D9A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    {t.sexLabel}
                  </label>
                  <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
                    {(['F', 'M'] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSex(s)}
                        className={`min-h-[34px] rounded-lg text-[11px] font-semibold cursor-pointer ${
                          sex === s
                            ? 'bg-white text-slate-900 shadow-sm'
                            : 'text-slate-600'
                        }`}
                      >
                        {s === 'F' ? t.female : t.male}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  {t.bpjsLabel}
                </label>
                <input
                  type="text"
                  value={bpjsNumber}
                  onChange={(e) => setBpjsNumber(e.target.value)}
                  placeholder="0001-XXXX-XXXX"
                  className="font-mono-num min-h-[42px] w-full rounded-xl border border-slate-200 px-3 text-xs text-slate-900 focus:border-[#0F9D9A] focus:outline-none"
                />
              </div>
            </div>

            {/* 5-Minute Oral Red Flags */}
            <div className="rounded-2xl border border-slate-200 bg-white p-3.5 space-y-2.5">
              <h2 className="text-xs font-bold text-slate-900">
                {t.oralRedFlagsSection}
              </h2>
              {flagDefinitions.map((def) => {
                const checked = flags[def.key];
                return (
                  <button
                    key={def.key}
                    type="button"
                    onClick={() =>
                      setFlags((prev) => ({ ...prev, [def.key]: !prev[def.key] }))
                    }
                    className={`flex w-full items-start gap-2.5 rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                      checked
                        ? 'border-[#FF6B6B]/60 bg-[#FFF0F0]/60'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                        checked
                          ? 'border-[#FF6B6B] bg-[#FF6B6B] text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {checked && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                    </span>
                    <div>
                      <p className="text-xs font-bold text-slate-900">
                        {lang === 'id' ? def.labelId : def.labelEn}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-snug text-slate-500">
                        {lang === 'id' ? def.descId : def.descEn}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Risk Context */}
            <div className="rounded-2xl border border-slate-200 bg-white p-3.5 space-y-2">
              <h2 className="text-xs font-bold text-slate-900">
                {t.riskContextSection}
              </h2>
              {[
                {
                  key: 'photosensitivity' as const,
                  labelId: 'Fotosensitivitas / Ruam Malar Wajah',
                  labelEn: 'Photosensitivity / Facial Malar Rash',
                },
                {
                  key: 'jointPain' as const,
                  labelId: 'Nyeri Sendi / Kaku Pagi Hari',
                  labelEn: 'Joint Pain / Morning Stiffness',
                },
                {
                  key: 'familyHistory' as const,
                  labelId: 'Riwayat Autoimun pada Keluarga',
                  labelEn: 'Family History of Autoimmune Disease',
                },
              ].map((item) => {
                const val = context[item.key];
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() =>
                      setContext((prev) => ({
                        ...prev,
                        [item.key]: !prev[item.key],
                      }))
                    }
                    className={`flex min-h-[44px] w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs font-semibold cursor-pointer ${
                      val
                        ? 'border-[#0F9D9A] bg-[#E6F6F6]/60 text-[#0B7C7A]'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    <span>{lang === 'id' ? item.labelId : item.labelEn}</span>
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                        val
                          ? 'border-[#0F9D9A] bg-[#0F9D9A] text-white'
                          : 'border-slate-300'
                      }`}
                    >
                      {val && <Check className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Photo Capture Placeholder Upload */}
            <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
              <h2 className="text-xs font-bold text-slate-900">
                {t.photoSection}
              </h2>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <Camera className="h-4 w-4 text-[#0F9D9A]" />
                  <span>{t.uploadPhotoBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPhotoPreview(ASSETS.lesionDiagram);
                    onToast(
                      lang === 'id'
                        ? 'Peta klinis rongga mulut dilampirkan'
                        : 'Sample oral clinical map attached'
                    );
                  }}
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <FileUp className="h-4 w-4 text-[#0F9D9A]" />
                  <span>{t.useSampleDiagramBtn}</span>
                </button>
              </div>
              {photoPreview && (
                <div className="mt-3 overflow-hidden rounded-xl border border-slate-200">
                  <img
                    src={photoPreview}
                    alt="Oral clinical lesion documentation"
                    referrerPolicy="no-referrer"
                    className="h-32 w-full object-cover"
                  />
                </div>
              )}
            </div>

            <button
              type="submit"
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F9D9A] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0B7C7A] active:scale-[0.99] cursor-pointer"
            >
              <Stethoscope className="h-4 w-4" />
              <span>{t.calculateScoreBtn}</span>
            </button>
          </motion.form>
        )}

        {/* TAB 2B: CLINICIAN RESULT SCREEN */}
        {tab === 'screen' && showingResult && activePatient && (
          <motion.div
            key="screen-result"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-display text-base font-bold text-slate-900">
                  {t.resultTitle}
                </h1>
                <p className="text-xs text-slate-600">
                  {activePatient.name} · {activePatient.age} th ·{' '}
                  <span className="font-mono-num">{activePatient.id}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowingResult(false)}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                + Baru
              </button>
            </div>

            <RiskScoreGauge
              score={activePatient.riskScore}
              level={activePatient.riskLevel}
              label={t.scoreLabel}
              levelText={
                activePatient.riskLevel === 'high'
                  ? t.riskHigh
                  : activePatient.riskLevel === 'moderate'
                    ? t.riskMod
                    : t.riskLow
              }
            />

            {/* Triggered Red Flags Breakdown */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <h2 className="text-xs font-bold text-slate-900">
                {t.triggeredFlagsLabel}
              </h2>
              <ul className="mt-2.5 space-y-1.5">
                {getTriggeredList(activePatient).map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2 text-xs text-slate-700"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#FF6B6B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-3 border-t border-slate-100 pt-3">
                <p className="text-[11px] font-bold text-slate-500">
                  {t.suspectedFocusLabel}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#0B7C7A]">
                  {activePatient.flags.xerostomia && activePatient.flags.parotidSwelling
                    ? 'Sindrom Sjögren / SLE (Evaluasi Reumatologi + Sp.PM)'
                    : activePatient.flags.discoidLesions
                      ? 'SLE Oral / Oral Lichen Planus (Evaluasi Sp.PM + Reumatologi)'
                      : 'SLE / Sjögren / Artritis Reumatoid (Evaluasi Awal FKTP/FKRTL)'}
                </p>
              </div>
            </div>

            {/* Mandatory Decision-Support Disclaimer */}
            <DisclaimerBox lang={lang} />

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => onTabChange('referral')}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F9D9A] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0B7C7A] cursor-pointer"
              >
                <GitBranch className="h-4 w-4" />
                <span>{t.createReferralBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => onTabChange('patients')}
                className="flex min-h-[44px] w-full items-center justify-center rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                {t.backToPatients}
              </button>
            </div>
          </motion.div>
        )}

        {/* TAB 3: BPJS REFERRAL PATHWAY */}
        {tab === 'referral' && activePatient && (
          <motion.div
            key="referral"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="space-y-4"
          >
            <div>
              <h1 className="font-display text-lg font-bold text-slate-900">
                {t.referralTitle}
              </h1>
              <p className="text-xs text-slate-600">{t.referralPathwayLabel}</p>
            </div>

            {/* Active Patient Selector */}
            <select
              value={activePatient.id}
              onChange={(e) => setActivePatientId(e.target.value)}
              className="min-h-[42px] w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-900 focus:border-[#0F9D9A] focus:outline-none"
            >
              {patients.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.id}) · Skor {p.riskScore}
                </option>
              ))}
            </select>

            {/* Visual Flowchart / Stepper */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="space-y-2">
                {[
                  {
                    step: '1. FKTP · Poli Gigi Puskesmas / Klinik',
                    detail:
                      lang === 'id'
                        ? 'Dokter Gigi / Perawat Gigi menandai red flag OralFlag & foto mukosa.'
                        : 'Puskesmas Dentist / Dental Nurse flags oral signs & captures photo.',
                    active: true,
                  },
                  {
                    step: '2. FKTP Dokter Umum → FKRTL RSUD',
                    detail:
                      lang === 'id'
                        ? 'Penerbitan surat rujukan P-Care BPJS ke Poli Penyakit Dalam FKRTL.'
                        : 'GP issues BPJS P-Care tiered referral to FKRTL Internal Medicine.',
                    active: activePatient.stage !== 'screened',
                  },
                  {
                    step: '3. FKRTL Subspesialis · Reumatolog + Sp.PM',
                    detail:
                      lang === 'id'
                        ? 'Evaluasi definitif ANA, Anti-SSA/Ro, dan manajemen bersama penyakit mulut.'
                        : 'Definitive ANA / Anti-SSA workup by Rheumatologist & Oral Medicine.',
                    active:
                      activePatient.stage === 'seen' ||
                      activePatient.stage === 'diagnosed',
                  },
                ].map((node, idx) => (
                  <React.Fragment key={idx}>
                    <div
                      className={`rounded-xl border p-3 ${
                        node.active
                          ? 'border-[#0F9D9A] bg-[#E6F6F6]/60'
                          : 'border-slate-200 bg-slate-50'
                      }`}
                    >
                      <p className="text-xs font-bold text-slate-900">
                        {node.step}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-600">
                        {node.detail}
                      </p>
                    </div>
                    {idx < 2 && (
                      <div className="flex justify-center">
                        <ArrowDown className="h-4 w-4 text-[#0F9D9A]" />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Auto-Generated Referral Letter Preview */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <FileText className="h-4 w-4 text-[#0F9D9A]" />
                  <h2 className="text-xs font-bold text-slate-900">
                    {t.letterTitle}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onToast(
                      lang === 'id'
                        ? 'Pratinjau PDF (Dummy) — Ekspor PDF aktif pada versi produksi.'
                        : 'PDF Preview (Dummy) — Full PDF export available in production.'
                    )
                  }
                  className="rounded-lg bg-[#0F9D9A] px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-[#0B7C7A] cursor-pointer"
                >
                  {t.downloadPdfBtn}
                </button>
              </div>

              <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-[11px] leading-relaxed text-slate-700 space-y-1.5">
                <p className="font-bold text-slate-900">
                  SURAT RUJUKAN DINI ORALFLAG (BPJS FKTP → FKRTL)
                </p>
                <p>
                  Kepada Yth. Tim Poli Penyakit Dalam / Reumatologi & Sp.PM —{' '}
                  <span className="font-semibold text-slate-900">
                    {selectedFacility.name}
                  </span>
                </p>
                <p>
                  Pasien: <span className="font-semibold">{activePatient.name}</span> ({activePatient.age} th, {activePatient.sex}) · No. BPJS:{' '}
                  <span className="font-mono-num">{activePatient.bpjsNumber}</span>
                </p>
                <p>
                  Temuan OralFlag (Skor {activePatient.riskScore}/100):{' '}
                  {getTriggeredList(activePatient).join(', ') || 'Evaluasi rutin'}.
                </p>
                <p className="italic text-slate-500">
                  Catatan: {copy[lang].disclaimerShort}
                </p>
              </div>
            </div>

            {/* Nearest Facilities with Rheumatologist */}
            <div className="space-y-2.5">
              <h2 className="text-xs font-bold text-slate-900">
                {t.nearestFacilitiesTitle}
              </h2>
              {REFERRAL_FACILITIES.map((fac) => {
                const isSel = selectedFacility.id === fac.id;
                return (
                  <div
                    key={fac.id}
                    className={`rounded-2xl border p-3.5 ${
                      isSel
                        ? 'border-[#0F9D9A] bg-[#E6F6F6]/40'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-xs font-bold text-slate-900">
                          {fac.name}
                        </h3>
                        <p className="text-[11px] text-[#0F9D9A] font-medium">
                          {fac.bpjsTier}
                        </p>
                      </div>
                      <span className="font-mono-num text-[11px] font-semibold text-slate-700">
                        {fac.distanceKm} km
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-600">
                      {fac.specialties.join(' · ')}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between">
                      <span className="flex items-center gap-1 text-[11px] text-slate-500">
                        <Building2 className="h-3 w-3" />
                        <span>Est. {fac.waitDays} hari</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onUpdatePatient({
                            ...activePatient,
                            selectedFacilityId: fac.id,
                            stage:
                              activePatient.stage === 'screened'
                                ? 'referred'
                                : activePatient.stage,
                          });
                          onToast(
                            lang === 'id'
                              ? `Rujukan diarahkan ke ${fac.name}`
                              : `Referral updated to ${fac.name}`
                          );
                        }}
                        className={`rounded-lg px-3 py-1.5 text-[11px] font-semibold cursor-pointer ${
                          isSel
                            ? 'bg-[#0F9D9A] text-white'
                            : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {isSel ? t.selectedFacility : t.selectFacility}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* TAB 4: FOLLOW-UP TRACKER */}
        {tab === 'followup' && (
          <motion.div
            key="followup"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="space-y-4"
          >
            <div>
              <h1 className="font-display text-lg font-bold text-slate-900">
                {t.followupTitle}
              </h1>
              <p className="text-xs text-slate-600">{t.followupSub}</p>
            </div>

            <div className="space-y-3">
              {patients.map((p) => {
                const currentIdx = STAGES_ORDER.indexOf(p.stage);
                const canAdvance = currentIdx < STAGES_ORDER.length - 1;
                return (
                  <div
                    key={p.id}
                    className={`rounded-2xl border p-3.5 ${
                      p.overdue
                        ? 'border-[#FF6B6B]/60 bg-[#FFF0F0]/50'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2 className="text-xs font-bold text-slate-900">
                          {p.name}
                        </h2>
                        <p className="text-[11px] text-slate-500">
                          {p.city} · <span className="font-mono-num">{p.id}</span>
                        </p>
                      </div>
                      {p.overdue ? (
                        <span className="inline-flex items-center gap-1 rounded-md bg-[#FF6B6B] px-2 py-0.5 text-[10px] font-bold text-white">
                          <AlertCircle className="h-3 w-3" />
                          <span>
                            {t.overdueTag} · {p.daysSinceUpdate}h
                          </span>
                        </span>
                      ) : (
                        <span className="text-[11px] font-semibold text-[#0F9D9A]">
                          {t.stages[p.stage]}
                        </span>
                      )}
                    </div>

                    {/* 5-Stage Timeline */}
                    <div className="mt-3 grid grid-cols-5 gap-1">
                      {STAGES_ORDER.map((st, idx) => {
                        const done = idx <= currentIdx;
                        return (
                          <div key={st} className="flex flex-col items-center">
                            <div
                              className={`h-1.5 w-full rounded-full ${
                                done
                                  ? p.overdue && idx === currentIdx
                                    ? 'bg-[#FF6B6B]'
                                    : 'bg-[#0F9D9A]'
                                  : 'bg-slate-200'
                              }`}
                            />
                            <span className="mt-1 text-center text-[9px] leading-tight text-slate-600">
                              {t.stages[st]}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      {canAdvance && (
                        <button
                          type="button"
                          onClick={() => {
                            const nextStage = STAGES_ORDER[currentIdx + 1];
                            onUpdatePatient({
                              ...p,
                              stage: nextStage,
                              overdue: false,
                              daysSinceUpdate: 0,
                            });
                            onToast(
                              `${p.name}: ${t.stages[nextStage]}`
                            );
                          }}
                          className="flex min-h-[36px] flex-1 items-center justify-center gap-1 rounded-xl bg-[#0F9D9A] px-2.5 text-[11px] font-semibold text-white hover:bg-[#0B7C7A] cursor-pointer"
                        >
                          <UserCheck className="h-3.5 w-3.5" />
                          <span>{t.advanceStageBtn}</span>
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      )}
                      {p.overdue && (
                        <button
                          type="button"
                          onClick={() =>
                            onToast(
                              lang === 'id'
                                ? `Pengingat WhatsApp kader dijadwalkan untuk ${p.name}`
                                : `Cadre follow-up reminder queued for ${p.name}`
                            )
                          }
                          className="flex min-h-[36px] items-center justify-center gap-1 rounded-xl border border-[#FF6B6B] bg-white px-2.5 text-[11px] font-semibold text-[#C93B3B] hover:bg-[#FFF0F0] cursor-pointer"
                        >
                          <PhoneCall className="h-3.5 w-3.5" />
                          <span>{t.logReminderBtn}</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
