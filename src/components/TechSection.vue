<template>
  <section id="technologie" class="section section--cream">
    <div class="container">
      <div v-reveal class="section-head">
        <p class="kicker">{{ tx.kicker }}</p>
        <h2>{{ tx.heading }}</h2>
        <p class="intro">{{ tx.intro }}</p>
      </div>

      <!-- Sélecteur des 4 briques -->
      <div v-reveal class="bricks" role="tablist" :aria-label="tx.tablistAria">
        <button
          v-for="brick in bricks"
          :id="`tab-${brick.id}`"
          :key="brick.id"
          type="button"
          role="tab"
          :aria-selected="brick.id === activeId"
          :aria-controls="`panel-${brick.id}`"
          :class="['brick', { 'is-active': brick.id === activeId }]"
          @click="activeId = brick.id"
        >
          <span class="brick-top">
            <span class="mono brick-index">{{ brick.index }}</span>
            <component :is="BRICK_ICONS[brick.id]" class="brick-icon" aria-hidden="true" />
          </span>
          <span class="brick-title">{{ brick.shortTitle }}</span>
          <span class="brick-pill">{{ brick.summaryPill }}</span>
        </button>
      </div>

      <!-- Détail de la brique -->
      <div
        :id="`panel-${active.id}`"
        v-reveal
        class="detail panel panel--strong"
        role="tabpanel"
        :aria-labelledby="`tab-${active.id}`"
      >
        <transition name="fade" mode="out-in">
          <div :key="active.id" class="detail-grid">
            <!-- Spécifications -->
            <div class="specs-col">
              <div>
                <p class="eyebrow eyebrow--turquoise detail-eyebrow">
                  {{ tx.brickPrefix }} {{ active.index }} · {{ tx.brickContext }}
                </p>
                <h3 class="detail-title">{{ active.title }}</h3>
                <p class="detail-sub">{{ active.subtitle }}</p>
                <p class="detail-summary">{{ active.summary }}</p>

                <div class="specs">
                  <div v-for="spec in active.specs" :key="spec.label" class="spec">
                    <p class="spec-label">{{ spec.label }}</p>
                    <p class="spec-value mono">{{ spec.value }}</p>
                  </div>
                </div>
              </div>

              <ul class="bullets highlights">
                <li v-for="item in active.highlights" :key="item">
                  <span class="dot" aria-hidden="true" />
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>

            <!-- Schéma -->
            <div class="diagram">
              <!-- 01 · Interface cutanée -->
              <template v-if="activeId === 'interface'">
                <div class="diagram-head">
                  <span>{{ d.ifaceHeader }}</span>
                  <span class="mono copper">{{ d.ifaceTag }}</span>
                </div>
                <svg viewBox="0 0 460 280" class="diagram-svg" role="img" :aria-label="d.ifaceAria">
                  <rect x="30" y="24" width="400" height="32" rx="6" fill="#0A3D42" />
                  <text x="46" y="44" font-size="11" fill="#FAF7F2" font-weight="600">
                    {{ d.ifaceTopBar }}
                  </text>
                  <rect
                    x="30"
                    y="68"
                    width="400"
                    height="44"
                    fill="#FFFFFF"
                    stroke="#0A3D42"
                    stroke-opacity="0.15"
                  />
                  <text x="300" y="94" font-size="11" fill="#0A3D42" fill-opacity="0.7">
                    {{ d.ifaceEpidermis }}
                  </text>
                  <rect
                    x="30"
                    y="112"
                    width="400"
                    height="82"
                    fill="#2A9D8F"
                    fill-opacity="0.1"
                    stroke="#2A9D8F"
                    stroke-opacity="0.3"
                  />
                  <text x="260" y="158" font-size="10.5" fill="#0A3D42" font-weight="600">
                    {{ d.ifaceDermis }}
                  </text>
                  <polygon points="85,56 97,56 91,168" fill="#2A9D8F" />
                  <polygon points="120,56 132,56 126,168" fill="#2A9D8F" />
                  <text x="78" y="184" font-size="10" fill="#0A3D42" class="svg-mono">
                    {{ d.ifaceLactateZone }}
                  </text>
                  <line
                    x1="168"
                    y1="56"
                    x2="168"
                    y2="194"
                    stroke="#0A3D42"
                    stroke-dasharray="4 4"
                    stroke-opacity="0.4"
                  />
                  <polygon points="195,56 207,56 201,168" fill="#C88259" />
                  <polygon points="230,56 242,56 236,168" fill="#C88259" />
                  <text x="182" y="184" font-size="10" fill="#0A3D42" class="svg-mono">
                    {{ d.ifaceTroponinZone }}
                  </text>
                  <line x1="56" y1="68" x2="56" y2="168" stroke="#0A3D42" stroke-width="1.5" />
                  <line x1="50" y1="68" x2="62" y2="68" stroke="#0A3D42" stroke-width="1.5" />
                  <line x1="50" y1="168" x2="62" y2="168" stroke="#0A3D42" stroke-width="1.5" />
                  <text
                    x="34"
                    y="138"
                    font-size="10"
                    fill="#0A3D42"
                    class="svg-mono"
                    transform="rotate(-90 42 138)"
                  >
                    ~600 µm
                  </text>
                  <rect
                    x="30"
                    y="194"
                    width="400"
                    height="64"
                    fill="#C88259"
                    fill-opacity="0.08"
                    stroke="#C88259"
                    stroke-opacity="0.25"
                  />
                  <path
                    d="M45 232 C120 216, 200 246, 290 226 C345 215, 390 238, 415 228"
                    fill="none"
                    stroke="#C88259"
                    stroke-width="2"
                    stroke-opacity="0.65"
                  />
                  <text x="48" y="216" font-size="10.5" fill="#0A3D42" fill-opacity="0.8">
                    {{ d.ifaceDeepTissue }}
                  </text>
                </svg>
                <p class="diagram-foot">{{ d.ifaceFooter }}</p>
              </template>

              <!-- 02 · Double biocapteur -->
              <template v-else-if="activeId === 'biosensor'">
                <div class="diagram-head">
                  <span>{{ d.bioHeader }}</span>
                  <span class="mono turquoise">LOx + E-AB</span>
                </div>
                <svg viewBox="0 0 460 280" class="diagram-svg" role="img" :aria-label="d.bioAria">
                  <rect
                    x="30"
                    y="28"
                    width="400"
                    height="34"
                    rx="6"
                    fill="#0A3D42"
                    fill-opacity="0.08"
                    stroke="#0A3D42"
                    stroke-dasharray="5 3"
                  />
                  <text x="64" y="49" font-size="11" fill="#0A3D42" font-weight="600">
                    {{ d.bioMembrane }}
                  </text>

                  <rect
                    x="30"
                    y="82"
                    width="190"
                    height="164"
                    rx="10"
                    fill="#FFFFFF"
                    stroke="#2A9D8F"
                    stroke-width="1.5"
                  />
                  <text x="46" y="108" font-size="12" fill="#0A3D42" font-weight="700">
                    {{ d.bioLacTitle }}
                  </text>
                  <text x="46" y="126" font-size="10" fill="#2A9D8F" class="svg-mono">
                    {{ d.bioLacSub }}
                  </text>
                  <circle
                    cx="125"
                    cy="170"
                    r="28"
                    fill="#2A9D8F"
                    fill-opacity="0.14"
                    stroke="#2A9D8F"
                    stroke-width="1.5"
                  />
                  <text
                    x="108"
                    y="174"
                    font-size="12"
                    fill="#0A3D42"
                    font-weight="600"
                    class="svg-mono"
                  >
                    LOx
                  </text>
                  <text x="46" y="226" font-size="9.5" fill="#0A3D42" fill-opacity="0.8">
                    {{ d.bioLacFoot }}
                  </text>

                  <rect
                    x="240"
                    y="82"
                    width="190"
                    height="164"
                    rx="10"
                    fill="#FFFFFF"
                    stroke="#C88259"
                    stroke-width="1.5"
                  />
                  <text x="256" y="108" font-size="12" fill="#0A3D42" font-weight="700">
                    {{ d.bioTropTitle }}
                  </text>
                  <text x="256" y="126" font-size="10" fill="#C88259" class="svg-mono">
                    {{ d.bioTropSub }}
                  </text>
                  <rect
                    x="275"
                    y="192"
                    width="120"
                    height="10"
                    rx="3"
                    fill="#C88259"
                    fill-opacity="0.35"
                  />
                  <path
                    d="M295 192 C295 162, 315 162, 315 148"
                    fill="none"
                    stroke="#C88259"
                    stroke-width="2.2"
                  />
                  <circle cx="315" cy="146" r="5" fill="#0A3D42" />
                  <path
                    d="M345 192 C345 164, 365 164, 365 150"
                    fill="none"
                    stroke="#C88259"
                    stroke-width="2.2"
                  />
                  <circle cx="365" cy="148" r="5" fill="#2A9D8F" />
                  <text x="256" y="226" font-size="9.5" fill="#0A3D42" fill-opacity="0.8">
                    {{ d.bioTropFoot }}
                  </text>
                </svg>
                <p class="diagram-foot">{{ d.bioFooter }}</p>
              </template>

              <!-- 03 · Boîtier clipsable -->
              <template v-else-if="activeId === 'electronics'">
                <div class="diagram-head">
                  <span>{{ d.elecHeader }}</span>
                  <span class="mono turquoise">{{ d.elecTag }}</span>
                </div>
                <div class="stack">
                  <div class="pod">
                    <div class="pod-head">
                      <div>
                        <p class="mono copper small">{{ d.elecUpperTag }}</p>
                        <p class="pod-title">{{ d.elecUpperTitle }}</p>
                      </div>
                      <span class="mono turquoise small strong">{{ d.elecReusable }}</span>
                    </div>
                    <div class="chip">
                      <p class="chip-title">{{ d.elecPotTitle }}</p>
                      <p class="chip-sub">{{ d.elecPotSub }}</p>
                    </div>
                    <div class="chip">
                      <p class="chip-title">{{ d.elecProbeTitle }}</p>
                      <p class="chip-sub">{{ d.elecProbeSub }}</p>
                    </div>
                    <div class="chip chip--wide">
                      <p class="chip-title turquoise">{{ d.elecRadioTitle }}</p>
                      <p class="chip-sub">{{ d.elecRadioSub }}</p>
                    </div>
                  </div>
                  <div class="base">
                    <div>
                      <p class="mono turquoise small">{{ d.elecBaseTag }}</p>
                      <p class="pod-title">{{ d.elecBaseTitle }}</p>
                    </div>
                    <span class="mono small base-tag">{{ d.elecDisposable }}</span>
                  </div>
                </div>
                <p class="diagram-foot diagram-foot--spaced">{{ d.elecFooter }}</p>
              </template>

              <!-- 04 · Logiciel & IA : simulateur de cinétique -->
              <template v-else>
                <div class="sim-head">
                  <div>
                    <span class="sim-title">{{ tx.simTitle }}</span>
                    <span class="sim-hint">{{ tx.simHint }}</span>
                  </div>
                  <div class="segmented segmented--sm">
                    <button
                      type="button"
                      :class="{ 'is-active': scenario === 'normal' }"
                      :aria-pressed="scenario === 'normal'"
                      @click="scenario = 'normal'"
                    >
                      {{ tx.simNormalBtn }}
                    </button>
                    <button
                      type="button"
                      class="strong"
                      :class="{ 'is-alert': scenario === 'rebound' }"
                      :aria-pressed="scenario === 'rebound'"
                      @click="scenario = 'rebound'"
                    >
                      {{ tx.simReboundBtn }}
                    </button>
                  </div>
                </div>

                <div class="sim-chart">
                  <svg viewBox="0 0 420 150" class="sim-svg" role="img" :aria-label="d.simAria">
                    <line x1="28" y1="20" x2="400" y2="20" class="grid-line" />
                    <line x1="28" y1="65" x2="400" y2="65" class="grid-line" />
                    <line x1="28" y1="115" x2="400" y2="115" class="axis-line" />
                    <polyline
                      fill="none"
                      :stroke="scenario === 'rebound' ? '#DC2626' : '#C88259'"
                      stroke-width="2.5"
                      :points="troponinPoints"
                    />
                    <polyline
                      fill="none"
                      stroke="#2A9D8F"
                      stroke-width="2.5"
                      :points="lactatePoints"
                    />
                    <g v-for="(pt, idx) in plotted" :key="pt.hour">
                      <circle
                        :cx="pt.x"
                        :cy="pt.yLac"
                        :r="idx === hourIdx ? 5.5 : 3.5"
                        :fill="idx === hourIdx ? '#0A3D42' : '#2A9D8F'"
                        stroke="#FFFFFF"
                        stroke-width="1.5"
                      />
                      <text
                        :x="pt.x"
                        y="134"
                        text-anchor="middle"
                        font-size="9.5"
                        fill="#0A3D42"
                        class="svg-mono"
                        :font-weight="idx === hourIdx ? 700 : 400"
                      >
                        H{{ pt.hour }}
                      </text>
                    </g>
                  </svg>

                  <div class="hours">
                    <button
                      v-for="(pt, idx) in series"
                      :key="pt.hour"
                      type="button"
                      :class="['mono', { 'is-active': idx === hourIdx }]"
                      :aria-pressed="idx === hourIdx"
                      @click="hourIdx = idx"
                    >
                      H{{ pt.hour }}
                    </button>
                  </div>
                </div>

                <div class="sim-values">
                  <div class="sim-value">
                    <p>{{ fill(tx.simLactateAligned, { min: lactateLag }) }}</p>
                    <p class="mono">{{ lactateText }}</p>
                  </div>
                  <div class="sim-value">
                    <p>{{ fill(tx.simTroponinAligned, { min: troponinLag }) }}</p>
                    <p class="mono">{{ point.troponinNgL }} ng/L</p>
                  </div>
                </div>

                <div :class="['verdict', { 'verdict--alert': evaluation.status === 'attention' }]">
                  <TriangleAlert v-if="evaluation.status === 'attention'" aria-hidden="true" />
                  <CircleCheck v-else aria-hidden="true" />
                  <div>
                    <p class="verdict-title">{{ evaluation.headline }}</p>
                    <p class="verdict-text">{{ evaluation.summary }}</p>
                  </div>
                </div>
              </template>
            </div>
          </div>
        </transition>
      </div>

      <!-- Le prototype -->
      <div id="prototype" class="proto">
        <div class="proto-grid">
          <div v-reveal class="proto-visual panel panel--strong">
            <div class="proto-head">
              <div>
                <p class="eyebrow eyebrow--copper">{{ tx.protoEyebrow }}</p>
                <h3>{{ tx.protoTitle }}</h3>
              </div>
              <button type="button" class="btn btn--dark btn--sm" @click="lightbox = true">
                <ZoomIn aria-hidden="true" />
                <span>{{ tx.protoZoomBtn }}</span>
              </button>
            </div>

            <button
              type="button"
              class="proto-img"
              :aria-label="tx.protoImgAria"
              @click="lightbox = true"
            >
              <img :src="prototype" :alt="tx.protoImgAlt" />
            </button>

            <p class="proto-caption">{{ tx.protoCaption }}</p>
          </div>

          <div v-reveal="0.1" class="proto-points panel panel--strong">
            <div>
              <p class="eyebrow eyebrow--turquoise">{{ tx.protoPointsEyebrow }}</p>
              <h3>{{ tx.protoPointsTitle }}</h3>
              <p class="proto-intro">{{ tx.protoPointsIntro }}</p>

              <ul class="proto-list">
                <li v-for="bullet in tx.protoBullets" :key="bullet.title">
                  <span
                    class="proto-dot"
                    :style="{ background: bullet.dotColor }"
                    aria-hidden="true"
                  />
                  <div>
                    <p class="proto-item-title">{{ bullet.title }}</p>
                    <p class="proto-item-detail">{{ bullet.detail }}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div class="proto-links">
              <button type="button" class="link-inspect" @click="lightbox = true">
                {{ tx.protoInspectLink }}
              </button>
              <a href="#parcours" class="link-workflow" @click.prevent="go('parcours')">
                {{ tx.protoWorkflowLink }}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Visionneuse du prototype -->
    <q-dialog v-model="lightbox" class="proto-dialog">
      <div class="lightbox" role="document" :aria-label="tx.modalTitle">
        <div class="lightbox-head">
          <div>
            <p class="lightbox-title">{{ tx.modalTitle }}</p>
            <p class="lightbox-sub">{{ tx.modalSubtitle }}</p>
          </div>
          <button
            v-close-popup
            type="button"
            class="btn btn--dark btn--sm"
            :aria-label="tx.modalCloseAria"
          >
            <X aria-hidden="true" />
            <span>{{ tx.modalCloseText }}</span>
          </button>
        </div>
        <div class="lightbox-body">
          <img :src="prototype" :alt="tx.modalAlt" />
          <p>{{ tx.modalCaption }}</p>
        </div>
      </div>
    </q-dialog>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import type { Component } from 'vue';
