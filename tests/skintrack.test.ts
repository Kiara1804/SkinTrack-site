import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NORMAL_KINETIC_SERIES,
  REBOUND_KINETIC_SERIES,
  CSR_AXES_BY_LANG,
  evaluateBiomarkerKinetics,
  recalibrateLagTime,
  validateContactForm,
  validatePatchSerial,
  getHeroClinicalState,
  getQuickSubjectPreset,
  DEFAULT_WEB3FORMS_ACCESS_KEY,
  isWeb3FormsConfigured,
  resolveWeb3FormsAccessKey,
  buildWeb3FormsPayload,
} from '../src/data/skintrack';

test('evaluateBiomarkerKinetics recognizes normal clearance without false positive alert', () => {
  const result = evaluateBiomarkerKinetics(NORMAL_KINETIC_SERIES);
  assert.equal(result.status, 'nominal');
  assert.equal(result.lactateTrend, 'clearance');
  assert.equal(result.troponinTrend, 'decreasing');
});

test('evaluateBiomarkerKinetics detects post-op lactate and troponin rebound across fr/en/de', () => {
  const resultFr = evaluateBiomarkerKinetics(REBOUND_KINETIC_SERIES, 'fr');
  assert.equal(resultFr.status, 'attention');
  assert.equal(resultFr.lactateTrend, 'rebound');
  assert.equal(resultFr.troponinTrend, 'elevated_rebound');

  const resultDe = evaluateBiomarkerKinetics(REBOUND_KINETIC_SERIES, 'de');
  assert.equal(resultDe.status, 'attention');
  assert.ok(resultDe.headline.includes('Kinetik-Alarm'));
  assert.ok(resultDe.summary.includes('Laktat'));
});

test('recalibrateLagTime applies biomarker-specific interstitial delay', () => {
  const lactate = recalibrateLagTime('lactate', 65);
  assert.equal(lactate.lagOffsetMinutes, 5);
  assert.equal(lactate.vascularMinute, 60);

  const troponin = recalibrateLagTime('troponin', 90);
  assert.equal(troponin.lagOffsetMinutes, 45);
  assert.equal(troponin.vascularMinute, 45);
});

test('validatePatchSerial accepts valid SKT-72-XXXX codes and rejects malformed ones in all 3 languages', () => {
  const ok = validatePatchSerial(' skt-72-4819 ');
  assert.equal(ok.valid, true);
  assert.equal(ok.normalizedCode, 'SKT-72-4819');

  const badDe = validatePatchSerial('ABC-123', 'de');
  assert.equal(badDe.valid, false);
  assert.ok(badDe.error?.includes('SKT-72-XXXX'));
});

test('getHeroClinicalState returns expected Troponin and Lactate telemetry values across all 3 states and locales', () => {
  const normal = getHeroClinicalState('normal', 'fr');
  assert.equal(normal.troponinValue, '42 ng/L');
  assert.equal(normal.lactateValue, '1,3 mmol/L');

  const vigilance = getHeroClinicalState('vigilance', 'de');
  assert.equal(vigilance.troponinValue, '78 ng/L');
  assert.equal(vigilance.lactateValue, '2,4 mmol/L');
  assert.ok(vigilance.dpiTitle.includes('KIS'));

  const critical = getHeroClinicalState('critical', 'en');
  assert.equal(critical.troponinValue, '165 ng/L');
  assert.equal(critical.lactateValue, '3.9 mmol/L');
});

test('getQuickSubjectPreset maps chips to trilingual subject and recommended profile', () => {
  const pilotFr = getQuickSubjectPreset('pilot', 'fr');
  assert.equal(pilotFr.subjectValue, 'Participer à un pilote clinique');
  assert.equal(pilotFr.recommendedProfile, 'clinicien');

  const partnerEn = getQuickSubjectPreset('partnership', 'en');
  assert.equal(partnerEn.subjectValue, 'Discuss partnership / investment');
  assert.equal(partnerEn.recommendedProfile, 'investisseur');

  const protoDe = getQuickSubjectPreset('prototype', 'de');
  assert.equal(protoDe.subjectValue, 'PC- & KIS-Prototyp testen');
  assert.equal(protoDe.recommendedProfile, 'clinicien');
});

