<template>
  <section id="parcours" class="section section--white">
    <div class="container">
      <div v-reveal class="section-head head">
        <p class="kicker">{{ w.kicker }}</p>
        <h2>{{ w.heading }}</h2>
        <p class="intro">{{ w.intro }}</p>
      </div>

      <!-- 4 étapes -->
      <div class="steps">
        <button
          v-for="(step, i) in steps"
          :key="step.stepNumber"
          v-reveal="i * 0.06"
          type="button"
          :class="['step', { 'is-active': selected === i }]"
          :aria-pressed="selected === i"
          @click="selected = i"
        >
          <span class="step-main">
            <span class="step-top">
              <span class="mono step-num">{{ w.stepPrefix }} {{ step.stepNumber }}</span>
              <span class="step-icon">
                <component :is="STEP_ICONS[i] ?? Radio" aria-hidden="true" />
              </span>
            </span>
            <span class="step-title">{{ step.title }}</span>
            <span class="step-sub">{{ step.subtitle }}</span>
            <span class="step-desc">{{ step.description }}</span>
          </span>
          <span class="step-foot mono">
            <span class="ellipsis">{{ step.protocolTag }}</span>
            <ArrowRight v-if="i < steps.length - 1" class="step-arrow" aria-hidden="true" />
          </span>
        </button>
      </div>

      <!-- Interface du poste de soins -->
      <div v-reveal class="showcase">
        <div class="showcase-head">
          <p class="eyebrow eyebrow--turquoise">{{ w.uiEyebrow }}</p>
          <h3>{{ w.uiTitle }}</h3>
          <p>{{ w.uiSubtitle }}</p>
        </div>

        <div class="screen">
          <div class="screen-bar">
            <div class="screen-app">
              <span class="lights" aria-hidden="true"><i /><i /><i /></span>
              <Monitor class="screen-icon" aria-hidden="true" />
              <span class="mono ellipsis">{{ w.uiBarApp }}</span>
            </div>
            <span class="mono screen-status">{{ w.uiBarStatus }}</span>
          </div>
          <img :src="station" :alt="w.uiImgAlt" />
        </div>

        <div class="captions">
          <div v-for="cap in w.uiCaptions" :key="cap.number" class="caption">
            <div class="caption-head">
              <span class="mono caption-num">{{ cap.number }}</span>
              <h4>{{ cap.title }}</h4>
            </div>
            <p>{{ cap.detail }}</p>
          </div>
        </div>
      </div>

      <!-- Démonstrateur d'association -->
      <div v-reveal class="demo">
        <div class="demo-copy">
          <p class="eyebrow eyebrow--turquoise">{{ w.demoKicker }}</p>
          <h3>{{ w.demoTitle }}</h3>
          <p>{{ w.demoDescPrefix }}<span class="mono">SKT-72-XXXX</span>{{ w.demoDescSuffix }}</p>
        </div>

        <q-form class="demo-form panel" @submit="pair">
          <div class="demo-fields">
            <div>
              <label for="patch-serial" class="field-label">{{ w.serialLabel }}</label>
              <q-input
                v-model="patchCode"
                for="patch-serial"
                outlined
                dense
                class="st-field is-mono"
                placeholder="SKT-72-4819"
                hide-bottom-space
                no-error-icon
                :error="!!pairingError"
                :error-message="pairingError ?? undefined"
                @update:model-value="pairingError = null"
              />
            </div>
            <div>
              <label for="relay-select" class="field-label">{{ w.relayLabel }}</label>
              <q-select
                v-model="relayIndex"
                for="relay-select"
                outlined
                dense
                class="st-field"
                popup-content-class="st-menu"
                :options="relayOptions"
                emit-value
                map-options
              />
            </div>
          </div>

          <div class="demo-actions">
            <button type="submit" class="btn btn--dark demo-btn">{{ w.submitBtn }}</button>

            <transition name="fade">
              <div v-if="paired" :key="paired.code + paired.relayIdx" class="paired">
                <CircleCheck aria-hidden="true" />
                <span>
                  {{ w.confirmPrefix }} <strong class="mono">{{ paired.code }}</strong>
                  {{ w.confirmJoined }} <strong>{{ w.relays[paired.relayIdx]?.value }}</strong>
                  {{ w.confirmSuffix }}
                </span>
              </div>
            </transition>
          </div>
        </q-form>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import type { Component } from 'vue';
import {
  ArrowRight,
  CircleCheck,
  Database,
  Monitor,
  MonitorCheck,
  Radio,
  Router,
} from 'lucide-vue-next';
import station from 'assets/station.webp';
import { useI18n } from 'src/i18n';
import { WORKFLOW_STEPS_BY_LANG, validatePatchSerial } from 'src/data/skintrack';

const STEP_ICONS: Component[] = [Radio, Router, MonitorCheck, Database];

const { t, locale } = useI18n();
const w = computed(() => t.value.workflow);
const steps = computed(() => WORKFLOW_STEPS_BY_LANG[locale.value]);
const selected = ref(0);

// Démonstrateur : association boîtier ↔ relais
const patchCode = ref('SKT-72-4819');
const relayIndex = ref(0);
const pairingError = ref<string | null>(null);
const paired = ref<{ code: string; relayIdx: number } | null>({ code: 'SKT-72-4819', relayIdx: 0 });
const relayOptions = computed(() => w.value.relays.map((r, i) => ({ label: r.label, value: i })));

function pair() {
  const result = validatePatchSerial(patchCode.value, locale.value);
  if (!result.valid) {
    pairingError.value = result.error ?? w.value.invalidFallback;
    return;
  }
  pairingError.value = null;
  patchCode.value = result.normalizedCode;
  paired.value = { code: result.normalizedCode, relayIdx: relayIndex.value };
}