import {
  CircleCheck,
  Cpu,
  Layers,
  Microscope,
  Sparkles,
  TriangleAlert,
  X,
  ZoomIn,
} from 'lucide-vue-next';
import prototype from 'assets/prototype.webp';
import { fill, useI18n } from 'src/i18n';
import { useScrollTo } from 'src/composables/useScrollTo';
import {
  NORMAL_KINETIC_SERIES,
  REBOUND_KINETIC_SERIES,
  TECH_BRICKS_BY_LANG,
  evaluateBiomarkerKinetics,
  recalibrateLagTime,
  type KineticScenarioId,
  type TechBrickId,
} from 'src/data/skintrack';

const BRICK_ICONS: Record<TechBrickId, Component> = {
  interface: Layers,
  biosensor: Microscope,
  electronics: Cpu,
  intelligence: Sparkles,
};

const { t, locale } = useI18n();
const go = useScrollTo();
const tx = computed(() => t.value.tech);
const d = computed(() => t.value.tech.diagram);

// Briques
const activeId = ref<TechBrickId>('interface');
const bricks = computed(() => TECH_BRICKS_BY_LANG[locale.value]);
const active = computed(
  () => bricks.value.find((b) => b.id === activeId.value) ?? bricks.value[0]!,
);

// Simulateur de cinétique (brique 04)
const scenario = ref<KineticScenarioId>('normal');
const hourIdx = ref(4);
const series = computed(() =>
  scenario.value === 'normal' ? NORMAL_KINETIC_SERIES : REBOUND_KINETIC_SERIES,
);
const evaluation = computed(() => evaluateBiomarkerKinetics(series.value, locale.value));
const point = computed(
  () => series.value[Math.min(hourIdx.value, series.value.length - 1)] ?? series.value[0]!,
);

