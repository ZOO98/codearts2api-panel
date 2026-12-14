<script setup lang="ts">
import { t as tr } from './i18n';

import { onMounted, onUnmounted } from "vue";
import { startConsole } from "./app/bootstrap";
import AccountsPage from './features/accounts/AccountsPage.vue';
import GroupsPage from './features/groups/GroupsPage.vue';
import KeysPage from './features/keys/KeysPage.vue';
import UsagePage from './features/usage/UsagePage.vue';
import ModelsPage from './features/models/ModelsPage.vue';
import LogsPage from './features/logs/LogsPage.vue';
import AuditPage from './features/logs/AuditPage.vue';
import PromptsPage from './features/prompts/PromptsPage.vue';
import ProxiesPage from './features/proxies/ProxiesPage.vue';
import SettingsPage from './features/settings/SettingsPage.vue';
import UsersPage from './features/users/UsersPage.vue';
import GrowthDialog from './features/jobs/GrowthDialog.vue';
import CloseButton from './components/CloseButton.vue';
import ConsoleLayout from './layouts/ConsoleLayout.vue';
let dispose: (() => void) | undefined;
onMounted(() => { dispose = startConsole(); });
onUnmounted(() => dispose?.());
function closeRecordDetail() {
  const dlg = document.getElementById('recordDetailDialog') as HTMLDialogElement | null;
  if (dlg && typeof dlg.close === 'function') dlg.close();
  else dlg?.removeAttribute('open');
}
</script>
<template>
  <GrowthDialog />
  <ConsoleLayout>
    <UsagePage />
    <ModelsPage />
    <AccountsPage />
    <ProxiesPage />
    <GroupsPage />
    <UsersPage />
    <KeysPage />
    <LogsPage />
    <AuditPage />
    <PromptsPage />
    <SettingsPage />
  </ConsoleLayout>
  <dialog id="recordDetailDialog" class="modal modal-small agy-det-dialog" aria-labelledby="recordDetailTitle" @click="($event.target === $event.currentTarget) && closeRecordDetail()">
    <div class="modal-head">
      <div><h2 id="recordDetailTitle">{{tr('请求明细')}}</h2><p class="card-sub" id="recordDetailSub"></p></div>
      <CloseButton id="recordDetailClose" :label="tr('关闭详情')" @click="closeRecordDetail" />
    </div>
    <div class="modal-body" id="recordDetailBody"></div>
    <div class="modal-actions"><button type="button" class="btn primary" id="recordDetailOk" @click="closeRecordDetail">{{tr('关闭')}}</button></div>
  </dialog>
  <div class="toast" id="toast" role="status" aria-live="polite" :title="tr('点击关闭')"></div>
</template>
