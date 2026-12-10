<template>
  <q-layout view="hHh lpR fff">
    <q-header class="site-header">
      <div class="container header-inner">
        <!-- Logo + nom -->
        <a href="#accueil" class="brand" @click.prevent="go('accueil')">
          <BrandMark :size="44" :alt="t.nav.logoAlt" />
          <span class="brand-text">
            <span class="brand-line">
              <span class="brand-name">SkinTrack</span>
              <span class="brand-badge gt-xs">ST</span>
              <svg class="brand-ecg" aria-hidden="true" viewBox="0 0 36 14" fill="none">
                <path
                  d="M1 8H8L11 3L14 12L17.5 1.5L21 10.5L23.5 7H35"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </span>
            <span class="brand-sub">{{ t.nav.subtitle }}</span>
          </span>
        </a>

        <!-- Liens -->
        <nav class="nav" :aria-label="t.nav.navAria">
          <a
            v-for="link in t.nav.links"
            :key="link.href"
            :href="link.href"
            @click.prevent="go(link.href)"
          >
            {{ link.label }}
          </a>
        </nav>

        <!-- Langue + démo + menu mobile -->
        <div class="actions">
          <LangSwitch />
          <a href="#contact" class="btn btn--dark btn--sm cta" @click.prevent="go('contact')">
            {{ t.nav.cta }}
          </a>
          <button
            type="button"
            class="menu-btn"
            :aria-expanded="menuOpen"
            aria-controls="mobile-menu"
            :aria-label="menuOpen ? t.nav.closeMenu : t.nav.openMenu"
            @click="menuOpen = !menuOpen"
          >
            <X v-if="menuOpen" aria-hidden="true" />
            <Menu v-else aria-hidden="true" />
          </button>
        </div>
      </div>

      <q-slide-transition>
        <div v-show="menuOpen" id="mobile-menu" class="mobile-menu">
          <nav :aria-label="t.nav.mobileNavAria">
            <a
              v-for="link in t.nav.links"
              :key="link.href"
              :href="link.href"
              @click.prevent="goMobile(link.href)"
            >
              {{ link.label }}
            </a>
          </nav>
          <a href="#contact" class="btn btn--dark mobile-cta" @click.prevent="goMobile('contact')">
            {{ t.nav.cta }}
          </a>
        </div>
      </q-slide-transition>
    </q-header>

    <q-page-container>
      <router-view />
    </q-page-container>

    <footer class="site-footer">
      <div class="container">
        <div class="footer-top">
          <div class="footer-brand">
            <BrandMark :size="44" alt="SkinTrack" class="footer-mark" />
            <div>
              <div class="brand-line">
                <span class="footer-name">SkinTrack</span>
                <span class="footer-badge">ST</span>
              </div>
              <p class="footer-sub">{{ t.footer.subtitle }}</p>
            </div>
          </div>

          <nav class="footer-nav" :aria-label="t.footer.navAria">
            <a
              v-for="link in t.footer.links"
              :key="link.href"
              :href="link.href"
              @click.prevent="go(link.href)"
            >
              {{ link.label }}
            </a>
          </nav>
        </div>

        <div class="footer-bottom">
          <p>© {{ year }} {{ t.footer.legal }}</p>
          <p class="footer-badge-text">{{ t.footer.badge }}</p>
        </div>
      </div>
    </footer>
  </q-layout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Menu, X } from 'lucide-vue-next';
import { useI18n } from 'src/i18n';
import { useScrollTo } from 'src/composables/useScrollTo';
import BrandMark from 'components/BrandMark.vue';
import LangSwitch from 'components/LangSwitch.vue';

defineOptions({ name: 'MainLayout' });

const { t } = useI18n();
const go = useScrollTo();
const menuOpen = ref(false);
const year = new Date().getFullYear();

function goMobile(target: string) {
  menuOpen.value = false;
  go(target);
}
</script>

<style scoped lang="scss">
// ---------- En-tête ----------
.site-header {
  background: rgba(250, 247, 242, 0.95);
  backdrop-filter: blur(4px);
  border-bottom: 1px solid var(--line);
  color: var(--teal);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  height: 72px;

  @media (min-width: 1280px) {
    gap: 20px;
  }
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
  text-decoration: none;
  border-radius: 6px;
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1;
}