const plotted = computed(() =>
  series.value.map((pt, idx) => ({
    hour: pt.hour,
    x: 28 + (idx / (series.value.length - 1)) * 372,
    yLac: 112 - Math.min(92, (pt.lactateMmol / 4.2) * 90),
    yTrop: 112 - Math.min(92, (pt.troponinNgL / 550) * 90),
  })),
);
const lactatePoints = computed(() => plotted.value.map((p) => `${p.x},${p.yLac}`).join(' '));
const troponinPoints = computed(() => plotted.value.map((p) => `${p.x},${p.yTrop}`).join(' '));

const lactateLag = computed(
  () => recalibrateLagTime('lactate', point.value.hour * 60).lagOffsetMinutes,
);
const troponinLag = computed(
  () => recalibrateLagTime('troponin', point.value.hour * 60).lagOffsetMinutes,
);
const lactateText = computed(() => {
  const v = point.value.lactateMmol.toFixed(1);
  return `${d.value.decimalComma ? v.replace('.', ',') : v} mmol/L`;
});

// Visionneuse
const lightbox = ref(false);
</script>

<style scoped lang="scss">
.copper {
  color: var(--copper);
}
.turquoise {
  color: var(--turquoise);
}
.small {
  font-size: 0.75rem;
}
.strong {
  font-weight: 600;
}

