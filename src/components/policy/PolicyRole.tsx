import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AlertTriangle,
  Clock,
  Filter,
  GitBranch,
  Lightbulb,
  MapPin,
  TrendingUp,
  Users,
} from 'lucide-react';
import { Lang, PolicyTab } from '../../types';
import { copy } from '../../data/i18n';
import {
  CAMPAIGN_REACH_DATA,
  KNOWLEDGE_PRE_POST,
  MONTHLY_TREND_BASE,
  POLICY_PROVINCES,
  POLICY_RECOMMENDATIONS,
} from '../../data/dummyData';

interface PolicyRoleProps {
  lang: Lang;
  tab: PolicyTab;
  onTabChange: (t: PolicyTab) => void;
}

export const PolicyRole: React.FC<PolicyRoleProps> = ({
  lang,
  tab,
  onTabChange,
}) => {
  const t = copy[lang].policy;
  const [selectedProvince, setSelectedProvince] = useState<string>('ALL');
  const [selectedCity, setSelectedCity] = useState<string>('ALL');
  const [dateRange, setDateRange] = useState<'6m' | 'q1' | '2025'>('6m');

  const availableCities = useMemo(() => {
    if (selectedProvince === 'ALL') return [];
    const found = POLICY_PROVINCES.find((p) => p.province === selectedProvince);
    return found ? found.cities : [];
  }, [selectedProvince]);

  const metrics = useMemo(() => {
    const rangeMultiplier =
      dateRange === '6m' ? 1 : dateRange === 'q1' ? 0.55 : 1.75;
    const cityMultiplier = selectedCity !== 'ALL' ? 0.42 : 1;

    const activeRows =
      selectedProvince === 'ALL'
        ? POLICY_PROVINCES
        : POLICY_PROVINCES.filter((p) => p.province === selectedProvince);

    const totalScreened = Math.round(
      activeRows.reduce((s, r) => s + r.screened, 0) *
        rangeMultiplier *
        cityMultiplier
    );
    const totalHighRisk = Math.round(
      activeRows.reduce((s, r) => s + r.highRisk, 0) *
        rangeMultiplier *
        cityMultiplier
    );
    const totalReferrals = Math.round(
      activeRows.reduce((s, r) => s + r.referrals, 0) *
        rangeMultiplier *
        cityMultiplier
    );

    const avgCompletion = Math.round(
      activeRows.reduce((s, r) => s + r.completionRate, 0) / activeRows.length
    );
    const avgMedianDays = Math.round(
      activeRows.reduce((s, r) => s + r.medianDays, 0) / activeRows.length
    );

    const scaleRatio = totalScreened / 15020;

    const monthly = MONTHLY_TREND_BASE.map((m) => ({
      month: m.month,
      screened: Math.max(40, Math.round(m.screened * scaleRatio)),
      highRisk: Math.max(8, Math.round(m.highRisk * scaleRatio)),
    }));

    const funnel = [
      {
        stage: lang === 'id' ? 'Diskrining' : 'Screened',
        count: totalScreened,
        fill: '#0F9D9A',
      },
      {
        stage: lang === 'id' ? 'Risiko Tinggi' : 'High-Risk',
        count: totalHighRisk,
        fill: '#F59E0B',
      },
      {
        stage: lang === 'id' ? 'Dirujuk BPJS' : 'Referred',
        count: totalReferrals,
        fill: '#0B7C7A',
      },
      {
        stage: lang === 'id' ? 'Diperiksa Sp.' : 'Seen by Spec.',
        count: Math.round(totalReferrals * (avgCompletion / 100)),
        fill: '#16A34A',
      },
      {
        stage: lang === 'id' ? 'Terdiagnosis' : 'Diagnosed',
        count: Math.round(totalReferrals * (avgCompletion / 100) * 0.44),
        fill: '#FF6B6B',
      },
    ];

    const knowledge = KNOWLEDGE_PRE_POST.map((k) => ({
      group: lang === 'id' ? k.groupId : k.groupEn,
      pre: k.pre,
      post: k.post,
    }));

    const campaign = CAMPAIGN_REACH_DATA.map((c) => ({
      channel: lang === 'id' ? c.channelId : c.channelEn,
      reach: Math.round(c.reach * Math.max(0.25, scaleRatio)),
    }));

    const rankedProvinces = [...POLICY_PROVINCES].sort(
      (a, b) => b.screened - a.screened
    );

    return {
      totalScreened,
      totalHighRisk,
      totalReferrals,
      avgCompletion,
      avgMedianDays,
      monthly,
      funnel,
      knowledge,
      campaign,
      rankedProvinces,
    };
  }, [selectedProvince, selectedCity, dateRange, lang]);

  return (
    <div className="p-4 pb-6 space-y-4">
      {/* Mandatory Dummy Data Banner */}
      <div className="flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-[11px] font-bold text-amber-900">
        <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
        <span>{t.dummyBanner}</span>
      </div>

      <div>
        <h1 className="font-display text-lg font-bold text-slate-900">
          {t.title}
        </h1>
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3 space-y-2">
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-700">
          <Filter className="h-3.5 w-3.5 text-[#0F9D9A]" />
          <span>
            {t.provinceFilter} · {t.cityFilter} · {t.dateRangeFilter}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <select
            value={selectedProvince}
            onChange={(e) => {
              setSelectedProvince(e.target.value);
              setSelectedCity('ALL');
            }}
            aria-label={t.provinceFilter}
            className="min-h-[38px] rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-[11px] font-semibold text-slate-800 focus:border-[#0F9D9A] focus:outline-none"
          >
            <option value="ALL">
              {lang === 'id' ? 'Semua Provinsi' : 'All Provinces'}
            </option>
            {POLICY_PROVINCES.map((p) => (
              <option key={p.province} value={p.province}>
                {p.province}
              </option>
            ))}
          </select>

          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value as '6m' | 'q1' | '2025')}
            aria-label={t.dateRangeFilter}
            className="min-h-[38px] rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-[11px] font-semibold text-slate-800 focus:border-[#0F9D9A] focus:outline-none"
          >
            <option value="6m">
              {lang === 'id' ? '6 Bulan Terakhir' : 'Last 6 Months'}
            </option>
            <option value="q1">Q1 2026</option>
            <option value="2025">
              {lang === 'id' ? 'Tahun 2025' : 'Full Year 2025'}
            </option>
          </select>
        </div>

        {selectedProvince !== 'ALL' && (
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            aria-label={t.cityFilter}
            className="min-h-[38px] w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-[11px] font-semibold text-slate-800 focus:border-[#0F9D9A] focus:outline-none"
          >
            <option value="ALL">
              {lang === 'id' ? 'Semua Kota / Kabupaten' : 'All Cities / Regencies'}
            </option>
            {availableCities
              .filter((c) => c !== 'Semua Kota')
              .map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
          </select>
        )}
      </div>

      <AnimatePresence mode="wait">
        {/* TAB 1: OVERVIEW (KPIs + Policy Insights + Quick Chart Links) */}
        {tab === 'overview' && (
          <motion.div
            key="overview"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="space-y-4"
          >
            {/* 5 KPI Cards */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-2xl border border-slate-200 bg-white p-3">
                <p className="text-[11px] font-medium text-slate-500">
                  {t.kpiScreened}
                </p>
                <p className="font-mono-num mt-1 text-xl font-bold text-slate-900 tabular-nums">
                  {metrics.totalScreened.toLocaleString('id-ID')}
                </p>
              </div>

              <div className="rounded-2xl border border-[#FF6B6B]/40 bg-[#FFF0F0]/50 p-3">
                <p className="text-[11px] font-medium text-[#C93B3B]">
                  {t.kpiHighRisk}
                </p>
                <p className="font-mono-num mt-1 text-xl font-bold text-[#C93B3B] tabular-nums">
                  {metrics.totalHighRisk.toLocaleString('id-ID')}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-3">
                <p className="text-[11px] font-medium text-slate-500">
                  {t.kpiReferrals}
                </p>
                <p className="font-mono-num mt-1 text-xl font-bold text-slate-900 tabular-nums">
                  {metrics.totalReferrals.toLocaleString('id-ID')}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-3">
                <p className="text-[11px] font-medium text-slate-500">
                  {t.kpiCompletion}
                </p>
                <p className="font-mono-num mt-1 text-xl font-bold text-[#0F9D9A] tabular-nums">
                  {metrics.avgCompletion}%
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3">
              <div className="flex items-center gap-2.5">
                <Clock className="h-5 w-5 text-[#0F9D9A]" />
                <div>
                  <p className="text-xs font-bold text-slate-900">
                    {t.kpiMedianDays}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    FKTP → Reumatolog / Sp.PM
                  </p>
                </div>
              </div>
              <span className="font-mono-num text-lg font-bold text-slate-900 tabular-nums">
                {metrics.avgMedianDays} {t.daysUnit}
              </span>
            </div>

            {/* Policy Insights Card (3 recommendations) */}
            <div className="rounded-2xl border border-[#0F9D9A]/30 bg-white p-4">
              <div className="flex items-center gap-2">
                <Lightbulb className="h-4 w-4 text-[#0F9D9A]" />
                <h2 className="font-display text-sm font-bold text-slate-900">
                  {t.insightsTitle}
                </h2>
              </div>
              <div className="mt-3 space-y-3 divide-y divide-slate-100">
                {POLICY_RECOMMENDATIONS.map((rec, i) => (
                  <div key={rec.id} className={i > 0 ? 'pt-3' : ''}>
                    <h3 className="text-xs font-bold text-[#0B7C7A]">
                      0{i + 1}. {lang === 'id' ? rec.titleId : rec.titleEn}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {lang === 'id' ? rec.bodyId : rec.bodyEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick jump buttons to detailed charts */}
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => onTabChange('trends')}
                className="flex min-h-[42px] items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white text-[11px] font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <TrendingUp className="h-3.5 w-3.5 text-[#0F9D9A]" />
                <span>{copy[lang].nav.policy.trends}</span>
              </button>
              <button
                type="button"
                onClick={() => onTabChange('funnel')}
                className="flex min-h-[42px] items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white text-[11px] font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <GitBranch className="h-3.5 w-3.5 text-[#0F9D9A]" />
                <span>{copy[lang].nav.policy.funnel}</span>
              </button>
              <button
                type="button"
                onClick={() => onTabChange('regions')}
                className="flex min-h-[42px] items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white text-[11px] font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <MapPin className="h-3.5 w-3.5 text-[#0F9D9A]" />
                <span>{copy[lang].nav.policy.regions}</span>
              </button>
            </div>
          </motion.div>
        )}

        {/* TAB 2: TRENDS (Monthly Screenings + Pre/Post Knowledge + Campaign Reach) */}
        {tab === 'trends' && (
          <motion.div
            key="trends"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="space-y-4"
          >
            {/* Chart 1: Screenings per Month */}
            <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
              <h2 className="text-xs font-bold text-slate-900">
                {t.chartMonthly}
              </h2>
              <div className="mt-3 h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={metrics.monthly} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 10 }} />
                    <Tooltip contentStyle={{ fontSize: 11, borderRadius: 10 }} />
                    <Legend wrapperStyle={{ fontSize: 10 }} />
                    <Bar
                      dataKey="screened"
                      name={lang === 'id' ? 'Diskrining' : 'Screened'}
                      fill="#0F9D9A"
                      radius={[4, 4, 0, 0]}
                    />
                    <Bar
                      dataKey="highRisk"
                      name={lang === 'id' ? 'Risiko Tinggi' : 'High Risk'}
                      fill="#FF6B6B"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2: Pre/Post Knowledge Score */}
            <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
              <h2 className="text-xs font-bold text-slate-900">
                {t.chartKnowledge}
              </h2>
              <div className="mt-3 h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={metrics.knowledge} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="group" tick={{ fontSize: 10 }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
                    <Tooltip contentStyle={{ fontSize: 11, borderRadius: 10 }} />
                    <Legend wrapperStyle={{ fontSize: 10 }} />
                    <Bar
                      dataKey="pre"
                      name={lang === 'id' ? 'Pra' : 'Pre'}
                      fill="#94A3B8"
                      radius={[4, 4, 0, 0]}
                    />
                    <Bar
                      dataKey="post"
                      name={lang === 'id' ? 'Pasca' : 'Post'}
                      fill="#0F9D9A"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 3: Campaign Reach */}
            <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
              <div className="flex items-center gap-1.5">
                <Users className="h-4 w-4 text-[#0F9D9A]" />
                <h2 className="text-xs font-bold text-slate-900">
                  {t.chartCampaign}
                </h2>
              </div>
              <div className="mt-3 h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    layout="vertical"
                    data={metrics.campaign}
                    margin={{ top: 5, right: 12, left: 10, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis type="number" tick={{ fontSize: 10 }} />
                    <YAxis
                      type="category"
                      dataKey="channel"
                      width={105}
                      tick={{ fontSize: 10 }}
                    />
                    <Tooltip contentStyle={{ fontSize: 11, borderRadius: 10 }} />
                    <Bar dataKey="reach" fill="#0F9D9A" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 3: REFERRAL FUNNEL */}
        {tab === 'funnel' && (
          <motion.div
            key="funnel"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="space-y-4"
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
              <h2 className="text-xs font-bold text-slate-900">
                {t.chartFunnel}
              </h2>
              <div className="mt-3 h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    layout="vertical"
                    data={metrics.funnel}
                    margin={{ top: 5, right: 16, left: 4, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis type="number" tick={{ fontSize: 10 }} />
                    <YAxis
                      type="category"
                      dataKey="stage"
                      width={92}
                      tick={{ fontSize: 10 }}
                    />
                    <Tooltip contentStyle={{ fontSize: 11, borderRadius: 10 }} />
                    <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                      {metrics.funnel.map((entry, idx) => (
                        <Cell key={idx} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-3 space-y-1.5 border-t border-slate-100 pt-3">
                {metrics.funnel.map((step, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between text-xs"
                  >
                    <span className="text-slate-600">{step.stage}</span>
                    <span className="font-mono-num font-bold text-slate-900 tabular-nums">
                      {step.count.toLocaleString('id-ID')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 4: PROVINCE RANKING & HEATMAP GRID */}
        {tab === 'regions' && (
          <motion.div
            key="regions"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="space-y-4"
          >
            {/* Ranked Bar Chart */}
            <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
              <h2 className="text-xs font-bold text-slate-900">
                {t.chartProvince}
              </h2>
              <div className="mt-3 h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    layout="vertical"
                    data={metrics.rankedProvinces}
                    margin={{ top: 5, right: 12, left: 6, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis type="number" tick={{ fontSize: 10 }} />
                    <YAxis
                      type="category"
                      dataKey="province"
                      width={96}
                      tick={{ fontSize: 10 }}
                    />
                    <Tooltip contentStyle={{ fontSize: 11, borderRadius: 10 }} />
                    <Bar
                      dataKey="screened"
                      name={t.kpiScreened}
                      fill="#0F9D9A"
                      radius={[0, 4, 4, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Interactive Province Intensity Heatmap Grid */}
            <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
              <h2 className="text-xs font-bold text-slate-900">
                {t.heatmapTitle}
              </h2>
              <p className="mt-0.5 text-[11px] text-slate-500">
                {lang === 'id'
                  ? 'Ketuk provinsi untuk memfilter seluruh dasbor.'
                  : 'Tap any province tile to filter dashboard metrics.'}
              </p>

              <div className="mt-3 grid grid-cols-2 gap-2">
                {metrics.rankedProvinces.map((prov) => {
                  const isSelected = selectedProvince === prov.province;
                  const heatStyle =
                    prov.completionRate >= 70
                      ? 'bg-[#E6F6F6] border-[#0F9D9A]/40 text-[#0B7C7A]'
                      : prov.completionRate >= 60
                        ? 'bg-amber-50 border-amber-300 text-amber-900'
                        : 'bg-[#FFF0F0] border-[#FF6B6B]/40 text-[#C93B3B]';

                  return (
                    <button
                      key={prov.province}
                      type="button"
                      onClick={() =>
                        setSelectedProvince(
                          isSelected ? 'ALL' : prov.province
                        )
                      }
                      className={`rounded-xl border p-2.5 text-left transition-all cursor-pointer ${heatStyle} ${
                        isSelected ? 'ring-2 ring-[#0F9D9A]' : ''
                      }`}
                    >
                      <p className="text-xs font-bold truncate">
                        {prov.province}
                      </p>
                      <div className="mt-1 flex items-center justify-between text-[10px] font-mono-num tabular-nums">
                        <span>{prov.screened.toLocaleString('id-ID')}</span>
                        <span>
                          {prov.completionRate}% · {prov.medianDays}h
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
