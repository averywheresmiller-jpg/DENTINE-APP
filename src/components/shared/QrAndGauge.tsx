import React from 'react';
import { AlertTriangle, ShieldAlert } from 'lucide-react';
import { Lang, RiskLevel } from '../../types';
import { copy } from '../../data/i18n';

export const DisclaimerBox: React.FC<{ lang: Lang; compact?: boolean }> = ({
  lang,
  compact = false,
}) => {
  const t = copy[lang];
  return (
    <div
      role="note"
      className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-slate-700"
    >
      <div className="flex items-start gap-2.5">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#0F9D9A]" />
        <p className="text-xs leading-relaxed">
          <span className="font-semibold text-slate-900">
            {t.disclaimerShort}{' '}
          </span>
          {!compact && <span className="text-slate-600">{t.disclaimerFull}</span>}
        </p>
      </div>
    </div>
  );
};

export const ClinicQrSvg: React.FC<{ code: string }> = ({ code }) => {
  // Deterministic 11x11 clinical QR matrix seeded by code string
  const seed = code
    .split('')
    .reduce((acc, ch, i) => acc + ch.charCodeAt(0) * (i + 3), 0);
  const size = 11;
  const cells: { x: number; y: number }[] = [];

  const isFinder = (x: number, y: number) =>
    (x < 3 && y < 3) || (x >= size - 3 && y < 3) || (x < 3 && y >= size - 3);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (isFinder(x, y)) continue;
      if (((x * 7 + y * 13 + seed) % 5) < 2) {
        cells.push({ x, y });
      }
    }
  }

  return (
    <svg
      viewBox="0 0 110 110"
      className="h-28 w-28 rounded-xl border border-slate-200 bg-white p-2"
      aria-label={`QR Code ${code}`}
    >
      {/* Top-left finder */}
      <rect x="4" y="4" width="24" height="24" rx="4" fill="#0F172A" />
      <rect x="9" y="9" width="14" height="14" rx="2" fill="#FFFFFF" />
      <rect x="13" y="13" width="6" height="6" rx="1" fill="#0F9D9A" />

      {/* Top-right finder */}
      <rect x="82" y="4" width="24" height="24" rx="4" fill="#0F172A" />
      <rect x="87" y="9" width="14" height="14" rx="2" fill="#FFFFFF" />
      <rect x="91" y="13" width="6" height="6" rx="1" fill="#0F9D9A" />

      {/* Bottom-left finder */}
      <rect x="4" y="82" width="24" height="24" rx="4" fill="#0F172A" />
      <rect x="9" y="87" width="14" height="14" rx="2" fill="#FFFFFF" />
      <rect x="13" y="91" width="6" height="6" rx="1" fill="#0F9D9A" />

      {cells.map((c, idx) => (
        <rect
          key={idx}
          x={4 + c.x * 9.3}
          y={4 + c.y * 9.3}
          width="7.5"
          height="7.5"
          rx="1.5"
          fill="#0F172A"
        />
      ))}
    </svg>
  );
};

export const RiskScoreGauge: React.FC<{
  score: number;
  level: RiskLevel;
  label: string;
  levelText: string;
}> = ({ score, level, label, levelText }) => {
  const clamped = Math.max(0, Math.min(100, score));
  const color =
    level === 'high' ? '#FF6B6B' : level === 'moderate' ? '#F59E0B' : '#16A34A';
  const textColor =
    level === 'high'
      ? 'text-[#C93B3B]'
      : level === 'moderate'
        ? 'text-amber-700'
        : 'text-emerald-700';

  const radius = 64;
  const circumference = Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-4">
      <div className="relative flex flex-col items-center">
        <svg viewBox="0 0 160 96" className="h-28 w-44">
          <path
            d="M 16 84 A 64 64 0 0 1 144 84"
            fill="none"
            stroke="#E2E8F0"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 16 84 A 64 64 0 0 1 144 84"
            fill="none"
            stroke={color}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 450ms ease-out' }}
          />
        </svg>
        <div className="absolute bottom-1 flex flex-col items-center">
          <span className="font-mono-num text-3xl font-bold text-slate-900 tabular-nums">
            {clamped}
          </span>
          <span className="text-[11px] font-medium text-slate-500">{label}</span>
        </div>
      </div>

      <div className={`mt-2 flex items-center gap-1.5 text-sm font-semibold ${textColor}`}>
        <AlertTriangle className="h-4 w-4" />
        <span>{levelText}</span>
      </div>
    </div>
  );
};
