import type { Locale } from '../i18n';

export type { Locale };

export type TechBrickId = 'interface' | 'biosensor' | 'electronics' | 'intelligence';

export type KineticScenarioId = 'normal' | 'rebound';

export type HeroClinicalStateId = 'normal' | 'vigilance' | 'critical';

export type ContactProfile = 'clinicien' | 'investisseur' | 'partenaire';

export type QuickSubjectId = 'prototype' | 'pilot' | 'partnership';

export interface HeroClinicalState {
  id: HeroClinicalStateId;
  buttonLabel: string;
  troponinValue: string;
  troponinTrend: string;
  lactateValue: string;
  lactateTrend: string;
  dpiTitle: string;
  dpiBannerText: string;
  dpiTimestamp: string;
  troponinPath: string;
  lactatePath: string;
}

export interface HeroMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
  accent: 'turquoise' | 'copper' | 'teal';
}

export interface ConstatCard {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  metricBadge: string;
}

export interface ComparativeBreakthrough {
  number: string;
  title: string;
  description: string;
}

export interface BeneficiaryItem {
  id: string;
  tag: string;
  title: string;
  summary: string;
  benefits: string[];
}

export interface CsrAxis {
  id: 'social' | 'environmental' | 'ethics';
  axisLabel: string;
  title: string;
  points: string[];
}

export interface TeamExpertise {
  id: string;
  number: string;
  title: string;
  focus: string;
  description: string;
}

export interface QuickSubjectPreset {
  id: QuickSubjectId;
  chipLabel: string;
  subjectValue: string;
  recommendedProfile: ContactProfile;
}

export interface TechBrick {
  id: TechBrickId;
  index: string;
  shortTitle: string;
  summaryPill: string;
  title: string;
  subtitle: string;
  summary: string;
  specs: Array<{
    label: string;
    value: string;
  }>;
  highlights: string[];
}

export interface WorkflowStep {
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
  protocolTag: string;
}

export interface KineticDataPoint {
  hour: number;
  lactateMmol: number;
  troponinNgL: number;
}

export interface KineticEvaluation {
  status: 'nominal' | 'attention';
  lactateTrend: 'clearance' | 'stagnation' | 'rebound';
  troponinTrend: 'decreasing' | 'elevated_rebound';
  headline: string;
  summary: string;
}

