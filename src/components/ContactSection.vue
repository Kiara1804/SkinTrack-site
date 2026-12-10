<template>
  <section id="contact" class="section section--white contact">
    <div class="container contact-grid">
      <!-- Colonne gauche -->
      <div v-reveal class="intro-col">
        <div class="section-head head">
          <p class="kicker">{{ c.kicker }}</p>
          <h2>{{ c.heading }}</h2>
          <p class="intro">{{ c.intro }}</p>
        </div>

        <div class="summary panel panel--cream">
          <h3>{{ c.summaryCardTitle }}</h3>
          <div class="summary-points">
            <div v-for="pt in c.summaryPoints" :key="pt.title" class="summary-point">
              <p class="summary-title">{{ pt.title }}</p>
              <p class="summary-detail">{{ pt.detail }}</p>
            </div>
          </div>
        </div>

        <div class="open-note">
          <Building2 aria-hidden="true" />
          <span>{{ c.openNote }}</span>
        </div>
      </div>

      <!-- Colonne droite -->
      <div v-reveal="0.1" class="form-col">
        <!-- Objets rapides -->
        <div v-if="!submitted" class="chips">
          <div class="chips-label">
            <Sparkles aria-hidden="true" />
            <span>{{ c.quickChipsLabel }}</span>
          </div>
          <div class="chips-list" role="group" :aria-label="c.quickChipsLabel">
            <button
              v-for="chip in quickSubjects"
              :key="chip.id"
              type="button"
              :class="['chip', { 'is-active': chipId === chip.id }]"
              :aria-pressed="chipId === chip.id"
              @click="pickChip(chip.id)"
            >
              {{ chip.chipLabel }}
            </button>
          </div>
        </div>

        <div class="form-card panel panel--strong">
          <!-- Confirmation -->
          <div v-if="submitted" class="confirm" role="status">
            <div class="confirm-head">
              <span class="confirm-icon"><CircleCheck aria-hidden="true" /></span>
              <div>
                <p class="eyebrow eyebrow--turquoise">{{ c.confirmBadge }}</p>
                <h3>{{ fill(c.confirmTitle, { name: submitted.fullName }) }}</h3>
                <p class="confirm-body">{{ c.confirmBody }}</p>
              </div>
            </div>

            <dl class="recap">
              <div>
                <dt>{{ c.confirmSubject }}</dt>
                <dd>{{ submitted.subject }}</dd>
              </div>
              <div>
                <dt>{{ c.confirmOrg }}</dt>
                <dd>{{ submitted.organization }}</dd>
              </div>
              <div>
                <dt>{{ c.confirmProfile }}</dt>
                <dd>{{ c.profiles.find((p) => p.value === submitted?.profile)?.label }}</dd>
              </div>
              <div>
                <dt>{{ c.confirmEmail }}</dt>
                <dd class="mono">{{ submitted.email }}</dd>
              </div>
              <div class="recap-message">
                <dt>{{ c.confirmMessage }}</dt>
                <dd>{{ submitted.message }}</dd>
              </div>
            </dl>

            <button type="button" class="btn btn--light reset" @click="reset">
              {{ c.confirmReset }}
            </button>
          </div>

          <!-- Formulaire -->
          <q-form v-else class="form" @submit="submit">
            <div class="form-head">
              <div>
                <h3>{{ c.formTitle }}</h3>
                <p>{{ c.formSubtitle }}</p>
              </div>
              <Mail class="form-icon" aria-hidden="true" />
            </div>

            <!-- Profil -->
            <div>
              <span class="field-label">{{ c.profileLabel }}</span>
              <div class="profiles">
                <button
                  v-for="opt in c.profiles"
                  :key="opt.value"
                  type="button"
                  :class="['profile', { 'is-active': form.profile === opt.value }]"
                  :aria-pressed="form.profile === opt.value"
                  @click="form.profile = opt.value as ContactProfile"
                >
                  <span class="profile-top">
                    <component
                      :is="PROFILE_ICONS[opt.value as ContactProfile]"
                      class="profile-icon"
                      aria-hidden="true"
                    />
                    <span class="profile-name">{{ opt.label.split(' / ')[0] }}</span>
                  </span>
                  <span class="profile-desc">{{ opt.description }}</span>
                </button>
              </div>
            </div>

            <div>
              <label for="contact-subject" class="field-label">{{ c.subjectLabel }}</label>
              <q-input
                v-model="subject"
                for="contact-subject"
                outlined
                dense
                class="st-field"
                :placeholder="c.subjectPlaceholder"
                :error="!!errors.subject"
                :error-message="errors.subject"
                hide-bottom-space
                no-error-icon
              />
            </div>

            <div class="row-2">
              <div>
                <label for="contact-name" class="field-label">{{ c.nameLabel }}</label>
                <q-input
                  v-model="form.fullName"
                  for="contact-name"
                  outlined
                  dense
                  class="st-field"
                  autocomplete="name"
                  :placeholder="c.namePlaceholder"
                  :error="!!errors.fullName"
                  :error-message="errors.fullName"
                  hide-bottom-space
                  no-error-icon
                />
              </div>
              <div>
                <label for="contact-org" class="field-label">{{ c.orgLabel }}</label>
                <q-input
                  v-model="form.organization"
                  for="contact-org"
                  outlined
                  dense
                  class="st-field"
                  autocomplete="organization"
                  :placeholder="c.orgPlaceholder"
                  :error="!!errors.organization"
                  :error-message="errors.organization"
                  hide-bottom-space
                  no-error-icon
                />
              </div>
            </div>

            <div>
              <label for="contact-email" class="field-label">{{ c.emailLabel }}</label>
              <q-input
                v-model="form.email"
                for="contact-email"
                type="email"
                outlined
                dense
                class="st-field"
                autocomplete="email"
                :placeholder="c.emailPlaceholder"
                :error="!!errors.email"
                :error-message="errors.email"
                hide-bottom-space
                no-error-icon
              />
            </div>

            <div>
              <label for="contact-message" class="field-label">{{ c.messageLabel }}</label>
              <q-input
                v-model="form.message"
                for="contact-message"
                type="textarea"
                outlined
                dense
                class="st-field"
                :placeholder="c.messagePlaceholder"
                :error="!!errors.message"
                :error-message="errors.message"
                hide-bottom-space
                no-error-icon
              />
            </div>

            <!-- Champ piège anti-spam, invisible pour les humains -->
            <input
              v-model="botcheck"
              class="hp"
              type="checkbox"
              name="botcheck"
              tabindex="-1"
              autocomplete="off"
              aria-hidden="true"
            />

            <div v-if="submitError" class="submit-error" role="alert">
              <TriangleAlert aria-hidden="true" />
              <span>{{ submitError }}</span>
            </div>

            <div class="form-foot">
              <p>{{ c.privacyNote }}</p>
              <button type="submit" class="btn btn--dark" :disabled="sending">
                <LoaderCircle v-if="sending" class="spin" aria-hidden="true" />
                <span>{{ sending ? c.submittingBtn : c.submitBtn }}</span>
              </button>
            </div>
          </q-form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue';
