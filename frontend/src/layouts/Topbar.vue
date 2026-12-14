<script setup lang="ts">
import { t as tr } from '../i18n';

import ThemeToggle from './ThemeToggle.vue';
import LocaleSwitcher from './LocaleSwitcher.vue';
import AdminHeading from './AdminHeading.vue';
import AccountMenu from './AccountMenu.vue';
import { logoutAdmin } from '../app/session';
import { principal } from '../app/authentication';
import { toggleViewMode, viewMode } from '../shared/view-mode';
defineProps<{role: 'admin' | 'user'; open: boolean}>();
defineEmits<{menu: []}>();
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
      <button id="viewModeToggle" class="btn ghost agy-view-btn" :aria-label="viewMode === 'mobile' ? tr('切换到电脑版') : tr('切换到手机版')" :title="viewMode === 'mobile' ? tr('切换到电脑版') : tr('切换到手机版')" @click="toggleViewMode">
        <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect v-if="viewMode === 'mobile'" x="3" y="4" width="18" height="12" rx="2"/><path v-if="viewMode === 'mobile'" d="M8 20h8M12 16v4"/><rect v-if="viewMode !== 'mobile'" x="7" y="2.5" width="10" height="19" rx="2"/><path v-if="viewMode !== 'mobile'" d="M11 18.5h2"/></svg>
        <span class="agy-view-label">{{viewMode === 'mobile' ? tr('电脑版') : tr('手机版')}}</span>
      </button>
      <LocaleSwitcher />
      <ThemeToggle />
      <slot name="identity" />
      <AccountMenu v-if="role === 'admin' && principal" :account="principal" @logout="logoutAdmin" />
      <slot v-else name="actions" />
    </div>
  </header>
</template>
