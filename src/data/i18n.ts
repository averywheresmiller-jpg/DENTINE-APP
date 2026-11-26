import { Lang } from '../types';

export const copy: Record<
  Lang,
  {
    appTagline: string;
    offlineActive: string;
    onlineMode: string;
    lowBwActive: string;
    standardBw: string;
    switchRole: string;
    disclaimerShort: string;
    disclaimerFull: string;
    consent: {
      badge: string;
      title: string;
      subtitle: string;
      pdpTitle: string;
      pdpBody: string;
      check1: string;
      check2: string;
      agreeBtn: string;
      skipNote: string;
    };
    onboarding: {
      skip: string;
      next: string;
      start: string;
      loopLabel: string;
      slides: {
        step: string;
        title: string;
        body: string;
        highlight: string;
      }[];
    };
    roleSelect: {
      title: string;
      subtitle: string;
      roles: {
        id: 'public' | 'dentist' | 'policy';
        title: string;
        subtitle: string;
        cta: string;
      }[];
      replayIntro: string;
    };
    nav: {
      public: { home: string; check: string; learn: string; community: string };
      dentist: { patients: string; screen: string; referral: string; followup: string };
      policy: { overview: string; trends: string; funnel: string; regions: string };
    };
    public: {
      heroHeadline: string;
      heroSub: string;
      btnCheck: string;
      btnLearn: string;
      btnClinic: string;
      focusTitle: string;
      focusPrimary: string;
      focusSecondary: string;
      diagnosedBannerTitle: string;
      diagnosedBannerCta: string;
      checkTitle: string;
      checkProgress: string;
      yes: string;
      no: string;
      back: string;
      resetCheck: string;
      resultLow: string;
      resultModerate: string;
      resultHigh: string;
      resultSummaryLow: string;
      resultSummaryModerate: string;
      resultSummaryHigh: string;
      triggeredTitle: string;
      noFlagsTriggered: string;
      visitDentistCta: string;
      qrTitle: string;
      qrSub: string;
      copyClinicCode: string;
      clinicModalTitle: string;
      clinicModalSub: string;
      bookVisit: string;
      learnTitle: string;
      learnSub: string;
      completedLabel: string;
      openModule: string;
      markDone: string;
      gameBadge: string;
      gameTitle: string;
      gameSub: string;
      gamePlayBtn: string;
      communityTitle: string;
      tabEvents: string;
      tabDiagnosed: string;
      upcomingEvents: string;
      patientStories: string;
      remindMe: string;
      reminded: string;
      share: string;
      diagnosedCareTitle: string;
      dryMouthTipsTitle: string;
      peerSupportTitle: string;
      joinGroup: string;
    };
    dentist: {
      patientListTitle: string;
      searchPlaceholder: string;
      newScreeningBtn: string;
      filterAll: string;
      filterHigh: string;
      filterMod: string;
      filterLow: string;
      riskHigh: string;
      riskMod: string;
      riskLow: string;
      screeningTitle: string;
      screeningSub: string;
      patientInfoSection: string;
      nameLabel: string;
      ageLabel: string;
      sexLabel: string;
      female: string;
      male: string;
      bpjsLabel: string;
      oralRedFlagsSection: string;
      riskContextSection: string;
      photoSection: string;
      uploadPhotoBtn: string;
      useSampleDiagramBtn: string;
      calculateScoreBtn: string;
      resultTitle: string;
      scoreLabel: string;
      triggeredFlagsLabel: string;
      suspectedFocusLabel: string;
      createReferralBtn: string;
      backToPatients: string;
      referralTitle: string;
      referralPathwayLabel: string;
      letterTitle: string;
      downloadPdfBtn: string;
      nearestFacilitiesTitle: string;
      selectFacility: string;
      selectedFacility: string;
      followupTitle: string;
      followupSub: string;
      overdueTag: string;
      advanceStageBtn: string;
      logReminderBtn: string;
      stages: {
        screened: string;
        referred: string;
        booked: string;
        seen: string;
        diagnosed: string;
      };
    };
    policy: {
      dummyBanner: string;
      title: string;
      provinceFilter: string;
      cityFilter: string;
      dateRangeFilter: string;
      kpiScreened: string;
      kpiHighRisk: string;
      kpiReferrals: string;
      kpiCompletion: string;
      kpiMedianDays: string;
      daysUnit: string;
      chartMonthly: string;
      chartKnowledge: string;
      chartCampaign: string;
      chartFunnel: string;
      chartProvince: string;
      heatmapTitle: string;
      insightsTitle: string;
    };
  }
