<template>
  <section id="pour-qui" class="section section--cream">
    <div class="container">
      <div v-reveal class="section-head">
        <p class="kicker">{{ t.audience.kicker }}</p>
        <h2>{{ t.audience.heading }}</h2>
        <p class="intro">{{ t.audience.intro }}</p>
      </div>

      <div class="feature-grid">
        <article
          v-for="(item, i) in beneficiaries"
          :key="item.id"
          v-reveal="i * 0.08"
          class="feature panel"
          :style="{ '--accent': ACCENTS[i] ?? '#0A3D42' }"
        >
          <div>
            <div class="feature-top">
              <span class="feature-tag accent">{{ item.tag }}</span>
              <span class="icon-tile sand">
                <component :is="ICONS[i] ?? Stethoscope" aria-hidden="true" />
              </span>
            </div>
            <h3>{{ item.title }}</h3>
            <p class="summary">{{ item.summary }}</p>
          </div>

          <ul class="bullets">
            <li v-for="benefit in item.benefits" :key="benefit">
              <span class="dot accent" aria-hidden="true" />
              <span>{{ benefit }}</span>
            </li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { Component } from 'vue';
import { HeartHandshake, Stethoscope, UserCheck } from 'lucide-vue-next';
import { useI18n } from 'src/i18n';
import { BENEFICIARIES_BY_LANG } from 'src/data/skintrack';

// Patients (cuivre), infirmiers (turquoise), médecins (teal)
const ICONS: Component[] = [HeartHandshake, UserCheck, Stethoscope];
const ACCENTS = ['#C88259', '#2A9D8F', '#0A3D42'];

const { t, locale } = useI18n();
const beneficiaries = computed(() => BENEFICIARIES_BY_LANG[locale.value]);
</script>

<style scoped lang="scss">
.accent {
  color: var(--accent);
}

.sand {
  background: var(--sand);
}

h3 {
  margin-bottom: 10px;
  line-height: 1.25;
}

.summary {
  margin-bottom: 20px;
  font-size: 0.875rem;
  line-height: 1.625;
  color: var(--ink-80);
}
</style>
