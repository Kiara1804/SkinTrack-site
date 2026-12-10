<template>
  <section id="accueil" class="hero">
    <div class="container">
      <div class="hero-grid">
        <!-- Proposition de valeur -->
        <div v-reveal class="hero-copy">
          <p class="hero-kicker">{{ t.hero.kicker }}</p>
          <h1>{{ t.hero.title }}</h1>
          <p class="lead">
            {{ t.hero.descPrefix }}<strong>{{ t.hero.descBaseBold }}</strong
            >{{ t.hero.descMiddle }}<strong>{{ t.hero.descModuleBold }}</strong
            >{{ t.hero.descSuffix }}
          </p>

          <div class="ctas">
            <a href="#technologie" class="btn btn--dark" @click.prevent="go('technologie')">
              <span>{{ t.hero.ctaTech }}</span>
              <ArrowRight aria-hidden="true" />
            </a>
            <a href="#probleme" class="btn btn--light" @click.prevent="go('probleme')">
              {{ t.hero.ctaClinical }}
            </a>
          </div>

          <div class="trust">
            <span v-for="item in t.hero.trustItems" :key="item">
              <span class="dot" aria-hidden="true" />
              <span>{{ item }}</span>
            </span>
          </div>
        </div>

        <!-- Simulateur des 3 états cliniques (poste de soins PC / DPI) -->
        <div v-reveal="0.1" class="station panel panel--strong">
          <div class="station-head">
            <div>
              <div class="station-badge mono">
                <MonitorCheck aria-hidden="true" />
                <span>{{ t.hero.stationBadge }}</span>
              </div>
              <h2>{{ t.hero.stationTitle }}</h2>
              <p class="station-sub">{{ t.hero.stationSubtitle }}</p>
            </div>
            <BrandMark :size="44" alt="SkinTrack" />
          </div>

          <div class="states" role="group" :aria-label="t.hero.statesGroupLabel">
            <button
              v-for="id in STATE_ORDER"
              :key="id"
              type="button"
              :class="['state-btn', `state-btn--${id}`, { 'is-active': stateId === id }]"
              :aria-pressed="stateId === id"
              @click="stateId = id"
            >
              <span class="state-dot" aria-hidden="true" />
              <span>{{ getHeroClinicalState(id, locale).buttonLabel }}</span>
            </button>
          </div>

          <div class="readings">
            <div class="reading">
              <div class="reading-top">
                <span class="eyebrow eyebrow--copper">{{ t.hero.troponinLabel }}</span>
                <span class="reading-dot" :style="{ background: accent }" aria-hidden="true" />
              </div>
              <p class="reading-value mono">{{ state.troponinValue }}</p>
              <p class="reading-trend">{{ state.troponinTrend }}</p>
            </div>
            <div class="reading">
              <div class="reading-top">
                <span class="eyebrow eyebrow--turquoise">{{ t.hero.lactateLabel }}</span>
                <span class="reading-dot" :style="{ background: accent }" aria-hidden="true" />
              </div>
              <p class="reading-value mono">{{ state.lactateValue }}</p>
              <p class="reading-trend">{{ state.lactateTrend }}</p>
            </div>
          </div>

          <!-- Aperçu de la courbe -->
          <div class="curve">
            <div class="curve-head">
              <span class="curve-caption">{{ t.hero.curveCaption }}</span>
              <span class="mono muted">{{ t.hero.curveDelta }}</span>
            </div>

            <svg viewBox="0 0 360 112" class="curve-svg" role="img" :aria-label="t.hero.curveAria">
              <line x1="24" y1="18" x2="346" y2="18" class="grid-line" />
              <line x1="24" y1="52" x2="346" y2="52" class="grid-line" />
              <line x1="24" y1="88" x2="346" y2="88" class="axis-line" />
              <path
                :d="state.troponinPath"
                fill="none"
                :stroke="troponinColor"
                stroke-width="2.5"
                stroke-linecap="round"
                class="curve-path"
              />
              <path
                :d="state.lactatePath"
                fill="none"
                stroke="#2A9D8F"
                stroke-width="2.5"
                stroke-linecap="round"
                class="curve-path"
              />
              <text x="24" y="104" class="tick">H0</text>
              <text x="130" y="104" class="tick">H16</text>
              <text x="234" y="104" class="tick">H32</text>
              <text x="324" y="104" class="tick tick--now">H48</text>
            </svg>

            <div class="legend">
              <div class="legend-items">
                <span
                  ><i class="swatch" style="background: #2a9d8f" />{{ t.hero.legendLactate }}</span
                >
                <span
                  ><i class="swatch" :style="{ background: troponinColor }" />{{
                    t.hero.legendTroponin
                  }}</span
                >
              </div>
              <span class="mono muted">{{ t.hero.lagLabel }}</span>
            </div>
          </div>

          <!-- Bandeau DPI -->
          <div :class="['dpi', `dpi--${stateId}`]" role="status" aria-live="polite">
            <component :is="stateIcon" class="dpi-icon" aria-hidden="true" />
            <div>
              <p class="dpi-title">{{ state.dpiTitle }}</p>
              <p class="dpi-text">{{ state.dpiBannerText }}</p>
              <p class="dpi-time mono">{{ state.dpiTimestamp }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- 4 chiffres clés -->
      <div class="metrics">
        <div
          v-for="(metric, i) in metrics"
          :key="metric.id"
          v-reveal="i * 0.06"
          class="metric panel"
        >
          <div class="metric-top">
            <p class="metric-value">{{ metric.value }}</p>
            <component
              :is="METRIC_ICONS[metric.id] ?? Activity"
              :class="['metric-icon', `metric-icon--${metric.accent}`]"
              aria-hidden="true"
            />
          </div>
          <p class="metric-label">{{ metric.label }}</p>
          <p class="metric-detail">{{ metric.detail }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import type { Component } from 'vue';
import {
  Activity,
  ArrowRight,
  CircleCheck,
  Cpu,
  MonitorCheck,
  OctagonAlert,
  Radio,
  ShieldCheck,
  TriangleAlert,
} from 'lucide-vue-next';
import { useI18n } from 'src/i18n';
import { useScrollTo } from 'src/composables/useScrollTo';
import {
  HERO_METRICS_BY_LANG,
  getHeroClinicalState,
  type HeroClinicalStateId,
} from 'src/data/skintrack';
import BrandMark from 'components/BrandMark.vue';

const { t, locale } = useI18n();
const go = useScrollTo();

const STATE_ORDER: HeroClinicalStateId[] = ['normal', 'vigilance', 'critical'];
const STATE_COLORS: Record<HeroClinicalStateId, string> = {
  normal: '#1F8A5B',
  vigilance: '#D97706',
  critical: '#DC2626',
};
const STATE_ICONS: Record<HeroClinicalStateId, Component> = {
  normal: CircleCheck,
  vigilance: TriangleAlert,
  critical: OctagonAlert,
};
const METRIC_ICONS: Record<string, Component> = {
  autonomy: Activity,
  biomarkers: ShieldCheck,
  'form-factor': Cpu,
  hospital: Radio,
};

const stateId = ref<HeroClinicalStateId>('normal');
const state = computed(() => getHeroClinicalState(stateId.value, locale.value));
const metrics = computed(() => HERO_METRICS_BY_LANG[locale.value]);
const accent = computed(() => STATE_COLORS[stateId.value]);
const troponinColor = computed(() => (stateId.value === 'normal' ? '#C88259' : accent.value));
const stateIcon = computed(() => STATE_ICONS[stateId.value]);
</script>

<style scoped lang="scss">
.hero {
  padding: 112px 0 64px;
  background: var(--cream);
  border-bottom: 1px solid var(--line-soft);

  @media (min-width: 1024px) {
    padding: 144px 0 96px;
  }
}

.hero-grid {
  display: grid;
  gap: 40px;
  align-items: stretch;

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr;
    gap: 48px;
  }
}

// ---------- Colonne texte ----------
.hero-copy {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.hero-kicker {
  margin-bottom: 16px;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.025em;
  color: var(--copper);

  @media (min-width: 640px) {
    font-size: 0.875rem;
  }
}

h1 {
  margin-bottom: 24px;
  font-family: var(--font-serif);
  font-size: 2.25rem;
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.025em;
  text-wrap: balance;

  @media (min-width: 640px) {
    font-size: 3rem;
  }
  @media (min-width: 1024px) {
    font-size: 54px;
  }
}

.lead {
  max-width: 672px;
  margin-bottom: 32px;
  font-size: 1rem;
  line-height: 1.625;
  color: var(--ink-85);

  @media (min-width: 640px) {
    font-size: 1.125rem;
  }

  strong {
    font-weight: 600;
    color: var(--teal);
  }
}

.ctas {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
}

.trust {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 24px;
  margin-top: 40px;
  padding-top: 24px;
  border-top: 1px solid var(--line);
  font-size: 0.75rem;
  color: var(--ink-80);

  @media (min-width: 640px) {
    font-size: 0.875rem;
  }

  > span {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  .dot {
    color: var(--copper);
  }
}

// ---------- Poste de soins ----------
.station {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 20px;

  @media (min-width: 640px) {
    padding: 24px;
  }
}

.station-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--line-soft);

  h2 {
    margin-top: 2px;
    font-family: var(--font-serif);
    font-size: 1.25rem;
    font-weight: 700;

    @media (min-width: 640px) {
      font-size: 1.5rem;
    }
  }
}

.station-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.025em;
  color: var(--turquoise);

  svg {
    width: 14px;
    height: 14px;
  }
}

