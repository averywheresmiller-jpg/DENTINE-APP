import {
  LearnModule,
  ParticipatingClinic,
  PatientRecord,
  ReferralFacility,
} from '../types';

export const ASSETS = {
  heroClinic: '/src/assets/images/hero_dental_check_1795695666106.jpg',
  nanobotGame: '/src/assets/images/nanobot_tower_defense_1795695666805.jpg',
  lesionDiagram: '/src/assets/images/lesion_sample_ulcer_1795695666509.jpg',
  avatarRina: '/src/assets/images/patient_avatar_rina_1795695667979.jpg',
  avatarBudi: '/src/assets/images/patient_avatar_budi_1795695667114.jpg',
};

export interface SymptomQuestion {
  id: string;
  weight: number;
  labelId: string;
  labelEn: string;
  hintId: string;
  hintEn: string;
}

export const SYMPTOM_QUESTIONS: SymptomQuestion[] = [
  {
    id: 'dryMouth',
    weight: 22,
    labelId: 'Apakah mulut Anda terasa sangat kering terus-menerus selama lebih dari 3 bulan?',
    labelEn: 'Has your mouth felt persistently dry for more than 3 months?',
    hintId: 'Misalnya sulit menelan makanan kering tanpa air, atau sering bangun malam karena haus.',
    hintEn: 'For example, needing water to swallow dry food or waking up thirsty at night.',
  },
  {
    id: 'ulcers',
    weight: 20,
    labelId: 'Apakah Anda sering mengalami sariawan berulang atau yang sulit sembuh (> 2 minggu)?',
    labelEn: 'Do you get frequent recurring mouth ulcers or sores lasting longer than 2 weeks?',
    hintId: 'Muncul di lidah, pipi bagian dalam, atau langit-langit mulut lebih dari 3 kali setahun.',
    hintEn: 'Appearing on the tongue, inner cheeks, or palate more than 3 times a year.',
  },
  {
    id: 'facialRash',
    weight: 18,
    labelId: 'Apakah ada ruam kemerahan di pipi/hidung yang memburuk saat terkena sinar matahari?',
    labelEn: 'Do you have a facial rash across cheeks/nose that worsens after sun exposure?',
    hintId: 'Sering disebut ruam kupu-kupu (malar) atau kulit sensitif matahari.',
    hintEn: 'Often shaped like a butterfly across the nose bridge or sun-sensitive redness.',
  },
  {
    id: 'gumCavities',
    weight: 15,
    labelId: 'Apakah muncul gigi berlubang cepat di dekat garis gusi tanpa perubahan pola makan manis?',
    labelEn: 'Have you developed sudden cavities near the gumline without eating more sugar?',
    hintId: 'Penurunan air liur mengurangi perlindungan alami enamel di leher gigi.',
    hintEn: 'Reduced saliva lowers natural enamel protection along the gum margin.',
  },
  {
    id: 'jointPain',
    weight: 12,
    labelId: 'Apakah Anda merasakan nyeri atau kaku pada sendi (jari, pergelangan, lutut) di pagi hari?',
    labelEn: 'Do you experience joint pain or morning stiffness in fingers, wrists, or knees?',
    hintId: 'Kaku sendi berlangsung lebih dari 30 menit saat bangun tidur.',
    hintEn: 'Stiffness lasting more than 30 minutes after waking up.',
  },
  {
    id: 'cheekGlands',
    weight: 15,
    labelId: 'Apakah kelenjar di area pipi/depan telinga pernah membengkak berulang?',
    labelEn: 'Have the glands in front of your ears or along your cheeks swollen repeatedly?',
    hintId: 'Pembengkakan kelenjar ludah parotis bisa terasa pegal atau penuh di sisi wajah.',
    hintEn: 'Parotid salivary gland swelling can feel tender or full along the jawline.',
  },
  {
    id: 'familyHistory',
    weight: 10,
    labelId: 'Apakah ada anggota keluarga yang terdiagnosis lupus, Sjögren, atau penyakit autoimun lain?',
    labelEn: 'Does anyone in your family have lupus, Sjögren’s, or another autoimmune condition?',
    hintId: 'Faktor genetik meningkatkan kewaspadaan gejala awal.',
    hintEn: 'Family history raises baseline awareness for early oral signs.',
  },
];

