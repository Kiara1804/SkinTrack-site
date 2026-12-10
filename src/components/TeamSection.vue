<template>
  <section id="equipe" class="section section--cream">
    <div class="container">
      <div v-reveal class="section-head">
        <p class="kicker">{{ t.team.kicker }}</p>
        <h2>{{ t.team.heading }}</h2>
        <p class="intro">{{ t.team.intro }}</p>
      </div>

      <!-- 8 expertises -->
      <div class="grid">
        <article
          v-for="(item, i) in expertises"
          :key="item.id"
          v-reveal="(i % 4) * 0.05"
          class="expertise panel"
        >
          <div class="top">
            <span class="mono num">{{ item.number }}</span>
            <span class="icon-tile">
              <component :is="ICONS[item.id] ?? BrainCircuit" aria-hidden="true" />
            </span>
          </div>
          <h3>{{ item.title }}</h3>
          <p class="focus">{{ item.focus }}</p>
          <p class="desc">{{ item.description }}</p>
        </article>
      </div>

      <!-- Valeurs -->
      <div v-reveal class="values">
        <div class="values-label">
          <p class="eyebrow eyebrow--copper">SkinTrack</p>
          <p class="values-title">{{ t.team.valuesLabel }}</p>
        </div>
        <div class="values-grid">
          <div v-for="val in t.team.values" :key="val.title" class="value">
            <p class="value-title">{{ val.title }}</p>
            <p class="value-detail">{{ val.detail }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { Component } from 'vue';
import {
  BrainCircuit,
  HandHeart,
  Handshake,
  Hospital,
  Microscope,
  Network,
  ShieldCheck,
  TrendingUp,
} from 'lucide-vue-next';
import { useI18n } from 'src/i18n';
import { TEAM_EXPERTISES_BY_LANG } from 'src/data/skintrack';

const ICONS: Record<string, Component> = {
  ai: BrainCircuit,
  interop: Network,
  biomed: Microscope,
  'clinical-val': Hospital,
  ergonomics: HandHeart,
  qara: ShieldCheck,
  strategy: TrendingUp,
  partnerships: Handshake,
};

const { t, locale } = useI18n();
const expertises = computed(() => TEAM_EXPERTISES_BY_LANG[locale.value]);
</script>

<style scoped lang="scss">
.grid {
  display: grid;
  gap: 20px;
  margin-bottom: 40px;

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
}

.expertise {
  padding: 20px;
  transition: border-color 0.15s;

  &:hover {
    border-color: rgba(42, 157, 143, 0.6);
  }

  h3 {
    margin-bottom: 4px;
    font-family: var(--font-serif);
    font-size: 1.25rem;
    font-weight: 700;
    line-height: 1.375;
  }
}

.top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 16px;

  .icon-tile {
    background: var(--cream);
    border-color: var(--line);

    svg {
      width: 16px;
      height: 16px;
    }
  }
}

.num {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--copper);
}

.focus {
  margin-bottom: 10px;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--turquoise);
}

.desc {
  font-size: 0.875rem;
  line-height: 1.625;
  color: var(--ink-80);
}

.values {
  display: grid;
  gap: 24px;
  align-items: center;
  padding: 20px;
  border-radius: 12px;
  background: var(--sand);
  border: 1px solid var(--line);

  @media (min-width: 640px) {
    padding: 24px;
  }
  @media (min-width: 768px) {
    grid-template-columns: 3fr 9fr;
  }
}

.values-label .eyebrow {
  margin-bottom: 4px;
}

.values-title {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  font-weight: 700;
}

.values-grid {
  display: grid;
  gap: 16px;

  @media (min-width: 640px) {
    grid-template-columns: repeat(3, 1fr);
  }
}

.value {
  padding: 14px;
  border-radius: 8px;
  background: var(--pure);
  border: 1px solid var(--line-soft);
}

.value-title {
  font-size: 0.875rem;
  font-weight: 600;
}

.value-detail {
  margin-top: 4px;
  font-size: 0.75rem;
  line-height: 1.625;
  color: var(--ink-75);
}
</style>
