import type { Messages } from './fr';

/** Textes de l'interface en anglais. */
const en: Messages = {
  meta: {
    title: 'SkinTrack — Continuous Biochemical Monitoring (Lactate & Troponin)',
  },
  nav: {
    subtitle: 'Continuous Biochemical Monitoring (Lactate & Troponin)',
    navAria: 'Main navigation',
    mobileNavAria: 'Mobile navigation',
    links: [
      {
        href: '#probleme',
        label: 'Challenge',
      },
      {
        href: '#technologie',
        label: 'Technology',
      },
      {
        href: '#parcours',
        label: 'Workflow',
      },
      {
        href: '#pour-qui',
        label: 'Who it’s for',
      },
      {
        href: '#rse',
        label: 'CSR Commitments',
      },
      {
        href: '#equipe',
        label: 'Team',
      },
    ],
    cta: 'Request a demo',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    langToggleAria: 'Switch language between French, English, and German',
    logoAlt: 'SkinTrack (ST) logo with copper ECG trace',
  },
  hero: {
    kicker: 'Connected medical device · High-risk cardiac & non-cardiac post-operative care',
    title: 'Continuous, painless monitoring of interstitial lactate and troponin for 72 hours.',
    descPrefix: 'SkinTrack combines a ',
    descBaseBold: 'sterile disposable microneedle adhesive base replaced every 3 days (72h)',
    descMiddle: ' with a ',
    descModuleBold: 'compact reusable clip-on electronics module',
    descSuffix:
      ', lowering cost and medical waste. Telemetry flows over Sub-GHz / IEEE 802.15.4g to wall-outlet ward relays, then directly to the nursing PC application and hospital EHR.',
    ctaTech: 'Explore the technology',
    ctaClinical: 'View clinical challenge',
    trustItems: [
      'Superficial dermis access (~600 µm)',
      'Zero personal clinician phones',
      'Certified HDS health hosting',
    ],
    stationBadge: 'Live Simulation · HDS',
    stationTitle: 'Nursing PC Workstation • Room 204 (Day +2)',
    stationSubtitle: 'Select a clinical state to observe live PC & EHR updates',
    statesGroupLabel: 'Simulate 3 clinical states on the nursing workstation',
    troponinLabel: 'Troponin hs-cTn',
    lactateLabel: 'Interstitial Lactate',
    curveCaption: 'Time-aligned interstitial kinetics (H0 → H48)',
    curveDelta: 'Day +2 · Bed 204',
    curveAria:
      'Dynamic interstitial lactate and troponin curves updating for the selected clinical state',
    legendLactate: 'Lactate (mmol/L)',
    legendTroponin: 'Troponin (ng/L)',
    lagLabel: 'Lag aligned',
  },
  need: {
    kicker: '01 · The clinical challenge (High-risk peri- & post-operative care)',
    heading: 'Maintain continuous Day 0–7 vigilance without repeated blood draws',
    intro:
      'Following cardiac or major high-risk non-cardiac surgery, intermittent blood panels leave clinical blind spots while straining bedside care.',
    comparativeKicker: 'Clinical & technological shift',
    comparativeTitle: 'What changes with SkinTrack',
    comparativeSubtitle: '4 concrete breakthroughs at the bedside and nursing station',
    lactateBadge: 'Biomarker 01 · Enzymatic channel',
    lactateTitle: 'Interstitial Lactate',
    lactateBody1: 'Early indicator of ',
    lactateBold1: 'tissue perfusion',
    lactateBody2: ' and ',
    lactateBold2: 'metabolic stress',
    lactateBody3:
      '. Continuous clearance tracking detects occult hypoperfusion well before overt clinical decompensation.',
    lactateUnit: 'Unit: mmol/L',
    lactateLag: 'Lag: ~5 min',
    troponinBadge: 'Biomarker 02 · E-AB aptasensor',
    troponinTitle: 'Interstitial Troponin',
    troponinBody1: 'Gold-standard marker of ',
    troponinBold: 'myocardial injury and strain',
    troponinBody2:
      '. Continuous kinetics reveal secondary rises or abnormal plateaus that remain asymptomatic under post-op analgesia.',
    troponinUnit: 'Unit: ng/L',
    troponinLag: 'Lag: 30 – 60 min',
    labBadge: 'Hospital positioning',
    labTitle: 'Complementing standard lab panels',
    labIntro:
      'SkinTrack does not replace essential reference bloodwork; it bridges the silent blind spot between intermittent draws:',
    windowTitle: 'Post-operative monitoring window (Day 0 to Day 7)',
    windowSub: 'Select a clinical phase to inspect the continuous monitoring benefit',
    windowTabsAria: 'Post-operative monitoring phases',
    clinicalGainLabel: 'Direct clinical benefit',
    contextLabel: 'Pathophysiological context',
    windows: {
      j0_h72: {
        tabLabel: 'Day 0 – H72 (Critical)',
        label: 'Day 0 – H72 · Immediate critical phase',
        period: '0 to 72 hours post-operatively',
        focus:
          'Continuous surveillance immediately post-OR via the sterile 72h adhesive base and reusable clip-on electronics pod.',
        clinicalGain:
          'Immediate detection of impaired lactate clearance and silent perioperative myocardial injury.',
        detail:
          'Most hemodynamic instabilities, occult hypoperfusion episodes, and MINS events happen within the first 72 hours—often between blood draws spaced 4 to 6 hours apart.',
      },
      j3_j7: {
        tabLabel: 'Day 3 – 7 (Extended)',
        label: 'Day 3 – 7 · Extended ward vigilance',
        period: '3 to 7 days post-operatively',
        focus:
          'Economical and eco-friendly renewal on Day 3: only the sterile microneedle base is replaced while re-clipping the same electronics pod.',
        clinicalGain:
          'Early identification of late rebounds (early sepsis, ischemic complication) without repeated blood sampling.',
        detail:
          'Across cardiac or major non-cardiac surgery (vascular, digestive, thoracic), step-down or ward monitoring through Day 7 gains continuous telemetry right at the nursing station.',
      },
    },
  },
  tech: {
    kicker: '02 · Technology & Prototype (72h sterile base & clip-on module)',
    heading: 'Four modular building blocks uniting a 72h disposable base and reusable electronics',
    intro:
      'Explore each engineering layer of SkinTrack: a sterile adhesive microneedle base replaced every 3 days and a compact reusable clip-on module communicating over Sub-GHz / IEEE 802.15.4g.',
    tablistAria: 'SkinTrack technological building blocks',
    brickPrefix: 'Module',
    brickContext: 'SkinTrack Architecture',
    protoEyebrow: 'Physical design & assembly',
    protoTitle: 'The Two-Part SkinTrack Prototype',
    protoZoomBtn: 'Enlarge prototype',
    protoImgAria: 'Open SkinTrack prototype schematic in full-screen lightbox',
    protoImgAlt:
      'Detailed schematic of the SkinTrack prototype showing the ultra-thin adhesive patch with troponin and lactate microneedles, reusable clip-on smart sensor, and discreet wear on skin',
    protoCaption:
      'This visual showcases the two-part architecture: disposable 72h microneedle base and reusable clip-on smart sensor linking via BLE to ward wall-outlet relays, nursing PC app, and hospital EHR.',
    protoPointsEyebrow: 'The Prototype · Key Highlights',
    protoPointsTitle: 'Clinical ergonomics & modular craft',
    protoPointsIntro:
      'Engineered for post-operative patient comfort and effortless bedside handling by nursing staff:',
    protoBullets: [
      {
        title: 'Painless skin wear without repeated blood draws',
        detail:
          'Ultra-thin, discreet adhesive patch with superficial microneedles reaching interstitial fluid without vascular puncture.',
        dotColor: '#2A9D8F',
      },
      {
        title: 'Isolated Lactate & Troponin channels',
        detail:
          'Two physically separated microneedle arrays ensuring simultaneous, interference-free measurement of both biomarkers.',
        dotColor: '#C88259',
      },
      {
        title: 'Eco-designed & cost-effective clip-on pod',
        detail:
          'The smart sensor snaps effortlessly onto the sterile 72h disposable base, slashing per-patient costs and electronic waste.',
        dotColor: '#0A3D42',
      },
      {
        title: 'Wireless link to the nursing station',
        detail:
          'Continuous telemetry to ward wall-outlet relays, the nursing PC workstation, and the HDS-certified Electronic Health Record.',
        dotColor: '#2A9D8F',
      },
    ],
    protoInspectLink: 'Inspect full-resolution view',
    protoWorkflowLink: 'View hospital workflow →',
    modalTitle: 'SkinTrack Prototype — Detailed View',
    modalSubtitle:
      'Ultra-thin adhesive patch (72h), Troponin & Lactate microneedles, and clip-on smart sensor',
    modalCloseAria: 'Close prototype preview',
    modalCloseText: 'Close',
    modalAlt:
      'Enlarged SkinTrack prototype view illustrating separated components, troponin and lactate microneedles, clipping assembly, and skin appearance',
    modalCaption:
      'Two-part architecture: disposable 72h microneedle base and reusable clip-on smart sensor connected via BLE to ward wall-outlet relays, nursing PC app, and EHR.',
    simTitle: 'Kinetic & lag-time alignment simulator (AI)',
    simHint: 'Select a clinical scenario or hourly timestamp (H0–H72)',
    simNormalBtn: 'Normal clearance',
    simReboundBtn: 'Critical rebound',
    simLactateAligned: 'Aligned Lactate (~{min} min lag)',
    simTroponinAligned: 'Aligned Troponin (~{min} min lag)',
    diagram: {
      ifaceHeader: 'Skin cross-section · Depth 500–800 µm (~600 µm)',
      ifaceTag: 'Multiplexed',
      ifaceAria:
        'Cross-section showing 600-micron microneedles reaching the superficial dermis without hitting deep nerves or blood vessels',
      ifaceTopBar: '72h sterile base · Isolated conductive zones (Gold / Carbon)',
      ifaceEpidermis: 'Epidermis (0 – 100 µm)',
      ifaceDermis: 'Superficial dermis · Interstitial fluid',
      ifaceLactateZone: 'Lactate Zone',
      ifaceTroponinZone: 'Troponin Zone',
      ifaceDeepTissue: 'Blood capillaries & deep nerve endings (untouched)',
      ifaceFooter:
        'The 500–800 µm geometry guarantees painless, bloodless interstitial sampling with zero vascular puncture.',
      bioHeader: 'Dual transduction & 72h anti-biofouling barrier',
      bioAria:
        'Dual electrochemical biosensor diagram showing enzymatic LOx lactate channel and gold E-AB DNA troponin channel beneath an anti-biofouling membrane',
      bioMembrane: 'Semi-permeable anti-biofouling membrane (72h stability)',
      bioLacTitle: 'Lactate Channel (mmol/L)',
      bioLacSub: 'Enzymatic · Lactate Oxidase',
      bioLacFoot: 'Proportional amperometric current',
      bioTropTitle: 'Troponin Channel (ng/L)',
      bioTropSub: 'E-AB Aptasensor · DNA on gold',
      bioTropFoot: 'DNA folding · Reagent-free',
      bioFooter:
        'Two independent sensing chemistries tailored to lactate (mmol/L) and troponin (ng/L) physiological ranges.',
      elecHeader: '2-part architecture: clip-on module + 72h sterile base',
      elecTag: 'Cost- & eco-optimized',
      elecUpperTag: 'Upper module · Clip-on housing',
      elecUpperTitle: 'Sealed reusable & disinfectable electronics',
      elecReusable: 'Reusable',
      elecPotTitle: 'Dual potentiostat',
      elecPotSub: 'Electrochemical biasing & readout',
      elecProbeTitle: 'Thermal probe & buffer',
      elecProbeSub: 'Day-2 walking buffer & temp sync',
      elecRadioTitle: 'Proprietary Sub-GHz / IEEE 802.15.4g radio',
      elecRadioSub: 'Encrypted long-range transmission to wall-outlet relays across the ward',
      elecBaseTag: 'Lower base · Sterile adhesive patch (72h)',
      elecBaseTitle: 'Microneedle array (~600 µm) & snap connector',
      elecDisposable: 'Disposable D+3',
      elecFooter:
        'Cost & sustainability split: only the electronics-free sterile base is replaced every 72 hours while the clip-on pod is reused.',
      simAria: 'Interactive 72-hour lactate and troponin kinetic curve',
      decimalComma: false,
    },
  },
  workflow: {
    kicker: '03 · Hospital workflow (From clip-on module to nursing station and EHR)',
    heading: 'Lightweight deployment via ward wall-outlet relays, zero per-room hardware',
    intro:
      'Using proprietary Sub-GHz / IEEE 802.15.4g telemetry, just a few wall-socket relays cover the entire clinical unit directly into the nursing PC app and HDS-certified EHR—without personal clinician phones.',
    stepPrefix: 'Step',
    uiEyebrow: 'Hospital software preview · Cardiac Surgery & CCU',
    uiTitle: 'Real-time interface at the nursing workstation',
    uiSubtitle:
      'Multi-patient ward supervision, 72h base autonomy tracking, continuous EHR synchronization, and time-aligned kinetic slope analysis in one workstation view.',
    uiBarApp: 'SkinTrack Station · Nursing PC',
    uiBarStatus: 'HDS EHR Sync Active',
    uiImgAlt:
      'Screenshot of the SkinTrack nursing PC application in Cardiac Surgery and CCU displaying multi-patient ward status, 72h battery and patch cycle tracking, EHR sync state, and time-aligned interstitial lactate kinetics',
    uiCaptions: [
      {
        number: '01',
        title: 'Multi-patient ward overview',
        detail: 'Immediate status recognition (Normal, Surveillance, Troponin Alert) room by room.',
      },
      {
        number: '02',
        title: 'Hardware & EHR connection tracking',
        detail:
          'Remaining 72h cycle autonomy, clip-on module status, and continuous synchronization with the EHR.',
      },
      {
        number: '03',
        title: 'Time-aligned kinetic curve',
        detail:
          'Continuous interstitial lactate monitoring and automated hourly evolution slope calculation.',
      },
    ],
    demoKicker: 'Nursing workstation demo (Step 03 → 04)',
    demoTitle: 'One-step patient pairing via the unique clip-on pod ID',
    demoDescPrefix:
      'Wall-outlet relays across the unit automatically forward the Sub-GHz / IEEE 802.15.4g stream. On the workstation PC app, clinicians scan or type the pod serial (',
    demoDescSuffix: ') to bind the patient record in the HDS-certified EHR.',
    serialLabel: 'Unique clip-on pod serial',
    relayLabel: 'Ward wall-outlet relay',
    relays: [
      {
        value: 'Corridor A Relay · Outlet 01',
        label: 'Corridor A Relay · Outlet 01 (CCU)',
      },
      {
        value: 'Nursing Station · Outlet 02',
        label: 'Nursing Station · Outlet 02 (Surg. ICU)',
      },
      {
        value: 'North Wing Relay · Outlet 03',
        label: 'North Wing Relay · Outlet 03 (Step-Down)',
      },
    ],
    submitBtn: 'Pair with workstation',
    invalidFallback: 'Invalid ID.',
    confirmPrefix: 'Stream',
    confirmJoined: 'paired to',
    confirmSuffix: '· HDS EHR Sync active',
  },
  audience: {
    kicker: '04 · Who it’s for (Clinical & operational impact)',
    heading: 'Tangible value for every stakeholder in perioperative care',
    intro:
      'SkinTrack aligns post-operative patient comfort, nursing workflow efficiency, and timely clinical decision-making for surgeons and intensivists.',
  },
  csr: {
    kicker: '05 · Corporate Social Responsibility & Governance',
    heading: 'Our CSR Commitments',
    intro:
      'SkinTrack embeds responsible medical innovation into its development from day one, guided by clear commitments to patients, healthcare professionals, and the environment.',
    conclusionLabel: 'Guiding principle',
    conclusion:
      'These commitments shape every engineering, manufacturing, and hospital-integration decision toward continuous biochemical monitoring that is reliable, resource-conscious, and patient-centered.',
  },
  team: {
    kicker: '06 · Team & Our Values',
    heading: 'Eight complementary disciplines united around hospital-grade rigor',
    intro:
      'SkinTrack brings together balanced scientific, clinical, industrial, and regulatory capabilities to elevate post-operative monitoring.',
    valuesLabel: 'Our core values',
    values: [
      {
        title: 'Clinical rigor',
        detail: 'Validation focused on medical decision-making and eliminating blind spots.',
      },
      {
        title: 'Modular sustainability',
        detail: '72h disposable sterile base paired with reusable eco-designed electronics.',
      },
      {
        title: 'HDS data sovereignty',
        detail: 'Encrypted telemetry to the nursing PC and EHR—zero personal phones.',
      },
    ],
  },
  contact: {
    kicker: '07 · Contact & Demo',
    heading: 'Building the new standard in post-operative biochemical monitoring',
    intro:
      'Interested in testing the PC & EHR interface, joining a surgical pilot study, or discussing an industrial or investment partnership?',
    summaryCardTitle: 'What we cover in an introductory session',
    summaryPoints: [
      {
        title: 'PC workstation & EHR live walkthrough',
        detail:
          'Real-time lactate + troponin kinetic alerts and one-step clip-on pod serial pairing.',
      },
      {
        title: 'Two-part modular device design',
        detail:
          '72h sterile microneedle adhesive base (~600 µm) paired with a reusable clip-on electronics pod.',
      },
      {
        title: 'Clinical & regulatory roadmap',
        detail: 'Day 0–7 hospital validation protocols and EU MDR / HDS compliance milestones.',
      },
    ],
    openNote:
      'Open to collaboration with pilot hospital wards, MedTech investors, and industrial micro-electronics or sterile manufacturing partners.',
    quickChipsLabel: 'Quick subject selection:',
    formTitle: 'Request a demo or contact the team',
    formSubtitle: 'Technical dossier, clinical pilot protocol, or partnership inquiry',
    profileLabel: 'Your profile',
    subjectLabel: 'Subject of your request',
    subjectPlaceholder: 'Click a chip above or enter your subject...',
    nameLabel: 'Full name',
    namePlaceholder: 'Dr. Claire Moreau',
    orgLabel: 'Hospital / Organization',
    orgPlaceholder: 'University Hospital / Healthcare Fund / MedTech',
    emailLabel: 'Work email',
    emailPlaceholder: 'name@hospital.org',
    messageLabel: 'Your message',
    messagePlaceholder:
      'Share your clinical context, documentation request, or partnership scope...',
    privacyNote: 'Do not submit any patient health information through this form.',
    submitBtn: 'Send request',
    submittingBtn: 'Sending…',
    missingKeyError:
      'Web3Forms delivery is wired up, but VITE_WEB3FORMS_ACCESS_KEY has not been added to your application Secrets yet.',
    networkError:
      'Unable to send your message right now. Please check your connection and try again.',
    confirmBadge: 'Sent via Web3Forms',
    confirmTitle: 'Thank you {name}, your message has been delivered.',
    confirmBody:
      'Your request has been routed to our team inbox. We will reply within 48 business hours.',
    confirmOrg: 'Organization',
    confirmProfile: 'Profile',
    confirmSubject: 'Subject',
    confirmEmail: 'Reply email',
    confirmMessage: 'Message',
    confirmReset: 'Send another message',
    profiles: [
      {
        value: 'clinicien',
        label: 'Clinician / Nursing team',
        description: 'Anesthesia-ICU, cardiac surgery, step-down care',
      },
      {
        value: 'investisseur',
        label: 'Investor',
        description: 'MedTech seed funding, healthcare funds, regulatory scaling',
      },
      {
        value: 'partenaire',
        label: 'Industrial partner',
        description: 'Micro-fabrication, biosensors, hospital IT / EHR integration',
      },
    ],
  },
  footer: {
    subtitle:
      'Continuous Biochemical Monitoring (Lactate & Troponin) · 72h sterile base & clip-on module',
    navAria: 'Footer navigation',
    links: [
      {
        href: '#probleme',
        label: 'Challenge',
      },
      {
        href: '#technologie',
        label: 'Technology',
      },
      {
        href: '#parcours',
        label: 'Workflow',
      },
      {
        href: '#pour-qui',
        label: 'Who it’s for',
      },
      {
        href: '#rse',
        label: 'CSR Commitments',
      },
      {
        href: '#equipe',
        label: 'Team',
      },
      {
        href: '#contact',
        label: 'Contact',
      },
    ],
    legal:
      'SkinTrack Project — Innovative medical device under preclinical & clinical development.',
    badge: 'HDS Architecture · High-risk peri- & post-operative monitoring',
  },
};

export default en;