export interface ContactFormInput {
  fullName: string;
  organization: string;
  email: string;
  profile: ContactProfile;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export interface PatchPairingResult {
  valid: boolean;
  normalizedCode: string;
  error?: string;
}

export const HERO_CLINICAL_STATES_BY_LANG: Record<
  Locale,
  Record<HeroClinicalStateId, HeroClinicalState>
> = {
  fr: {
    normal: {
      id: 'normal',
      buttonLabel: 'Cinétique normale',
      troponinValue: '42 ng/L',
      troponinTrend: 'Baisse régulière (-18 % / 6 h)',
      lactateValue: '1,3 mmol/L',
      lactateTrend: 'Clairance active (< 1,5 mmol/L)',
      dpiTitle: 'Statut DPI : Trajectoire post-opératoire favorable',
      dpiBannerText:
        'Synchronisation continue chambre 204 conforme. Aucun écart cinétique détecté ; poursuite du suivi passif sans prélèvement supplémentaire.',
      dpiTimestamp: 'Dernière trame : il y a 12 s · Synchro DPI OK',
      troponinPath: 'M24 68 C68 38, 118 46, 176 62 C230 74, 285 82, 346 86',
      lactatePath: 'M24 34 C82 52, 144 68, 204 77 C258 84, 304 86, 346 87',
    },
    vigilance: {
      id: 'vigilance',
      buttonLabel: 'Vigilance',
      troponinValue: '78 ng/L',
      troponinTrend: 'Plateau anormal (+9 % / 6 h)',
      lactateValue: '2,4 mmol/L',
      lactateTrend: 'Ralentissement de clairance',
      dpiTitle: 'Statut DPI : Vigilance clinique recommandée',
      dpiBannerText:
        'Stagnation métabolique du lactate et rupture de décroissance de la troponine à J+2. Réévaluation hémodynamique conseillée au chevet.',
      dpiTimestamp: 'Alerte douce · Relais Couloir A · DPI notifié',
      troponinPath: 'M24 72 C76 48, 134 52, 198 54 C252 55, 302 52, 346 49',
      lactatePath: 'M24 44 C82 54, 142 56, 206 55 C262 54, 306 52, 346 50',
    },
    critical: {
      id: 'critical',
      buttonLabel: 'Alerte critique',
      troponinValue: '165 ng/L',
      troponinTrend: 'Rebond marqué (+112 % / 6 h)',
      lactateValue: '3,9 mmol/L',
      lactateTrend: 'Ré-ascension critique (> 3,5 mmol/L)',
      dpiTitle: 'Statut DPI : Alerte critique — Ré-ascension bicanale',
      dpiBannerText:
        'Double rebond lactate + troponine recalé détecté à H+48. Notification prioritaire transmise au chirurgien, au réanimateur et au DPI HDS.',
      dpiTimestamp: 'Priorité haute · Confirmation double canal · DPI',
      troponinPath: 'M24 74 C72 52, 128 58, 188 54 C244 46, 294 28, 346 16',
      lactatePath: 'M24 56 C78 62, 134 58, 196 46 C252 34, 298 24, 346 18',
    },
  },
  en: {
    normal: {
      id: 'normal',
      buttonLabel: 'Normal kinetics',
      troponinValue: '42 ng/L',
      troponinTrend: 'Steady decline (-18% / 6h)',
      lactateValue: '1.3 mmol/L',
      lactateTrend: 'Active clearance (< 1.5 mmol/L)',
      dpiTitle: 'EHR Status: Favorable post-operative trajectory',
      dpiBannerText:
        'Continuous Room 204 telemetry nominal. No kinetic deviation detected; passive monitoring continues without extra blood draws.',
      dpiTimestamp: 'Last frame: 12s ago · EHR Sync Active',
      troponinPath: 'M24 68 C68 38, 118 46, 176 62 C230 74, 285 82, 346 86',
      lactatePath: 'M24 34 C82 52, 144 68, 204 77 C258 84, 304 86, 346 87',
    },
    vigilance: {
      id: 'vigilance',
      buttonLabel: 'Vigilance',
      troponinValue: '78 ng/L',
      troponinTrend: 'Abnormal plateau (+9% / 6h)',
      lactateValue: '2.4 mmol/L',
      lactateTrend: 'Slowing clearance',
      dpiTitle: 'EHR Status: Clinical vigilance recommended',
      dpiBannerText:
        'Lactate clearance stagnation and troponin plateau observed on Day +2. Bedside hemodynamic reassessment advised.',
      dpiTimestamp: 'Soft alert · Corridor A Relay · EHR notified',
      troponinPath: 'M24 72 C76 48, 134 52, 198 54 C252 55, 302 52, 346 49',
      lactatePath: 'M24 44 C82 54, 142 56, 206 55 C262 54, 306 52, 346 50',
    },
    critical: {
      id: 'critical',
      buttonLabel: 'Critical alert',
      troponinValue: '165 ng/L',
      troponinTrend: 'Sharp rebound (+112% / 6h)',
      lactateValue: '3.9 mmol/L',
      lactateTrend: 'Critical surge (> 3.5 mmol/L)',
      dpiTitle: 'EHR Status: Critical alert — Dual-channel rebound',
      dpiBannerText:
        'Dual time-aligned lactate & troponin surge detected at H+48. High-priority alert routed to surgeon, intensivist, and HDS EHR.',
      dpiTimestamp: 'High priority · Dual-channel confirmed · EHR',
      troponinPath: 'M24 74 C72 52, 128 58, 188 54 C244 46, 294 28, 346 16',
      lactatePath: 'M24 56 C78 62, 134 58, 196 46 C252 34, 298 24, 346 18',
    },
  },
  de: {
    normal: {
      id: 'normal',
      buttonLabel: 'Normale Kinetik',
      troponinValue: '42 ng/L',
      troponinTrend: 'Stetiger Rückgang (-18 % / 6 Std.)',
      lactateValue: '1,3 mmol/L',
      lactateTrend: 'Aktive Clearance (< 1,5 mmol/L)',
      dpiTitle: 'KIS-Status: Günstiger postoperativer Verlauf',
      dpiBannerText:
        'Kontinuierliche Telemetrie aus Zimmer 204 unauffällig. Keine kinetische Abweichung erkannt; passive Überwachung läuft ohne weitere Blutentnahmen weiter.',
      dpiTimestamp: 'Letztes Signal: vor 12 Sek. · KIS-Sync OK',
      troponinPath: 'M24 68 C68 38, 118 46, 176 62 C230 74, 285 82, 346 86',
      lactatePath: 'M24 34 C82 52, 144 68, 204 77 C258 84, 304 86, 346 87',
    },
    vigilance: {
      id: 'vigilance',
      buttonLabel: 'Beobachtung',
      troponinValue: '78 ng/L',
      troponinTrend: 'Auffälliges Plateau (+9 % / 6 Std.)',
      lactateValue: '2,4 mmol/L',
      lactateTrend: 'Verlangsamte Clearance',
      dpiTitle: 'KIS-Status: Klinische Beobachtung empfohlen',
      dpiBannerText:
        'Stagnation der Laktat-Clearance und Troponin-Plateau am Tag +2. Hämodynamische Neubewertung am Patientenbett empfohlen.',
      dpiTimestamp: 'Hinweis · Flur-Relais A · KIS benachrichtigt',
      troponinPath: 'M24 72 C76 48, 134 52, 198 54 C252 55, 302 52, 346 49',
      lactatePath: 'M24 44 C82 54, 142 56, 206 55 C262 54, 306 52, 346 50',
    },
    critical: {
      id: 'critical',
      buttonLabel: 'Kritischer Alarm',
      troponinValue: '165 ng/L',
      troponinTrend: 'Deutlicher Wiederanstieg (+112 % / 6 Std.)',
      lactateValue: '3,9 mmol/L',
      lactateTrend: 'Kritischer Anstieg (> 3,5 mmol/L)',
      dpiTitle: 'KIS-Status: Kritischer Alarm — Zweikanal-Wiederanstieg',
      dpiBannerText:
        'Zeitlich abgeglichener Doppelanstieg von Laktat & Troponin bei H+48 erkannt. Prioritäre Meldung an Chirurgie, Intensivmedizin und das KIS übermittelt.',
      dpiTimestamp: 'Hohe Priorität · Zweikanal bestätigt · KIS',
      troponinPath: 'M24 74 C72 52, 128 58, 188 54 C244 46, 294 28, 346 16',
      lactatePath: 'M24 56 C78 62, 134 58, 196 46 C252 34, 298 24, 346 18',
    },
  },
};

export function getHeroClinicalState(
  stateId: HeroClinicalStateId,
  lang: Locale = 'fr',
): HeroClinicalState {
  return HERO_CLINICAL_STATES_BY_LANG[lang][stateId] ?? HERO_CLINICAL_STATES_BY_LANG[lang].normal;
}

export const HERO_METRICS_BY_LANG: Record<Locale, HeroMetric[]> = {
  fr: [
    {
      id: 'autonomy',
      value: 'Base 72 h',
      label: 'Stérile & jetable à 3 jours',
      detail: 'Base adhésive à micro-aiguilles (~600 µm) renouvelée tous les 3 jours',
      accent: 'teal',
    },
    {
      id: 'biomarkers',
      value: 'Lactate + Troponine',
      label: 'Double canal interstitiel',
      detail: 'Enzymatique LOx (mmol/L) & aptacapteur E-AB (ng/L)',
      accent: 'turquoise',
    },
    {
      id: 'form-factor',
      value: 'Boîtier clipsable',
      label: 'Électronique réutilisable',
      detail: 'Module compact économique & écologique posé sur la base stérile',
      accent: 'copper',
    },
    {
      id: 'hospital',
      value: 'Sub-GHz & Relais service',
      label: 'IEEE 802.15.4g → PC & DPI',
      detail: 'Relais sur prise secteur dans le service, zéro boîtier par chambre',
      accent: 'teal',
    },
  ],
  en: [
    {
      id: 'autonomy',
      value: '72h Base',
      label: 'Sterile & replaced every 3 days',
      detail: 'Adhesive microneedle base (~600 µm) renewed every 3 days',
      accent: 'teal',
    },
    {
      id: 'biomarkers',
      value: 'Lactate + Troponin',
      label: 'Dual interstitial channels',
      detail: 'Enzymatic LOx (mmol/L) & E-AB aptasensor (ng/L)',
      accent: 'turquoise',
    },
    {
      id: 'form-factor',
      value: 'Clip-on module',
      label: 'Reusable electronics',
      detail: 'Cost-effective, eco-designed pod clipped onto the sterile base',
      accent: 'copper',
    },
    {
      id: 'hospital',
      value: 'Sub-GHz & Ward relays',
      label: 'IEEE 802.15.4g → PC & EHR',
      detail: 'Wall-outlet ward relays, no dedicated per-room receiver boxes',
      accent: 'teal',
    },
  ],
  de: [
    {
      id: 'autonomy',
      value: '72-Std.-Basis',
      label: 'Steril & Wechsel alle 3 Tage',
      detail: 'Mikronadel-Hautpflaster (~600 µm) als sterile Einwegbasis alle 72 Stunden',
      accent: 'teal',
    },
    {
      id: 'biomarkers',
      value: 'Laktat & Troponin',
      label: 'Interstitieller Zweikanal',
      detail: 'Enzymatisch LOx (mmol/L) & E-AB-Aptasensor (ng/L)',
      accent: 'turquoise',
    },
    {
      id: 'form-factor',
      value: 'Klick-Sensormodul',
      label: 'Wiederverwendbare Elektronik',
      detail: 'Wirtschaftliches, nachhaltiges Elektronikmodul auf steriler Pflasterbasis',
      accent: 'copper',
    },
    {
      id: 'hospital',
      value: 'Sub-GHz & Stations-Relais',
      label: 'IEEE 802.15.4g → PC & KIS',
      detail: 'Steckdosen-Relais auf der Station, keine Einzelgeräte pro Zimmer nötig',
      accent: 'teal',
    },
  ],
};

export const CONSTAT_CARDS_BY_LANG: Record<Locale, ConstatCard[]> = {
  fr: [
    {
      id: 'venous-capital',
      index: '01',
      title: 'Capital veineux épuisé',
      subtitle: 'Piqûres répétées toutes les 4 à 6 h',
      description:
        'Les bilans biologiques séquentiels imposent des ponctions itératives douloureuses, fragilisent les veines des patients à risque et perturbent le sommeil post-opératoire.',
      metricBadge: '4 – 6 h / prélèvement',
    },
    {
      id: 'nursing-load',
      index: '02',
      title: 'Charge soignante sous tension',
      subtitle: 'Prélèvements, acheminement & ressaisie',
      description:
        'Chaque contrôle mobilise du temps infirmier pour prélever, envoyer au laboratoire central, attendre le rendu et surveiller manuellement la tendance entre deux gardes.',
      metricBadge: 'Flux discontinu',
    },
    {
      id: 'masked-complications',
      index: '03',
      title: 'Complications masquées sous antalgiques',
      subtitle: 'Intervalle silencieux entre deux bilans',
      description:
        'L’analgésie post-opératoire atténue la douleur thoracique ou abdominale : une ischémie myocardique (MINS) ou une hypoperfusion évolue à bas bruit avant le bilan suivant.',
      metricBadge: 'Fenêtre aveugle',
    },
  ],
  en: [
    {
      id: 'venous-capital',
      index: '01',
      title: 'Depleted venous capital',
      subtitle: 'Repeated blood draws every 4 to 6h',
      description:
        'Sequential lab panels force painful repeated venipunctures, damage fragile vessels in high-risk surgical patients, and disrupt post-operative rest.',
      metricBadge: 'Every 4 – 6h draw',
    },
    {
      id: 'nursing-load',
      index: '02',
      title: 'Strained nursing workload',
      subtitle: 'Draws, lab transport & manual checks',
      description:
        'Every point check consumes bedside nursing time to draw blood, dispatch samples to the central lab, await turnaround, and track trends across shifts.',
      metricBadge: 'Discontinuous loop',
    },
    {
      id: 'masked-complications',
      index: '03',
      title: 'Complications masked by analgesics',
      subtitle: 'Silent blind spot between lab panels',
      description:
        'Post-op analgesia blunts chest or visceral pain: silent myocardial injury (MINS) or occult hypoperfusion can progress hours before the next blood draw.',
      metricBadge: 'Clinical blind spot',
    },
  ],
  de: [
    {
      id: 'venous-capital',
      index: '01',
      title: 'Erschöpfter Venenstatus',
      subtitle: 'Wiederholte Blutentnahmen alle 4 bis 6 Std.',
      description:
        'Sequenzielle Laborkontrollen erfordern schmerzhafte Mehrfachpunktionen, belasten empfindliche Gefäße von Risikopatienten und stören die nächtliche Erholung.',
      metricBadge: 'Alle 4 – 6 Std.',
    },
    {
      id: 'nursing-load',
      index: '02',
      title: 'Hohe Belastung für das Pflegepersonal',
      subtitle: 'Entnahme, Transport & manuelle Kontrolle',
      description:
        'Jede Einzelmessung bindet Pflegezeit für Blutabnahme, Laborversand, Befundabfrage und manuelle Verlaufsdokumentation zwischen den Schichten.',
      metricBadge: 'Diskontinuierlich',
    },
    {
      id: 'masked-complications',
      index: '03',
      title: 'Unter Analgetika maskierte Komplikationen',
      subtitle: 'Klinische Lücke zwischen zwei Laborwerten',
      description:
        'Postoperative Schmerztherapie dämpft Thorax- oder Viszeralschmerzen: Eine stumme Myokardschädigung (MINS) oder Minderperfusion bleibt bis zur nächsten Kontrolle unbemerkt.',
      metricBadge: 'Diagnostisches Fenster',
    },
  ],
};

export const COMPARATIVE_BREAKTHROUGHS_BY_LANG: Record<Locale, ComparativeBreakthrough[]> = {
  fr: [
    {
      number: '01',
      title: 'Pose indolore de 72 h sans piqûre veineuse',
      description:
        'Micro-aiguilles superficielles (~600 µm) indolores sur base jetable 72 h et boîtier clipsable réutilisable.',
    },
    {
      number: '02',
      title: 'Double mesure continue Troponine + Lactate',
      description:
        'Suivi simultané perfusion tissulaire (mmol/L) et souffrance myocardique (ng/L) sans intervalle aveugle.',
    },
    {
      number: '03',
      title: 'Mémoire tampon lors de la marche dès J2',
      description:
        'Stockage embarqué sécurisé pendant la déambulation dans les couloirs avec resynchronisation automatique.',
    },
    {
      number: '04',
      title: 'Alertes cinétiques intégrées au PC / DPI',
      description:
        'Analyse de pente et notifications contextualisées au poste de soins HDS, sans téléphone personnel.',
    },
  ],
  en: [
    {
      number: '01',
      title: 'Painless 72h wear without venipuncture',
      description:
        'Painless superficial microneedles (~600 µm) on a 72h disposable sterile base with reusable clip-on module.',
    },
    {
      number: '02',
      title: 'Dual continuous Troponin + Lactate sensing',
      description:
        'Simultaneous tissue perfusion (mmol/L) and myocardial injury (ng/L) tracking with zero blind spots.',
    },
    {
      number: '03',
      title: 'On-board buffer during Day-2 ambulation',
      description:
        'Encrypted local buffering when patients walk in hallways with automatic sync back to ward relays.',
    },
    {
      number: '04',
      title: 'Kinetic alerts integrated into PC / EHR',
      description:
        'Slope-based trend scoring and contextual alerts on the HDS workstation—never personal smartphones.',
    },
  ],
  de: [
    {
      number: '01',
      title: 'Schmerzfreie 72-Std.-Anlage ohne Venenpunktion',
      description:
        'Schmerzfreie oberflächliche Mikronadeln (~600 µm) auf steriler 72-Std.-Einwegbasis mit wiederverwendbarem Klick-Modul.',
    },
    {
      number: '02',
      title: 'Kontinuierliche Doppelmessung Laktat & Troponin',
      description:
        'Parallele Erfassung von Gewebeperfusion (mmol/L) und Myokardbelastung (ng/L) ohne blinde Intervalle.',
    },
    {
      number: '03',
      title: 'Pufferspeicher bei Mobilisation ab Tag +2',
      description:
        'Verschlüsselte Zwischenspeicherung beim Gehen auf dem Stationsflur mit automatischer Nachsynchronisation.',
    },
    {
      number: '04',
      title: 'Kinetische Alarme direkt am PC & im KIS',
      description:
        'Steigungsbasierte Trendanalyse und kontextuelle Hinweise an der Pflegestation – ganz ohne private Smartphones.',
    },
  ],
};

export const STANDARD_LAB_PANELS_BY_LANG: Record<Locale, Array<{ name: string; role: string }>> = {
  fr: [
    {
      name: 'Gaz du sang',
      role: 'Équilibre acido-basique et hématose ponctuels',
    },
    {
      name: 'Ionogramme sanguin',
      role: 'Électrolytes plasmatiques et kaliémie',
    },
    {
      name: 'Fonction rénale',
      role: 'Créatininémie et clairance post-opératoire',
    },
    {
      name: 'Hémostase & coagulation',
      role: 'TP, TCA et suivi du risque hémorragique',
    },
  ],
  en: [
    {
      name: 'Blood gases',
      role: 'Point-in-time acid-base balance and oxygenation',
    },
    {
      name: 'Serum electrolytes',
      role: 'Plasma sodium, potassium, and electrolyte balance',
    },
    {
      name: 'Renal function',
      role: 'Serum creatinine and post-operative clearance',
    },
    {
      name: 'Hemostasis & coagulation',
      role: 'PT, aPTT, and bleeding risk assessment',
    },
  ],
  de: [
    {
      name: 'Blutgasanalyse (BGA)',
      role: 'Säure-Basen-Haushalt und punktuelle Oxygenierung',
    },
    {
      name: 'Serumelektrolyte',
      role: 'Natrium-, Kalium- und Elektrolythaushalt',
    },
    {
      name: 'Nierenfunktion',
      role: 'Serumkreatinin und postoperative Clearance',
    },
    {
      name: 'Hämostase & Gerinnung',
      role: 'Quick/INR, aPTT und Kontrolle des Blutungsrisikos',
    },
  ],
};

export const TECH_BRICKS_BY_LANG: Record<Locale, TechBrick[]> = {
  fr: [
    {
      id: 'interface',
      index: '01',
      shortTitle: 'Interface cutanée',
      summaryPill: 'Base 72 h · Micro-aiguilles ~600 µm',
      title: 'Interface cutanée indolore',
      subtitle: 'Matrice de micro-aiguilles (~600 µm) au cœur du derme superficiel',
      summary:
        "Le pansement accède au liquide interstitiel sans effraction vasculaire ni saignement. La géométrie calibrée de 500 à 800 µm (~600 µm) s'arrête au-dessus des terminaisons nerveuses profondes et du lit capillaire.",
      specs: [
        { label: 'Profondeur cible', value: '500 – 800 µm (~600 µm)' },
        { label: 'Électrodes conductrices', value: 'Polymères médicaux Or / Carbone' },
        { label: 'Architecture', value: 'Zones isolées (multiplexage)' },
        { label: 'Tolérance patient', value: 'Indolore · Sans saignement' },
      ],
      highlights: [
        'Accès direct au compartiment interstitiel du derme superficiel sans ponction veineuse ou artérielle.',
        'Séparation physique et isolation électrique des zones de mesure pour prévenir toute diaphonie entre canaux.',
        'Matériaux biocompatibles de grade médical adaptés à un port cutané continu de 72 heures.',
      ],
    },
    {
      id: 'biosensor',
      index: '02',
      shortTitle: 'Double biocapteur',
      summaryPill: 'LOx (mmol/L) & E-AB (ng/L) · 72 h',
      title: 'Double biocapteur électrochimique',
      subtitle: 'Mesure simultanée Lactate (LOx) et Troponine (E-AB)',
      summary:
        'Deux transducteurs électrochimiques complémentaires fonctionnent en parallèle sur un substrat unique, protégés par une membrane anti-biofouling qui maintient la sensibilité analytique sur 72 heures.',
      specs: [
        { label: 'Canal Lactate', value: 'Enzymatique LOx (mmol/L)' },
        { label: 'Canal Troponine', value: 'Aptacapteur E-AB ADN sur or (ng/L)' },
        { label: 'Stabilité 72 h', value: 'Membrane anti-biofouling' },
        { label: 'Sélectivité', value: 'Double signal multiplexé' },
      ],
      highlights: [
        'Canal Lactate : oxydation enzymatique via Lactate Oxydase (LOx) pour suivre la perfusion tissulaire et le stress métabolique.',
        "Canal Troponine : aptamères d'ADN greffés sur or (E-AB) mesurant le changement conformationnel sans réactif ajouté.",
        'Barrière semi-perméable anti-biofouling limitant l’adsorption protéique et la dérive du signal sur 3 jours.',
      ],
    },
    {
      id: 'electronics',
      index: '03',
      shortTitle: 'Boîtier clipsable',
      summaryPill: 'Clipsable · Sub-GHz / 802.15.4g',
      title: 'Boîtier électronique clipsable réutilisable',
      subtitle: 'Potentiostat, sonde thermique, mémoire tampon et radio Sub-GHz / IEEE 802.15.4g',
      summary:
        "L'électronique est logée dans un petit boîtier clipsable réutilisable, posé sur la base adhésive stérile à micro-aiguilles jetable tous les 3 jours (72 h). Cette séparation modulaire rend le dispositif nettement plus économique et écologique tout en simplifiant le renouvellement à J3.",
      specs: [
        { label: 'Acquisition', value: 'Potentiostat miniaturisé bicanal' },
        { label: 'Compensation', value: 'Sonde thermique & mémoire tampon' },
        { label: 'Radio hospitalière', value: 'Sub-GHz propriétaire / IEEE 802.15.4g' },
        { label: 'Architecture', value: 'Boîtier réutilisable + base 72 h' },
      ],
      highlights: [
        'Électronique préservée et réutilisable entre séquences : seule la base adhésive stérile à micro-aiguilles est remplacée tous les 3 jours (72 h).',
        'Mémoire tampon embarquée assurant la continuité des données lors de la mobilisation et de la marche dès J2.',
        'Transmission Sub-GHz / IEEE 802.15.4g à forte pénétration murale vers les relais sur prise du service.',
      ],
    },
    {
      id: 'intelligence',
      index: '04',
      shortTitle: 'Logiciel & IA',
      summaryPill: 'Recalage lag time & détection rebond',
      title: 'Intelligence logicielle & IA clinique',
      subtitle: 'Recalage temporel interstitiel et analyse de cinétique post-opératoire',
      summary:
        'Les algorithmes compensent le délai physiologique de diffusion interstitielle et analysent les pentes d’évolution pour distinguer la récupération attendue d’une stagnation ou d’un rebond précoce.',
      specs: [
        { label: 'Lag time Lactate', value: '~5 minutes' },
        { label: 'Lag time Troponine', value: '30 à 60 minutes' },
        { label: 'Détection', value: 'Stagnation anormale ou rebond' },
        { label: 'Filtrage', value: 'Réduction des faux positifs' },
      ],
      highlights: [
        'Modèle de déconvolution et recalage temporel dédié à chaque biomarqueur entre compartiment vasculaire et interstitiel.',
        'Analyse de tendance multi-horaire (clairance vs plateau ou ré-ascension) plutôt qu’un simple seuil statique isolé.',
        'Filtrage des artéfacts de mouvement ou de variation thermique pour préserver la sérénité des équipes soignantes.',
      ],
    },
  ],
  en: [
    {
      id: 'interface',
      index: '01',
      shortTitle: 'Skin Interface',
      summaryPill: '72h Base · ~600 µm microneedles',
      title: 'Painless skin interface',
      subtitle: 'Microneedle array (~600 µm) targeting the superficial dermis',
      summary:
        'The patch accesses interstitial fluid without vascular puncture or bleeding. Calibrated 500 to 800 µm (~600 µm) geometry stops above deep nerve endings and capillary beds.',
      specs: [
        { label: 'Target depth', value: '500 – 800 µm (~600 µm)' },
        { label: 'Conductive electrodes', value: 'Medical Gold / Carbon polymers' },
        { label: 'Architecture', value: 'Isolated zones (multiplexed)' },
        { label: 'Patient comfort', value: 'Painless · Bloodless' },
      ],
      highlights: [
        'Direct access to superficial dermal interstitial fluid with zero venous or arterial draws.',
        'Physical separation and electrical isolation of sensing zones prevent inter-channel crosstalk.',
        'Medical-grade biocompatible polymers engineered for continuous 72-hour skin wear.',
      ],
    },
    {
      id: 'biosensor',
      index: '02',
      shortTitle: 'Dual Biosensor',
      summaryPill: 'LOx (mmol/L) & E-AB (ng/L) · 72h',
      title: 'Dual electrochemical biosensor',
      subtitle: 'Simultaneous Lactate (LOx) and Troponin (E-AB) measurement',
      summary:
        'Two complementary electrochemical transducers run in parallel on a single substrate, shielded by an anti-biofouling membrane preserving analytical sensitivity over 72 hours.',
      specs: [
        { label: 'Lactate channel', value: 'Enzymatic LOx (mmol/L)' },
        { label: 'Troponin channel', value: 'Gold DNA E-AB aptasensor (ng/L)' },
        { label: '72h stability', value: 'Anti-biofouling membrane' },
        { label: 'Selectivity', value: 'Multiplexed dual signal' },
      ],
      highlights: [
        'Lactate channel: enzymatic oxidation via Lactate Oxidase (LOx) tracking tissue perfusion and metabolic stress.',
        'Troponin channel: gold-tethered DNA aptamers (E-AB) measuring binding conformational shifts reagent-free.',
        'Semi-permeable anti-biofouling layer limits protein adsorption and signal drift across 3 days.',
      ],
    },
    {
      id: 'electronics',
      index: '03',
      shortTitle: 'Clip-on Module',
      summaryPill: 'Clip-on · Sub-GHz / 802.15.4g',
      title: 'Reusable clip-on electronics pod',
      subtitle: 'Potentiostat, thermal probe, buffer memory & Sub-GHz / IEEE 802.15.4g radio',
      summary:
        'Electronics are housed in a compact reusable clip-on module snapped onto the sterile disposable microneedle base renewed every 3 days (72h)—lowering costs and electronic waste.',
      specs: [
        { label: 'Acquisition', value: 'Dual-channel mini potentiostat' },
        { label: 'Compensation', value: 'Thermal probe & buffer memory' },
        { label: 'Hospital radio', value: 'Proprietary Sub-GHz / IEEE 802.15.4g' },
        { label: 'Architecture', value: 'Reusable pod + 72h sterile base' },
      ],
      highlights: [
        'Electronics preserved and reused across cycles: only the sterile microneedle adhesive base is replaced every 72h.',
        'On-board buffer memory guarantees zero data loss during Day-2 ward ambulation.',
        'Sub-GHz / IEEE 802.15.4g link penetrates ward walls reliably to wall-outlet relays.',
      ],
    },
    {
      id: 'intelligence',
      index: '04',
      shortTitle: 'Software & AI',
      summaryPill: 'Lag-time sync & rebound detection',
      title: 'Clinical software & kinetic AI',
      subtitle: 'Interstitial lag-time alignment and post-op trend analysis',
      summary:
        'Algorithms compensate for physiological interstitial diffusion lag and score multi-hour slopes to separate normal recovery from early stagnation or critical rebound.',
      specs: [
        { label: 'Lactate lag time', value: '~5 minutes' },
        { label: 'Troponin lag time', value: '30 to 60 minutes' },
        { label: 'Detection', value: 'Abnormal plateau or rebound' },
        { label: 'Noise filtering', value: 'False-positive reduction' },
      ],
      highlights: [
        'Dedicated deconvolution and time-alignment model per biomarker between blood and interstitial compartments.',
        'Multi-hour slope analysis (clearance vs. plateau or secondary surge) rather than isolated static thresholds.',
        'Motion and skin-temperature artifact filtering minimizes alert fatigue for ward teams.',
      ],
    },
  ],
  de: [
    {
      id: 'interface',
      index: '01',
      shortTitle: 'Hautschnittstelle',
      summaryPill: '72-Std.-Basis · Mikronadeln ~600 µm',
      title: 'Schmerzfreies Mikronadel-Hautpflaster',
      subtitle: 'Mikronadelmatrix (~600 µm) in der oberflächlichen Dermis',
      summary:
        'Das Mikronadel-Hautpflaster erschließt die interstitielle Flüssigkeit ohne Gefäßverletzung oder Blutung. Die kalibrierte Tiefe von 500 bis 800 µm (~600 µm) endet oberhalb tiefer Nervenendigungen und Kapillaren.',
      specs: [
        { label: 'Zieltiefe', value: '500 – 800 µm (~600 µm)' },
        { label: 'Leitfähige Elektroden', value: 'Medizinisches Gold / Carbon' },
        { label: 'Architektur', value: 'Getrennte Zonen (Multiplexing)' },
        { label: 'Patientenkomfort', value: 'Schmerzfrei · Ohne Blutung' },
      ],
      highlights: [
        'Direkter Zugang zur interstitiellen Flüssigkeit der oberflächlichen Dermis ganz ohne Venen- oder Arterienpunktion.',
        'Physische Trennung und elektrische Isolation der Messzonen verhindern Übersprechen zwischen Laktat & Troponin.',
        'Biokompatible Materialien in medizinischer Qualität für 72 Stunden ununterbrochene Tragedauer.',
      ],
    },
    {
      id: 'biosensor',
      index: '02',
      shortTitle: 'Doppel-Biosensor',
      summaryPill: 'LOx (mmol/L) & E-AB (ng/L) · 72 Std.',
      title: 'Elektrochemischer Zweikanal-Biosensor',
      subtitle: 'Parallele Messung von Laktat (LOx) und Troponin (E-AB)',
      summary:
        'Zwei komplementäre elektrochemische Transducer arbeiten parallel auf einem gemeinsamen Substrat, geschützt durch eine Anti-Biofouling-Membran für stabile Empfindlichkeit über 72 Stunden.',
      specs: [
        { label: 'Laktat-Kanal', value: 'Enzymatisch LOx (mmol/L)' },
        { label: 'Troponin-Kanal', value: 'DNA-Aptasensor E-AB auf Gold (ng/L)' },
        { label: '72-Std.-Stabilität', value: 'Anti-Biofouling-Membran' },
        { label: 'Selektivität', value: 'Gemultiplextes Doppelsignal' },
      ],
      highlights: [
        'Laktat-Kanal: enzymatische Oxidation über Laktatoxidase (LOx) zur Überwachung von Gewebeperfusion und metabolischem Stress.',
        'Troponin-Kanal: goldgebundene DNA-Aptamere (E-AB) erfassen Konformationsänderungen reagenzfrei.',
        'Semipermeable Anti-Biofouling-Barriere begrenzt Proteinadsorption und Signaldrift über 3 Tage.',
      ],
    },
    {
      id: 'electronics',
      index: '03',
      shortTitle: 'Klick-Modul',
      summaryPill: 'Klick-Gehäuse · Sub-GHz / 802.15.4g',
      title: 'Wiederverwendbares Klick-Elektronikmodul',
      subtitle: 'Potentiostat, Temperatursensor, Pufferspeicher & Sub-GHz / IEEE 802.15.4g Funk',
      summary:
        'Die Elektronik sitzt in einem kompakten, wiederverwendbaren Klick-Modul, das auf das alle 3 Tage (72 Std.) wechselbare sterile Mikronadel-Hautpflaster aufgesetzt wird – wirtschaftlich und ressourcenschonend.',
      specs: [
        { label: 'Messwerterfassung', value: 'Miniatur-Zweikanal-Potentiostat' },
        { label: 'Kompensation', value: 'Temperatursensor & Pufferspeicher' },
        { label: 'Klinikfunk', value: 'Proprietäres Sub-GHz / IEEE 802.15.4g' },
        { label: 'Architektur', value: 'Klick-Modul + sterile 72-Std.-Basis' },
      ],
      highlights: [
        'Geschützte, wiederverwendbare Elektronik: nur die sterile Klebebasis mit Mikronadeln wird alle 72 Stunden ausgetauscht.',
        'Integrierter Pufferspeicher sichert nahtlose Datenkontinuität beim Gehen und bei Frühmobilisation ab Tag +2.',
        'Sub-GHz / IEEE 802.15.4g Funk durchdringt Stationswände zuverlässig bis zu den Steckdosen-Relais.',
      ],
    },
    {
      id: 'intelligence',
      index: '04',
      shortTitle: 'Software & KI',
      summaryPill: 'Lag-Time-Abgleich & Rebound-Erkennung',
      title: 'Klinische Software & Kinetik-KI',
      subtitle: 'Zeitlicher Interstitial-Abgleich und postoperative Trendanalyse',
      summary:
        'Algorithmen kompensieren die physiologische Diffusionsverzögerung (Lag Time) und bewerten mehrstündige Verlaufskurven, um reguläre Erholung von früher Stagnation oder einem Wiederanstieg zu unterscheiden.',
      specs: [
        { label: 'Laktat-Lag-Time', value: 'ca. 5 Minuten' },
        { label: 'Troponin-Lag-Time', value: '30 bis 60 Minuten' },
        { label: 'Erkennung', value: 'Plateau oder Wiederanstieg' },
        { label: 'Filterung', value: 'Reduktion von Fehlalarmen' },
      ],
      highlights: [
        'Dedizierte Entfaltung und zeitliche Synchronisierung je Biomarker zwischen Gefäß- und Interstitialraum.',
        'Mehrstündige Steigungsanalyse (Clearance vs. Plateau oder Rebound) statt isolierter statischer Grenzwerte.',
        'Filterung von Bewegungs- und Temperaturartefakten zur Entlastung des Pflege- und Ärzteteams.',
      ],
    },
  ],
};

export const WORKFLOW_STEPS_BY_LANG: Record<Locale, WorkflowStep[]> = {
  fr: [
    {
      stepNumber: '01',
      title: 'Base 72 h & boîtier clipsable',
      subtitle: 'Pose stérile et émission Sub-GHz',
      description:
        'La base adhésive stérile à micro-aiguilles (jetable tous les 3 jours) est posée sur le patient, puis le petit boîtier clipsable réutilisable est encliqueté dessus pour émettre les mesures en Sub-GHz propriétaire / IEEE 802.15.4g.',
      protocolTag: 'Sub-GHz · Base 72 h',
    },
    {
      stepNumber: '02',
      title: 'Relais sur prise de service',
      subtitle: 'Déploiement simple sans équipement par chambre',
      description:
        "Des relais branchés directement sur prise secteur dans les couloirs ou zones du service captent le signal Sub-GHz longue portée, évitant d'installer et de maintenir un boîtier dans chaque chambre ou d'utiliser des téléphones personnels.",
      protocolTag: 'Relais prise · Couverture service',
    },
    {
      stepNumber: '03',
      title: 'Association sur PC soignant',
      subtitle: 'Appairage par numéro unique du boîtier',
      description:
        "À la pose, l'infirmier ou le médecin associe le numéro unique du boîtier clipsable (ex. SKT-72-4819) au dossier du patient depuis l'application PC du poste de soins en quelques secondes.",
      protocolTag: 'ID unique boîtier',
    },
    {
      stepNumber: '04',
      title: 'Visualisation & DPI (HDS)',
      subtitle: 'Courbes temps réel et traçabilité dossier',
      description:
        "Les cinétiques recalées de lactate et de troponine s'affichent au poste de soins avec alertes contextualisées et s'intègrent au Dossier Patient Informatisé sur infrastructure certifiée HDS.",
      protocolTag: 'PC soignant · DPI HDS',
    },
  ],
  en: [
    {
      stepNumber: '01',
      title: '72h base & clip-on module',
      subtitle: 'Sterile placement & Sub-GHz link',
      description:
        'The sterile microneedle adhesive base (disposable every 3 days) is applied to the patient’s skin, and the reusable clip-on module snaps onto it to transmit over Sub-GHz / IEEE 802.15.4g.',
      protocolTag: 'Sub-GHz · 72h Base',
    },
    {
      stepNumber: '02',
      title: 'Ward wall-outlet relays',
      subtitle: 'Zero per-room hardware deployment',
      description:
        'Compact relays plugged straight into standard corridor wall sockets receive long-range Sub-GHz telemetry across the unit—eliminating per-room boxes and personal smartphones.',
      protocolTag: 'Outlet relay · Ward coverage',
    },
    {
      stepNumber: '03',
      title: 'Nursing PC pairing',
      subtitle: 'Instant unique module ID binding',
      description:
        'Upon application, the nurse or physician links the clip-on pod serial (e.g. SKT-72-4819) to the patient record from the nursing station PC software in seconds.',
      protocolTag: 'Unique Pod ID',
    },
    {
      stepNumber: '04',
      title: 'Live station & EHR (HDS)',
      subtitle: 'Time-aligned curves & chart sync',
      description:
        'Aligned lactate and troponin kinetics display continuously on the nursing workstation with contextual alerts and sync automatically into the HDS-certified Electronic Health Record.',
      protocolTag: 'Nursing PC · HDS EHR',
    },
  ],
  de: [
    {
      stepNumber: '01',
      title: '72-Std.-Basis & Klick-Modul',
      subtitle: 'Sterile Anlage & Sub-GHz-Übertragung',
      description:
        'Das sterile Mikronadel-Hautpflaster (Einwegwechsel alle 3 Tage) wird aufgebracht, anschließend wird das wiederverwendbare Klick-Elektronikmodul für den Funk per Sub-GHz / IEEE 802.15.4g eingerastet.',
      protocolTag: 'Sub-GHz · 72-Std.-Basis',
    },
    {
      stepNumber: '02',
      title: 'Steckdosen-Relais auf Station',
      subtitle: 'Einfache Abdeckung ohne Zimmer-Hardware',
      description:
        'Kompakte Steckdosen-Relais in den Stationsfluren empfangen die Sub-GHz-Telemetrie mit großer Reichweite – ohne zusätzliche Empfangsboxen in jedem Patientenzimmer oder private Smartphones.',
      protocolTag: 'Steckdosen-Relais · Station',
    },
    {
      stepNumber: '03',
      title: 'Kopplung am Stations-PC',
      subtitle: 'Zuordnung über eindeutige Modul-ID',
      description:
        'Bei Anlage verknüpft die Pflegekraft oder das Ärzteteam die Seriennummer des Klick-Moduls (z. B. SKT-72-4819) in Sekunden über die PC-Anwendung mit der Patientenakte.',
      protocolTag: 'Eindeutige Modul-ID',
    },
    {
      stepNumber: '04',
      title: 'Echtzeit-Anzeige & KIS',
      subtitle: 'Abgeglichene Kurven & KIS-Integration',
      description:
        'Die zeitlich abgeglichenen Laktat- & Troponin-Kurven erscheinen mit kontextuellen Warnhinweisen an der Pflegestation und werden nahtlos in das KIS übertragen.',
      protocolTag: 'Stations-PC · KIS-Sync',
    },
  ],
};

export const BENEFICIARIES_BY_LANG: Record<Locale, BeneficiaryItem[]> = {
  fr: [
    {
      id: 'patients',
      tag: 'Parcours patient · J0–J7',
      title: 'Patients opérés (J0–J7)',
      summary:
        'Un suivi continu indolore qui préserve le confort physique, la mobilité dès J2 et la récupération nocturne.',
      benefits: [
        'Moins de douleur et préservation du capital veineux sans ponctions toutes les 4 à 6 h.',
        'Sommeil respecté la nuit sans réveils itératifs pour prélèvement de routine.',
        'Liberté de marche dès J2 grâce à la mémoire tampon embarquée.',
      ],
    },
    {
      id: 'nurses',
      tag: 'Soins infirmiers · Chevet & PC',
      title: 'Équipes infirmières',
      summary:
        'Moins de gestes répétitifs et une intégration directe au poste de soins sans surcharge administrative.',
      benefits: [
        'Temps libéré au chevet du patient en réduisant les bilans veineux intermédiaires.',
        'Zéro double saisie DPI grâce à la synchronisation automatique HDS par numéro unique.',
        'Pose stérile simple en deux gestes et renouvellement rapide de la base à J3.',
      ],
    },
    {
      id: 'clinicians',
      tag: 'Décision médicale · Chirurgie & Réa',
      title: 'Chirurgiens & Réanimateurs',
      summary:
        'Une visibilité cinétique continue entre les bilans biologiques pour agir avant la décompensation.',
      benefits: [
        'Détection précoce des complications (rebond troponine, stagnation du lactate) masquées sous antalgiques.',
        'Courbes recalées temporellement distinguant la clairance attendue d’une alerte vraie.',
        'Aide objective à la décision de sortie de réanimation ou de réintervention.',
      ],
    },
  ],
  en: [
    {
      id: 'patients',
      tag: 'Patient Journey · Day 0–7',
      title: 'Surgical Patients (Day 0–7)',
      summary:
        'Painless continuous surveillance protecting physical comfort, Day-2 walking recovery, and uninterrupted sleep.',
      benefits: [
        'Less pain and preserved venous capital without blood draws every 4 to 6 hours.',
        'Uninterrupted sleep at night without routine wake-ups for venipuncture.',
        'Freedom to walk from Day 2 onward thanks to on-board buffer memory.',
      ],
    },
    {
      id: 'nurses',
      tag: 'Nursing Care · Bedside & PC',
      title: 'Nursing Teams',
      summary:
        'Less repetitive blood sampling and direct workstation integration without administrative burden.',
      benefits: [
        'More bedside care time freed by eliminating routine interim blood draws.',
        'Zero duplicate EHR entry via automatic HDS synchronization bound to the pod ID.',
        'Two-step sterile application and rapid 72-hour base replacement on Day 3.',
      ],
    },
    {
      id: 'clinicians',
      tag: 'Medical Decision · Surgery & ICU',
      title: 'Surgeons & Intensivists',
      summary:
        'Continuous kinetic visibility between blood panels to intervene well before clinical decompensation.',
      benefits: [
        'Early detection of complications (troponin rebound, lactate plateau) masked by analgesia.',
        'Lag-aligned trend curves distinguishing expected clearance from true clinical alerts.',
        'Objective kinetic data supporting step-down unit transfers or early re-intervention.',
      ],
    },
  ],
  de: [
    {
      id: 'patients',
      tag: 'Patientenpfad · Tag 0–7',
      title: 'Operierte Patienten (Tag 0–7)',
      summary:
        'Schmerzfreie kontinuierliche Überwachung für mehr körperlichen Komfort, Mobilisation ab Tag 2 und ungestörten Nachtschlaf.',
      benefits: [
        'Weniger Schmerzen und Erhalt des Venenstatus ohne routinemäßige Punktionen alle 4 bis 6 Stunden.',
        'Ungestörte Nachtruhe ohne nächtliches Wecken für Kontrollblutentnahmen.',
        'Bewegungsfreiheit ab Tag 2 dank integriertem Pufferspeicher im Klick-Modul.',
      ],
    },
    {
      id: 'nurses',
      tag: 'Pflegeversorgung · Bett & Station',
      title: 'Pflegeteams',
      summary:
        'Weniger wiederkehrende Einzelabnahmen und direkte Einbindung an der Pflegestation ohne Dokumentationsballast.',
      benefits: [
        'Mehr Zeit am Patientenbett durch Reduktion routinemäßiger Zwischenabnahmen.',
        'Keine doppelte KIS-Erfassung dank automatischer Synchronisation über die eindeutige Modul-ID.',
        'Einfache sterile Anlage in zwei Schritten und schneller Basiswechsel an Tag 3.',
      ],
    },
    {
      id: 'clinicians',
      tag: 'Ärztliche Entscheidung · Chirurgie & Intensiv',
      title: 'Chirurgie & Intensivmedizin',
      summary:
        'Durchgehende kinetische Sichtbarkeit zwischen Laborintervallen für frühzeitiges Handeln vor einer Dekompensation.',
      benefits: [
        'Früherkennung von Komplikationen (Troponin-Wiederanstieg, Laktat-Stagnation), die unter Analgesie verdeckt bleiben.',
        'Zeitlich abgeglichene Verlaufskurven trennen erwartete Clearance zuverlässig von echten Warnsignalen.',
        'Objektive Verlaufsdaten zur Unterstützung von Verlegungs- oder Reinterventionsentscheidungen.',
      ],
    },
  ],
};

export const CSR_AXES_BY_LANG: Record<Locale, CsrAxis[]> = {
  fr: [
    {
      id: 'social',
      axisLabel: 'Axe 1',
      title: 'Engagement social et santé',
      points: [
        'Améliorer la qualité des soins post-opératoires, notamment après une chirurgie cardiaque.',
        'Placer la sécurité, le confort et le bien-être du patient au cœur de la démarche.',
        'Alléger la charge de travail quotidienne des professionnels de santé au chevet.',
      ],
    },
    {
      id: 'environmental',
      axisLabel: 'Axe 2',
      title: 'Engagement environnemental',
      points: [
        'Intégrer une démarche d’écoconception dès les phases amont de développement.',
        'Réduire la production de déchets médicaux grâce à la séparation entre base stérile 72 h et boîtier réutilisable.',
        'Prendre en compte l’impact des matériaux, des emballages et du cycle de vie complet du produit.',
      ],
    },
    {
      id: 'ethics',
      axisLabel: 'Axe 3',
      title: 'Engagement éthique et gouvernance',
      points: [
        'Respecter strictement la confidentialité des données et le secret médical.',
        'Assurer la protection des données personnelles et des données de santé.',
        'Garantir un usage responsable, maîtrisé et transparent des données cliniques.',
        'Prioriser la qualité, la fiabilité et la sécurité du dispositif médical tout au long de son développement.',
      ],
    },
  ],
  en: [
    {
      id: 'social',
      axisLabel: 'Pillar 1',
      title: 'Social & Healthcare Commitment',
      points: [
        'Improve post-operative care quality, particularly following cardiac surgery.',
        'Place patient safety, comfort, and overall well-being at the center of product design.',
        'Ease the daily bedside workload of nursing and clinical teams.',
      ],
    },
    {
      id: 'environmental',
      axisLabel: 'Pillar 2',
      title: 'Environmental Commitment',
      points: [
        'Embed eco-design principles from the earliest stages of engineering.',
        'Reduce medical and electronic waste by separating the 72h sterile base from the reusable clip-on module.',
        'Factor in materials, packaging, and full product lifecycle impact in design choices.',
      ],
    },
    {
      id: 'ethics',
      axisLabel: 'Pillar 3',
      title: 'Ethics & Governance Commitment',
      points: [
        'Strictly uphold patient confidentiality across all clinical workflows.',
        'Safeguard personal and health-related information through secure architecture.',
        'Commit to responsible, accountable, and transparent use of clinical telemetry.',
        'Prioritize quality, reliability, and medical device safety across every stage of development.',
      ],
    },
  ],
  de: [
    {
      id: 'social',
      axisLabel: 'Achse 1',
      title: 'Soziales & Gesundheitsengagement',
      points: [
        'Verbesserung der postoperativen Versorgungsqualität, insbesondere nach herzchirurgischen Eingriffen.',
        'Sicherheit, Komfort und Wohlbefinden der Patientinnen und Patienten konsequent in den Mittelpunkt stellen.',
        'Spürbare Entlastung des Pflege- und Ärzteteams im klinischen Alltag.',
      ],
    },
    {
      id: 'environmental',
      axisLabel: 'Achse 2',
      title: 'Umweltengagement',
      points: [
        'Verankerung von Ökodesign-Prinzipien bereits in der frühen Entwicklungsphase.',
        'Reduzierung medizinischer Abfälle durch die Trennung von steriler 72-Std.-Basis und wiederverwendbarem Elektronikmodul.',
        'Berücksichtigung der Auswirkungen von Materialien, Verpackungen und des gesamten Produktlebenszyklus.',
      ],
    },
    {
      id: 'ethics',
      axisLabel: 'Achse 3',
      title: 'Ethik- & Governance-Engagement',
      points: [
        'Strikte Wahrung der Patientenvertraulichkeit entlang des gesamten Behandlungsprozesses.',
        'Konsequenter Schutz personenbezogener Daten und sensibler Gesundheitsdaten.',
        'Verantwortungsvoller, nachvollziehbarer und transparenter Umgang mit klinischen Daten.',
        'Höchste Priorität für Qualität, Zuverlässigkeit und Sicherheit des Medizinprodukts.',
      ],
    },
  ],
};

export const TEAM_EXPERTISES_BY_LANG: Record<Locale, TeamExpertise[]> = {
  fr: [
    {
      id: 'ai',
      number: '01',
      title: 'Intelligence artificielle',
      focus: 'Cinétique & recalage temporel',
      description:
        'Modèles de déconvolution interstitielle (lag time), détection précoce de rebond et filtrage des artéfacts pour éviter la fatigue d’alerte.',
    },
    {
      id: 'interop',
      number: '02',
      title: 'Interopérabilité & UX',
      focus: 'Application PC & DPI HDS',
      description:
        'Ergonomie claire du poste de soins infirmier et connecteurs HL7 / FHIR sécurisés vers le Dossier Patient Informatisé.',
    },
    {
      id: 'biomed',
      number: '03',
      title: 'Génie biomédical',
      focus: 'Biocapteurs LOx / E-AB & micro-aiguilles',
      description:
        'Électrochimie bicanal sur or/carbone, matrices ~600 µm indolores et membrane anti-biofouling stabilisée 72 heures.',
    },
    {
      id: 'clinical-val',
      number: '04',
      title: 'Validation hospitalière',
      focus: 'Protocoles précliniques & cliniques',
      description:
        'Corrélation sang/interstitiel, méthodologie d’essais en chirurgie cardiaque et lourde, et évaluation médico-clinique J0–J7.',
    },
    {
      id: 'ergonomics',
      number: '05',
      title: 'Ergonomie médicale',
      focus: 'Boîtier clipsable & geste soignant',
      description:
        'Conception de la base adhésive stérile jetable et du module clipsable réutilisable pour une pose rapide au lit du patient.',
    },
    {
      id: 'qara',
      number: '06',
      title: 'Qualité & Réglementaire',
      focus: 'MDR, ISO 13485 & HDS',
      description:
        'Maîtrise des exigences DM implantable/actif non invasif (Classe IIa/IIb), biocompatibilité ISO 10993 et sécurité des données.',
    },
    {
      id: 'strategy',
      number: '07',
      title: 'Stratégie & Finance',
      focus: 'Modèle économique & industrialisable',
      description:
        'Structuration du modèle base consommable 72 h + boîtier réutilisable optimisant le coût par journée de surveillance hospitalière.',
    },
    {
      id: 'partnerships',
      number: '08',
      title: 'Partenariats hospitaliers',
      focus: 'CHU pilotes & filières de soins',
      description:
        'Déploiement avec les services de réanimation, chirurgie cardiaque et directions des systèmes d’information hospitaliers.',
    },
  ],
  en: [
    {
      id: 'ai',
      number: '01',
      title: 'Artificial Intelligence',
      focus: 'Kinetics & time alignment',
      description:
        'Interstitial lag-time deconvolution models, early rebound detection, and artifact filtering to prevent alarm fatigue.',
    },
    {
      id: 'interop',
      number: '02',
      title: 'Interoperability & UX',
      focus: 'Workstation app & HDS EHR',
      description:
        'Clear nursing-station interface design and secure HL7 / FHIR integration into hospital Electronic Health Records.',
    },
    {
      id: 'biomed',
      number: '03',
      title: 'Biomedical Engineering',
      focus: 'LOx / E-AB sensors & microneedles',
      description:
        'Dual-channel gold/carbon electrochemistry, painless ~600 µm arrays, and 72-hour anti-biofouling membrane stability.',
    },
    {
      id: 'clinical-val',
      number: '04',
      title: 'Hospital Validation',
      focus: 'Preclinical & clinical trials',
      description:
        'Blood-to-interstitial correlation studies and Day 0–7 evaluation protocols in cardiac and major high-risk surgery.',
    },
    {
      id: 'ergonomics',
      number: '05',
      title: 'Medical Ergonomics',
      focus: 'Clip-on pod & bedside handling',
      description:
        'Human-factors design for the sterile disposable base and reusable clip-on electronics for effortless bedside application.',
    },
    {
      id: 'qara',
      number: '06',
      title: 'Quality & Regulatory',
      focus: 'EU MDR, ISO 13485 & HDS',
      description:
        'Conformity roadmap under EU Medical Device Regulation, ISO 10993 biocompatibility, and certified health data security.',
    },
    {
      id: 'strategy',
      number: '07',
      title: 'Strategy & Finance',
      focus: 'Unit economics & scale-up',
      description:
        'Hybrid consumable 72h base + reusable electronics model optimizing cost per monitored hospital patient-day.',
    },
    {
      id: 'partnerships',
      number: '08',
      title: 'Hospital Partnerships',
      focus: 'Pilot wards & clinical networks',
      description:
        'Collaborative deployment with cardiac surgery, ICU departments, and hospital IT leadership.',
    },
  ],
  de: [
    {
      id: 'ai',
      number: '01',
      title: 'Künstliche Intelligenz',
      focus: 'Kinetik & Zeitabgleich',
      description:
        'Interstitielle Lag-Time-Entfaltungsmodelle, frühe Rebound-Erkennung und Artefaktfilterung zur Vermeidung von Alarmmüdigkeit.',
    },
    {
      id: 'interop',
      number: '02',
      title: 'Interoperabilität & UX',
      focus: 'Stations-PC & KIS-Anbindung',
      description:
        'Übersichtliche Oberfläche für die Pflegestation sowie sichere HL7- / FHIR-Schnittstellen in das KIS.',
    },
    {
      id: 'biomed',
      number: '03',
      title: 'Biomedizintechnik',
      focus: 'LOx- / E-AB-Sensoren & Mikronadeln',
      description:
        'Zweikanal-Elektrochemie auf Gold/Carbon, schmerzfreie ~600-µm-Matrizen und 72-Std.-Anti-Biofouling-Membran.',
    },
    {
      id: 'clinical-val',
      number: '04',
      title: 'Klinische Validierung',
      focus: 'Präklinische & klinische Studien',
      description:
        'Blut-Interstitium-Korrelationsstudien und Tag-0–7-Prüfprotokolle in Herz- und großer Hochrisikochirurgie.',
    },
    {
      id: 'ergonomics',
      number: '05',
      title: 'Medizinische Ergonomie',
      focus: 'Klick-Modul & Handhabung am Bett',
      description:
        'Ergonomische Gestaltung der sterilen Einwegbasis und des wiederverwendbaren Klick-Moduls für schnelle Anlage.',
    },
    {
      id: 'qara',
      number: '06',
      title: 'Qualität & Regulatorik',
      focus: 'EU-MDR, ISO 13485 & Datenschutz',
      description:
        'Regulatorische Ausrichtung nach europäischer Medizinprodukteverordnung, Biokompatibilität und Datenschutzkonformität.',
    },
    {
      id: 'strategy',
      number: '07',
      title: 'Strategie & Finanzen',
      focus: 'Wirtschaftlichkeit & Skalierung',
      description:
        'Modulares Modell aus 72-Std.-Verbrauchsbasis und wiederverwendbarer Elektronik zur Optimierung der Tageskosten.',
    },
    {
      id: 'partnerships',
      number: '08',
      title: 'Klinikpartnerschaften',
      focus: 'Pilotstationen & Versorgungsnetzwerke',
      description:
        'Enge Zusammenarbeit mit Herzchirurgie, Intensivmedizin und Klinik-IT-Leitungen.',
    },
  ],
};

export const CONTACT_QUICK_SUBJECTS_BY_LANG: Record<Locale, QuickSubjectPreset[]> = {
  fr: [
    {
      id: 'prototype',
      chipLabel: 'Tester le prototype PC & DPI',
      subjectValue: 'Tester le prototype PC & DPI',
      recommendedProfile: 'clinicien',
    },
    {
      id: 'pilot',
      chipLabel: 'Participer à un pilote clinique',
      subjectValue: 'Participer à un pilote clinique',
      recommendedProfile: 'clinicien',
    },
    {
      id: 'partnership',
      chipLabel: 'Échanger sur un partenariat / investissement',
      subjectValue: 'Échanger sur un partenariat / investissement',
      recommendedProfile: 'investisseur',
    },
  ],
  en: [
    {
      id: 'prototype',
      chipLabel: 'Test the PC & EHR prototype',
      subjectValue: 'Test the PC & EHR prototype',
      recommendedProfile: 'clinicien',
    },
    {
      id: 'pilot',
      chipLabel: 'Join a clinical pilot',
      subjectValue: 'Join a clinical pilot',
      recommendedProfile: 'clinicien',
    },
    {
      id: 'partnership',
      chipLabel: 'Discuss partnership / investment',
      subjectValue: 'Discuss partnership / investment',
      recommendedProfile: 'investisseur',
    },
  ],
  de: [
    {
      id: 'prototype',
      chipLabel: 'PC- & KIS-Prototyp testen',
      subjectValue: 'PC- & KIS-Prototyp testen',
      recommendedProfile: 'clinicien',
    },
    {
      id: 'pilot',
      chipLabel: 'An einem Klinikpiloten teilnehmen',
      subjectValue: 'An einem Klinikpiloten teilnehmen',
      recommendedProfile: 'clinicien',
    },
    {
      id: 'partnership',
      chipLabel: 'Partnerschaft / Investment besprechen',
      subjectValue: 'Partnerschaft / Investment besprechen',
      recommendedProfile: 'investisseur',
    },
  ],
};

export function getQuickSubjectPreset(
  presetId: QuickSubjectId,
  lang: Locale = 'fr',
): QuickSubjectPreset {
  const presets = CONTACT_QUICK_SUBJECTS_BY_LANG[lang];
  const preset = presets.find((p) => p.id === presetId) ?? presets[0];
  if (!preset) throw new Error('Aucun objet de demande prédéfini');
  return preset;
}

export const NORMAL_KINETIC_SERIES: KineticDataPoint[] = [
  { hour: 0, lactateMmol: 3.4, troponinNgL: 185 },
  { hour: 6, lactateMmol: 2.8, troponinNgL: 240 },
  { hour: 12, lactateMmol: 2.1, troponinNgL: 210 },
  { hour: 18, lactateMmol: 1.7, troponinNgL: 172 },
  { hour: 24, lactateMmol: 1.4, troponinNgL: 138 },
  { hour: 36, lactateMmol: 1.2, troponinNgL: 96 },
  { hour: 48, lactateMmol: 1.0, troponinNgL: 64 },
  { hour: 60, lactateMmol: 0.9, troponinNgL: 44 },
  { hour: 72, lactateMmol: 0.9, troponinNgL: 31 },
];

export const REBOUND_KINETIC_SERIES: KineticDataPoint[] = [
  { hour: 0, lactateMmol: 3.3, troponinNgL: 190 },
  { hour: 6, lactateMmol: 2.7, troponinNgL: 245 },
  { hour: 12, lactateMmol: 2.2, troponinNgL: 225 },
  { hour: 18, lactateMmol: 2.3, troponinNgL: 235 },
  { hour: 24, lactateMmol: 2.8, troponinNgL: 310 },
  { hour: 36, lactateMmol: 3.5, troponinNgL: 440 },
  { hour: 48, lactateMmol: 3.7, troponinNgL: 515 },
  { hour: 60, lactateMmol: 3.2, troponinNgL: 470 },
  { hour: 72, lactateMmol: 2.6, troponinNgL: 390 },
];

const KINETIC_MESSAGES: Record<
  Locale,
  {
    initialHeadline: string;
    initialSummary: string;
    attentionHeadline: string;
    attentionSummary: string;
    nominalHeadline: string;
    nominalSummary: string;
  }
> = {
  fr: {
    initialHeadline: 'Acquisition initiale en cours',
    initialSummary: 'Collecte des premiers points de référence post-opératoires.',
    attentionHeadline: 'Alerte cinétique : rebond métabolique & souffrance myocardique',
    attentionSummary:
      'Rupture de clairance du lactate (> 2,2 mmol/L) associée à une ré-ascension de troponine recalée. Notification prioritaire envoyée au poste de soins.',
    nominalHeadline: 'Cinétique post-opératoire favorable',
    nominalSummary:
      'Clairance régulière du lactate sous 1,5 mmol/L et décroissance continue du pic de troponine sans rebond détecté sur 72 heures.',
  },
  en: {
    initialHeadline: 'Initial acquisition in progress',
    initialSummary: 'Collecting initial post-operative baseline points.',
    attentionHeadline: 'Kinetic alert: metabolic rebound & myocardial strain',
    attentionSummary:
      'Broken lactate clearance (> 2.2 mmol/L) paired with secondary time-aligned troponin rise. High-priority notification sent to nursing station.',
    nominalHeadline: 'Favorable post-operative kinetics',
    nominalSummary:
      'Steady lactate clearance below 1.5 mmol/L and continuous troponin decline with no rebound over 72 hours.',
  },
  de: {
    initialHeadline: 'Initiale Erfassung läuft',
    initialSummary: 'Erfassung der ersten postoperativen Referenzwerte.',
    attentionHeadline: 'Kinetik-Alarm: Metabolischer Rebound & Myokardbelastung',
    attentionSummary:
      'Einbruch der Laktat-Clearance (> 2,2 mmol/L) in Verbindung mit zeitlich abgeglichenem Troponin-Wiederanstieg. Prioritäre Meldung an die Pflegestation gesendet.',
    nominalHeadline: 'Günstige postoperative Kinetik',
    nominalSummary:
      'Stetige Laktat-Clearance unter 1,5 mmol/L und kontinuierlicher Rückgang von Troponin ohne Wiederanstieg über 72 Stunden.',
  },
};

export function evaluateBiomarkerKinetics(
  points: KineticDataPoint[],
  lang: Locale = 'fr',
): KineticEvaluation {
  const msg = KINETIC_MESSAGES[lang];

  if (points.length < 3) {
    return {
      status: 'nominal',
      lactateTrend: 'clearance',
      troponinTrend: 'decreasing',
      headline: msg.initialHeadline,
      summary: msg.initialSummary,
    };
  }

  let hasLactateRebound = false;
  let hasLactateStagnation = false;
  let hasTroponinRebound = false;

  for (let i = 2; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    if (!prev || !curr) continue;

    // Check rebound after initial post-op clearance (from H12 onwards)
    if (curr.hour >= 12) {
      if (curr.lactateMmol - prev.lactateMmol >= 0.4 && curr.lactateMmol >= 2.2) {
        hasLactateRebound = true;
      }
      if (
        Math.abs(curr.lactateMmol - prev.lactateMmol) <= 0.15 &&
        curr.lactateMmol >= 2.2 &&
        prev.lactateMmol >= 2.2
      ) {
        hasLactateStagnation = true;
      }
      if (curr.troponinNgL - prev.troponinNgL >= 45 && curr.troponinNgL >= 250) {
        hasTroponinRebound = true;
      }
    }
  }

  if (hasLactateRebound || hasTroponinRebound || hasLactateStagnation) {
    return {
      status: 'attention',
      lactateTrend: hasLactateRebound
        ? 'rebound'
        : hasLactateStagnation
          ? 'stagnation'
          : 'clearance',
      troponinTrend: hasTroponinRebound ? 'elevated_rebound' : 'decreasing',
      headline: msg.attentionHeadline,
      summary: msg.attentionSummary,
    };
  }

  return {
    status: 'nominal',
    lactateTrend: 'clearance',
    troponinTrend: 'decreasing',
    headline: msg.nominalHeadline,
    summary: msg.nominalSummary,
  };
}

export function recalibrateLagTime(
  biomarker: 'lactate' | 'troponin',
  interstitialMinute: number,
): { vascularMinute: number; lagOffsetMinutes: number } {
  const lagOffsetMinutes = biomarker === 'lactate' ? 5 : 45;
  return {
    vascularMinute: Math.max(0, interstitialMinute - lagOffsetMinutes),
    lagOffsetMinutes,
  };
}

const SERIAL_ERRORS: Record<Locale, { empty: string; invalidFormat: string }> = {
  fr: {
    empty: 'Veuillez saisir le numéro unique du boîtier (ex. SKT-72-4819).',
    invalidFormat: 'Format attendu : SKT-72-XXXX (4 chiffres imprimés sur le boîtier).',
  },
  en: {
    empty: 'Please enter the unique module ID (e.g. SKT-72-4819).',
    invalidFormat: 'Expected format: SKT-72-XXXX (4 digits printed on the clip-on pod).',
  },
  de: {
    empty: 'Bitte geben Sie die eindeutige Modul-ID ein (z. B. SKT-72-4819).',
    invalidFormat: 'Erwartetes Format: SKT-72-XXXX (4 Ziffern auf dem Klick-Modul).',
  },
};

export function validatePatchSerial(rawCode: string, lang: Locale = 'fr'): PatchPairingResult {
  const normalizedCode = rawCode.trim().toUpperCase();
  const pattern = /^SKT-72-\d{4}$/;
  const msgs = SERIAL_ERRORS[lang];

  if (!normalizedCode) {
    return {
      valid: false,
      normalizedCode: '',
      error: msgs.empty,
    };
  }

  if (!pattern.test(normalizedCode)) {
    return {
      valid: false,
      normalizedCode,
      error: msgs.invalidFormat,
    };
  }

  return {
    valid: true,
    normalizedCode,
  };
}

const FORM_ERRORS: Record<Locale, Record<keyof ContactFormInput, string>> = {
  fr: {
    fullName: 'Veuillez indiquer votre nom complet.',
    organization: 'Veuillez renseigner votre établissement ou organisation.',
    email: 'Veuillez saisir une adresse e-mail professionnelle valide.',
    profile: 'Veuillez sélectionner votre profil.',
    subject: "Veuillez préciser l'objet de votre demande.",
    message: 'Merci de préciser votre besoin ou contexte (10 caractères minimum).',
  },
  en: {
    fullName: 'Please enter your full name.',
    organization: 'Please enter your hospital or organization.',
    email: 'Please enter a valid professional email address.',
    profile: 'Please select your profile.',
    subject: 'Please select or enter a subject.',
    message: 'Please describe your needs or context (minimum 10 characters).',
  },
  de: {
    fullName: 'Bitte geben Sie Ihren vollständigen Namen an.',
    organization: 'Bitte nennen Sie Ihre Klinik oder Organisation.',
    email: 'Bitte geben Sie eine gültige geschäftliche E-Mail-Adresse ein.',
    profile: 'Bitte wählen Sie Ihr Profil aus.',
    subject: 'Bitte geben Sie den Betreff Ihrer Anfrage an.',
    message: 'Bitte beschreiben Sie Ihr Anliegen kurz (mindestens 10 Zeichen).',
  },
};

export function validateContactForm(
  input: ContactFormInput,
  lang: Locale = 'fr',
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};
  const msgs = FORM_ERRORS[lang];