// ---------- Briques ----------
.bricks {
  display: grid;
  gap: 12px;
  margin-bottom: 32px;

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
}

.brick {
  display: flex;
  flex-direction: column;
  padding: 16px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--pure);
  color: var(--teal);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition:
    background-color 0.15s,
    border-color 0.15s,
    color 0.15s;

  @media (min-width: 640px) {
    padding: 20px;
  }

  &:hover {
    border-color: var(--turquoise);
  }

  &.is-active {
    background: var(--teal);
    border-color: var(--teal);
    color: var(--pure);

    .brick-index,
    .brick-icon {
      color: var(--turquoise);
    }
    .brick-pill {
      color: rgba(250, 247, 242, 0.85);
    }
  }
}

.brick-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
}

.brick-index {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--copper);
}

.brick-icon {
  width: 16px;
  height: 16px;
  color: var(--ink-70);
}

.brick-title {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.375;
}

.brick-pill {
  margin-top: 4px;
  font-size: 0.75rem;
  line-height: 1.625;
  color: var(--ink-70);
}

// ---------- Détail ----------
.detail {
  padding: 24px;

  @media (min-width: 640px) {
    padding: 32px;
  }
  @media (min-width: 1024px) {
    padding: 40px;
  }
}

.detail-grid {
  display: grid;
  gap: 32px;
  align-items: stretch;

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr;
    gap: 40px;
  }
}