export const PARTICIPATING_CLINICS: ParticipatingClinic[] = [
  {
    id: 'cl-1',
    name: 'Puskesmas Kecamatan Menteng',
    type: 'FKTP BPJS · Poli Gigi Terlatih OralFlag',
    address: 'Jl. Pegangsaan Timur No. 14, Jakarta Pusat',
    distanceKm: 1.8,
    hours: 'Senin–Sabtu · 07.30–14.30 WIB',
    qrCodeRef: 'OF-JKT-MNT-2026',
  },
  {
    id: 'cl-2',
    name: 'Klinik Pratama Gigi Nusantara',
    type: 'FKTP Mitra BPJS · Skrining Autoimun',
    address: 'Jl. Diponegoro No. 52, Bandung',
    distanceKm: 3.1,
    hours: 'Senin–Sabtu · 08.00–20.00 WIB',
    qrCodeRef: 'OF-BDG-DPG-2026',
  },
  {
    id: 'cl-3',
    name: 'Puskesmas Gubeng',
    type: 'FKTP BPJS · Poli Gigi & Prolanis',
    address: 'Jl. Kertajaya No. 89, Surabaya',
    distanceKm: 4.4,
    hours: 'Senin–Jumat · 07.30–14.00 WIB',
    qrCodeRef: 'OF-SBY-GBG-2026',
  },
];

export const LEARN_MODULES: LearnModule[] = [
  {
    id: 'mod-1',
    titleId: 'Apa itu autoimun?',
    titleEn: 'What is autoimmune disease?',
    subtitleId: 'Fokus SLE (Lupus), Sindrom Sjögren & kondisi terkait',
    subtitleEn: 'Focus on SLE (Lupus), Sjögren’s & related conditions',
    durationMin: 4,
    initialProgress: 100,
    cards: [
      {
        headingId: 'Sistem Imun yang Terlalu Aktif',
        headingEn: 'An Overactive Immune Defense',
        bodyId:
          'Pada penyakit autoimun, sistem kekebalan tubuh keliru menyerang jaringan sehat—termasuk kelenjar air liur dan mukosa mulut. Fokus utama OralFlag adalah SLE (Lupus) dan Sindrom Sjögren.',
        bodyEn:
          'In autoimmune conditions, the immune system mistakenly targets healthy tissues—including salivary glands and oral mucosa. OralFlag prioritizes SLE (Lupus) and Sjögren’s syndrome.',
      },
      {
        headingId: 'Kondisi Sekunder yang Juga Terlihat di Mulut',
        headingEn: 'Secondary Oral-Linked Conditions',
        bodyId:
          'Selain Lupus dan Sjögren, dokter gigi terlatih juga mewaspadai tanda rongga mulut pada Artritis Reumatoid (nyeri sendi rahang/TMJ), Oral Lichen Planus (pola garis putih berenda), dan Pemfigus (lepuhan mukosa rapuh).',
        bodyEn:
          'Alongside Lupus and Sjögren’s, trained dentists monitor oral signs linked to Rheumatoid Arthritis (TMJ involvement), Oral Lichen Planus (lacy white striae), and Pemphigus (fragile mucosal blisters).',
      },
    ],
  },
  {
    id: 'mod-2',
    titleId: 'Mitos vs Fakta',
    titleEn: 'Myths vs Facts',
    subtitleId: 'Luruskan kesalahpahaman soal mulut kering & lupus',
    subtitleEn: 'Debunk common myths on dry mouth & lupus',
    durationMin: 3,
    initialProgress: 50,
    cards: [
      {
        headingId: 'Penularan Penyakit',
        headingEn: 'Contagion',
        mythId: 'Mitos: Sariawan autoimun atau lupus bisa menular lewat ciuman atau alat makan.',
        mythEn: 'Myth: Autoimmune mouth ulcers or lupus are contagious via utensils or contact.',
        factId: 'Fakta: Penyakit autoimun TIDAK menular. Kondisi ini dipicu interaksi genetik, hormon, dan lingkungan.',
        factEn: 'Fact: Autoimmune diseases are NOT contagious. They arise from immune, genetic, and environmental factors.',
      },
      {
        headingId: 'Mulut Kering & Penuaan',
        headingEn: 'Dry Mouth & Aging',
        mythId: 'Mitos: Mulut kering terus-menerus hanyalah hal wajar karena bertambahnya usia atau kurang minum.',
        mythEn: 'Myth: Chronic dry mouth is just normal aging or mild dehydration.',
        factId: 'Fakta: Xerostomia kronis >3 bulan bisa menandakan peradangan kelenjar ludah pada Sindrom Sjögren atau efek obat.',
        factEn: 'Fact: Persistent xerostomia >3 months can signal salivary gland inflammation in Sjögren’s syndrome.',
      },
    ],
  },
  {
    id: 'mod-3',
    titleId: 'Tanda di Mulut yang Jangan Diabaikan',
    titleEn: 'Oral Signs You Should Not Ignore',
    subtitleId: '4 sinyal utama yang diperiksa dokter gigi',
    subtitleEn: '4 core clinical signs dentists check',
    durationMin: 5,
    initialProgress: 0,
    cards: [
      {
        headingId: '1. Mulut Kering Kental & Karies Leher Gigi',
        headingEn: '1. Thick Dry Saliva & Gumline Cavities',
        bodyId:
          'Air liur melindungi gigi dari asam. Bila kelenjar ludah terganggu, gigi berlubang cepat muncul tepat di garis gusi (karies servikal rampan).',
        bodyEn:
          'Saliva buffers oral acids. When glands are affected, rapid cavities form right along the gumline (rampant cervical caries).',
      },
      {
        headingId: '2. Ulkus Berulang & Bercak Diskoid',
        headingEn: '2. Recurrent Ulcers & Discoid Patches',
        bodyId:
          'Sariawan tanpa nyeri di langit-langit mulut atau bercak merah dengan tepi putih di pipi bagian dalam perlu difoto dan dievaluasi dokter gigi.',
        bodyEn:
          'Painless palate ulcers or red patches with white radiating borders on the inner cheek warrant dental documentation and evaluation.',
      },
    ],
  },
];

