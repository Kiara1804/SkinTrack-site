<template>
  <div class="lang-switch" role="group" :aria-label="t.nav.langToggleAria">
    <template v-for="(l, i) in LOCALES" :key="l">
      <span v-if="i > 0" class="sep" aria-hidden="true">|</span>
      <button
        type="button"
        :class="{ 'is-active': locale === l }"
        :aria-pressed="locale === l"
        :lang="l"
        @click="locale = l"
      >
        {{ l.toUpperCase() }}
      </button>
    </template>
  </div>
</template>

<script setup lang="ts">
import { LOCALES, useI18n } from 'src/i18n';

const { locale, t } = useI18n();
</script>

<style scoped lang="scss">
.lang-switch {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  padding: 2px;
  border-radius: 8px;
  border: 1px solid var(--line-strong);
  background: var(--sand);
  font-size: 0.75rem;
  font-weight: 600;

  .sep {
    padding: 0 2px;
    color: rgba(10, 61, 66, 0.3);
    user-select: none;
  }

  button {
    padding: 6px 8px;
    border: 0;
    border-radius: 6px;
    background: transparent;
    font: inherit;
    color: var(--ink-80);
    cursor: pointer;
    transition:
      background-color 0.15s,
      color 0.15s;

    &:hover {
      color: var(--teal);
    }

    &.is-active {
      background: var(--teal);
      color: var(--pure);
    }
  }
}
</style>