.station-sub {
  margin-top: 2px;
  font-size: 0.75rem;
  color: var(--ink-70);
}

.states {
  display: grid;
  gap: 8px;
  margin: 16px 0;

  @media (min-width: 640px) {
    grid-template-columns: repeat(3, 1fr);
  }
}

.state-btn {
  --c: var(--ok);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 12px;
  border: 1px solid color-mix(in srgb, var(--c) 35%, transparent);
  border-radius: 8px;
  background: var(--pure);
  font: inherit;
  font-size: 0.75rem;
  font-weight: 600;
  white-space: nowrap;
  color: var(--teal);
  cursor: pointer;
  transition:
    background-color 0.15s,
    border-color 0.15s,
    color 0.15s;

  &--vigilance {
    --c: var(--watch);
  }
  &--critical {
    --c: var(--crit);
  }

  .state-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--c);
  }

  &:hover {
    border-color: var(--c);
    background: color-mix(in srgb, var(--c) 5%, var(--pure));
  }

  &.is-active {
    background: var(--c);
    border-color: var(--c);
    color: var(--pure);

    .state-dot {
      background: var(--pure);
    }
  }
}

.readings {
  display: grid;
  gap: 12px;
  margin-bottom: 16px;

  @media (min-width: 640px) {
    grid-template-columns: 1fr 1fr;
  }
}