export const COMMUNITY_EVENTS = [
  {
    id: 'ev-1',
    dateId: '10 Mei 2026',
    dateEn: 'May 10, 2026',
    titleId: 'World Lupus Day: Skrining Mulut Gratis',
    titleEn: 'World Lupus Day: Free Oral Screening',
    location: 'Lapangan Banteng, Jakarta & RSUP Hasan Sadikin, Bandung',
    categoryId: 'Kampanye Nasional',
    categoryEn: 'National Campaign',
  },
  {
    id: 'ev-2',
    dateId: '24 Mei 2026',
    dateEn: 'May 24, 2026',
    titleId: 'Aksi Kampus Sehat: Kenali Sjögren Sejak Dini',
    titleEn: 'Healthy Campus Drive: Spot Sjögren’s Early',
    location: 'FKG Universitas Indonesia & UGM Yogyakarta',
    categoryId: 'Edukasi Kampus',
    categoryEn: 'Campus Event',
  },
  {
    id: 'ev-3',
    dateId: 'Setiap Sabtu · 08.00 WIB',
    dateEn: 'Every Saturday · 08:00 WIB',
    titleId: 'Sesi Posyandu & Prolanis Mulut Sehat',
    titleEn: 'Posyandu & Prolanis Healthy Mouth Session',
    location: 'Puskesmas Mitra OralFlag di 14 Kota',
    categoryId: 'Puskesmas / Kader',
    categoryEn: 'Puskesmas / Cadre',
  },
];

