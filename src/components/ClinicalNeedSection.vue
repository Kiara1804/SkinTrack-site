<template>
  <section id="probleme" class="section section--white">
    <div class="container">
      <div v-reveal class="section-head">
        <p class="kicker">{{ n.kicker }}</p>
        <h2>{{ n.heading }}</h2>
        <p class="intro">{{ n.intro }}</p>
      </div>

      <!-- 3 cartes du constat -->
      <div class="constat">
        <article
          v-for="(card, i) in cards"
          :key="card.id"
          v-reveal="i * 0.08"
          class="constat-card panel panel--cream"
        >
          <div class="constat-top">
            <span class="mono index">{{ card.index }}</span>
            <span class="mono badge">{{ card.metricBadge }}</span>
          </div>
          <h3>{{ card.title }}</h3>
          <p class="sub">{{ card.subtitle }}</p>
          <p class="desc">{{ card.description }}</p>
        </article>
      </div>

      <!-- Encart sombre : ce qui change -->
      <div v-reveal class="compare">
        <div class="compare-head">
          <div>
            <p class="eyebrow eyebrow--turquoise">{{ n.comparativeKicker }}</p>
            <h3>{{ n.comparativeTitle }}</h3>
          </div>
          <p class="compare-sub">{{ n.comparativeSubtitle }}</p>
        </div>
        <div class="compare-grid">
          <div v-for="item in breakthroughs" :key="item.number" class="compare-item">
            <span class="mono index">({{ item.number }})</span>
            <h4>{{ item.title }}</h4>
            <p>{{ item.description }}</p>
          </div>
        </div>
      </div>

      <!-- Lactate, troponine, complémentarité -->
      <div class="markers">
        <article v-reveal class="marker panel panel--cream">
          <div>
            <div class="marker-top">
              <span class="eyebrow eyebrow--turquoise">{{ n.lactateBadge }}</span>
              <span class="icon-tile icon-tile--turquoise"><Activity aria-hidden="true" /></span>
            </div>
            <h3>{{ n.lactateTitle }}</h3>
            <p class="marker-body">
              {{ n.lactateBody1 }}<strong>{{ n.lactateBold1 }}</strong
              >{{ n.lactateBody2 }}<strong>{{ n.lactateBold2 }}</strong
              >{{ n.lactateBody3 }}
            </p>
          </div>
          <div class="marker-foot mono">
            <span>{{ n.lactateUnit }}</span>
            <span>{{ n.lactateLag }}</span>
          </div>
        </article>

        <article v-reveal="0.08" class="marker panel panel--cream">
          <div>
            <div class="marker-top">
              <span class="eyebrow eyebrow--copper">{{ n.troponinBadge }}</span>
              <span class="icon-tile icon-tile--copper"><HeartPulse aria-hidden="true" /></span>
            </div>
            <h3>{{ n.troponinTitle }}</h3>
            <p class="marker-body">
              {{ n.troponinBody1 }}<strong>{{ n.troponinBold }}</strong
              >{{ n.troponinBody2 }}
            </p>
          </div>
          <div class="marker-foot mono">
            <span>{{ n.troponinUnit }}</span>
            <span>{{ n.troponinLag }}</span>
          </div>
        </article>

        <article v-reveal="0.16" class="marker marker--sand">
          <div class="marker-top">
            <span class="eyebrow eyebrow--muted">{{ n.labBadge }}</span>
            <span class="icon-tile"><FlaskConical aria-hidden="true" /></span>
          </div>
          <h3 class="lab-title">{{ n.labTitle }}</h3>
          <p class="lab-intro">{{ n.labIntro }}</p>
          <ul class="labs">
            <li v-for="panel in labPanels" :key="panel.name">
              <span class="lab-name">{{ panel.name }}</span>
              <span class="lab-role">{{ panel.role }}</span>
            </li>
          </ul>
        </article>
      </div>

      <!-- Fenêtre J0 → J7 -->
      <div v-reveal class="window panel panel--cream">
        <div class="window-head">
          <div class="window-title">
            <Clock class="window-icon" aria-hidden="true" />
            <div>
              <h3>{{ n.windowTitle }}</h3>
              <p>{{ n.windowSub }}</p>
            </div>
          </div>
          <div class="segmented" role="tablist" :aria-label="n.windowTabsAria">
            <button
              v-for="id in WINDOW_IDS"
              :key="id"
              type="button"
              role="tab"
              :aria-selected="activeWindow === id"
              :class="{ 'is-active': activeWindow === id }"
              @click="activeWindow = id"
            >
              {{ n.windows[id].tabLabel }}
            </button>
          </div>
        </div>

        <transition name="fade" mode="out-in">
          <div :key="activeWindow" class="window-body">
            <div class="window-period">
              <p class="eyebrow eyebrow--copper">{{ current.label }}</p>
              <p class="mono period">{{ current.period }}</p>
              <p class="focus">{{ current.focus }}</p>
            </div>
            <div class="window-box">
              <p class="eyebrow eyebrow--turquoise">{{ n.clinicalGainLabel }}</p>
              <p>{{ current.clinicalGain }}</p>
            </div>
            <div class="window-box">
              <p class="box-label">{{ n.contextLabel }}</p>
              <p>{{ current.detail }}</p>
            </div>
          </div>
        </transition>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { Activity, Clock, FlaskConical, HeartPulse } from 'lucide-vue-next';