  if (input.fullName.trim().length < 2) {
    errors.fullName = msgs.fullName;
  }

  if (input.organization.trim().length < 2) {
    errors.organization = msgs.organization;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(input.email.trim())) {
    errors.email = msgs.email;
  }

  if (!['clinicien', 'investisseur', 'partenaire'].includes(input.profile)) {
    errors.profile = msgs.profile;
  }

  if (input.subject.trim().length < 3) {
    errors.subject = msgs.subject;
  }

  if (input.message.trim().length < 10) {
    errors.message = msgs.message;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export interface Web3FormsPayload {
  access_key: string;
  subject: string;
  from_name: string;
  name: string;
  email: string;
  replyto: string;
  organization: string;
  profile: ContactProfile;
  request_subject: string;
  language: Locale;
  message: string;
  botcheck: boolean;
}

export const DEFAULT_WEB3FORMS_ACCESS_KEY = 'ae9a8100-19f7-4635-b02c-e6248cb54bbb';

export function isWeb3FormsConfigured(rawKey?: string): boolean {
  const key = (rawKey ?? '').trim();
  if (!key) return false;
  if (key === 'MY_WEB3FORMS_ACCESS_KEY' || key === 'YOUR_WEB3FORMS_ACCESS_KEY') {
    return false;
  }
  return key.length >= 12;
}

export function resolveWeb3FormsAccessKey(rawEnvKey?: string): string {
  const trimmed = (rawEnvKey ?? '').trim();
  return isWeb3FormsConfigured(trimmed) ? trimmed : DEFAULT_WEB3FORMS_ACCESS_KEY;
}

export function buildWeb3FormsPayload(
  input: ContactFormInput,
  accessKey: string,
  lang: Locale = 'fr',
): Web3FormsPayload {
  const trimmedName = input.fullName.trim();
  const trimmedOrg = input.organization.trim();
  const trimmedEmail = input.email.trim();
  const trimmedSubject = input.subject.trim();
  const trimmedMessage = input.message.trim();

  return {
    access_key: accessKey.trim(),
    subject: `[SkinTrack] ${trimmedSubject} — ${trimmedOrg}`,
    from_name: 'SkinTrack Site Vitrine',
    name: trimmedName,
    email: trimmedEmail,
    replyto: trimmedEmail,
    organization: trimmedOrg,
    profile: input.profile,
    request_subject: trimmedSubject,
    language: lang,
    message: trimmedMessage,
    botcheck: false,
  };
}