export const PATIENT_STORIES = [
  {
    id: 'st-1',
    name: 'Rina Kusuma, 29',
    city: 'Bandung',
    conditionId: 'Terdiagnosis Sindrom Sjögren',
    conditionEn: 'Diagnosed with Sjögren’s Syndrome',
    avatar: ASSETS.avatarRina,
    quoteId:
      'Awalnya saya kira gigi berlubang di garis gusi hanya karena salah pasta gigi. Dokter gigi Puskesmas mengenali mulut kering kronis saya lewat OralFlag dan merujuk ke Reumatolog via BPJS dalam 2 minggu.',
    quoteEn:
      'I thought my gumline cavities were just from toothpaste. My Puskesmas dentist flagged my chronic dry mouth with OralFlag and guided a BPJS referral to a rheumatologist within 2 weeks.',
  },
  {
    id: 'st-2',
    name: 'Budi Santoso, 42',
    city: 'Surabaya',
    conditionId: 'Terdiagnosis SLE (Lupus)',
    conditionEn: 'Diagnosed with SLE (Lupus)',
    avatar: ASSETS.avatarBudi,
    quoteId:
      'Sariawan saya tidak sembuh hampir sebulan disertai nyeri sendi. Perawat gigi mencatat red flag oral dan menjadwalkan konsultasi penyakit dalam sebelum gejala makin berat.',
    quoteEn:
      'My mouth ulcers lasted nearly a month alongside joint stiffness. A dental nurse documented the oral red flags and fast-tracked my internal medicine referral before a severe flare.',
  },
];

export const DIAGNOSED_CARE_REMINDERS = [
  {
    id: 'rem-1',
    time: '07:00',
    labelId: 'Sikat gigi lembut dengan pasta berfluoride tinggi (1450 ppm)',
    labelEn: 'Brush gently with high-fluoride toothpaste (1450 ppm)',
  },
  {
    id: 'rem-2',
    time: '12:30',
    labelId: 'Bilas mulut dengan air mineral setelah makan & hindari obat kumur beralkohol',
    labelEn: 'Rinse with plain water after meals & avoid alcohol mouthwash',
  },
  {
    id: 'rem-3',
    time: '16:00',
    labelId: 'Kunyah permen karet xylitol bebas gula untuk stimulasi air liur',
    labelEn: 'Chew sugar-free xylitol gum to stimulate natural saliva flow',
  },
  {
    id: 'rem-4',
    time: '21:00',
    labelId: 'Oleskan pelembap bibir & gel pelembap mulut sebelum tidur',
    labelEn: 'Apply lip balm & oral moisturizing gel before sleep',
  },
];

export const DRY_MOUTH_TIPS = [
  {
    titleId: 'Minum Sedikit tapi Sering',
    titleEn: 'Sip Water Frequently',
    bodyId: 'Bawa botol air dan minum tegukan kecil sepanjang hari daripada minum banyak sekaligus.',
    bodyEn: 'Carry a water bottle and take small sips throughout the day rather than gulping at once.',
  },
  {
    titleId: 'Kurangi Kafein & Makanan Terlalu Pedas',
    titleEn: 'Limit Caffeine & Very Spicy Foods',
    bodyId: 'Kopi berlebih dan makanan asam/pedas dapat memperparah iritasi mukosa mulut yang kering.',
    bodyEn: 'Excess coffee and acidic/spicy foods can irritate dry oral mucosa.',
  },
  {
    titleId: 'Kontrol Dokter Gigi Setiap 3 Bulan',
    titleEn: 'Dental Checkups Every 3 Months',
    bodyId: 'Pembersihan karang gigi dan aplikasi topikal fluoride membantu mencegah karies cepat.',
    bodyEn: 'Professional scaling and topical fluoride protect enamel against rapid cervical decay.',
  },
];