import type { Component } from 'vue';
import {
  Briefcase,
  Building2,
  CircleCheck,
  Factory,
  LoaderCircle,
  Mail,
  Sparkles,
  Stethoscope,
  TriangleAlert,
} from 'lucide-vue-next';
import { fill, useI18n } from 'src/i18n';
import {
  CONTACT_QUICK_SUBJECTS_BY_LANG,
  buildWeb3FormsPayload,
  getQuickSubjectPreset,
  isWeb3FormsConfigured,
  resolveWeb3FormsAccessKey,
  validateContactForm,
  type ContactFormInput,
  type ContactProfile,
  type QuickSubjectId,
} from 'src/data/skintrack';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

const PROFILE_ICONS: Record<ContactProfile, Component> = {
  clinicien: Stethoscope,
  investisseur: Briefcase,
  partenaire: Factory,
};

const { t, locale } = useI18n();
const c = computed(() => t.value.contact);
const quickSubjects = computed(() => CONTACT_QUICK_SUBJECTS_BY_LANG[locale.value]);

function emptyForm(): ContactFormInput {
  return {
    fullName: '',
    organization: '',
    email: '',
    profile: 'clinicien',
    subject: '',
    message: '',
  };
}

const form = reactive<ContactFormInput>(emptyForm());
const chipId = ref<QuickSubjectId | null>('prototype');
const botcheck = ref(false);
const errors = ref<Partial<Record<keyof ContactFormInput, string>>>({});
const submitError = ref<string | null>(null);
const sending = ref(false);
const submitted = ref<ContactFormInput | null>(null);

