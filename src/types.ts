export type Lang = 'id' | 'en';
export type Role = 'public' | 'dentist' | 'policy';
export type RiskLevel = 'low' | 'moderate' | 'high';

export type PublicTab = 'home' | 'check' | 'learn' | 'community';
export type DentistTab = 'patients' | 'screen' | 'referral' | 'followup';
export type PolicyTab = 'overview' | 'trends' | 'funnel' | 'regions';

export type FollowUpStage =
  | 'screened'
  | 'referred'
  | 'booked'
  | 'seen'
  | 'diagnosed';

export interface OralFlags {
  xerostomia: boolean;
  recurrentUlcers: boolean;
  discoidLesions: boolean;
  rampantCaries: boolean;
  parotidSwelling: boolean;
}

export interface RiskContext {
  age: number;
  sex: 'F' | 'M';
  photosensitivity: boolean;
  jointPain: boolean;
  familyHistory: boolean;
}

export interface PatientRecord {
  id: string;
  name: string;
  age: number;
  sex: 'F' | 'M';
  bpjsNumber: string;
  city: string;
  screenedDate: string;
  riskLevel: RiskLevel;
  riskScore: number;
  flags: OralFlags;
  context: RiskContext;
  photoAttached?: string;
  stage: FollowUpStage;
  daysSinceUpdate: number;
  overdue: boolean;
  selectedFacilityId?: string;
  notes?: string;
}

export interface ReferralFacility {
  id: string;
  name: string;
  city: string;
  distanceKm: number;
  bpjsTier: string;
  specialties: string[];
  waitDays: number;
}

export interface ParticipatingClinic {
  id: string;
  name: string;
  type: string;
  address: string;
  distanceKm: number;
  hours: string;
  qrCodeRef: string;
}

export interface LearnModule {
  id: string;
  titleId: string;
  titleEn: string;
  subtitleId: string;
  subtitleEn: string;
  durationMin: number;
  initialProgress: number;
  cards: {
    headingId: string;
    headingEn: string;
    bodyId?: string;
    bodyEn?: string;
    mythId?: string;
    mythEn?: string;
    factId?: string;
    factEn?: string;
  }[];
}