export const PEER_SUPPORT_GROUPS = [
  {
    id: 'pg-1',
    name: 'Yayasan Lupus Indonesia (YLI)',
    scheduleId: 'Diskusi Daring · Minggu ke-2 setiap bulan',
    scheduleEn: 'Online Circle · 2nd Sunday monthly',
    members: '2.400+ anggota',
  },
  {
    id: 'pg-2',
    name: 'Komunitas Sjögren Nusantara',
    scheduleId: 'Grup Edukasi Perawatan Mulut & Mata Kering',
    scheduleEn: 'Dry Mouth & Eye Care Peer Group',
    members: '860+ anggota',
  },
  {
    id: 'pg-3',
    name: 'Syamsi Dhuha Foundation (SDF)',
    scheduleId: 'Pendampingan Rujukan BPJS & Kesehatan Jiwa',
    scheduleEn: 'BPJS Navigation & Wellness Support',
    members: '1.900+ anggota',
  },
];

// DUMMY DATA: Clinician Patient Registry
export const INITIAL_PATIENTS: PatientRecord[] = [
  {
    id: 'OF-2026-0142',
    name: 'Siti Rahayu',
    age: 31,
    sex: 'F',
    bpjsNumber: '0001-8842-1920',
    city: 'Jakarta Pusat',
    screenedDate: '2026-04-28',
    riskLevel: 'high',
    riskScore: 84,
    flags: {
      xerostomia: true,
      recurrentUlcers: true,
      discoidLesions: true,
      rampantCaries: true,
      parotidSwelling: false,
    },
    context: {
      age: 31,
      sex: 'F',
      photosensitivity: true,
      jointPain: true,
      familyHistory: false,
    },
    photoAttached: ASSETS.lesionDiagram,
    stage: 'referred',
    daysSinceUpdate: 19,
    overdue: true,
    selectedFacilityId: 'fac-1',
    notes: 'Sariawan palatum tidak nyeri + karies servikal gigi 13–23.',
  },
  {
    id: 'OF-2026-0148',
    name: 'Dewi Lestari',
    age: 26,
    sex: 'F',
    bpjsNumber: '0002-3319-4401',
    city: 'Bandung',
    screenedDate: '2026-05-02',
    riskLevel: 'high',
    riskScore: 76,
    flags: {
      xerostomia: true,
      recurrentUlcers: false,
      discoidLesions: false,
      rampantCaries: true,
      parotidSwelling: true,
    },
    context: {
      age: 26,
      sex: 'F',
      photosensitivity: false,
      jointPain: true,
      familyHistory: true,
    },
    stage: 'booked',
    daysSinceUpdate: 6,
    overdue: false,
    selectedFacilityId: 'fac-2',
    notes: 'Curiga Sjögren primer: parotis kanan membengkak berulang 4 bulan.',
  },
  {
    id: 'OF-2026-0151',
    name: 'Agus Pratama',
    age: 45,
    sex: 'M',
    bpjsNumber: '0001-5520-7781',
    city: 'Jakarta Selatan',
    screenedDate: '2026-04-22',
    riskLevel: 'moderate',
    riskScore: 52,
    flags: {
      xerostomia: true,
      recurrentUlcers: true,
      discoidLesions: false,
      rampantCaries: false,
      parotidSwelling: false,
    },
    context: {
      age: 45,
      sex: 'M',
      photosensitivity: false,
      jointPain: true,
      familyHistory: false,
    },
    stage: 'booked',
    daysSinceUpdate: 17,
    overdue: true,
    selectedFacilityId: 'fac-3',
    notes: 'Perlu observasi Oral Lichen Planus / artralgia.',
  },
  {
    id: 'OF-2026-0156',
    name: 'Maya Puspita',
    age: 34,
    sex: 'F',
    bpjsNumber: '0003-9910-1204',
    city: 'Surabaya',
    screenedDate: '2026-05-05',
    riskLevel: 'high',
    riskScore: 80,
    flags: {
      xerostomia: true,
      recurrentUlcers: true,
      discoidLesions: true,
      rampantCaries: false,
      parotidSwelling: false,
    },
    context: {
      age: 34,
      sex: 'F',
      photosensitivity: true,
      jointPain: true,
      familyHistory: true,
    },
    stage: 'seen',
    daysSinceUpdate: 3,
    overdue: false,
    selectedFacilityId: 'fac-1',
    notes: 'Sudah diperiksa Sp.PD-KR, menunggu hasil lab ANA & Anti-dsDNA.',
  },
  {
    id: 'OF-2026-0160',
    name: 'Hendra Wijaya',
    age: 52,
    sex: 'M',
    bpjsNumber: '0001-7400-8892',
    city: 'Jakarta Timur',
    screenedDate: '2026-05-09',
    riskLevel: 'low',
    riskScore: 18,
    flags: {
      xerostomia: false,
      recurrentUlcers: false,
      discoidLesions: false,
      rampantCaries: false,
      parotidSwelling: false,
    },
    context: {
      age: 52,
      sex: 'M',
      photosensitivity: false,
      jointPain: false,
      familyHistory: false,
    },
    stage: 'screened',
    daysSinceUpdate: 1,
    overdue: false,
    notes: 'Tidak ada red flag oral. Edukasi kontrol rutin 6 bulan.',
  },
];

