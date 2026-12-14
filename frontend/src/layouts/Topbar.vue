<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { t as tr } from '../i18n';

import ThemeToggle from './ThemeToggle.vue';
import LocaleSwitcher from './LocaleSwitcher.vue';
import AdminHeading from './AdminHeading.vue';
import AccountMenu from './AccountMenu.vue';
import { logoutAdmin } from '../app/session';
import { principal } from '../app/authentication';
import { mobDensity, toggleMobDensity, toggleViewMode, viewMode } from '../shared/view-mode';
defineProps<{role: 'admin' | 'user'; open: boolean}>();
defineEmits<{menu: []}>();

const mobMenuOpen = ref(false);
const mobMenuWrap = ref<HTMLElement | null>(null);
function closeMobMenu() { mobMenuOpen.value = false; }
function onDocClick(ev: MouseEvent) {
  if (mobMenuOpen.value && mobMenuWrap.value && !mobMenuWrap.value.contains(ev.target as Node)) {
    mobMenuOpen.value = false;
  }
}
function onDocKey(ev: KeyboardEvent) {
  if (ev.key === 'Escape' && mobMenuOpen.value) mobMenuOpen.value = false;
}
function triggerTheme() {
  closeMobMenu();
  document.getElementById('themeToggle')?.click();
}
function triggerViewMode() {
  closeMobMenu();
  toggleViewMode();
}
function triggerLogout() {
  closeMobMenu();
  logoutAdmin();
}
onMounted(() => {
  document.addEventListener('click', onDocClick);
  document.addEventListener('keydown', onDocKey);
});
onUnmounted(() => {
  document.removeEventListener('click', onDocClick);
  document.removeEventListener('keydown', onDocKey);
});
</script>
<template>
  <header class="topbar">
    <button id="consoleMenuToggle" class="btn ghost console-menu-toggle" :aria-label="tr('打开导航')" :aria-expanded="open" aria-controls="consoleSidebar" @click="$emit('menu')"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button>
    <div class="agy-top-brand" aria-hidden="true">
      <span class="agy-brand-dot"></span>
      <span class="agy-brand-name">CodeArts2API</span>
    </div>
    <AdminHeading v-if="role === 'admin'" />
    <div v-else class="page-head"><slot name="heading" /></div>
    <div class="topbar-actions">
      <button id="mobDensityToggle" type="button" class="btn ghost agy-mob-density-btn" :class="{lite: mobDensity === 'lite'}" :aria-pressed="mobDensity === 'lite'" :title="mobDensity === 'lite' ? tr('当前精简版，点击切换完整版') : tr('当前完整版，点击切换精简版')" @click="toggleMobDensity">
        <svg class="ri-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path v-if="mobDensity === 'lite'" d="M21 3C21.5523 3 22 3.44772 22 4V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V4C2 3.44772 2.44772 3 3 3H21ZM20 10H4V19H20V10ZM20 5H4V8H20V5Z"/>
          <path v-else d="M22 20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V4C2 3.44772 2.44772 3 3 3H21C21.5523 3 22 3.44772 22 4V20ZM11 15H4V19H11V15ZM20 11H13V19H20V11ZM11 5H4V13H11V5ZM20 5H13V9H20V5Z"/>
        </svg>
        <span>{{mobDensity === 'lite' ? tr('精简') : tr('完整')}}</span>
      </button>
      <div ref="mobMenuWrap" class="agy-mob-topmenu-wrap">
        <button id="mobTopMenuBtn" type="button" class="btn ghost agy-mob-topmenu-btn" :aria-label="tr('展开快捷操作')" :aria-expanded="mobMenuOpen" @click.stop="mobMenuOpen = !mobMenuOpen">
          <svg class="ri-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3C10.9 3 10 3.9 10 5C10 6.1 10.9 7 12 7C13.1 7 14 6.1 14 5C14 3.9 13.1 3 12 3ZM12 17C10.9 17 10 17.9 10 19C10 20.1 10.9 21 12 21C13.1 21 14 20.1 14 19C14 17.9 13.1 17 12 17ZM12 10C10.9 10 10 10.9 10 12C10 13.1 10.9 14 12 14C13.1 14 14 13.1 14 12C14 10.9 13.1 10 12 10Z"/></svg>
        </button>
        <div v-show="mobMenuOpen" class="agy-mob-topmenu" role="menu">
          <button type="button" role="menuitem" @click="triggerViewMode"><svg class="ri-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 16H20V5H4V16ZM13 18V20H17V22H7V20H11V18H2.9918C2.44405 18 2 17.5511 2 16.9925V4.00748C2 3.45107 2.45531 3 2.9918 3H21.0082C21.556 3 22 3.44892 22 4.00748V16.9925C22 17.5489 21.5447 18 21.0082 18H13Z"/></svg>{{tr('切换电脑版')}}</button>
          <button type="button" role="menuitem" @click="triggerTheme"><svg class="ri-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM12 20V4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20Z"/></svg>{{tr('切换明暗')}}</button>
          <button v-if="role === 'admin' && principal" type="button" role="menuitem" class="danger" @click="triggerLogout"><svg class="ri-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 22C4.44772 22 4 21.5523 4 21V3C4 2.44772 4.44772 2 5 2H19C19.5523 2 20 2.44772 20 3V6H18V4H6V20H18V18H20V21C20 21.5523 19.5523 22 19 22H5ZM18 16V13H11V11H18V8L23 12L18 16Z"/></svg>{{tr('退出登录')}}</button>
        </div>
      </div>
      <button id="viewModeToggle" class="btn ghost agy-view-btn" :aria-label="viewMode === 'mobile' ? tr('切换到电脑版') : tr('切换到手机版')" :title="viewMode === 'mobile' ? tr('切换到电脑版') : tr('切换到手机版')" @click="toggleViewMode">
        <svg class="ri-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path v-if="viewMode === 'mobile'" d="M4 16H20V5H4V16ZM13 18V20H17V22H7V20H11V18H2.9918C2.44405 18 2 17.5511 2 16.9925V4.00748C2 3.45107 2.45531 3 2.9918 3H21.0082C21.556 3 22 3.44892 22 4.00748V16.9925C22 17.5489 21.5447 18 21.0082 18H13Z"/>
          <path v-else d="M7 4V20H17V4H7ZM6 2H18C18.5523 2 19 2.44772 19 3V21C19 21.5523 18.5523 22 18 22H6C5.44772 22 5 21.5523 5 21V3C5 2.44772 5.44772 2 6 2ZM12 17C12.5523 17 13 17.4477 13 18C13 18.5523 12.5523 19 12 19C11.4477 19 11 18.5523 11 18C11 17.4477 11.4477 17 12 17Z"/>
        </svg>
      </button>
      <LocaleSwitcher />
      <ThemeToggle />
      <slot name="identity" />
      <AccountMenu v-if="role === 'admin' && principal" :account="principal" @logout="logoutAdmin" />
      <slot v-else name="actions" />
    </div>
  </header>
</template>