.specs-col {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.detail-eyebrow {
  margin-bottom: 8px;
}

.detail-title {
  margin-bottom: 8px;
  font-family: var(--font-serif);
  font-size: 1.5rem;
  font-weight: 700;

  @media (min-width: 640px) {
    font-size: 1.875rem;
  }
}

.detail-sub {
  margin-bottom: 16px;
  font-size: 1rem;
  font-weight: 500;
  color: var(--copper);
}

.detail-summary {
  margin-bottom: 24px;
  font-size: 1rem;
  line-height: 1.625;
  color: var(--ink-85);
}

.specs {
  display: grid;
  gap: 12px;
  margin-bottom: 24px;

  @media (min-width: 640px) {
    grid-template-columns: 1fr 1fr;
  }
}

.spec {
  padding: 14px;
  border-radius: 8px;
  background: var(--cream);
  border: 1px solid var(--line-soft);
}

.spec-label {
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--ink-65);
}

.spec-value {
  margin-top: 4px;
  font-size: 0.875rem;
  font-weight: 600;
}

.highlights {
  padding-top: 16px;
  border-top: 1px solid var(--line-soft);

  .dot {
    color: var(--turquoise);
  }
}

// ---------- Schémas ----------
.diagram {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 20px;
  border-radius: 12px;
  background: var(--cream);
  border: 1px solid var(--line-soft);

  @media (min-width: 640px) {
    padding: 24px;
  }
}