// L'objet suit la puce choisie (et sa langue) tant que le visiteur ne le modifie pas
const subject = computed({
  get: () =>
    chipId.value ? getQuickSubjectPreset(chipId.value, locale.value).subjectValue : form.subject,
  set: (value: string) => {
    chipId.value = null;
    form.subject = value;
  },
});

function pickChip(id: QuickSubjectId) {
  const preset = getQuickSubjectPreset(id, locale.value);
  chipId.value = id;
  form.subject = preset.subjectValue;
  form.profile = preset.recommendedProfile;
  delete errors.value.subject;
}

// Les messages d'erreur affichés suivent la langue
watch(locale, (l) => {
  if (Object.keys(errors.value).length) {
    errors.value = validateContactForm({ ...form, subject: subject.value }, l).errors;
  }
});

async function submit() {
  submitError.value = null;
  const input: ContactFormInput = { ...form, subject: subject.value };
  const validation = validateContactForm(input, locale.value);
  errors.value = validation.errors;
  if (!validation.valid || botcheck.value) return;

  const accessKey = resolveWeb3FormsAccessKey(import.meta.env.VITE_WEB3FORMS_KEY);
  if (!isWeb3FormsConfigured(accessKey)) {
    submitError.value = c.value.missingKeyError;
    return;
  }

  sending.value = true;
  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(buildWeb3FormsPayload(input, accessKey, locale.value)),
    });
    const data = (await response.json().catch(() => null)) as {
      success?: boolean;
      message?: string;
    } | null;

    if (!response.ok || !data?.success) {
      submitError.value = data?.message || c.value.networkError;
      return;
    }

    submitted.value = {
      ...input,
      fullName: input.fullName.trim(),
      organization: input.organization.trim(),
      email: input.email.trim(),
      subject: input.subject.trim(),
      message: input.message.trim(),
    };
  } catch {
    submitError.value = c.value.networkError;
  } finally {
    sending.value = false;
  }
}

function reset() {
  Object.assign(form, emptyForm());
  chipId.value = 'prototype';
  errors.value = {};
  submitError.value = null;
  submitted.value = null;
}
</script>

<style scoped lang="scss">
.contact {
  border-bottom: 0;
}

.contact-grid {
  display: grid;
  gap: 40px;
  align-items: start;

  @media (min-width: 1024px) {
    grid-template-columns: 5fr 7fr;
    gap: 48px;
  }
}

// ---------- Colonne gauche ----------
.intro-col {
  display: grid;
  gap: 32px;
}

.head {
  margin-bottom: 0;

  .intro {
    font-size: 1rem;
  }
}

.summary {
  padding: 24px;

  h3 {
    margin-bottom: 20px;
    font-family: var(--font-serif);
    font-size: 1.25rem;
    font-weight: 700;
  }
}

.summary-points {
  display: grid;
  gap: 16px;
}

.summary-point:not(:last-child) {
  padding-bottom: 14px;
  border-bottom: 1px solid var(--line-soft);
}

.summary-title {
  font-size: 0.875rem;
  font-weight: 600;
}

.summary-detail {
  margin-top: 4px;
  font-size: 0.875rem;
  color: var(--ink-75);
}

.open-note {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: 0.875rem;
  color: var(--ink-75);

  svg {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
    margin-top: 2px;
    color: var(--copper);
  }
}

// ---------- Colonne droite ----------
.form-col {
  display: grid;
  gap: 16px;
}

.chips {
  padding: 16px;
  border-radius: 12px;
  background: var(--sand);
  border: 1px solid var(--line);

  @media (min-width: 640px) {
    padding: 20px;
  }
}

.chips-label {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  font-size: 0.75rem;
  font-weight: 600;

  svg {
    width: 14px;
    height: 14px;
    color: var(--copper);
  }
}