import { useI18n } from 'src/i18n';
import {
  COMPARATIVE_BREAKTHROUGHS_BY_LANG,
  CONSTAT_CARDS_BY_LANG,
  STANDARD_LAB_PANELS_BY_LANG,
} from 'src/data/skintrack';

type WindowId = 'j0_h72' | 'j3_j7';
const WINDOW_IDS: WindowId[] = ['j0_h72', 'j3_j7'];

const { t, locale } = useI18n();
const n = computed(() => t.value.need);
const cards = computed(() => CONSTAT_CARDS_BY_LANG[locale.value]);
const breakthroughs = computed(() => COMPARATIVE_BREAKTHROUGHS_BY_LANG[locale.value]);
const labPanels = computed(() => STANDARD_LAB_PANELS_BY_LANG[locale.value]);

const activeWindow = ref<WindowId>('j0_h72');
const current = computed(() => n.value.windows[activeWindow.value]);
</script>

<style scoped lang="scss">
.index {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--copper);
}

// ---------- Constat ----------
.constat {
  display: grid;
  gap: 24px;
  margin-bottom: 32px;

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
}

.constat-card {
  padding: 24px;

  h3 {
    margin-bottom: 6px;
    font-family: var(--font-serif);
    font-size: 1.5rem;
    font-weight: 700;
    line-height: 1.25;
  }

  .sub {
    margin-bottom: 12px;
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--turquoise);
  }

  .desc {
    font-size: 0.875rem;
    line-height: 1.625;
    color: var(--ink-80);
  }
}

.constat-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 16px;
}

.badge {
  padding: 4px 10px;
  border-radius: 6px;
  background: var(--sand);
  border: 1px solid var(--line-soft);
  font-size: 11px;
  font-weight: 600;
  color: var(--ink-75);
}

// ---------- Encart comparatif ----------
.compare {
  margin-bottom: 56px;
  padding: 24px;
  border-radius: 12px;
  background: var(--teal);
  color: var(--cream);

  @media (min-width: 640px) {
    padding: 32px;
  }
  @media (min-width: 1024px) {
    padding: 40px;
  }

  .eyebrow {
    margin-bottom: 8px;
  }

  h3 {
    font-family: var(--font-serif);
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--cream);

    @media (min-width: 640px) {
      font-size: 1.875rem;
    }
  }
}

.compare-head {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid rgba(250, 247, 242, 0.15);

  @media (min-width: 1024px) {
    flex-direction: row;
    align-items: flex-end;
  }
}

