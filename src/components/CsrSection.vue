<template>
  <section id="rse" class="section section--white">
    <div class="container">
      <div v-reveal class="section-head">
        <p class="kicker">{{ t.csr.kicker }}</p>
        <h2>{{ t.csr.heading }}</h2>
        <p class="intro">{{ t.csr.intro }}</p>
      </div>

      <div class="feature-grid axes">
        <article
          v-for="(axis, i) in axes"
          :key="axis.id"
          v-reveal="i * 0.08"
          class="feature panel panel--cream"
          :style="{ '--accent': VISUALS[axis.id].color }"
        >
          <div>
            <div class="feature-top">
              <span class="feature-tag mono accent">{{ axis.axisLabel }}</span>
              <span class="icon-tile">
                <component :is="VISUALS[axis.id].icon" aria-hidden="true" />
              </span>
            </div>
            <h3>{{ axis.title }}</h3>
            <ul class="bullets">
              <li v-for="point in axis.points" :key="point">
                <span class="dot accent" aria-hidden="true" />
                <span>{{ point }}</span>
              </li>
            </ul>
          </div>
        </article>
      </div>

      <div v-reveal class="conclusion">
        <span class="mono">{{ t.csr.conclusionLabel }}</span>
        <p>{{ t.csr.conclusion }}</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { Component } from 'vue';
import { HeartHandshake, Leaf, ShieldCheck } from 'lucide-vue-next';
import { useI18n } from 'src/i18n';
import { CSR_AXES_BY_LANG, type CsrAxis } from 'src/data/skintrack';

const VISUALS: Record<CsrAxis['id'], { icon: Component; color: string }> = {
  social: { icon: HeartHandshake, color: '#C88259' },
  environmental: { icon: Leaf, color: '#2A9D8F' },
  ethics: { icon: ShieldCheck, color: '#0A3D42' },
};

const { t, locale } = useI18n();
const axes = computed(() => CSR_AXES_BY_LANG[locale.value]);
</script>

<style scoped lang="scss">
.accent {
  color: var(--accent);
}

.feature-tag {
  font-weight: 700;
}

h3 {
  margin-bottom: 20px;
}

.bullets {
  gap: 12px;
}

.axes {
  margin-bottom: 40px;
}

.conclusion {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px 24px;
  border-radius: 12px;
  background: var(--sand);
  border: 1px solid var(--line);

  @media (min-width: 640px) {
    flex-direction: row;
    align-items: center;
    gap: 20px;
  }

  .mono {
    flex-shrink: 0;
    font-size: 0.75rem;
    font-weight: 700;
    white-space: nowrap;
    color: var(--copper);
  }

  p {
    font-size: 0.875rem;
    line-height: 1.625;
    color: var(--ink-85);
  }
}
</style>
