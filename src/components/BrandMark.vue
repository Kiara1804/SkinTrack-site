<template>
  <span class="brand-mark" :style="{ width: `${size}px`, height: `${size}px` }">
    <img :src="logo" :alt="alt" />
  </span>
</template>

<script setup lang="ts">
import logo from 'assets/logo.webp';

withDefaults(defineProps<{ size?: number; alt?: string }>(), { size: 44, alt: '' });
</script>

<style scoped lang="scss">
// Logo rond SkinTrack (monogramme ST)
.brand-mark {
  display: inline-block;
  flex-shrink: 0;
  overflow: hidden;
  border-radius: 50%;
  border: 1px solid rgba(10, 61, 66, 0.3);
  background: var(--cream);

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.32);
  }
}
</style>