.diagram-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 16px;
  font-size: 0.75rem;
  font-weight: 600;

  .mono {
    font-weight: 400;
  }
}

.diagram-svg {
  display: block;
  width: 100%;
  height: auto;
}

.svg-mono {
  font-family: var(--font-mono);
}

.diagram-foot {
  margin-top: 12px;
  font-size: 0.75rem;
  color: var(--ink-75);

  &--spaced {
    margin-top: 16px;
  }
}

.stack {
  display: grid;
  gap: 12px;
  margin: auto 0;
}

.pod {
  display: grid;
  gap: 12px;
  padding: 16px;
  border-radius: 8px;
  background: var(--pure);
  border: 1px solid var(--line);

  @media (min-width: 640px) {
    grid-template-columns: 1fr 1fr;
  }
}

.pod-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--line-soft);

  @media (min-width: 640px) {
    grid-column: span 2;
  }
}

.pod-title {
  font-size: 0.875rem;
  font-weight: 600;
}

.chip {
  padding: 10px;
  border-radius: 4px;
  background: var(--cream);
  border: 1px solid var(--line-soft);

  &--wide {
    @media (min-width: 640px) {
      grid-column: span 2;
    }
  }
}

.chip-title {
  font-size: 0.75rem;
  font-weight: 600;
}

