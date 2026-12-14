import { ref } from 'vue';

export type ViewMode = 'mobile' | 'desktop';
export type MobDensity = 'lite' | 'full';

const STORAGE_KEY = 'codearts2api_view_mode';
const DENSITY_KEY = 'codearts2api_mob_density';

function detectPhoneDevice(rawW: number): boolean {
  if (typeof window === 'undefined') return false;
  const sw = Math.min(window.screen?.width || 9999, window.screen?.height || 9999);
  const coarse = Boolean(
    window.matchMedia &&
      (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(any-pointer: coarse)').matches)
  );
  const fine = Boolean(window.matchMedia && window.matchMedia('(pointer: fine)').matches);
  const ua = /Android|iPhone|iPod|Mobile|HarmonyOS|MicroMessenger/i.test(navigator.userAgent || '');
  return ua || (coarse && !fine && (sw <= 600 || rawW <= 1080));
}

export const viewMode = ref<ViewMode>('desktop');
export const mobDensity = ref<MobDensity>('lite');

export function syncMobDensity(): MobDensity {
  if (typeof document === 'undefined') return 'lite';
  let saved = '';
  try {
    saved = localStorage.getItem(DENSITY_KEY) || '';
  } catch {
    /* optional storage */
  }
  const next: MobDensity = saved === 'full' ? 'full' : 'lite';
  document.documentElement.dataset.mobDensity = next;
  mobDensity.value = next;
  return next;
}

export function toggleMobDensity(): MobDensity {
  const next: MobDensity = mobDensity.value === 'lite' ? 'full' : 'lite';
  try {
    localStorage.setItem(DENSITY_KEY, next);
  } catch {
    /* optional storage */
  }
  return syncMobDensity();
}

export function syncViewMode(): ViewMode {
  if (typeof document === 'undefined' || typeof window === 'undefined') return 'desktop';
  const el = document.documentElement;
  if (el.style.zoom) el.style.zoom = '';
  const rawW = window.innerWidth || el.clientWidth || 1024;
  const isPhone = detectPhoneDevice(rawW);
  let saved = '';
  try {
    saved = localStorage.getItem(STORAGE_KEY) || '';
  } catch {
    /* optional storage */
  }
  const next: ViewMode =
    saved === 'mobile' ? 'mobile' : saved === 'desktop' ? 'desktop' : rawW <= 768 || isPhone ? 'mobile' : 'desktop';
  el.dataset.view = next;
  if (next === 'mobile' && rawW > 768 && isPhone) {
    const sw = Math.min(window.screen?.width || 9999, window.screen?.height || 9999);
    const targetW = sw >= 320 && sw <= 480 ? sw : 390;
    const z = Math.min(2.65, Math.max(1.35, Math.round((rawW / targetW) * 1000) / 1000));
    el.style.zoom = String(z);
    el.dataset.desktopSite = '1';
    const rawH = window.innerHeight || el.clientHeight || 0;
    if (rawH > 0) el.style.setProperty('--agy-vh', `${Math.round(rawH / z)}px`);
  } else {
    el.style.zoom = '';
    el.style.removeProperty('--agy-vh');
    delete el.dataset.desktopSite;
  }
  viewMode.value = next;
  syncMobDensity();
  return next;
}

export function toggleViewMode(): ViewMode {
  const next: ViewMode = viewMode.value === 'mobile' ? 'desktop' : 'mobile';
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* optional storage */
  }
  return syncViewMode();
}