.compare-sub {
  font-size: 0.875rem;
  color: rgba(250, 247, 242, 0.75);
}

.compare-grid {
  display: grid;
  gap: 20px;

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
}

.compare-item {
  padding: 20px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(250, 247, 242, 0.15);

  .index {
    display: block;
    margin-bottom: 10px;
  }

  h4 {
    margin-bottom: 8px;
    font-family: var(--font-serif);
    font-size: 1.25rem;
    font-weight: 700;
    line-height: 1.375;
    color: var(--cream);
  }

  p {
    font-size: 0.875rem;
    line-height: 1.625;
    color: rgba(250, 247, 242, 0.8);
  }
}

// ---------- Biomarqueurs ----------
.markers {
  display: grid;
  gap: 24px;
  align-items: stretch;
  margin-bottom: 48px;

  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 32px;
  }
}

.marker {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 24px;

  @media (min-width: 640px) {
    padding: 28px;
  }

  h3 {
    margin-bottom: 12px;
    font-family: var(--font-serif);
    font-size: 1.5rem;
    font-weight: 700;
  }

  &--sand {
    justify-content: flex-start;
    border-radius: 12px;
    background: rgba(242, 236, 227, 0.65);
    border: 1px solid var(--line-strong);
  }
}

.marker-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 20px;
}

.icon-tile--turquoise {
  color: var(--turquoise);
  border-color: rgba(42, 157, 143, 0.4);
}

.icon-tile--copper {
  color: var(--copper);
  border-color: rgba(200, 130, 89, 0.4);
}

.marker-body {
  margin-bottom: 20px;
  font-size: 1rem;
  line-height: 1.625;
  color: var(--ink-80);

  strong {
    font-weight: 600;
    color: var(--teal);
  }
}

.marker-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 16px;
  border-top: 1px solid var(--line-soft);
  font-size: 0.75rem;
  color: var(--ink-75);
}

.marker h3.lab-title {
  font-size: 1.25rem;
}

.lab-intro {
  margin-bottom: 16px;
  font-size: 0.875rem;
  line-height: 1.625;
  color: var(--ink-80);
}

.labs {
  display: grid;
  gap: 10px;

  li {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    padding-bottom: 8px;
    border-bottom: 1px solid var(--line-soft);
    font-size: 0.875rem;

    &:last-child {
      padding-bottom: 0;
      border-bottom: 0;
    }
  }
}

.lab-name {
  flex-shrink: 0;
  font-weight: 600;
}

.lab-role {
  text-align: right;
  color: var(--ink-70);
}

// ---------- Fenêtre J0 → J7 ----------
.window {
  padding: 24px;

  @media (min-width: 640px) {
    padding: 32px;
  }
}

.window-head {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--line-soft);

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: center;
  }

  .segmented {
    align-self: flex-start;

    @media (min-width: 768px) {
      align-self: auto;
    }
  }
}

.window-title {
  display: flex;
  align-items: center;
  gap: 12px;

  h3 {
    font-family: var(--font-serif);
    font-size: 1.25rem;
    font-weight: 700;
  }

  p {
    font-size: 0.875rem;
    color: var(--ink-75);
  }
}

.window-icon {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: var(--turquoise);
}

.window-body {
  display: grid;
  gap: 24px;
  align-items: start;
  padding-top: 24px;

  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
}

.window-period {
  display: grid;
  gap: 8px;

  .period {
    font-size: 0.875rem;
    font-weight: 600;
  }

  .focus {
    font-size: 0.875rem;
    line-height: 1.625;
    color: var(--ink-85);
  }
}

.window-box {
  padding: 16px;
  border-radius: 8px;
  background: var(--pure);
  border: 1px solid var(--line-soft);

  .eyebrow,
  .box-label {
    margin-bottom: 6px;
  }

  .box-label {
    font-size: 0.75rem;
    font-weight: 600;
  }

  p:last-child {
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
