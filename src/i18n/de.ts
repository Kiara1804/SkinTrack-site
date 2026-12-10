import type { Messages } from './fr';

/** Textes de l'interface en allemand. */
const de: Messages = {
  meta: {
    title: 'SkinTrack — Kontinuierliches Biomonitoring (Laktat & Troponin)',
  },
  nav: {
    subtitle: 'Kontinuierliches Biomonitoring (Laktat & Troponin)',
    navAria: 'Hauptnavigation',
    mobileNavAria: 'Mobile Navigation',
    links: [
      {
        href: '#probleme',
        label: 'Ausgangslage',
      },
      {
        href: '#technologie',
        label: 'Technologie',
      },
      {
        href: '#parcours',
        label: 'Klinikpfad',
      },
      {
        href: '#pour-qui',
        label: 'Zielgruppen',
      },
      {
        href: '#rse',
        label: 'CSR-Engagements',
      },
      {
        href: '#equipe',
        label: 'Team',
      },
    ],
    cta: 'Demo anfragen',
    openMenu: 'Navigationsmenü öffnen',
    closeMenu: 'Navigationsmenü schließen',
    langToggleAria: 'Sprache zwischen Französisch, Englisch und Deutsch wechseln',
    logoAlt: 'SkinTrack (ST) Logo mit kupferfarbener EKG-Linie',
  },
  hero: {
    kicker: 'Vernetztes Medizinprodukt · Peri- & postoperative Hochrisiko-Versorgung',
    title: 'Kontinuierliche und schmerzfreie Überwachung von Laktat & Troponin über 72 Stunden.',
    descPrefix: 'SkinTrack verbindet ein ',
    descBaseBold:
      'steriles Mikronadel-Hautpflaster als alle 3 Tage (72 Std.) wechselbare Einwegbasis',
    descMiddle: ' mit einem ',
    descModuleBold: 'kompakten, wiederverwendbaren Klick-Elektronikmodul',
    descSuffix:
      ' – wirtschaftlicher und nachhaltiger im Klinikalltag. Die Messdaten werden per Sub-GHz / IEEE 802.15.4g an Steckdosen-Relais auf der Station sowie direkt an die Pflege-PC-Anwendung und das KIS übertragen.',
    ctaTech: 'Technologie entdecken',
    ctaClinical: 'Klinischer Bedarf',
    trustItems: [
      'Zugang zur oberflächlichen Dermis (~600 µm)',
      'Keine privaten Smartphones des Personals',
      'Zertifiziertes Gesundheitsdaten-Hosting',
    ],
    stationBadge: 'Echtzeit-Simulation · KIS',
    stationTitle: 'Pflegestation PC • Zimmer 204 (Tag +2)',
    stationSubtitle: 'Wählen Sie einen klinischen Zustand für die Live-Aktualisierung in PC & KIS',
    statesGroupLabel: '3 klinische Zustände an der Pflegestation simulieren',
    troponinLabel: 'Troponin hs-cTn',
    lactateLabel: 'Interstitielles Laktat',
    curveCaption: 'Zeitlich abgeglichene Kinetik (H0 → H48)',
    curveDelta: 'Tag +2 · Bett 204',
    curveAria:
      'Dynamische Verlaufskurven für interstitielles Laktat und Troponin je nach gewähltem Zustand',
    legendLactate: 'Laktat (mmol/L)',
    legendTroponin: 'Troponin (ng/L)',
    lagLabel: 'Lag abgeglichen',
  },
  need: {
    kicker: '01 · Klinische Ausgangslage (Peri- & postoperative Hochrisiko-Versorgung)',
    heading: 'Durchgehende Überwachung von Tag 0 bis Tag 7 ohne wiederholte Blutentnahmen',
    intro:
      'Nach herzchirurgischen oder großen nicht-kardialen Risikoeingriffen hinterlassen punktuelle Laborwerte diagnostische Lücken und belasten die Versorgung am Patientenbett.',
    comparativeKicker: 'Klinischer & technologischer Wandel',
    comparativeTitle: 'Was sich mit SkinTrack verändert',
    comparativeSubtitle: '4 konkrete Fortschritte am Patientenbett und an der Pflegestation',
    lactateBadge: 'Biomarker 01 · Enzymatischer Kanal',
    lactateTitle: 'Interstitielles Laktat',
    lactateBody1: 'Frühindikator für ',
    lactateBold1: 'Gewebeperfusion',
    lactateBody2: ' und ',
    lactateBold2: 'metabolischen Stress',
    lactateBody3:
      '. Die kontinuierliche Verfolgung von Clearance oder Stagnation erkennt eine okkulte Minderperfusion deutlich vor der klinischen Dekompensation.',
    lactateUnit: 'Einheit: mmol/L',
    lactateLag: 'Lag: ca. 5 Min.',
    troponinBadge: 'Biomarker 02 · E-AB-Aptasensor',
    troponinTitle: 'Interstitielles Troponin',
    troponinBody1: 'Referenzmarker für ',
    troponinBold: 'myokardiale Schädigung und Belastung',
    troponinBody2:
      '. Die kontinuierliche Kinetik deckt sekundäre Anstiege oder auffällige Plateaus auf, die unter postoperativer Analgesie symptomfrei verlaufen.',
    troponinUnit: 'Einheit: ng/L',
    troponinLag: 'Lag: 30 – 60 Min.',
    labBadge: 'Klinische Einordnung',
    labTitle: 'Ergänzend zu standardmäßigen Laboruntersuchungen',
    labIntro:
      'SkinTrack ersetzt keine unverzichtbaren Referenzblutwerte, sondern schließt die stille Lücke zwischen zwei Blutentnahmen:',
    windowTitle: 'Postoperatives Überwachungsfenster (Tag 0 bis Tag 7)',
    windowSub: 'Wählen Sie eine Phase, um den Nutzen der kontinuierlichen Überwachung zu sehen',
    windowTabsAria: 'Postoperative Überwachungsphasen',
    clinicalGainLabel: 'Direkter klinischer Nutzen',
    contextLabel: 'Pathophysiologischer Kontext',
    windows: {
      j0_h72: {
        tabLabel: 'Tag 0 – Std. 72 (Kritisch)',
        label: 'Tag 0 – Std. 72 · Unmittelbare kritische Phase',
        period: '0 bis 72 Stunden postoperativ',
        focus:
          'Durchgehende Überwachung ab OP-Ende über das sterile 72-Std.-Mikronadel-Hautpflaster und das wiederverwendbare Klick-Elektronikmodul.',
        clinicalGain:
          'Verzögerungsfreie Erkennung einer gestörten Laktat-Clearance sowie stummer perioperativer Myokardschädigungen.',
        detail:
          'Ein Großteil hämodynamischer Instabilitäten, okkulter Minderperfusionen und perioperativer Myokardschädigungen (MINS) tritt in den ersten 72 Stunden auf – häufig zwischen Blutentnahmen im 4- bis 6-Stunden-Takt.',
      },
      j3_j7: {
        tabLabel: 'Tag 3 – 7 (Verlängert)',
        label: 'Tag 3 – 7 · Verlängerte Stationsüberwachung',
        period: '3 bis 7 Tage postoperativ',
        focus:
          'Wirtschaftlicher und ressourcenschonender Wechsel an Tag 3: Nur das sterile Mikronadel-Hautpflaster wird erneuert, das Klick-Modul wird weiterverwendet.',
        clinicalGain:
          'Früherkennung später Wiederanstiege (beginnende Sepsis, ischämische Komplikation) ohne erneute Blutentnahmeserien.',
        detail:
          'In der Herzchirurgie sowie bei großen nicht-kardialen Eingriffen (Gefäß-, Viszeral-, Thoraxchirurgie) profitiert die Überwachung bis Tag 7 auf IMC oder Normalstation von kontinuierlicher Telemetrie am Stations-PC.',
      },
    },
  },
  tech: {
    kicker: '02 · Technologie & Prototyp (Steriles 72-Std.-Mikronadel-Hautpflaster & Klick-Modul)',
    heading: 'Vier modulare Bausteine aus 72-Std.-Einwegbasis und wiederverwendbarer Elektronik',
    intro:
      'Entdecken Sie jede technische Ebene von SkinTrack: ein steriles Mikronadel-Hautpflaster mit Wechsel alle 3 Tage und ein kompaktes, wiederverwendbares Klick-Modul mit Sub-GHz- / IEEE-802.15.4g-Funk.',
    tablistAria: 'Technologische Bausteine von SkinTrack',
    brickPrefix: 'Baustein',
    brickContext: 'SkinTrack-Architektur',
    protoEyebrow: 'Physisches Design & Aufbau',
    protoTitle: 'Der zweiteilige SkinTrack-Prototyp',
    protoZoomBtn: 'Prototyp vergrößern',
    protoImgAria: 'Detailansicht des SkinTrack-Prototyps im Vollbild öffnen',
    protoImgAlt:
      'Detailansicht des SkinTrack-Prototyps: ultradünnes Mikronadel-Hautpflaster mit integrierten Nadeln für Troponin und Laktat, wiederverwendbarer Klick-Sensor und unauffällige Trageweise auf der Haut',
    protoCaption:
      'Die Darstellung zeigt die zweiteilige Architektur: sterile 72-Std.-Einwegbasis mit Mikronadeln und wiederverwendbarer smarter Klick-Sensor mit drahtloser Anbindung an Stations-Relais, Pflege-PC und KIS.',
    protoPointsEyebrow: 'Der Prototyp · Kernmerkmale',
    protoPointsTitle: 'Klinische Ergonomie & modulares Konzept',
    protoPointsIntro:
      'Entwickelt für höchsten Patientenkomfort nach der OP und eine intuitive Handhabung am Bett durch das Pflegepersonal:',
    protoBullets: [
      {
        title: 'Schmerzfreie Anlage ohne wiederholte Blutabnahmen',
        detail:
          'Ultradünnes, diskretes Mikronadel-Hautpflaster für den Zugang zur interstitiellen Flüssigkeit ohne Gefäßpunktion.',
        dotColor: '#2A9D8F',
      },
      {
        title: 'Getrennte Kanäle für Laktat & Troponin',
        detail:
          'Zwei räumlich getrennte Mikronadelmatrizen gewährleisten eine störungsfreie Doppelmessung beider Biomarker.',
        dotColor: '#C88259',
      },
      {
        title: 'Nachhaltiges & wirtschaftliches Klick-Gehäuse',
        detail:
          'Das smarte Sensormodul rastet mühelos auf der alle 72 Std. wechselbaren sterilen Basis ein und minimiert Elektroschrott sowie Kosten.',
        dotColor: '#0A3D42',
      },
      {
        title: 'Drahtlose Übertragung an die Pflegestation',
        detail:
          'Kontinuierliche Datenübertragung über Steckdosen-Relais auf der Station an die Pflege-PC-Software und das KIS.',
        dotColor: '#2A9D8F',
      },
    ],
    protoInspectLink: 'Details in voller Auflösung ansehen',
    protoWorkflowLink: 'Zum klinischen Ablauf →',
    modalTitle: 'SkinTrack-Prototyp — Detailansicht',
    modalSubtitle:
      'Ultradünnes Mikronadel-Hautpflaster (72 Std.), Laktat- & Troponin-Nadeln und smarter Klick-Sensor',
    modalCloseAria: 'Prototyp-Vorschau schließen',
    modalCloseText: 'Schließen',
    modalAlt:
      'Vergrößerte Ansicht des SkinTrack-Prototyps mit Einzelkomponenten, Laktat- & Troponin-Mikronadeln, Klick-Mechanismus und Trageansicht auf der Haut',
    modalCaption:
      'Zweiteilige Architektur: sterile 72-Std.-Einwegbasis mit Mikronadeln und wiederverwendbares Klick-Sensormodul mit Anbindung an Stations-Relais, Pflege-PC und KIS.',
    simTitle: 'Simulator für Kinetik & Lag-Time-Abgleich (KI)',
    simHint: 'Wählen Sie ein Szenario oder einen Messzeitpunkt (H0–H72)',
    simNormalBtn: 'Normale Clearance',
    simReboundBtn: 'Kritischer Rebound',
    simLactateAligned: 'Laktat abgeglichen (Lag ca. {min} Min.)',
    simTroponinAligned: 'Troponin abgeglichen (Lag ca. {min} Min.)',
    diagram: {
      ifaceHeader: 'Hautquerschnitt · Eindringtiefe 500–800 µm (~600 µm)',
      ifaceTag: 'Multiplex',
      ifaceAria:
        'Schematischer Hautquerschnitt mit 600-Mikrometer-Mikronadeln in der oberflächlichen Dermis oberhalb von Nerven und Blutgefäßen',
      ifaceTopBar: 'Sterile 72-Std.-Basis · Isolierte Messzonen (Gold / Carbon)',
      ifaceEpidermis: 'Epidermis (0 – 100 µm)',
      ifaceDermis: 'Oberflächliche Dermis · Interstitium',
      ifaceLactateZone: 'Laktat-Zone',
      ifaceTroponinZone: 'Troponin-Zone',
      ifaceDeepTissue: 'Blutkapillaren & tiefe Nervenendigungen (unberührt)',
      ifaceFooter:
        'Die Geometrie von 500–800 µm ermöglicht schmerzfreie, blutfreie Messungen ohne Gefäßpunktion.',
      bioHeader: 'Zweikanal-Transduktion & 72-Std.-Anti-Biofouling-Barriere',
      bioAria:
        'Schema des elektrochemischen Doppel-Biosensors mit enzymatischem LOx-Laktatkanal und E-AB-DNA-Troponinkanal unter Anti-Biofouling-Membran',
      bioMembrane: 'Semipermeable Anti-Biofouling-Membran (72 Std. stabil)',
      bioLacTitle: 'Laktat-Kanal (mmol/L)',
      bioLacSub: 'Enzymatisch · Laktatoxidase',
      bioLacFoot: 'Proportionaler amperometrischer Strom',
      bioTropTitle: 'Troponin-Kanal (ng/L)',
      bioTropSub: 'E-AB-Aptasensor · DNA auf Gold',
      bioTropFoot: 'DNA-Faltung · Ohne Reagenzien',
      bioFooter:
        'Zwei unabhängige Detektionschemien abgestimmt auf die Messbereiche von Laktat (mmol/L) und Troponin (ng/L).',
      elecHeader: '2-teiliger Aufbau: Klick-Modul + sterile 72-Std.-Basis',
      elecTag: 'Wirtschaftlich & nachhaltig',
      elecUpperTag: 'Oberteil · Klick-Elektronikmodul',
      elecUpperTitle: 'Versiegelte, wiederverwendbare & desinfizierbare Elektronik',
      elecReusable: 'Wiederverwendbar',
      elecPotTitle: 'Zweikanal-Potentiostat',
      elecPotSub: 'Polarisation & elektrochemische Auslesung',
      elecProbeTitle: 'Temperatursonde & Puffer',
      elecProbeSub: 'Speicher für Tag-2-Mobilisation & T°-Ausgleich',
      elecRadioTitle: 'Proprietärer Sub-GHz- / IEEE-802.15.4g-Funk',
      elecRadioSub: 'Verschlüsselte Langstreckenübertragung an Steckdosen-Relais auf der Station',
      elecBaseTag: 'Unterteil · Steriles Mikronadel-Hautpflaster (72 Std.)',
      elecBaseTitle: 'Mikronadelmatrix (~600 µm) & Klick-Kontakt',
      elecDisposable: 'Einweg Tag +3',
      elecFooter:
        'Kostentrennung & Ökodesign: Nur das elektronikfreie sterile Mikronadel-Hautpflaster wird alle 72 Stunden gewechselt; das Klick-Modul wird wiederverwendet.',
      simAria: 'Interaktive 72-Stunden-Verlaufskurve für Laktat & Troponin',
      decimalComma: true,
    },
  },
  workflow: {
    kicker: '03 · Klinischer Ablauf (Vom Klick-Modul zur Pflegestation und ins KIS)',
    heading: 'Schlanke Stationsabdeckung per Steckdosen-Relais ohne Einzelgeräte je Zimmer',
    intro:
      'Über Sub-GHz / IEEE 802.15.4g decken wenige Steckdosen-Relais im Flur die gesamte Station bis zur Pflege-PC-Anwendung und zum Krankenhausinformationssystem (KIS) ab – ganz ohne private Smartphones.',
    stepPrefix: 'Schritt',
    uiEyebrow: 'Kliniksoftware-Vorschau · Herzchirurgie & Intensivstation',
    uiTitle: 'Die Echtzeit-Oberfläche an der Pflegestation',
    uiSubtitle:
      'Multi-Patienten-Übersicht der Station, Restlaufzeit des 72-Std.-Zyklus, kontinuierliche KIS-Synchronisation und zeitlich abgeglichene Kinetik-Steigung auf einem medizinischen Bildschirm.',
    uiBarApp: 'SkinTrack Station · Pflege-PC',
    uiBarStatus: 'KIS-Synchronisation aktiv',
    uiImgAlt:
      'Bildschirmansicht der SkinTrack-Pflegestationssoftware für Herzchirurgie & Intensivstation mit Multi-Patienten-Liste, 72-Std.-Laufzeitanzeige, KIS-Status und abgeglichener Laktat-Verlaufskurve',
    uiCaptions: [
      {
        number: '01',
        title: 'Multi-Patienten-Ansicht der Station',
        detail:
          'Sofortige Erfassung des Patientenstatus (Normal, Überwachung, Troponin-Alarm) nach Zimmer.',
      },
      {
        number: '02',
        title: 'Hardware- & KIS-Status im Blick',
        detail:
          'Verbleibende Laufzeit im 72-Std.-Zyklus, Zustand des Klick-Moduls und laufende Synchronisation mit dem KIS.',
      },
      {
        number: '03',
        title: 'Abgeglichene Kinetik-Kurve',
        detail:
          'Kontinuierliche Verfolgung des interstitiellen Laktats und automatische Berechnung der stündlichen Steigung.',
      },
    ],
    demoKicker: 'Stations-PC-Demonstration (Schritt 03 → 04)',
    demoTitle: 'Sekundenschnelle Kopplung über die eindeutige ID des Klick-Moduls',
    demoDescPrefix:
      'Die Steckdosen-Relais auf der Station leiten den Sub-GHz- / IEEE-802.15.4g-Datenstrom automatisch weiter. Am Stations-PC scannt oder erfasst das Team die Modul-ID (',
    demoDescSuffix: '), um den Datensatz direkt im KIS zuzuordnen.',
    serialLabel: 'Eindeutige ID des Klick-Moduls',
    relayLabel: 'Steckdosen-Relais auf Station',
    relays: [
      {
        value: 'Flur-Relais A · Steckdose 01',
        label: 'Flur-Relais A · Steckdose 01 (Intensiv)',
      },
      {
        value: 'Pflegestützpunkt · Steckdose 02',
        label: 'Pflegestützpunkt · Steckdose 02 (Herzchirurgie)',
      },
      {
        value: 'Nordflügel-Relais · Steckdose 03',
        label: 'Nordflügel-Relais · Steckdose 03 (IMC)',
      },
    ],
    submitBtn: 'Am Stations-PC koppeln',
    invalidFallback: 'Ungültige ID.',
    confirmPrefix: 'Datenstrom',
    confirmJoined: 'gekoppelt mit',
    confirmSuffix: '· KIS-Sync aktiv',
  },
  audience: {
    kicker: '04 · Zielgruppen (Klinischer & organisatorischer Nutzen)',
    heading: 'Konkreter Mehrwert für jeden Akteur entlang des perioperativen Pfads',
    intro:
      'SkinTrack verbindet mehr Patientenkomfort nach der Operation mit einer Entlastung der Pflege und schnelleren klinischen Entscheidungen für Chirurgie und Intensivmedizin.',
  },
  csr: {
    kicker: '05 · Gesellschaftliche Verantwortung & Governance',
    heading: 'Unsere CSR-Engagements',
    intro:
      'SkinTrack verankert verantwortungsvolle medizinische Innovation von Beginn an in der Entwicklung – mit klaren Zielen für Patientinnen und Patienten, medizinische Fachkräfte und die Umwelt.',
    conclusionLabel: 'Leitziel',
    conclusion:
      'Diese Verpflichtungen leiten jede Entscheidung in Entwicklung, Fertigung und KIS-Integration auf dem Weg zu einem zuverlässigen, ressourcenschonenden und patientennahen Biomonitoring.',
  },
  team: {
    kicker: '06 · Team & Unsere Werte',
    heading: 'Acht komplementäre Fachdisziplinen für klinische Präzision',
    intro:
      'SkinTrack bündelt wissenschaftliche, klinische, industrielle und regulatorische Kompetenzen, um die postoperative Überwachung nachhaltig zu verbessern.',
    valuesLabel: 'Unsere Leitprinzipien',
    values: [
      {
        title: 'Klinische Präzision',
        detail:
          'Validierung mit Fokus auf ärztliche Entscheidungsfindung und geschlossene Diagnoselücken.',
      },
      {
        title: 'Modulare Nachhaltigkeit',
        detail: 'Sterile 72-Std.-Einwegbasis kombiniert mit wiederverwendbarem Ökodesign-Modul.',
      },
      {
        title: 'Datensicherheit & KIS',
        detail: 'Verschlüsselte Übertragung an Stations-PC und KIS – ohne private Smartphones.',
      },
    ],
  },
  contact: {
    kicker: '07 · Kontakt & Demo',
    heading: 'Den neuen Standard für das postoperative Biomonitoring mitgestalten',
    intro:
      'Möchten Sie die PC- & KIS-Oberfläche testen, eine klinische Pilotstudie in Ihrer Abteilung prüfen oder eine Industrie- bzw. Investment-Partnerschaft besprechen?',
    summaryCardTitle: 'Was wir in einem Gespräch vorstellen',
    summaryPoints: [
      {
        title: 'Live-Demo Stations-PC & KIS-Integration',
        detail:
          'Echtzeit-Darstellung der Laktat- & Troponin-Kinetik und Kopplung über die eindeutige Modul-ID.',
      },
      {
        title: 'Zweiteiliger modularer Geräteaufbau',
        detail:
          'Steriles 72-Std.-Mikronadel-Hautpflaster (~600 µm) kombiniert mit wiederverwendbarem Klick-Elektronikmodul.',
      },
      {
        title: 'Klinische & regulatorische Roadmap',
        detail:
          'Klinische Validierungsprotokolle für Tag 0–7 sowie EU-MDR- und Datenschutzplanung.',
      },
    ],
    openNote:
      'Offen für den Austausch mit Pilotkliniken, MedTech-Investoren sowie Industriepartnern für Mikroelektronik und sterile Medizinprodukte.',
    quickChipsLabel: 'Schnellauswahl des Anliegens:',
    formTitle: 'Demo anfragen oder Team kontaktieren',
    formSubtitle: 'Technisches Dossier, klinisches Pilotprotokoll oder Partnerschaft',
    profileLabel: 'Ihr Profil',
    subjectLabel: 'Betreff Ihrer Anfrage',
    subjectPlaceholder: 'Oben auswählen oder individuellen Betreff eingeben...',
    nameLabel: 'Vollständiger Name',
    namePlaceholder: 'Dr. Claire Moreau',
    orgLabel: 'Klinik / Organisation',
    orgPlaceholder: 'Universitätsklinikum / Fonds / MedTech-Partner',
    emailLabel: 'Geschäftliche E-Mail',
    emailPlaceholder: 'name@klinikum.de',
    messageLabel: 'Ihre Nachricht',
    messagePlaceholder:
      'Schildern Sie kurz Ihren klinischen Kontext, Dokumentationsbedarf oder Ihr Kooperationsprojekt...',
    privacyNote: 'Bitte übermitteln Sie über dieses Formular keine Patientendaten.',
    submitBtn: 'Anfrage senden',
    submittingBtn: 'Wird gesendet…',
    missingKeyError:
      'Der Versand über Web3Forms ist vorbereitet, aber der Zugangsschlüssel (VITE_WEB3FORMS_ACCESS_KEY) ist noch nicht in den App-Secrets hinterlegt.',
    networkError:
      'Ihre Nachricht konnte derzeit nicht gesendet werden. Bitte prüfen Sie Ihre Verbindung und versuchen Sie es erneut.',
    confirmBadge: 'Über Web3Forms gesendet',
    confirmTitle: 'Vielen Dank {name}, Ihre Nachricht wurde übermittelt.',
    confirmBody:
      'Ihre Anfrage wurde an unser Team-Postfach weitergeleitet. Wir melden uns innerhalb von 48 Stunden an Werktagen.',
    confirmOrg: 'Organisation',
    confirmProfile: 'Profil',
    confirmSubject: 'Betreff',
    confirmEmail: 'Antwort-E-Mail',
    confirmMessage: 'Nachricht',
    confirmReset: 'Weitere Nachricht senden',
    profiles: [
      {
        value: 'clinicien',
        label: 'Kliniker / Pflegeteam',
        description: 'Anästhesie-Intensiv, Herzchirurgie, Überwachungsstation (IMC)',
      },
      {
        value: 'investisseur',
        label: 'Investor',
        description: 'MedTech-Seed-Finanzierung, Gesundheitsfonds, Skalierung',
      },
      {
        value: 'partenaire',
        label: 'Industriepartner',
        description: 'Mikrofertigung, Biosensoren, Klinik-IT / KIS-Integration',
      },
    ],
  },
  footer: {
    subtitle:
      'Kontinuierliches Biomonitoring (Laktat & Troponin) · 72-Std.-Mikronadel-Hautpflaster & Klick-Modul',
    navAria: 'Fußzeilennavigation',
    links: [
      {
        href: '#probleme',
        label: 'Ausgangslage',
      },
      {
        href: '#technologie',
        label: 'Technologie',
      },
      {
        href: '#parcours',
        label: 'Klinikpfad',
      },
      {
        href: '#pour-qui',
        label: 'Zielgruppen',
      },
      {
        href: '#rse',
        label: 'CSR-Engagements',
      },
      {
        href: '#equipe',
        label: 'Team',
      },
      {
        href: '#contact',
        label: 'Kontakt',
      },
    ],
    legal:
      'Projekt SkinTrack — Innovatives Medizinprodukt in präklinischer und klinischer Entwicklung.',
    badge: 'KIS-Anbindung · Peri- & postoperative Hochrisiko-Überwachung',
  },
};

export default de;