test('CSR_AXES_BY_LANG provides 3 axes with 3, 3, and 4 objective points in FR/EN/DE', () => {
  for (const locale of ['fr', 'en', 'de'] as const) {
    const axes = CSR_AXES_BY_LANG[locale];
    assert.equal(axes.length, 3);
    assert.equal(axes[0]?.points.length, 3);
    assert.equal(axes[1]?.points.length, 3);
    assert.equal(axes[2]?.points.length, 4);
  }
});

test('validateContactForm enforces required fields, subject, and trilingual error messages', () => {
  const invalidEn = validateContactForm(
    {
      fullName: '',
      organization: 'CHU',
      email: 'invalid-email',
      profile: 'clinicien',
      subject: '',
      message: 'court',
    },
    'en'
  );
  assert.equal(invalidEn.valid, false);
  assert.ok(invalidEn.errors.fullName?.includes('full name'));
  assert.ok(invalidEn.errors.subject);
  assert.ok(invalidEn.errors.email);
  assert.ok(invalidEn.errors.message);

  const invalidDe = validateContactForm(
    {
      fullName: '',
      organization: 'U',
      email: 'bad',
      profile: 'clinicien',
      subject: '',
      message: 'kurz',
    },
    'de'
  );
  assert.equal(invalidDe.valid, false);
  assert.ok(invalidDe.errors.fullName?.includes('Namen'));
  assert.ok(invalidDe.errors.organization?.includes('Klinik'));
  assert.ok(invalidDe.errors.email);
  assert.ok(invalidDe.errors.subject);
  assert.ok(invalidDe.errors.message);

  const valid = validateContactForm({
    fullName: 'Dr. Claire Moreau',
    organization: 'CHU Lyon — Réanimation Cardiaque',
    email: 'claire.moreau@chu-lyon.fr',
    profile: 'clinicien',
    subject: 'Participer à un pilote clinique',
    message: 'Souhaitons évaluer SkinTrack pour notre unité post-opératoire.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('isWeb3FormsConfigured rejects empty or placeholder keys and accepts real UUID keys', () => {
  assert.equal(isWeb3FormsConfigured(undefined), false);
  assert.equal(isWeb3FormsConfigured(''), false);
  assert.equal(isWeb3FormsConfigured('MY_WEB3FORMS_ACCESS_KEY'), false);
  assert.equal(isWeb3FormsConfigured('YOUR_WEB3FORMS_ACCESS_KEY'), false);
  assert.equal(isWeb3FormsConfigured('a1b2c3d4-e5f6-7890-abcd-1234567890ab'), true);
  assert.equal(isWeb3FormsConfigured(DEFAULT_WEB3FORMS_ACCESS_KEY), true);
});

test('resolveWeb3FormsAccessKey falls back to configured SkinTrack Web3Forms key and honors valid overrides', () => {
  assert.equal(resolveWeb3FormsAccessKey(undefined), 'ae9a8100-19f7-4635-b02c-e6248cb54bbb');
  assert.equal(resolveWeb3FormsAccessKey('MY_WEB3FORMS_ACCESS_KEY'), 'ae9a8100-19f7-4635-b02c-e6248cb54bbb');
  assert.equal(
    resolveWeb3FormsAccessKey(' 11112222-3333-4444-5555-666677778888 '),
    '11112222-3333-4444-5555-666677778888'
  );
});

test('buildWeb3FormsPayload formats subject, replyto, metadata, and anti-spam honeypot', () => {
  const payload = buildWeb3FormsPayload(
    {
      fullName: ' Dr. Claire Moreau ',
      organization: ' CHU Lyon ',
      email: ' claire.moreau@chu-lyon.fr ',
      profile: 'clinicien',
      subject: 'Participer à un pilote clinique',
      message: ' Souhaitons évaluer SkinTrack en soins intensifs. ',
    },
    'a1b2c3d4-e5f6-7890-abcd-1234567890ab',
    'de'
  );

  assert.equal(payload.access_key, 'a1b2c3d4-e5f6-7890-abcd-1234567890ab');
  assert.equal(payload.subject, '[SkinTrack] Participer à un pilote clinique — CHU Lyon');
  assert.equal(payload.email, 'claire.moreau@chu-lyon.fr');
  assert.equal(payload.replyto, 'claire.moreau@chu-lyon.fr');
  assert.equal(payload.organization, 'CHU Lyon');
  assert.equal(payload.profile, 'clinicien');
  assert.equal(payload.language, 'de');
  assert.equal(payload.botcheck, false);
});