.reading {
  padding: 14px;
  border-radius: 8px;
  background: var(--cream);
  border: 1px solid var(--line);
}

.reading-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.reading-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  transition: background-color 0.2s;
}

.reading-value {
  margin-top: 4px;
  font-size: 1.5rem;
  font-weight: 700;
}

.reading-trend {
  margin-top: 4px;
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--ink-75);
}

.curve {
  margin-bottom: 16px;
  padding: 14px;
  border-radius: 8px;
  background: var(--cream);
  border: 1px solid var(--line-soft);
}

.curve-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 0.75rem;
}

.curve-caption {
  font-weight: 600;
}

.muted {
  color: var(--ink-70);
}

.curve-svg {
  display: block;
  width: 100%;
  height: 96px;
  overflow: visible;
}

.grid-line {
  stroke: #0a3d42;
  stroke-opacity: 0.1;
  stroke-dasharray: 3 3;
}

.axis-line {
  stroke: #0a3d42;
  stroke-opacity: 0.18;
}

.curve-path {
  transition:
    d 0.45s ease,
    stroke 0.3s ease;
}

.tick {
  font-family: var(--font-mono);
  font-size: 10px;
  fill: #0a3d42;
  fill-opacity: 0.7;

  &--now {
    font-weight: 600;
    fill-opacity: 1;
  }
}

.legend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 6px;
  font-size: 11px;
}

.legend-items {
  display: flex;
  align-items: center;
  gap: 16px;
  font-weight: 500;

  span {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
}

.swatch {
  display: inline-block;
  width: 12px;
  height: 2px;
}

// Bandeau d'alerte DPI
.dpi {
  --c: var(--ok);
  --title: #156944;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px;
  border-radius: 8px;
  border: 1px solid color-mix(in srgb, var(--c) 40%, transparent);
  background: color-mix(in srgb, var(--c) 10%, var(--pure));
  transition:
    background-color 0.2s,
    border-color 0.2s;

  &--vigilance {
    --c: var(--watch);
    --title: #9a5004;
    border-color: color-mix(in srgb, var(--c) 45%, transparent);
  }
  &--critical {
    --c: var(--crit);
    --title: #991b1b;
    border-color: color-mix(in srgb, var(--c) 45%, transparent);
  }
}

.dpi-icon {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  margin-top: 2px;
  color: var(--c);
}

.dpi-title {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--title);

  @media (min-width: 640px) {
    font-size: 0.875rem;
  }
}

.dpi-text {
  margin-top: 2px;
  font-size: 0.75rem;
  line-height: 1.625;
  color: var(--ink-85);
}

.dpi-time {
  margin-top: 6px;
  font-size: 11px;
  color: var(--ink-70);
}

// ---------- Chiffres clés ----------
.metrics {
  display: grid;
  gap: 16px;
  margin-top: 40px;

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
}

.metric {
  padding: 16px;
}

.metric-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 4px;
}

.metric-value {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.375;
  font-variant-numeric: tabular-nums;
}

.metric-icon {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin-top: 4px;
  color: var(--teal);

  &--turquoise {
    color: var(--turquoise);
  }
  &--copper {
    color: var(--copper);
  }
}

.metric-label {
  margin-bottom: 4px;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--ink-80);
}

.metric-detail {
  font-size: 0.75rem;
  line-height: 1.625;
  color: var(--ink-70);
}
</style>