// Le message d'erreur suit la langue choisie
watch(locale, () => {
  if (pairingError.value) pair();
});
</script>

<style scoped lang="scss">
.head {
  margin-bottom: 56px;
}

.ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

// ---------- Étapes ----------
.steps {
  display: grid;
  gap: 20px;
  margin-bottom: 48px;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
}

.step {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 24px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--pure);
  font: inherit;
  text-align: left;
  color: var(--teal);
  cursor: pointer;
  transition:
    background-color 0.15s,
    border-color 0.15s;

  &:hover {
    border-color: rgba(10, 61, 66, 0.4);
  }

  &.is-active {
    background: var(--cream);
    border-color: var(--turquoise);

    .step-icon {
      background: var(--teal);
      border-color: var(--teal);
      color: var(--pure);
    }
  }
}

.step-main {
  display: flex;
  flex-direction: column;
}

.step-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 20px;
}

.step-num {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--copper);
}

.step-icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: var(--cream);
  border: 1px solid var(--line);
  color: var(--teal);
  transition:
    background-color 0.15s,
    color 0.15s;

  svg {
    width: 20px;
    height: 20px;
  }
}

.step-title {
  margin-bottom: 6px;
  font-family: var(--font-serif);
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.25;
}

.step-sub {
  margin-bottom: 12px;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--turquoise);
}

.step-desc {
  margin-bottom: 20px;
  font-size: 0.875rem;
  line-height: 1.625;
  color: var(--ink-80);
}

.step-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 14px;
  border-top: 1px solid var(--line-soft);
  font-size: 0.75rem;
  color: var(--ink-75);
}

.step-arrow {
  display: none;
  flex-shrink: 0;
  width: 14px;
  height: 14px;
  color: var(--copper);

  @media (min-width: 1024px) {
    display: block;
  }
}

// ---------- Interface poste de soins ----------
.showcase {
  margin-bottom: 48px;
  padding: 24px;
  border-radius: 12px;
  background: var(--cream);
  border: 1px solid var(--line-strong);

  @media (min-width: 640px) {
    padding: 32px;
  }
  @media (min-width: 1024px) {
    padding: 40px;
  }
}

.showcase-head {
  max-width: 768px;
  margin-bottom: 28px;

  .eyebrow {
    margin-bottom: 8px;
  }

  h3 {
    margin-bottom: 10px;
    font-family: var(--font-serif);
    font-size: 1.5rem;
    font-weight: 700;

    @media (min-width: 640px) {
      font-size: 1.875rem;
    }
  }

  p:last-child {
    font-size: 1rem;
    line-height: 1.625;
    color: var(--ink-80);
  }
}

.screen {
  overflow: hidden;
  border-radius: 12px;
  border: 1px solid var(--line-strong);
  background: var(--pure);
  box-shadow:
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 8px 10px -6px rgba(0, 0, 0, 0.1);

  img {
    display: block;
    width: 100%;
    height: auto;
  }
}

.screen-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 16px;
  background: var(--teal);
  color: var(--cream);
}

.screen-app {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  font-size: 0.75rem;
  font-weight: 500;
  color: rgba(250, 247, 242, 0.9);
}

.lights {
  display: flex;
  gap: 6px;
  flex-shrink: 0;

  i {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: rgba(250, 247, 242, 0.35);

    &:nth-child(2) {
      background: rgba(200, 130, 89, 0.8);
    }
    &:nth-child(3) {
      background: var(--turquoise);
    }
  }
}

.screen-icon {
  flex-shrink: 0;
  width: 14px;
  height: 14px;
  color: var(--turquoise);
}

.screen-status {
  flex-shrink: 0;
  font-size: 11px;
  white-space: nowrap;
  color: var(--turquoise);
}

.captions {
  display: grid;
  gap: 16px;
  margin-top: 28px;

  @media (min-width: 640px) {
    gap: 20px;
  }
  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
}

.caption {
  padding: 16px;
  border-radius: 8px;
  background: var(--pure);
  border: 1px solid var(--line);

  @media (min-width: 640px) {
    padding: 20px;
  }

  p {
    font-size: 0.875rem;
    line-height: 1.625;
    color: var(--ink-80);
  }
}

.caption-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;

  h4 {
    font-family: var(--font-serif);
    font-size: 1.125rem;
    font-weight: 700;
  }
}

.caption-num {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--copper);
}

// ---------- Démonstrateur ----------
.demo {
  display: grid;
  gap: 32px;
  align-items: center;
  padding: 24px;
  border-radius: 12px;
  background: var(--cream);
  border: 1px solid var(--line-strong);

  @media (min-width: 640px) {
    padding: 32px;
  }
  @media (min-width: 1024px) {
    grid-template-columns: 5fr 7fr;
  }
}

.demo-copy {
  .eyebrow {
    margin-bottom: 8px;
  }

  h3 {
    margin-bottom: 12px;
    font-family: var(--font-serif);
    font-size: 1.5rem;
    font-weight: 700;
  }

  p:last-child {
    font-size: 0.875rem;
    line-height: 1.625;
    color: var(--ink-80);
  }
}

.demo-form {
  padding: 20px;

  @media (min-width: 640px) {
    padding: 24px;
  }
}

.demo-fields {
  display: grid;
  gap: 16px;

  @media (min-width: 640px) {
    grid-template-columns: 1fr 1fr;
  }
}

.demo-actions {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  margin-top: 16px;
  padding-top: 8px;

  @media (min-width: 640px) {
    flex-direction: row;
    align-items: center;
  }
}

.demo-btn {
  padding: 10px 20px;
}

.paired {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.75rem;

  svg {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
    color: var(--turquoise);
  }

  strong {
    font-weight: 700;
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