.chip-sub {
  margin-top: 2px;
  font-size: 0.75rem;
  color: var(--ink-70);
}

.base {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px;
  border-radius: 8px;
  background: var(--teal);
  color: var(--pure);
}

.base-tag {
  white-space: nowrap;
  color: rgba(250, 247, 242, 0.85);
}

// Simulateur
.sim-head {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;

  @media (min-width: 640px) {
    flex-direction: row;
    align-items: center;
  }

  .segmented {
    align-self: flex-start;
  }
}

.sim-title {
  display: block;
  font-size: 0.75rem;
  font-weight: 600;
}

.sim-hint {
  font-size: 0.75rem;
  color: var(--ink-70);
}

.segmented--sm button {
  padding: 6px 12px;
  font-size: 0.75rem;

  &.strong {
    font-weight: 600;
  }
}

.sim-chart {
  padding: 12px;
  border-radius: 8px;
  background: var(--pure);
  border: 1px solid var(--line-soft);
}

.sim-svg {
  display: block;
  width: 100%;
  height: 144px;
  overflow: visible;

  polyline {
    transition: stroke 0.25s;
  }
}

.grid-line {
  stroke: #0a3d42;
  stroke-opacity: 0.1;
  stroke-dasharray: 3 3;
}

.axis-line {
  stroke: #0a3d42;
  stroke-opacity: 0.2;
}

.hours {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--line-soft);

  button {
    padding: 4px 8px;
    border: 0;
    border-radius: 4px;
    background: var(--cream);
    font-size: 11px;
    color: var(--ink-80);
    cursor: pointer;
    transition: background-color 0.15s;

    &:hover {
      background: var(--line-soft);
    }

    &.is-active {
      background: var(--teal);
      color: var(--pure);
    }
  }
}

.sim-values {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 12px;
}

.sim-value {
  padding: 12px;
  border-radius: 8px;
  background: var(--pure);
  border: 1px solid var(--line-soft);

  p:first-child {
    font-size: 11px;
    color: var(--ink-65);
  }

  .mono {
    font-size: 1rem;
    font-weight: 700;
  }
}

.verdict {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-top: 12px;
  padding: 14px;
  border-radius: 8px;
  background: var(--pure);
  border: 1px solid rgba(42, 157, 143, 0.5);

  > svg {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
    margin-top: 2px;
    color: var(--turquoise);
  }

  &--alert {
    background: rgba(220, 38, 38, 0.1);
    border-color: var(--crit);

    > svg {
      color: var(--crit);
    }
  }
}

.verdict-title {
  font-size: 0.75rem;
  font-weight: 700;
}

.verdict-text {
  margin-top: 2px;
  font-size: 0.75rem;
  line-height: 1.625;
  color: var(--ink-80);
}

// ---------- Prototype ----------
.proto {
  margin-top: 56px;
  padding-top: 48px;
  border-top: 1px solid var(--line);
  scroll-margin-top: 88px;
}