.brand-line {
  display: flex;
  align-items: center;
  gap: 6px;
}

.brand-name {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  white-space: nowrap;

  @media (min-width: 640px) {
    font-size: 1.5rem;
  }
}

.brand-badge {
  padding: 2px 6px;
  border-radius: 4px;
  background: var(--sand);
  border: 1px solid var(--line);
  font-family: var(--font-serif);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.brand-ecg {
  display: none;
  width: 24px;
  height: 12px;
  color: var(--copper);

  @media (min-width: 1536px) {
    display: block;
  }
}

.brand-sub {
  display: none;
  margin-top: 2px;
  font-size: 10.5px;
  font-weight: 500;
  white-space: nowrap;
  color: var(--ink-75);

  @media (min-width: 1280px) {
    display: block;
  }
}

.nav {
  display: none;
  align-items: center;
  gap: 14px;

  @media (min-width: 1024px) {
    display: flex;
  }
  @media (min-width: 1280px) {
    gap: 20px;
  }

  a {
    padding: 4px 0;
    border-bottom: 2px solid transparent;
    font-size: 13px;
    font-weight: 500;
    white-space: nowrap;
    text-decoration: none;
    color: var(--ink-85);
    transition:
      color 0.15s,
      border-color 0.15s;

    @media (min-width: 1280px) {
      font-size: 14px;
    }

    &:hover {
      color: var(--turquoise);
      border-color: var(--turquoise);
    }
  }
}

.actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;

  @media (min-width: 640px) {
    gap: 10px;
  }
}

.cta {
  display: none;

  @media (min-width: 640px) {
    display: inline-flex;
  }
  @media (min-width: 1280px) {
    font-size: 0.875rem;
  }
}

.menu-btn {
  display: inline-grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 8px;
  border: 1px solid rgba(10, 61, 66, 0.25);
  background: var(--pure);
  color: var(--teal);
  cursor: pointer;
  transition: border-color 0.15s;

  &:hover {
    border-color: var(--turquoise);
  }

  svg {
    width: 20px;
    height: 20px;
  }

  @media (min-width: 1024px) {
    display: none;
  }
}

.mobile-menu {
  padding: 16px;
  background: var(--pure);
  border-top: 1px solid var(--line-soft);

  nav {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  nav a {
    padding: 10px 12px;
    border-radius: 6px;
    font-size: 0.875rem;
    font-weight: 500;
    text-decoration: none;
    transition:
      background-color 0.15s,
      color 0.15s;

    &:hover {
      background: var(--cream);
      color: var(--turquoise);
    }
  }

  @media (min-width: 1024px) {
    display: none;
  }
}

.mobile-cta {
  width: 100%;
  margin-top: 8px;
  padding: 10px 16px;
}

// ---------- Pied de page ----------
.site-footer {
  padding: 48px 0;
  background: var(--teal);
  color: var(--cream);
}

.footer-top {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  gap: 32px;
  padding-bottom: 32px;
  border-bottom: 1px solid rgba(250, 247, 242, 0.15);

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: center;
  }
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 14px;
}

.footer-mark {
  border-color: rgba(250, 247, 242, 0.4);
}

.footer-name {
  font-family: var(--font-serif);
  font-size: 1.5rem;
  font-weight: 700;
}

.footer-badge {
  padding: 2px 6px;
  border-radius: 4px;
  background: rgba(250, 247, 242, 0.1);
  border: 1px solid rgba(250, 247, 242, 0.2);
  font-family: var(--font-serif);
  font-size: 11px;
  font-weight: 700;
}

.footer-sub {
  margin-top: 2px;
  font-size: 0.75rem;
  color: rgba(250, 247, 242, 0.8);
}

.footer-nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;
  font-size: 0.875rem;
  color: rgba(250, 247, 242, 0.85);

  @media (min-width: 640px) {
    gap: 24px;
  }

  a {
    text-decoration: none;
    transition: color 0.15s;

    &:hover {
      color: var(--turquoise);
    }
  }
}

.footer-bottom {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding-top: 24px;
  font-size: 0.75rem;
  color: rgba(250, 247, 242, 0.7);

  @media (min-width: 640px) {
    flex-direction: row;
    align-items: center;
  }
}

.footer-badge-text {
  color: rgba(250, 247, 242, 0.75);
}
</style>
