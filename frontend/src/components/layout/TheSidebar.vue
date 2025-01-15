<template>
  <aside class="sidebar surface">
    <div class="sidebar__brand">
      <div class="sidebar__logo">
        <span class="sidebar__logo-icon" aria-hidden="true">PF</span>
      </div>
      <div>
        <p class="sidebar__title">Personal Finance</p>
        <p class="sidebar__subtitle">Plan • Track • Grow</p>
      </div>
    </div>

    <nav class="sidebar__nav" aria-label="Primary navigation">
      <RouterLink
        v-for="item in navItems"
        :key="item.name"
        :to="item.to"
        class="sidebar__link"
        :class="{ 'sidebar__link--active': item.active }"
      >
        <BaseIcon class="sidebar__icon" :name="item.icon" size="20" />
        <span>{{ item.label }}</span>
      </RouterLink>
    </nav>

    <div class="sidebar__footer">
      <p class="sidebar__footer-title">Monthly Outlook</p>
      <p class="sidebar__footer-amount">$3,420</p>
      <p class="sidebar__footer-context text-muted">Projected savings this month</p>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import BaseIcon from '../ui/BaseIcon.vue';

const route = useRoute();

const items = [
  { name: 'dashboard', label: 'Dashboard', to: { name: 'dashboard' }, icon: 'dashboard' },
  { name: 'budgets', label: 'Budgets', to: { name: 'budgets' }, icon: 'budgets' },
  { name: 'transactions', label: 'Transactions', to: { name: 'transactions' }, icon: 'transactions' },
  { name: 'goals', label: 'Goals', to: { name: 'goals' }, icon: 'goals' },
  { name: 'reports', label: 'Reports', to: { name: 'reports' }, icon: 'reports' },
  { name: 'settings', label: 'Settings', to: { name: 'settings' }, icon: 'settings' },
];

const navItems = computed(() =>
  items.map((item) => ({
    ...item,
    active: route.name === item.name,
  })),
);
</script>