.proto-grid {
  display: grid;
  gap: 32px;
  align-items: stretch;

  @media (min-width: 1024px) {
    grid-template-columns: 7fr 5fr;
    gap: 40px;
  }
}

.proto-visual {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 20px;

  @media (min-width: 640px) {
    padding: 24px;
  }
}

.proto-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;

  h3 {
    font-family: var(--font-serif);
    font-size: 1.25rem;
    font-weight: 700;

    @media (min-width: 640px) {
      font-size: 1.5rem;
    }
  }
}

.proto-img {
  display: block;
  width: 100%;
  padding: 0;
  overflow: hidden;
  border-radius: 8px;
  border: 1px solid var(--line);
  background: var(--cream);
  cursor: zoom-in;

  img {
    display: block;
    width: 100%;
    height: auto;
    transition: transform 0.2s;
  }

  &:hover img {
    transform: scale(1.01);
  }
}

.proto-caption {
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--line-soft);
  font-size: 0.875rem;
  line-height: 1.625;
  color: var(--ink-80);
}

.proto-points {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 24px;

  @media (min-width: 640px) {
    padding: 32px;
  }

  .eyebrow {
    margin-bottom: 8px;
  }

  h3 {
    margin-bottom: 12px;
    font-family: var(--font-serif);
    font-size: 1.5rem;
    font-weight: 700;

    @media (min-width: 640px) {
      font-size: 1.875rem;
    }
  }
}

.proto-intro {
  margin-bottom: 24px;
  font-size: 1rem;
  line-height: 1.625;
  color: var(--ink-80);
}

.proto-list li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px 0;
  border-bottom: 1px solid var(--line-soft);

  &:first-child {
    padding-top: 0;
  }
  &:last-child {
    padding-bottom: 0;
    border-bottom: 0;
  }
}

.proto-dot {
  flex-shrink: 0;
  width: 8px;
  height: 8px;
  margin-top: 6px;
  border-radius: 50%;
}

.proto-item-title {
  font-size: 0.875rem;
  font-weight: 600;
}

.proto-item-detail {
  margin-top: 4px;
  font-size: 0.875rem;
  line-height: 1.625;
  color: var(--ink-75);
}

.proto-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid var(--line-soft);
  font-size: 0.875rem;
  font-weight: 600;
}

.link-inspect {
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  color: var(--teal);
  text-decoration: underline;
  text-underline-offset: 4px;
  cursor: pointer;
  transition: color 0.15s;

  &:hover {
    color: var(--turquoise);
  }
}

.link-workflow {
  color: var(--copper);
  text-decoration: none;
  transition: color 0.15s;

  &:hover {
    color: var(--teal);
  }
}

// ---------- Visionneuse ----------
.lightbox {
  display: flex;
  flex-direction: column;
  width: min(1152px, 94vw);
  max-width: none !important;
  max-height: 90vh;
  overflow: hidden;
  border-radius: 12px;
  border: 1px solid rgba(10, 61, 66, 0.25);
  background: var(--pure);
}

.lightbox-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 20px;
  background: var(--cream);
  border-bottom: 1px solid var(--line);
}

.lightbox-title {
  font-family: var(--font-serif);
  font-size: 1.125rem;
  font-weight: 700;
}

.lightbox-sub {
  font-size: 0.75rem;
  color: var(--ink-75);
}

.lightbox-body {
  overflow: auto;
  padding: 16px;
  background: var(--cream);

  @media (min-width: 640px) {
    padding: 24px;
  }

  img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: 8px;
    border: 1px solid var(--line);
    background: var(--pure);
  }

  p {
    margin-top: 12px;
    font-size: 0.875rem;
    line-height: 1.625;
    color: var(--ink-85);
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.18s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

<style lang="scss">
// Fond de la visionneuse (q-dialog est rendu hors du composant)
.proto-dialog .q-dialog__backdrop {
  background: rgba(10, 61, 66, 0.8);
  backdrop-filter: blur(2px);
}
</style>
