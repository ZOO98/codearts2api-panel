<script setup lang="ts">
import CloseButton from '../components/CloseButton.vue';
import { t as tr } from '../i18n';

import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import VersionBadge from '../features/settings/VersionBadge.vue';
import ConsoleBrand from './ConsoleBrand.vue';
import Sidebar from './Sidebar.vue';
import Topbar from './Topbar.vue';
import { syncViewMode, viewMode } from '../shared/view-mode';
const props = withDefaults(defineProps<{role?: 'admin' | 'user'}>(), {role: 'admin'});
const mobile = computed(() => viewMode.value === 'mobile');
const open = ref(false), collapsed = ref(false);
const activeTab = ref('overview');
let navObserver: MutationObserver | null = null;
try { collapsed.value = localStorage.getItem('codearts2api_sidebar_collapsed') === 'true'; } catch { /* Storage is optional. */ }
function handleViewportResize() {
  const prev = viewMode.value;
  const next = syncViewMode();
  if (prev !== next) open.value = false;
}
function syncActiveTabFromNav() {
  const active = document.querySelector<HTMLButtonElement>('#adminNavigation button.on, #adminNavigation button[aria-selected="true"]');
  if (active?.dataset.tab) activeTab.value = active.dataset.tab;
}
function selectAdminTab(tab: string) {
  open.value = false;
  const target = document.querySelector<HTMLButtonElement>(`#adminNavigation button[data-tab="${tab}"]`);
  if (target) {
    target.click();
    activeTab.value = tab;
  }
}
function closeMenu() {
  if (!open.value) return;
  open.value = false;
  void nextTick(() => document.querySelector<HTMLButtonElement>('#consoleMenuToggle')?.focus());
}
function navigate(event: MouseEvent) {
  if ((event.target as Element).closest('nav button, a')) closeMenu();
}
function collapse() {
  collapsed.value = !collapsed.value;
  try { localStorage.setItem('codearts2api_sidebar_collapsed', String(collapsed.value)); } catch { /* Storage is optional. */ }
}
watch(open, value => document.body.classList.toggle('console-menu-open', value), {flush: 'sync'});
watch(open, value => { if (value) void nextTick(() => document.querySelector<HTMLButtonElement>('.console-mobile-close')?.focus()); });
watch(mobile, isMob => { if (!isMob) open.value = false; });
onMounted(() => {
  syncViewMode();
  window.addEventListener('resize', handleViewportResize, { passive: true });
  window.addEventListener('orientationchange', handleViewportResize, { passive: true });
  if (props.role === 'admin') {
    syncActiveTabFromNav();
    const nav = document.getElementById('adminNavigation');
    if (nav && typeof MutationObserver !== 'undefined') {
      navObserver = new MutationObserver(syncActiveTabFromNav);
      navObserver.observe(nav, { subtree: true, attributes: true, attributeFilter: ['class', 'aria-selected'] });
    }
  }
});
onUnmounted(() => {
  window.removeEventListener('resize', handleViewportResize);
  window.removeEventListener('orientationchange', handleViewportResize);
  navObserver?.disconnect();
  navObserver = null;
  document.body.classList.remove('console-menu-open');
});
const isMoreTab = computed(() => !['accounts', 'overview', 'models', 'keys'].includes(activeTab.value));
</script>
<template>
  <div class="app console-layout" :class="{'sidebar-collapsed': collapsed, 'sidebar-open': open}" :data-console-role="role" @keydown.esc="closeMenu">
    <a class="skip" href="#main">{{tr('跳到主要内容')}}</a>
    <aside id="consoleSidebar" class="sidebar" :inert="mobile && !open" :aria-label="tr('侧栏导航')" @click="navigate">
      <ConsoleBrand>
        <VersionBadge v-if="role === 'admin' && (mobile ? open : !collapsed)" />
      </ConsoleBrand>
      <CloseButton class="console-mobile-close" :label="tr('关闭导航')" @click="closeMenu" />
      <div class="sidebar-scroll">
        <p v-if="role === 'user'" class="sidebar-section-label">{{tr('个人空间')}}</p>
        <slot name="navigation"><Sidebar /></slot>
      </div>
      <div class="sidebar-foot">
        <slot name="status"><span v-once id="health" class="badge"><i class="dot"></i><span>{{tr('检测中…')}}</span></span></slot>
        <button class="btn ghost console-collapse" :aria-label="collapsed ? tr('展开侧栏') : tr('收起侧栏')" :title="collapsed ? tr('展开侧栏') : tr('收起侧栏')" :aria-expanded="!collapsed" aria-controls="consoleSidebar" @click="collapse"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="m18 18-6-6 6-6 M11 18l-6-6 6-6"/></svg><span aria-hidden="true">{{tr('收起侧栏')}}</span></button>
      </div>
    </aside>
    <button v-if="open" class="console-backdrop" :aria-label="tr('关闭侧栏')" tabindex="-1" @click="closeMenu"></button>
    <div class="main" :inert="mobile && open">
      <Topbar :role="role" :open="open" @menu="open = !open">
        <template #heading><slot name="heading"></slot></template>
        <template #identity><slot name="identity"></slot></template>
        <template #actions><slot name="actions"></slot></template>
      </Topbar>
      <main id="main" class="console-content"><slot /></main>
    </div>
    <nav v-if="role === 'admin'" id="agyMobDock" class="agy-mob-dock" :aria-label="tr('移动快捷导航')">
      <button type="button" :class="{on: activeTab === 'accounts'}" @click="selectAdminTab('accounts')">
        <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 20c0-3.2 2.5-5.6 5.5-5.6s5.5 2.4 5.5 5.6"/><path d="M16 5.4a3.2 3.2 0 0 1 0 6.2"/><path d="M17.5 14.6c2 .6 3.5 2.5 3.5 4.9"/></svg>
        <span>{{tr('账号')}}</span>
      </button>
      <button type="button" :class="{on: activeTab === 'overview'}" @click="selectAdminTab('overview')">
        <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/></svg>
        <span>{{tr('用量')}}</span>
      </button>
      <button type="button" :class="{on: activeTab === 'models'}" @click="selectAdminTab('models')">
        <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 8 9 5 9-5M3 8v9l9 5 9-5V8M12 13v9"/></svg>
        <span>{{tr('模型')}}</span>
      </button>
      <button type="button" :class="{on: activeTab === 'keys'}" @click="selectAdminTab('keys')">
        <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="12" r="3.6"/><path d="M11.6 12H21"/><path d="M17.5 12v3"/><path d="M20.5 12v2"/></svg>
        <span>{{tr('密钥')}}</span>
      </button>
      <button type="button" :class="{on: open || isMoreTab}" @click="open = !open">
        <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
        <span>{{tr('更多')}}</span>
      </button>
    </nav>
  </div>
</template>