> = {
  id: {
    appTagline: 'Deteksi Dini Autoimun via Rongga Mulut',
    offlineActive: 'Mode Offline Aktif',
    onlineMode: 'Terhubung',
    lowBwActive: 'Hemat Data',
    standardBw: 'Standar',
    switchRole: 'Ganti Peran',
    disclaimerShort: 'Alat bantu keputusan, bukan diagnosis.',
    disclaimerFull:
      'ALAT BANTU KEPUTUSAN SAJA: OralFlag menandai tanda risiko awal dan memfasilitasi rujukan, tidak pernah menegakkan diagnosis medis. Konsultasikan ke dokter gigi atau dokter spesialis.',
    consent: {
      badge: 'Kepatuhan UU PDP No. 27/2022',
      title: 'Privasi & Persetujuan Data Kesehatan',
      subtitle:
        'OralFlag menjaga keamanan data gejala dan pemeriksaan rongga mulut Anda dengan prinsip persetujuan eksplisit.',
      pdpTitle: 'Perlindungan Data Pribadi (UU PDP Indonesia)',
      pdpBody:
        'Data skrining disimpan lokal di perangkat (mendukung Mode Offline) dan hanya dibagikan ke fasilitas rujukan BPJS atau dianonimkan untuk pemetaan Kemenkes/Dinkes bila Anda menyetujuinya.',
      check1:
        'Saya memahami OralFlag adalah alat bantu keputusan, bukan diagnosis medis, dan menyetujui pemrosesan skrining awal.',
      check2:
        'Izinkan penggunaan data anonim (tanpa identitas) untuk pemetaan kebijakan kesehatan nasional (Opsional).',
      agreeBtn: 'Setuju & Lanjutkan',
      skipNote: 'Anda dapat menarik persetujuan kapan saja melalui pengaturan.',
    },
    onboarding: {
      skip: 'Lewati',
      next: 'Lanjut',
      start: 'Pilih Peran',
      loopLabel: 'Ekosistem Terpadu OralFlag',
      slides: [
        {
          step: '01 · Sadar & Deteksi',
          title: 'Mulut Anda Menyimpan Sinyal Awal Autoimun',
          body: 'Mulut kering kronis dan sariawan berulang sering menjadi gejala awal SLE (Lupus) dan Sindrom Sjögren sebelum komplikasi organ terjadi.',
          highlight: 'Sadar → Deteksi 5 Menit',
        },
        {
          step: '02 · Rujukan Berjenjang BPJS',
          title: 'Menghubungkan Dokter Gigi ke Reumatolog',
          body: 'Dokter gigi atau kader di Puskesmas menandai red flag rongga mulut dan membuat surat rujukan terstruktur melalui alur FKTP → FKRTL BPJS.',
          highlight: 'Deteksi → Rujukan Terarah',
        },
        {
          step: '03 · Tindak Lanjut & Kebijakan',
          title: 'Tidak Ada Pasien yang Terputus di Tengah Jalan',
          body: 'Pelacakan kepatuhan rujukan membantu pasien sampai ke Reumatolog & Sp.PM, sementara data agregat anonim membantu Kemenkes & Dinkes.',
          highlight: 'Pantau → Kebijakan Nasional',
        },
      ],
    },
    roleSelect: {
      title: 'Pilih Peran Anda',
      subtitle:
        'OralFlag menghubungkan masyarakat, tenaga kesehatan gigi, dan pembuat kebijakan dalam satu sistem terpadu.',
      roles: [
        {
          id: 'public',
          title: 'Masyarakat Umum',
          subtitle: 'Cek gejala mandiri, modul edukasi autoimun, dan cari klinik mitra BPJS.',
          cta: 'Masuk sebagai Masyarakat',
        },
        {
          id: 'dentist',
          title: 'Dokter Gigi / Perawat Gigi / Kader',
          subtitle: 'Daftar pasien, skrining red flag 5 menit, rujukan BPJS, dan pelacakan.',
          cta: 'Masuk sebagai Nakes / Kader',
        },
        {
          id: 'policy',
          title: 'Pembuat Kebijakan (Kemenkes / Dinkes)',
          subtitle: 'Dasbor epidemiologi skrining, corong rujukan, dan rekomendasi kebijakan.',
          cta: 'Masuk sebagai Pembuat Kebijakan',
        },
      ],
      replayIntro: 'Lihat Ulang Persetujuan & Pengenalan',
    },
    nav: {
      public: { home: 'Beranda', check: 'Cek Gejala', learn: 'Belajar', community: 'Komunitas' },
      dentist: { patients: 'Pasien', screen: 'Skrining', referral: 'Rujukan', followup: 'Pantau' },
      policy: { overview: 'Ringkasan', trends: 'Tren', funnel: 'Rujukan', regions: 'Wilayah' },
    },
    public: {
      heroHeadline: 'Mulut kering terus? Sariawan berulang? Bisa jadi tanda awal penyakit autoimun.',
      heroSub:
        'Kenali sinyal awal di rongga mulut untuk deteksi dini SLE (Lupus) dan Sindrom Sjögren.',
      btnCheck: 'Cek Gejala Saya',
      btnLearn: 'Belajar',
      btnClinic: 'Cari Klinik',
      focusTitle: 'Fokus Kondisi Autoimun',
      focusPrimary: 'Utama: SLE (Lupus) & Sindrom Sjögren',
      focusSecondary:
        'Kondisi terkait di mulut: Artritis Reumatoid, Oral Lichen Planus, dan Pemfigus.',
      diagnosedBannerTitle: 'Sudah terdiagnosis autoimun?',
      diagnosedBannerCta: 'Panduan Perawatan Mulut',
      checkTitle: 'Cek Gejala Mandiri',
      checkProgress: 'Pertanyaan',
      yes: 'Ya',
      no: 'Tidak',
      back: 'Kembali',
      resetCheck: 'Ulangi Kuesioner',
      resultLow: 'Risiko Rendah',
      resultModerate: 'Risiko Sedang',
      resultHigh: 'Risiko Tinggi (Perlu Evaluasi)',
      resultSummaryLow:
        'Saat ini tidak banyak tanda awal autoimun di rongga mulut. Tetap jaga kebersihan gigi dan periksa rutin 6 bulan sekali.',
      resultSummaryModerate:
        'Terdapat beberapa keluhan mulut atau sendi yang perlu diperhatikan. Disarankan berkonsultasi dengan dokter gigi di Puskesmas atau klinik terdekat.',
      resultSummaryHigh:
        'Beberapa tanda red flag rongga mulut dan gejala sistemik terdeteksi. Segera jadwalkan pemeriksaan dengan dokter gigi untuk evaluasi lanjutan.',
      triggeredTitle: 'Gejala yang Terdeteksi',
      noFlagsTriggered: 'Tidak ada gejala risiko utama yang dipilih.',
      visitDentistCta: 'Kunjungi dokter gigi',
      qrTitle: 'Kode QR Klinik Terdekat',
      qrSub: 'Tunjukkan kode ini saat mendaftar di loket gigi Puskesmas / Klinik Mitra BPJS.',
      copyClinicCode: 'Salin Kode Rujukan Mandiri',
      clinicModalTitle: 'Klinik Gigi Mitra OralFlag & BPJS',
      clinicModalSub: 'Pilih fasilitas kesehatan terdekat untuk pemeriksaan mulut:',
      bookVisit: 'Pilih Klinik & Lihat QR',
      learnTitle: 'Pusat Belajar Autoimun',
      learnSub: 'Pahami kaitan kesehatan mulut dan sistem imun dalam modul singkat.',
      completedLabel: 'Selesai',
      openModule: 'Buka Modul',
      markDone: 'Tandai Selesai',
      gameBadge: 'Konseptual / Edukatif',
      gameTitle: 'Mini Game: Lindungi Gigimu',
      gameSub:
        'Teaser tower-defense edukatif: bantu nanobot medis melindungi enamel gigi dari serangan plak akibat mulut kering.',
      gamePlayBtn: 'Mainkan Demo',
      communityTitle: 'Komunitas & Dukungan Pasien',
      tabEvents: 'Kampanye & Cerita',
      tabDiagnosed: 'Untuk Pasien Terdiagnosis',
      upcomingEvents: 'Agenda Kampanye Mendatang',
      patientStories: 'Kisah Penyintas',
      remindMe: 'Ingatkan Saya',
      reminded: 'Terjadwal',
      share: 'Bagikan',
      diagnosedCareTitle: 'Pengingat Perawatan Mulut Harian',
      dryMouthTipsTitle: 'Tips Mengatasi Mulut Kering',
      peerSupportTitle: 'Grup Dukungan Sebaya',
      joinGroup: 'Gabung Komunitas',
    },
    dentist: {
      patientListTitle: 'Daftar Pasien Skrining',
      searchPlaceholder: 'Cari nama atau No. BPJS...',
      newScreeningBtn: 'Skrining Baru',
      filterAll: 'Semua',
      filterHigh: 'Tinggi',
      filterMod: 'Sedang',
      filterLow: 'Rendah',
      riskHigh: 'Risiko Tinggi',
      riskMod: 'Risiko Sedang',
      riskLow: 'Risiko Rendah',
      screeningTitle: 'Skrining Red Flag Oral (5 Menit)',
      screeningSub: 'Alat bantu keputusan klinis untuk Dokter Gigi, Perawat Gigi, dan Kader.',
      patientInfoSection: 'Identitas Pasien',
      nameLabel: 'Nama Lengkap',
      ageLabel: 'Usia',
      sexLabel: 'Jenis Kelamin',
      female: 'Perempuan',
      male: 'Laki-laki',
      bpjsLabel: 'No. Kartu BPJS (Opsional)',
      oralRedFlagsSection: 'Daftar Periksa Red Flag Rongga Mulut',
      riskContextSection: 'Konteks Risiko Sistemik',
      photoSection: 'Dokumentasi Foto Lesi / Mukosa',
      uploadPhotoBtn: 'Unggah / Ambil Foto',
      useSampleDiagramBtn: 'Gunakan Peta Klinis Contoh',
      calculateScoreBtn: 'Hitung Skor & Lihat Hasil',
      resultTitle: 'Hasil Evaluasi Keputusan Klinis',
      scoreLabel: 'Skor Risiko OralFlag',
      triggeredFlagsLabel: 'Red Flag & Faktor Pemicu',
      suspectedFocusLabel: 'Fokus Evaluasi Spesialis Disarankan',
      createReferralBtn: 'Buka Jalur Rujukan BPJS',
      backToPatients: 'Kembali ke Daftar Pasien',
      referralTitle: 'Jalur Rujukan Berjenjang BPJS',
      referralPathwayLabel: 'Alur FKTP → FKRTL → Subspesialis',
      letterTitle: 'Pratinjau Surat Rujukan Otomatis',
      downloadPdfBtn: 'Unduh PDF',
      nearestFacilitiesTitle: 'FKRTL Terdekat dengan Reumatolog & Sp.PM',
      selectFacility: 'Pilih RS Tujuan',
      selectedFacility: 'RS Tujuan Dipilih',
      followupTitle: 'Pelacak Tindak Lanjut Pasien',
      followupSub: 'Pantau kepatuhan rujukan agar pasien tidak hilang dari pemantauan.',
      overdueTag: 'Terlambat',
      advanceStageBtn: 'Majukan Tahap',
      logReminderBtn: 'Kirim Pengingat Kader',
      stages: {
        screened: 'Terskrining',
        referred: 'Dirujuk',
        booked: 'Jadwal Dibuat',
        seen: 'Diperiksa Spesialis',
        diagnosed: 'Terdiagnosis',
      },
    },
    policy: {
      dummyBanner: 'DATA DUMMY – HANYA UNTUK ILUSTRASI (DUMMY DATA – FOR ILLUSTRATION ONLY)',
      title: 'Dasbor Kebijakan Nasional OralFlag',
      provinceFilter: 'Provinsi',
      cityFilter: 'Kota / Kab',
      dateRangeFilter: 'Rentang Waktu',
      kpiScreened: 'Total Diskrining',
      kpiHighRisk: 'Risiko Tinggi',
      kpiReferrals: 'Rujukan Dibuat',
      kpiCompletion: 'Rujukan Selesai',
      kpiMedianDays: 'Median ke Spesialis',
      daysUnit: 'hari',
      chartMonthly: 'Skrining Bulanan vs Risiko Tinggi',
      chartKnowledge: 'Skor Literasi Pra vs Pasca Kampanye',
      chartCampaign: 'Jangkauan Kampanye Edukasi',
      chartFunnel: 'Corong Rujukan Nasional BPJS',
      chartProvince: 'Peringkat Skrining per Provinsi',
      heatmapTitle: 'Peta Intensitas Skrining & Penyelesaian Rujukan',
      insightsTitle: 'Rekomendasi Kebijakan Strategis',
    },
  },
  en: {
    appTagline: 'Oral-Sign Autoimmune Early Detection',
    offlineActive: 'Offline Mode Active',
    onlineMode: 'Connected',
    lowBwActive: 'Low-Bandwidth',
    standardBw: 'Standard',
    switchRole: 'Switch Role',
    disclaimerShort: 'Decision support only, never diagnoses.',
    disclaimerFull:
      'DECISION SUPPORT ONLY: OralFlag flags early risk signs and facilitates referral; it never makes a medical diagnosis. Consult a dentist or specialist for clinical confirmation.',
    consent: {
      badge: 'Indonesia PDP Law No. 27/2022 Compliant',
      title: 'Health Data Privacy & Consent',
      subtitle:
        'OralFlag protects your oral screening and symptom records with explicit consent-first controls.',
      pdpTitle: 'Personal Data Protection (UU PDP Indonesia)',
      pdpBody:
        'Screening records are stored locally on your device (Offline-ready) and shared with BPJS referral facilities or anonymized for Kemenkes/Dinkes mapping only with your permission.',
      check1:
        'I understand OralFlag is a decision-support tool, not a diagnosis, and consent to processing my screening responses.',
      check2:
        'Allow anonymized, de-identified metrics to support national public health mapping (Optional).',
      agreeBtn: 'Agree & Continue',
      skipNote: 'You can withdraw consent anytime in prototype settings.',
    },
    onboarding: {
      skip: 'Skip',
      next: 'Next',
      start: 'Choose Role',
      loopLabel: 'OralFlag Closed-Loop System',
      slides: [
        {
          step: '01 · Awareness & Detection',
          title: 'The Mouth Reveals Early Autoimmune Clues',
          body: 'Chronic dry mouth and recurring ulcers are often early warning signs of SLE (Lupus) and Sjögren’s syndrome before major organ flares.',
          highlight: 'Awareness → 5-Min Detection',
        },
        {
          step: '02 · BPJS Tiered Referral',
          title: 'Connecting Dentists to Rheumatologists',
          body: 'Puskesmas dentists and cadres flag oral red flags and generate structured referrals across Indonesia’s FKTP → FKRTL BPJS pathway.',
          highlight: 'Detection → Guided Referral',
        },
        {
          step: '03 · Follow-up & Policy',
          title: 'Closing the Gap from Chairside to Specialist',
          body: 'Stage tracking catches overdue referrals early while anonymized provincial analytics guide Kemenkes & Dinkes resource allocation.',
          highlight: 'Follow-up → National Policy',
        },
      ],
    },
    roleSelect: {
      title: 'Select Your Role',
      subtitle:
        'OralFlag unites the public, dental teams, and health policy makers in one connected workflow.',
      roles: [
        {
          id: 'public',
          title: 'Public (Awareness)',
          subtitle: 'Self-check oral symptoms, bite-sized learning modules, and find BPJS clinics.',
          cta: 'Enter as Public User',
        },
        {
          id: 'dentist',
          title: 'Dentist / Dental Nurse / Cadre',
          subtitle: 'Patient registry, 5-minute red-flag checklist, BPJS referral letter, and tracker.',
          cta: 'Enter as Clinician / Cadre',
        },
        {
          id: 'policy',
          title: 'Policy Maker (Kemenkes / Dinkes)',
          subtitle: 'National screening KPIs, referral funnel, province heatmap, and policy insights.',
          cta: 'Enter as Policy Maker',
        },
      ],
      replayIntro: 'Replay Privacy Consent & Onboarding',
    },
    nav: {
      public: { home: 'Home', check: 'Self-Check', learn: 'Learn', community: 'Community' },
      dentist: { patients: 'Patients', screen: 'Screening', referral: 'Referral', followup: 'Follow-up' },
      policy: { overview: 'Overview', trends: 'Trends', funnel: 'Funnel', regions: 'Regions' },
    },
    public: {
      heroHeadline: 'Persistent dry mouth? Recurring ulcers? Could be early signs of autoimmune disease.',
      heroSub:
        'Spot oral warning signals early for SLE (Lupus) and Sjögren’s syndrome.',
      btnCheck: 'Check My Symptoms',
      btnLearn: 'Learn',
      btnClinic: 'Find a Clinic',
      focusTitle: 'Autoimmune Focus Conditions',
      focusPrimary: 'Primary: SLE (Lupus) & Sjögren’s Syndrome',
      focusSecondary:
        'Secondary oral manifestations: Rheumatoid Arthritis, Oral Lichen Planus, Pemphigus.',
      diagnosedBannerTitle: 'Already diagnosed with an autoimmune condition?',
      diagnosedBannerCta: 'Oral Care Guide',
      checkTitle: 'Symptom Self-Check',
      checkProgress: 'Question',
      yes: 'Yes',
      no: 'No',
      back: 'Back',
      resetCheck: 'Restart Check',
      resultLow: 'Low Risk',
      resultModerate: 'Moderate Risk',
      resultHigh: 'High Risk (Needs Evaluation)',
      resultSummaryLow:
        'Few early oral autoimmune warning signs reported. Continue daily oral hygiene and routine 6-month dental checkups.',
      resultSummaryModerate:
        'Several oral or joint symptoms merit attention. We recommend visiting a dentist at your nearest Puskesmas or BPJS clinic.',
      resultSummaryHigh:
        'Multiple oral red flags and systemic symptoms were flagged. Please schedule a dental examination promptly for structured evaluation.',
      triggeredTitle: 'Flagged Symptoms',
      noFlagsTriggered: 'No primary risk symptoms selected.',
      visitDentistCta: 'Visit a dentist',
      qrTitle: 'Nearest Participating Clinic QR',
      qrSub: 'Show this code at the Puskesmas / BPJS partner dental counter.',
      copyClinicCode: 'Copy Self-Check Reference',
      clinicModalTitle: 'OralFlag & BPJS Partner Dental Clinics',
      clinicModalSub: 'Choose a nearby clinic for oral assessment:',
      bookVisit: 'Select Clinic & Show QR',
      learnTitle: 'Autoimmune Learn Hub',
      learnSub: 'Understand how oral health reflects immune balance in concise modules.',
      completedLabel: 'Completed',
      openModule: 'Open Module',
      markDone: 'Mark Complete',
      gameBadge: 'Conceptual / Educational',
      gameTitle: 'Mini Game: Protect Your Teeth',
      gameSub:
        'Educational tower-defense teaser: deploy medical nanobots to shield tooth enamel from dry-mouth plaque waves.',
      gamePlayBtn: 'Play Teaser',
      communityTitle: 'Community & Patient Support',
      tabEvents: 'Campaigns & Stories',
      tabDiagnosed: 'Diagnosed Care',
      upcomingEvents: 'Upcoming Campaigns',
      patientStories: 'Patient Stories',
      remindMe: 'Remind Me',
      reminded: 'Saved',
      share: 'Share',
      diagnosedCareTitle: 'Daily Oral Care Reminders',
      dryMouthTipsTitle: 'Dry-Mouth Relief Tips',
      peerSupportTitle: 'Peer Support Groups',
      joinGroup: 'Join Group',
    },
    dentist: {
      patientListTitle: 'Screened Patients',
      searchPlaceholder: 'Search name or BPJS ID...',
      newScreeningBtn: 'New Screening',
      filterAll: 'All',
      filterHigh: 'High',
      filterMod: 'Moderate',
      filterLow: 'Low',
      riskHigh: 'High Risk',
      riskMod: 'Moderate Risk',
      riskLow: 'Low Risk',
      screeningTitle: '5-Minute Oral Red-Flag Screening',
      screeningSub: 'Clinical decision support for Dentists, Dental Nurses, and Cadres.',
      patientInfoSection: 'Patient Details',
      nameLabel: 'Full Name',
      ageLabel: 'Age',
      sexLabel: 'Sex',
      female: 'Female',
      male: 'Male',
      bpjsLabel: 'BPJS Card No. (Optional)',
      oralRedFlagsSection: 'Oral Red-Flag Checklist',
      riskContextSection: 'Systemic Risk Context',
      photoSection: 'Lesion / Mucosa Photo Documentation',
      uploadPhotoBtn: 'Upload / Capture Photo',
      useSampleDiagramBtn: 'Use Clinical Map Sample',
      calculateScoreBtn: 'Calculate Risk & View Result',
      resultTitle: 'Clinical Decision Support Result',
      scoreLabel: 'OralFlag Risk Index',
      triggeredFlagsLabel: 'Triggered Red Flags & Context',
      suspectedFocusLabel: 'Suggested Specialist Workup Focus',
      createReferralBtn: 'Open BPJS Referral Pathway',
      backToPatients: 'Back to Patient List',
      referralTitle: 'BPJS Tiered Referral Pathway',
      referralPathwayLabel: 'FKTP → FKRTL → Subspecialist Flow',
      letterTitle: 'Auto-Generated Referral Letter Preview',
      downloadPdfBtn: 'Download PDF',
      nearestFacilitiesTitle: 'Nearest Facilities with Rheumatologist & Sp.PM',
      selectFacility: 'Select Facility',
      selectedFacility: 'Selected Facility',
      followupTitle: 'Patient Follow-Up Tracker',
      followupSub: 'Monitor referral milestones and catch overdue appointments early.',
      overdueTag: 'Overdue',
      advanceStageBtn: 'Advance Stage',
      logReminderBtn: 'Send Cadre Reminder',
      stages: {
        screened: 'Screened',
        referred: 'Referred',
        booked: 'Booked',
        seen: 'Seen by Specialist',
        diagnosed: 'Diagnosed',
      },
    },
    policy: {
      dummyBanner: 'DUMMY DATA – FOR ILLUSTRATION ONLY',
      title: 'OralFlag National Policy Dashboard',
      provinceFilter: 'Province',
      cityFilter: 'City / Regency',
      dateRangeFilter: 'Date Range',
      kpiScreened: 'Total Screened',
      kpiHighRisk: 'High-Risk Flagged',
      kpiReferrals: 'Referrals Made',
      kpiCompletion: 'Referral Completion',
      kpiMedianDays: 'Median Days to Specialist',
      daysUnit: 'days',
      chartMonthly: 'Monthly Screenings vs High-Risk Flagged',
      chartKnowledge: 'Pre vs Post Campaign Knowledge Score',
      chartCampaign: 'Campaign Reach by Channel',
      chartFunnel: 'BPJS National Referral Funnel',
      chartProvince: 'Ranked Screenings by Province',
      heatmapTitle: 'Provincial Screening Density & Completion Grid',
      insightsTitle: 'Strategic Policy Insights',
    },
  },
};
