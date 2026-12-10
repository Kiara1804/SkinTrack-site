import { computed, ref, watch } from 'vue';
import fr from './fr';
import en from './en';
import de from './de';

export type Locale = 'fr' | 'en' | 'de';

export const LOCALES: Locale[] = ['fr', 'en', 'de'];

const messages = { fr, en, de } as const;
const STORAGE_KEY = 'skintrack-lang';

function isLocale(v: unknown): v is Locale {
  return v === 'fr' || v === 'en' || v === 'de';
}

/** 1re visite : langue du navigateur (français par défaut), ensuite le choix mémorisé. */
function initialLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLocale(saved)) return saved;
  } catch {
    // stockage indisponible (navigation privée stricte) : on ignore
  }
  const nav = (navigator.languages?.[0] ?? navigator.language ?? 'fr').slice(0, 2).toLowerCase();
  return isLocale(nav) ? nav : 'fr';
}

const locale = ref<Locale>(initialLocale());
const t = computed(() => messages[locale.value]);

watch(
  locale,
  (l) => {
    document.documentElement.lang = l;
    document.title = messages[l].meta.title;
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      // idem
    }
  },
  { immediate: true },
);

/** Remplace les {clés} d'un texte : fill('Merci {name}', { name: 'Claire' }) */
export function fill(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? `{${k}}`));
}

export function useI18n() {
  return { locale, t, messages };
}