// DUMMY DATA: Referral Hospitals with Rheumatologists & Sp.PM
export const REFERRAL_FACILITIES: ReferralFacility[] = [
  {
    id: 'fac-1',
    name: 'RSUPN Dr. Cipto Mangunkusumo (RSCM)',
    city: 'Jakarta Pusat',
    distanceKm: 3.4,
    bpjsTier: 'FKRTL Tipe A · Rujukan Nasional',
    specialties: ['Reumatologi (Sp.PD-KR)', 'Penyakit Mulut (Sp.PM)'],
    waitDays: 14,
  },
  {
    id: 'fac-2',
    name: 'RSUD Tarakan DKI Jakarta',
    city: 'Jakarta Pusat',
    distanceKm: 4.8,
    bpjsTier: 'FKRTL Tipe B · Mitra BPJS',
    specialties: ['Penyakit Dalam / Reumatologi', 'Gigi & Mulut'],
    waitDays: 10,
  },
  {
    id: 'fac-3',
    name: 'RSUP Fatmawati',
    city: 'Jakarta Selatan',
    distanceKm: 11.2,
    bpjsTier: 'FKRTL Tipe A · Klinik Lupus Terpadu',
    specialties: ['Reumatologi (Sp.PD-KR)', 'Penyakit Mulut (Sp.PM)'],
    waitDays: 16,
  },
  {
    id: 'fac-4',
    name: 'RSUP Dr. Hasan Sadikin (RSHS)',
    city: 'Bandung',
    distanceKm: 6.5,
    bpjsTier: 'FKRTL Tipe A · Pusat Autoimun Jabar',
    specialties: ['Reumatologi (Sp.PD-KR)', 'Penyakit Mulut (Sp.PM)'],
    waitDays: 15,
  },
];

// DUMMY DATA: Policy Maker Dashboard Datasets
export interface PolicyProvinceRecord {
  province: string;
  cities: string[];
  screened: number;
  highRisk: number;
  referrals: number;
  completionRate: number;
  medianDays: number;
}

export const POLICY_PROVINCES: PolicyProvinceRecord[] = [
  {
    province: 'DKI Jakarta',
    cities: ['Semua Kota', 'Jakarta Pusat', 'Jakarta Selatan', 'Jakarta Timur'],
    screened: 4280,
    highRisk: 590,
    referrals: 512,
    completionRate: 78,
    medianDays: 13,
  },
  {
    province: 'Jawa Barat',
    cities: ['Semua Kota', 'Kota Bandung', 'Kota Bekasi', 'Kab. Bogor'],
    screened: 3640,
    highRisk: 495,
    referrals: 418,
    completionRate: 69,
    medianDays: 17,
  },
  {
    province: 'Jawa Timur',
    cities: ['Semua Kota', 'Kota Surabaya', 'Kota Malang', 'Kab. Sidoarjo'],
    screened: 2890,
    highRisk: 372,
    referrals: 304,
    completionRate: 66,
    medianDays: 19,
  },
  {
    province: 'Jawa Tengah',
    cities: ['Semua Kota', 'Kota Semarang', 'Kota Surakarta'],
    screened: 2110,
    highRisk: 256,
    referrals: 205,
    completionRate: 64,
    medianDays: 21,
  },
  {
    province: 'Sulawesi Selatan',
    cities: ['Semua Kota', 'Kota Makassar', 'Kab. Gowa'],
    screened: 1120,
    highRisk: 142,
    referrals: 108,
    completionRate: 54,
    medianDays: 28,
  },
  {
    province: 'Sumatera Utara',
    cities: ['Semua Kota', 'Kota Medan', 'Kab. Deli Serdang'],
    screened: 980,
    highRisk: 118,
    referrals: 89,
    completionRate: 52,
    medianDays: 29,
  },
];