.chips-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.chip {
  padding: 8px 14px;
  border: 1px solid var(--line-strong);
  border-radius: 8px;
  background: var(--pure);
  font: inherit;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--teal);
  cursor: pointer;
  transition:
    background-color 0.15s,
    border-color 0.15s,
    color 0.15s;

  &:hover {
    border-color: var(--turquoise);
  }

  &.is-active {
    background: var(--teal);
    border-color: var(--teal);
    color: var(--pure);
  }
}

.form-card {
  padding: 24px;

  @media (min-width: 640px) {
    padding: 32px;
  }
}

.form {
  display: grid;
  gap: 20px;
}

.form-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--line-soft);

  h3 {
    font-family: var(--font-serif);
    font-size: 1.5rem;
    font-weight: 700;
  }

  p {
    margin-top: 4px;
    font-size: 0.875rem;
    color: var(--ink-75);
  }
}

.form-icon {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: var(--copper);
}

.field-label {
  margin-bottom: 6px;
}

.profiles {
  display: grid;
  gap: 10px;

  @media (min-width: 640px) {
    grid-template-columns: repeat(3, 1fr);
  }
}

.profile {
  display: flex;
  flex-direction: column;
  padding: 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--cream);
  font: inherit;
  text-align: left;
  color: var(--teal);
  cursor: pointer;
  transition:
    background-color 0.15s,
    border-color 0.15s,
    color 0.15s;

  &:hover {
    border-color: var(--turquoise);
  }

  &.is-active {
    background: var(--teal);
    border-color: var(--teal);
    color: var(--pure);

    .profile-icon {
      color: var(--turquoise);
    }
    .profile-desc {
      color: rgba(250, 247, 242, 0.8);
    }
  }
}

.profile-top {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.profile-icon {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  color: var(--copper);
}

.profile-name {
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.25;
}

.profile-desc {
  font-size: 11px;
  line-height: 1.375;
  color: var(--ink-70);
}

.row-2 {
  display: grid;
  gap: 16px;

  @media (min-width: 640px) {
    grid-template-columns: 1fr 1fr;
  }
}

.hp {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}

.submit-error {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 14px;
  border-radius: 8px;
  border: 1px solid rgba(220, 38, 38, 0.4);
  background: rgba(220, 38, 38, 0.08);
  font-size: 0.875rem;
  color: #991b1b;

  svg {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
    margin-top: 2px;
    color: var(--crit);
  }
}

.form-foot {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  padding-top: 8px;

  @media (min-width: 640px) {
    flex-direction: row;
    align-items: center;
  }

  p {
    font-size: 0.75rem;
    color: var(--ink-65);
  }
}

.spin {
  animation: spin 0.9s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

// ---------- Confirmation ----------
.confirm {
  display: grid;
  gap: 24px;
  padding: 24px 0;
}

.confirm-head {
  display: flex;
  align-items: flex-start;
  gap: 16px;

  h3 {
    margin-top: 4px;
    font-family: var(--font-serif);
    font-size: 1.5rem;
    font-weight: 700;
  }
}

.confirm-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(42, 157, 143, 0.15);
  border: 1px solid var(--turquoise);

  svg {
    width: 24px;
    height: 24px;
    color: var(--turquoise);
  }
}

.confirm-body {
  margin-top: 8px;
  font-size: 0.875rem;
  line-height: 1.625;
  color: var(--ink-80);
}

.recap {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 20px;
  border-radius: 8px;
  background: var(--cream);
  border: 1px solid var(--line);
  font-size: 0.875rem;

  > div {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 8px;
    padding-bottom: 8px;
    border-bottom: 1px solid var(--line-soft);
  }

  dt {
    color: var(--ink-65);
  }

  dd {
    margin: 0;
    font-weight: 600;
  }

  .recap-message {
    display: block;
    padding: 4px 0 0;
    border-bottom: 0;

    dt {
      margin-bottom: 4px;
    }

    dd {
      font-weight: 400;
      line-height: 1.625;
      color: rgba(10, 61, 66, 0.9);
    }
  }
}

.reset {
  justify-self: start;
  padding: 10px 20px;
  background: var(--cream);
}
</style>
