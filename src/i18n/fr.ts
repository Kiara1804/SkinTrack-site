/** Textes de l'interface en français (langue de référence : en.ts et de.ts doivent avoir la même forme). */
const fr = {
  meta: {
    title: 'SkinTrack — Suivi Biologique Continu (Lactate & Troponine)',
  },
  nav: {
    subtitle: 'Suivi Biologique Continu (Lactate & Troponine)',
    navAria: 'Navigation principale',
    mobileNavAria: 'Navigation mobile',
    links: [
      {
        href: '#probleme',
        label: 'Le constat',
      },
      {
        href: '#technologie',
        label: 'Technologie',
      },
      {
        href: '#parcours',
        label: 'Parcours',
      },
      {
        href: '#pour-qui',
        label: 'Pour qui',
      },
      {
        href: '#rse',
        label: 'Engagements RSE',
      },
      {
        href: '#equipe',
        label: 'Équipe',
      },
    ],
    cta: 'Demander une démo',
    openMenu: 'Ouvrir le menu de navigation',
    closeMenu: 'Fermer le menu de navigation',
    langToggleAria: 'Changer de langue entre français, anglais et allemand',
    logoAlt: 'Logo SkinTrack (ST) avec tracé ECG cuivre',
  },
  hero: {
    kicker: 'Dispositif médical connecté · Péri- et post-opératoire cardiaque & non cardiaque',
    title: 'Surveillance continue et indolore du lactate et de la troponine pendant 72 heures.',
    descPrefix: 'SkinTrack associe une ',
    descBaseBold: 'base adhésive stérile à micro-aiguilles jetable tous les 3 jours (72 h)',
    descMiddle: ' et un ',
    descModuleBold: 'petit boîtier électronique clipsable réutilisable',
    descSuffix:
      ', plus économique et plus écologique. Les données sont transmises en Sub-GHz / IEEE 802.15.4g vers des relais branchés sur prise dans le service, puis sur l’application PC soignant et le DPI.',
    ctaTech: 'Découvrir la technologie',
    ctaClinical: "Voir l'approche clinique",
    trustItems: [
      'Accès derme superficiel (~600 µm)',
      'Zéro téléphone personnel soignant',
      'Hébergement sécurisé HDS',
    ],
    stationBadge: 'Simulation temps réel · HDS',
    stationTitle: 'Poste de Soins PC • Chambre 204 (J+2)',
    stationSubtitle: 'Sélectionnez un état clinique pour observer la mise à jour PC & DPI',
    statesGroupLabel: 'Simulation des 3 états cliniques sur le poste de soins',
    troponinLabel: 'Troponine hs-cTn',
    lactateLabel: 'Lactate interstitiel',
    curveCaption: 'Cinétique interstitielle recalée (H0 → H48)',
    curveDelta: 'J+2 · Lit 204',
    curveAria:
      'Courbe dynamique du lactate et de la troponine interstitiels selon l’état clinique sélectionné',
    legendLactate: 'Lactate (mmol/L)',
    legendTroponin: 'Troponine (ng/L)',
    lagLabel: 'Lag recalé',
  },
  need: {
    kicker: '01 · Le constat clinique (Péri- et post-opératoire à risque)',
    heading: 'Maintenir une vigilance continue de J0 à J7 sans multiplier les ponctions sanguines',
    intro:
      'Après une chirurgie cardiaque ou une chirurgie lourde non cardiaque à risque, les bilans ponctuels laissent des angles morts cliniques tout en alourdissant la prise en charge au chevet.',
    comparativeKicker: 'Rupture clinique & technologique',
    comparativeTitle: 'Ce qui change avec SkinTrack',
    comparativeSubtitle: '4 avancées concrètes au lit du patient et au poste de soins',
    lactateBadge: 'Biomarqueur 01 · Canal enzymatique',
    lactateTitle: 'Lactate interstitiel',
    lactateBody1: 'Indicateur précoce de la ',
    lactateBold1: 'perfusion tissulaire',
    lactateBody2: ' et du ',
    lactateBold2: 'stress métabolique',
    lactateBody3:
      '. Suivre sa clairance ou une stagnation en continu permet d’objectiver une hypoperfusion occulte avant la décompensation clinique.',
    lactateUnit: 'Unité : mmol/L',
    lactateLag: 'Lag : ~5 min',
    troponinBadge: 'Biomarqueur 02 · Aptacapteur E-AB',
    troponinTitle: 'Troponine interstitielle',
    troponinBody1: 'Marqueur de référence de l’',
    troponinBold: 'atteinte et souffrance myocardique',
    troponinBody2:
      '. Sa cinétique continue révèle une ascension secondaire ou un plateau anormal souvent asymptomatique sous analgésie post-opératoire.',
    troponinUnit: 'Unité : ng/L',
    troponinLag: 'Lag : 30 – 60 min',
    labBadge: 'Positionnement hospitalier',
    labTitle: 'En complément des bilans biologiques standards',
    labIntro:
      'SkinTrack ne remplace pas les prélèvements de référence indispensables ; il comble l’intervalle silencieux entre deux dosages sanguins :',
    windowTitle: 'Fenêtre de surveillance post-opératoire (J0 à J7)',
    windowSub: 'Sélectionnez la phase clinique pour visualiser l’apport du suivi continu',
    windowTabsAria: 'Phases de surveillance post-opératoire',
    clinicalGainLabel: 'Apport clinique direct',
    contextLabel: 'Contexte physiopathologique',
    windows: {
      j0_h72: {
        tabLabel: 'J0 – H72 (Critique)',
        label: 'J0 – H72 · Phase critique immédiate',
        period: '0 à 72 heures post-opératoires',
        focus:
          'Surveillance continue dès la sortie du bloc grâce à la base adhésive stérile 72 h et son boîtier clipsable réutilisable.',
        clinicalGain:
          'Détection sans délai des défauts de clairance du lactate et des souffrances myocardiques silencieuses.',
        detail:
          'La majorité des instabilités hémodynamiques, hypoperfusions occultes et lésions myocardiques péri-opératoires (MINS) surviennent dans les 72 premières heures, souvent entre deux prélèvements sanguins espacés de 4 à 6 heures.',
      },
      j3_j7: {
        tabLabel: 'J3 – J7 (Prolongée)',
        label: 'J3 – J7 · Vigilance prolongée en service',
        period: '3 à 7 jours post-opératoires',
        focus:
          'Renouvellement économique et écologique à J3 : seule la base adhésive stérile à micro-aiguilles est changée, en reclipsant le même boîtier électronique.',
        clinicalGain:
          'Repérage des rebonds tardifs (sepsis débutant, complication ischémique) sans mobiliser de ponctions répétées.',
        detail:
          'En chirurgie cardiaque ou chirurgie lourde non cardiaque (vasculaire, digestive, thoracique), la surveillance jusqu’à J7 en unité de soins continus ou secteur conventionnel bénéficie d’un flux continu directement au poste de soins.',
      },
    },
  },
  tech: {
    kicker: '02 · Technologie & Prototype (Base stérile 72 h & boîtier clipsable)',
    heading: 'Quatre briques modulaires combinant base jetable 72 h et électronique réutilisable',
    intro:
      'Explorez chaque couche technique de SkinTrack : une base adhésive stérile à micro-aiguilles renouvelée tous les 3 jours et un petit boîtier clipsable réutilisable communiquant en Sub-GHz / IEEE 802.15.4g.',
    tablistAria: 'Briques technologiques SkinTrack',
    brickPrefix: 'Brique',
    brickContext: 'Architecture SkinTrack',
    protoEyebrow: 'Conception physique & assemblage',
    protoTitle: 'Le Prototype SkinTrack en deux parties',
    protoZoomBtn: 'Agrandir le prototype',
    protoImgAria: "Afficher l'image du prototype SkinTrack en grand format",
    protoImgAlt:
      'Schéma détaillé du prototype SkinTrack : patch adhésif ultra-fin avec aiguilles de troponine et de lactate intégrées, capteur intelligent clipsable réutilisable et rendu discret sur la peau',
    protoCaption:
      "Ce visuel présente l'architecture en deux parties : base à micro-aiguilles jetable (72 h) et capteur intelligent clipsable réutilisable, relié en BLE aux relais sur prises dans le service puis à l'application PC et au DPI.",
    protoPointsEyebrow: 'Le Prototype · Points clés',
    protoPointsTitle: 'Ergonomie clinique et conception modulaire',
    protoPointsIntro:
      'Pensé pour le confort du patient opéré et la simplicité de manipulation au lit par les équipes infirmières :',
    protoBullets: [
      {
        title: 'Pose indolore sur la peau sans prise de sang répétée',
        detail:
          'Patch adhésif ultra-fin et discret équipé de micro-aiguilles superficielles accédant au liquide interstitiel sans ponction vasculaire.',
        dotColor: '#2A9D8F',
      },
      {
        title: 'Séparation des canaux Lactate et Troponine',
        detail:
          "Deux matrices d'aiguilles distinctes et isolées garantissant une mesure simultanée sans interférence entre les deux biomarqueurs.",
        dotColor: '#C88259',
      },
      {
        title: 'Boîtier clipsable éco-conçu et économique',
        detail:
          'Le capteur intelligent se clipse en un geste sur la base stérile jetable toutes les 72 h, réduisant les coûts et les déchets électroniques.',
        dotColor: '#0A3D42',
      },
      {
        title: 'Transmission sans fil vers le poste de soins',
        detail:
          "Communication continue vers les relais branchés sur prises dans le service, l'application PC soignant et le DPI sécurisé HDS.",
        dotColor: '#2A9D8F',
      },
    ],
    protoInspectLink: 'Inspecter les détails en plein écran',
    protoWorkflowLink: 'Voir le parcours hospitalier →',
    modalTitle: 'Prototype SkinTrack — Vue détaillée',
    modalSubtitle:
      'Patch adhésif ultra-fin (72 h), aiguilles Troponine & Lactate et capteur intelligent clipsable',
    modalCloseAria: "Fermer l'aperçu du prototype",
    modalCloseText: 'Fermer',
    modalAlt:
      'Vue agrandie du prototype SkinTrack présentant les éléments séparés, les aiguilles de troponine et de lactate, le clipsage du capteur et le rendu sur la peau',
    modalCaption:
      "Architecture en deux parties : base à micro-aiguilles jetable (72 h) et capteur intelligent clipsable réutilisable, relié en BLE aux relais sur prises dans le service puis à l'application PC et au DPI.",
    simTitle: 'Simulateur de cinétique & recalage temporel (IA)',
    simHint: 'Cliquez sur un scénario ou un point horaire (H0–H72)',
    simNormalBtn: 'Clairance normale',
    simReboundBtn: 'Rebond critique',
    simLactateAligned: 'Lactate recalé (lag ~{min} min)',
    simTroponinAligned: 'Troponine recalée (lag ~{min} min)',
    diagram: {
      ifaceHeader: 'Coupe schématique cutanée · Profondeur 500–800 µm (~600 µm)',
      ifaceTag: 'Multiplexé',
      ifaceAria:
        'Coupe schématique montrant les micro-aiguilles de 600 micromètres atteignant le derme superficiel sans toucher les nerfs ni les vaisseaux profonds',
      ifaceTopBar: 'Base stérile 72 h · Zones conductrices isolées (Or / Carbone)',
      ifaceEpidermis: 'Épiderme (0 – 100 µm)',
      ifaceDermis: 'Derme superficiel · Liquide interstitiel',
      ifaceLactateZone: 'Zone Lactate',
      ifaceTroponinZone: 'Zone Troponine',
      ifaceDeepTissue: 'Capillaires sanguins & terminaisons nerveuses profondes (non atteints)',
      ifaceFooter:
        'La géométrie 500–800 µm garantit une collecte interstitielle indolore sans saignement ni ponction vasculaire.',
      bioHeader: 'Transduction bicanal & barrière anti-biofouling 72 h',
      bioAria:
        'Schéma du double biocapteur électrochimique : canal lactate enzymatique LOx et canal troponine à aptamères ADN E-AB protégés par une membrane anti-biofouling',
      bioMembrane: 'Membrane semi-perméable anti-biofouling (stabilité 72 h)',
      bioLacTitle: 'Canal Lactate (mmol/L)',
      bioLacSub: 'Enzymatique · Lactate Oxydase',
      bioLacFoot: 'Courant ampérométrique proportionnel',
      bioTropTitle: 'Canal Troponine (ng/L)',
      bioTropSub: 'Aptacapteur E-AB · ADN sur or',
      bioTropFoot: 'Repliement ADN · Sans réactif ajouté',
      bioFooter:
        'Deux chimies de détection indépendantes adaptées aux ordres de grandeur du lactate (mmol/L) et de la troponine (ng/L).',
      elecHeader: 'Architecture 2 parties : boîtier clipsable + base stérile 72 h',
      elecTag: 'Économique & écologique',
      elecUpperTag: 'Partie haute · Boîtier clipsable',
      elecUpperTitle: 'Électronique scellée réutilisable & désinfectable',
      elecReusable: 'Réutilisable',
      elecPotTitle: 'Potentiostat bicanal',
      elecPotSub: 'Polarisation & lecture électrochimique',
      elecProbeTitle: 'Sonde thermique & tampon',
      elecProbeSub: 'Continuité marche J2 & compensation T°',
      elecRadioTitle: 'Radio Sub-GHz propriétaire / IEEE 802.15.4g',
      elecRadioSub:
        'Émission chiffrée longue portée vers les relais branchés sur prise dans le service',
      elecBaseTag: 'Partie basse · Base adhésive stérile (72 h)',
      elecBaseTitle: 'Matrice micro-aiguilles (~600 µm) & connecteur clipsable',
      elecDisposable: 'Jetable J+3',
      elecFooter:
        'Séparation coût/écologie : seule la base adhésive stérile sans électronique est renouvelée toutes les 72 heures ; le boîtier clipsable est réutilisé.',
      simAria: 'Courbe interactive de cinétique du lactate et de la troponine sur 72 heures',
      decimalComma: true,
    },
  },
  workflow: {
    kicker: '03 · Parcours hospitalier (Du boîtier clipsable au poste de soins et au DPI)',
    heading: 'Déploiement léger par relais sur prise dans le service, sans boîtier par chambre',
    intro:
      'Grâce à la transmission Sub-GHz propriétaire / IEEE 802.15.4g, quelques relais branchés sur prise secteur couvrent l’ensemble du service jusqu’à l’application PC soignant et au Dossier Patient Informatisé (DPI HDS), sans téléphone personnel.',
    stepPrefix: 'Étape',
    uiEyebrow: 'Aperçu logiciel hospitalier · Chirurgie Cardiaque & USIC',
    uiTitle: "L'interface temps réel au poste de soins infirmier",
    uiSubtitle:
      'Centralisation des patients surveillés, autonomie de la base 72 h, synchronisation DPI continue et courbe cinétique recalée sur un poste PC unique.',
    uiBarApp: 'SkinTrack Station · Poste Infirmier PC',
    uiBarStatus: 'Synchro DPI HDS active',
    uiImgAlt:
      "Capture d'écran de l'application PC SkinTrack au poste de soins infirmier en Chirurgie Cardiaque et USIC montrant la liste multi-patients, le suivi du cycle 72 h, le statut DPI et la courbe de lactate interstitiel recalée",
    uiCaptions: [
      {
        number: '01',
        title: 'Vue multi-patients du service',
        detail:
          'Repérage immédiat des statuts (Normal, Surveillance, Alerte Troponine) par chambre.',
      },
      {
        number: '02',
        title: 'Suivi matériel & connexion DPI',
        detail:
          'Autonomie restante sur le cycle de 72 h, état du boîtier clipsable et synchronisation continue au DPI.',
      },
      {
        number: '03',
        title: 'Courbe cinétique recalée',
        detail:
          'Suivi continu du lactate interstitiel et calcul automatique de la pente d’évolution horaire.',
      },
    ],
    demoKicker: 'Démonstration poste de soins (Étape 03 → 04)',
    demoTitle: 'Association en un geste via le numéro unique du boîtier clipsable',
    demoDescPrefix:
      'Les relais branchés sur prise dans le service reçoivent automatiquement le flux Sub-GHz / IEEE 802.15.4g. Sur l’application PC du poste de soins, l’équipe saisit ou scanne l’identifiant unique (',
    demoDescSuffix: ') pour lier le patient dans le DPI (hébergement HDS).',
    serialLabel: 'Numéro unique du boîtier clipsable',
    relayLabel: 'Relais sur prise dans le service',
    relays: [
      {
        value: 'Relais Couloir A · Prise 01',
        label: 'Relais Couloir A · Prise 01 (USIC)',
      },
      {
        value: 'Relais Poste Soins · Prise 02',
        label: 'Relais Poste Soins · Prise 02 (Réa. Chir.)',
      },
      {
        value: 'Relais Aile Nord · Prise 03',
        label: 'Relais Aile Nord · Prise 03 (Soins continus)',
      },
    ],
    submitBtn: 'Associer au poste de soins',
    invalidFallback: 'Code invalide.',
    confirmPrefix: 'Flux',
    confirmJoined: 'relié à',
    confirmSuffix: '· Synchro DPI HDS active',
  },
  audience: {
    kicker: '04 · Pour qui (Impact clinique & organisationnel)',
    heading: 'Un bénéfice tangible pour chaque acteur du parcours péri-opératoire',
    intro:
      'SkinTrack aligne le confort du patient opéré, la sérénité opérationnelle des équipes infirmières et la réactivité décisionnelle des médecins.',
  },
  csr: {
    kicker: '05 · Responsabilité sociétale & gouvernance',
    heading: 'Nos engagements RSE',
    intro:
      'SkinTrack inscrit l’innovation médicale responsable au cœur de son développement dès l’origine, avec des engagements clairs envers les patients, les soignants et l’environnement.',
    conclusionLabel: 'Objectif directeur',
    conclusion:
      'Ces engagements guident chaque choix de conception, d’industrialisation et d’intégration hospitalière pour bâtir une surveillance biologique continue fiable, sobre et respectueuse du parcours de soin.',
  },
  team: {
    kicker: '06 · L’équipe & Nos valeurs',
    heading: 'Huit expertises complémentaires unies autour de l’exigence hospitalière',
    intro:
      'Le programme SkinTrack mobilise de façon équilibrée des compétences scientifiques, cliniques, industrielles et réglementaires pour transformer la surveillance post-opératoire.',
    valuesLabel: 'Nos principes directeurs',
    values: [
      {
        title: 'Rigueur clinique',
        detail: 'Validation centrée sur la décision médicale et la réduction des angles morts.',
      },
      {
        title: 'Sobriété modulaire',
        detail: 'Base stérile jetable 72 h et boîtier réutilisable éco-conçu.',
      },
      {
        title: 'Souveraineté HDS',
        detail: 'Flux chiffrés au poste de soins et au DPI, sans téléphone personnel.',
      },
    ],
  },
  contact: {
    kicker: '07 · Contact & Démonstration',
    heading: 'Construire le standard de la surveillance biochimique post-opératoire',
    intro:
      'Vous souhaitez tester l’interface PC & DPI, explorer un protocole pilote en service chirurgical ou étudier un partenariat industriel ou financier ?',
    summaryCardTitle: 'Ce que nous présentons lors d’un échange',
    summaryPoints: [
      {
        title: 'Démonstration interface PC & intégration DPI',
        detail:
          'Parcours temps réel des alertes cinétiques lactate + troponine et appairage par numéro unique.',
      },
      {
        title: 'Architecture physique en deux parties',
        detail:
          'Base adhésive stérile 72 h à micro-aiguilles (~600 µm) et boîtier électronique clipsable réutilisable.',
      },
      {
        title: 'Feuille de route clinique & réglementaire',
        detail: 'Protocoles de validation hospitalière J0–J7 et plan de conformité MDR / HDS.',
      },
    ],
    openNote:
      'Ouverts aux échanges avec les services hospitaliers pilotes, investisseurs MedTech et partenaires industriels en micro-électronique ou dispositifs stériles.',
    quickChipsLabel: 'Sélection rapide de l’objet :',
    formTitle: 'Demander une démo ou échanger avec l’équipe',
    formSubtitle: 'Dossier technique, protocole d’évaluation clinique ou partenariat',
    profileLabel: 'Votre profil',
    subjectLabel: 'Objet de votre demande',
    subjectPlaceholder: 'Sélectionnez une puce ci-dessus ou précisez votre objet...',
    nameLabel: 'Nom complet',
    namePlaceholder: 'Dr. Claire Moreau',
    orgLabel: 'Organisation / Établissement',
    orgPlaceholder: 'CHU / Fonds santé / Industriel',
    emailLabel: 'E-mail professionnel',
    emailPlaceholder: 'nom@etablissement.fr',
    messageLabel: 'Votre message',
    messagePlaceholder:
      'Précisez votre contexte clinique, demande de documentation ou projet de partenariat...',
    privacyNote: 'Aucune donnée patient ne doit être transmise via ce formulaire.',
    submitBtn: 'Envoyer la demande',
    submittingBtn: 'Envoi en cours…',
    missingKeyError:
      "L'envoi réel par Web3Forms est prêt mais la clé d'accès (VITE_WEB3FORMS_ACCESS_KEY) n'est pas encore configurée dans les Secrets de l'application.",
    networkError:
      "Impossible d'envoyer le message pour le moment. Vérifiez votre connexion ou réessayez dans quelques instants.",
    confirmBadge: 'E-mail envoyé via Web3Forms',
    confirmTitle: 'Merci {name}, votre message a bien été transmis.',
    confirmBody:
      'Votre demande a été acheminée vers notre boîte de réception. Notre équipe vous répondra sous 48 heures ouvrées.',
    confirmOrg: 'Organisation',
    confirmProfile: 'Profil',
    confirmSubject: 'Objet',
    confirmEmail: 'E-mail de réponse',
    confirmMessage: 'Message',
    confirmReset: 'Envoyer un autre message',
    profiles: [
      {
        value: 'clinicien',
        label: 'Clinicien / Équipe soignante',
        description: 'Anesthésie-réanimation, chirurgie cardiaque, soins continus',
      },
      {
        value: 'investisseur',
        label: 'Investisseur',
        description: 'Amorçage MedTech, fonds santé, accompagnement réglementaire',
      },
      {
        value: 'partenaire',
        label: 'Partenaire industriel',
        description: 'Micro-fabrication, biocapteurs, intégration SI hospitalier / DPI',
      },
    ],
  },
  footer: {
    subtitle:
      'Suivi Biologique Continu (Lactate & Troponine) · Base stérile 72 h & boîtier clipsable',
    navAria: 'Navigation pied de page',
    links: [
      {
        href: '#probleme',
        label: 'Le constat',
      },
      {
        href: '#technologie',
        label: 'Technologie',
      },
      {
        href: '#parcours',
        label: 'Parcours',
      },
      {
        href: '#pour-qui',
        label: 'Pour qui',
      },
      {
        href: '#rse',
        label: 'Engagements RSE',
      },
      {
        href: '#equipe',
        label: 'Équipe',
      },
      {
        href: '#contact',
        label: 'Contact',
      },
    ],
    legal:
      'Projet SkinTrack — Dispositif médical innovant en cours de développement préclinique & clinique.',
    badge: 'Architecture HDS · Surveillance péri- et post-opératoire à risque',
  },
};

export type Messages = typeof fr;
export default fr;