export const MONTHLY_TREND_BASE = [
  { month: 'Des', screened: 1620, highRisk: 204 },
  { month: 'Jan', screened: 1980, highRisk: 258 },
  { month: 'Feb', screened: 2240, highRisk: 295 },
  { month: 'Mar', screened: 2690, highRisk: 356 },
  { month: 'Apr', screened: 3110, highRisk: 412 },
  { month: 'Mei', screened: 3380, highRisk: 448 },
];

export const KNOWLEDGE_PRE_POST = [
  { groupId: 'Masyarakat', groupEn: 'Public', pre: 41, post: 79 },
  { groupId: 'Kader Posyandu', groupEn: 'Cadres', pre: 52, post: 86 },
  { groupId: 'Dokter Gigi FKTP', groupEn: 'FKTP Dentists', pre: 64, post: 91 },
];

export const CAMPAIGN_REACH_DATA = [
  { channelId: 'Puskesmas / Prolanis', channelEn: 'Puskesmas / Prolanis', reach: 6400 },
  { channelId: 'Edukasi Kampus', channelEn: 'Campus Drives', reach: 4200 },
  { channelId: 'Kampanye Digital', channelEn: 'Digital Outreach', reach: 9850 },
  { channelId: 'Hari Lupus Sedunia', channelEn: 'World Lupus Day', reach: 5120 },
];

export const POLICY_RECOMMENDATIONS = [
  {
    id: 'rec-1',
    titleId: 'Integrasi Formulir Red Flag Oral ke P-Care BPJS & SatuSehat',
    titleEn: 'Integrate Oral Red-Flag Checklist into BPJS P-Care & SatuSehat',
    bodyId:
      'Menambahkan kode penandaan xerostomia & ulkus berulang di poli gigi FKTP memangkas waktu tunggu rujukan ke Reumatolog dari 28 hari menjadi rata-rata 13–17 hari.',
    bodyEn:
      'Adding structured xerostomia & recurrent ulcer flags at FKTP dental clinics correlates with reducing specialist wait times from 28 days down to 13–17 days.',
  },
  {
    id: 'rec-2',
    titleId: 'Prioritaskan Tele-Konsultasi Sp.PM untuk Wilayah Luar Jawa',
    titleEn: 'Prioritize Tele-Oral-Medicine Consults Outside Java',
    bodyId:
      'Sulawesi Selatan dan Sumatera Utara memiliki median waktu rujukan >28 hari. Tele-triase foto lesi mukosa antara dokter gigi Puskesmas dan Sp.PM tipe A dapat menurunkan rujukan tertunda.',
    bodyEn:
      'South Sulawesi and North Sumatra show >28 median referral days. Lesion-photo tele-triage between Puskesmas dentists and Type-A Sp.PM hubs can cut drop-off.',
  },
  {
    id: 'rec-3',
    titleId: 'Pelatihan Kader Prolanis & Posyandu untuk Deteksi Mulut Kering',
    titleEn: 'Train Prolanis & Posyandu Cadres on Chronic Dry-Mouth Screening',
    bodyId:
      'Skor literasi kader melonjak +34 poin pasca pelatihan singkat. Kader dapat menjaring perempuan usia produktif dan lansia sebelum karies servikal rampan terjadi.',
    bodyEn:
      'Cadre literacy rose +34 points post-training. Trained cadres effectively screen women of reproductive age and older adults before rampant cervical caries develops.',
  },
];
