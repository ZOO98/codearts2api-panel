<script setup lang="ts">
import { ref } from 'vue';
import PassiveHealth from './PassiveHealth.vue';
import { t as tr } from '../../i18n';

const logTabs = [
  ['requests', tr('请求日志')],
  ['health', tr('推理健康统计')],
] as const;
const activeTab = ref<string>('requests');

function selectTab(id: string) {
  activeTab.value = id;
  if (id === 'health') {
    window.dispatchEvent(new Event('logs-health-refresh'));
  }
}
</script>
<template>
<section id="tab-logs" role="tabpanel" aria-labelledby="nav-logs" :data-logs-tab="activeTab">
        <div class="agy-subtab-bar">
          <div class="agy-seg-desk" role="tablist" :aria-label="tr('日志视图切换')">
            <button v-for="[id, title] in logTabs" :key="id" type="button" role="tab" :aria-selected="activeTab === id" :class="{on: activeTab === id}" @click="selectTab(id)">{{title}}</button>
          </div>
          <select :value="activeTab" class="agy-seg-mob" :aria-label="tr('日志视图切换')" @change="selectTab(($event.target as HTMLSelectElement).value)">
            <option v-for="[id, title] in logTabs" :key="id" :value="id">{{title}}</option>
          </select>
        </div>
        <div class="logs-panel-slot" data-panel="health">
          <PassiveHealth />
        </div>
        <div v-once class="card" data-panel="requests">
          <div v-once class="card-head">
            <div v-once>
              <h2>{{tr('请求日志')}}</h2>
            </div>
            <div v-once class="card-actions">
              <select id="logLimit" class="w-auto" :aria-label="tr('日志条数')">
                <option value="50">{{tr('最近 50')}}</option>
                <option value="200">{{tr('最近 200')}}</option>
                <option value="0">{{tr('全部')}}</option>
              </select>
              <button class="btn" id="reloadLogs">{{tr('刷新')}}</button>
              <button class="btn danger" id="clearLogs">{{tr('清空')}}</button>
            </div>
          </div>
          <div v-once class="table-wrap">
            <table class="admin-record-table">
              <thead><tr><th>{{tr('时间')}}</th><th>{{tr('模型')}}</th><th>{{tr('流式')}}</th><th>{{tr('状态')}}</th><th :title="tr('上游首个有效分片 / 请求总耗时')">{{tr('首段 / 总耗时')}}</th><th>{{tr('入/出')}}</th><th>{{tr('账号')}}</th><th>{{tr('密钥')}}</th><th>{{tr('错误')}}</th></tr></thead>
              <tbody id="logs"></tbody>
            </table>
          </div>
        </div>
      </section>
</template>
