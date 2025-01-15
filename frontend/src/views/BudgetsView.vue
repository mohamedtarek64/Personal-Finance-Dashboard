<template>
  <section class="budgets-page">
    <header class="budgets-hero">
      <div class="budgets-hero__info">
        <p class="budgets-hero__eyebrow">Proactive allocation</p>
        <h1 class="budgets-hero__title">Shape spending envelopes that evolve with you</h1>
        <p class="budgets-hero__description">
          Track every envelope, adjust burn in real time, and surface pressure points before they impact cash flow.
        </p>
        <div class="budgets-hero__cta">
          <button class="budgets-hero__primary" type="button" @click="openCreateModal">Create budget</button>
          <button class="budgets-hero__secondary" type="button" @click="loadBudgets">Refresh data</button>
        </div>
      </div>
      <div class="budgets-hero__insights">
        <div class="budgets-insight">
          <span class="budgets-insight__label">Active budgets</span>
          <strong class="budgets-insight__value">{{ activeBudgets }}</strong>
        </div>
        <div class="budgets-insight">
          <span class="budgets-insight__label">Total allocated</span>
          <strong class="budgets-insight__value">{{ formatCurrency(totalAllocated) }}</strong>
        </div>
        <div class="budgets-insight">
          <span class="budgets-insight__label">Average utilisation</span>
          <strong class="budgets-insight__value">{{ averageUsage.toFixed(0) }}%</strong>
        </div>
      </div>
    </header>

    <BaseAlert v-if="error" variant="danger" title="Budget error">
      {{ error }}
    </BaseAlert>

    <div class="budgets-layout">
      <aside class="budgets-panel">
        <section class="budgets-panel__card">
          <h2>Spend guardrails</h2>
          <p>Filters help you contextualise performance by category and lifecycle.</p>
          <div class="budgets-panel__filters">
            <label>
              <span>Category</span>
              <select v-model="filters.category_id" @change="applyFilters">
                <option value="">All</option>
                <option v-for="category in categories" :key="category.id" :value="category.id">
                  {{ category.name }}
                </option>
              </select>
            </label>
            <label>
              <span>Status</span>
              <select v-model="filters.is_active" @change="applyFilters">
                <option value="">All</option>
                <option value="1">Active</option>
                <option value="0">Inactive</option>
              </select>
            </label>
          </div>
        </section>

        <section class="budgets-panel__card">
          <h2>Utilisation heatmap</h2>
          <ul class="budgets-panel__list">
            <li v-for="budget in budgets" :key="`mini-${budget.id}`">
              <span>{{ budget.name }}</span>
              <span :class="['budgets-panel__badge', `budgets-panel__badge--${usageVariant(budget)}`]">
                {{ usagePercentage(budget).toFixed(0) }}%
              </span>
            </li>
          </ul>
        </section>
      </aside>

      <section class="budgets-table">
        <header class="budgets-table__header">
          <div>
            <h2>Budgets ledger</h2>
            <p>Every envelope, spending window, and utilisation alert in one place.</p>
          </div>
        </header>

        <div v-if="loading" class="budgets-table__loading">
          <BaseSpinner />
        </div>

        <table v-else class="budgets-table__grid">
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Period</th>
              <th>Usage</th>
              <th aria-label="Budget actions" />
            </tr>
          </thead>
          <tbody>
            <tr v-for="budget in budgets" :key="budget.id">
              <td>
                <div class="budgets-table__cell">
                  <strong>{{ budget.name }}</strong>
                  <span>Threshold {{ budget.alert_threshold ?? 80 }}%</span>
                </div>
              </td>
              <td>{{ budget.category?.name ?? 'Uncategorised' }}</td>
              <td>{{ formatCurrency(budget.amount) }}</td>
              <td>
                {{ formatDate(budget.period_start) }} → {{ formatDate(budget.period_end) }}
              </td>
              <td>
                <BaseBadge :variant="usageVariant(budget)">
                  {{ usagePercentage(budget).toFixed(0) }}%
                </BaseBadge>
              </td>
              <td class="budgets-table__actions">
                <BaseButton size="sm" variant="ghost" @click="editBudget(budget)">Edit</BaseButton>
                <BaseButton size="sm" variant="danger" @click="removeBudget(budget.id)">Delete</BaseButton>
              </td>
            </tr>
            <tr v-if="!budgets.length">
              <td colspan="6" class="budgets-table__empty">No budgets defined yet.</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>

    <BaseModal :open="modalOpen" :title="modalTitle" @close="closeModal">
      <form class="budgets-modal__grid" @submit.prevent="handleSubmit">
        <label>
          <span>Budget name</span>
          <input v-model="form.name" type="text" required />
        </label>

        <label>
          <span>Amount</span>
          <input v-model.number="form.amount" type="number" min="0" required />
        </label>

        <label>
          <span>Category</span>
          <select v-model="form.category_id">
            <option :value="null">Uncategorised</option>
            <option v-for="category in categories" :key="category.id" :value="category.id">
              {{ category.name }}
            </option>
          </select>
        </label>

        <label>
          <span>Start date</span>
          <input v-model="form.period_start" type="date" required />
        </label>

        <label>
          <span>End date</span>
          <input v-model="form.period_end" type="date" required />
        </label>

        <label>
          <span>Alert threshold (%)</span>
          <input v-model.number="form.alert_threshold" type="number" min="0" max="100" />
        </label>

        <label class="budgets-modal__toggle">
          <input v-model="form.is_active" type="checkbox" />
          <span>Budget is currently active</span>
        </label>

        <footer class="budgets-modal__actions">
          <BaseButton type="button" variant="ghost" @click="closeModal">Cancel</BaseButton>
          <BaseButton type="submit" :loading="submitting">{{ submitLabel }}</BaseButton>
        </footer>
      </form>
    </BaseModal>
  </section>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue';
import '../assets/styles/views/budgets.css';
import BaseButton from '../components/ui/BaseButton.vue';
import BaseAlert from '../components/ui/BaseAlert.vue';
import BaseBadge from '../components/ui/BaseBadge.vue';
import BaseSpinner from '../components/ui/BaseSpinner.vue';
import BaseModal from '../components/ui/BaseModal.vue';
import { useBudgets } from '../composables/useBudgets';
import { useCategories } from '../composables/useCategories';
import { formatCurrency, formatDate } from '../utils/formatters';

const {
  items: budgets,
  loading,
  error,
  loadBudgets,
  createBudget,
  updateBudget,
  deleteBudget,
  filters,
  setFilters,
} = useBudgets({ immediate: false });
const { items: categories, loadCategories } = useCategories();

const modalOpen = ref(false);
const editingId = ref(null);
const submitting = ref(false);

const form = reactive({
  name: '',
  amount: null,
  category_id: null,
  period_start: '',
  period_end: '',
  alert_threshold: 80,
  is_active: true,
});

const usagePercentage = (budget) => {
  if (!budget.amount) return 0;
  const spent = budget?.usage?.spent ?? budget.spent ?? 0;
  return (spent / budget.amount) * 100;
};

const usageVariant = (budget) => {
  const usage = usagePercentage(budget);
  if (usage >= 100) return 'danger';
  if (usage >= (budget.alert_threshold ?? 80)) return 'warning';
  return 'success';
};

const applyFilters = () => {
  const normalised = {
    category_id: filters.value.category_id || null,
    is_active: filters.value.is_active === '' ? null : filters.value.is_active,
  };
  setFilters(normalised);
  loadBudgets(normalised);
};

const modalTitle = computed(() => (editingId.value ? 'Update Budget' : 'Create Budget'));
const submitLabel = computed(() => (editingId.value ? 'Save changes' : 'Create budget'));
const activeBudgets = computed(() => budgets.value.filter((budget) => budget.is_active).length);
const totalAllocated = computed(() =>
  budgets.value.reduce((sum, budget) => sum + Number(budget.amount ?? 0), 0),
);
const averageUsage = computed(() => {
  if (!budgets.value.length) return 0;
  return budgets.value.reduce((sum, budget) => sum + usagePercentage(budget), 0) / budgets.value.length;
});

const resetForm = () => {
  form.name = '';
  form.amount = null;
  form.category_id = null;
  form.period_start = '';
  form.period_end = '';
  form.alert_threshold = 80;
  form.is_active = true;
  editingId.value = null;
};

const openCreateModal = () => {
  resetForm();
  modalOpen.value = true;
};

const editBudget = (budget) => {
  editingId.value = budget.id;
  form.name = budget.name;
  form.amount = budget.amount;
  form.category_id = budget.category?.id ?? null;
  form.period_start = budget.period_start ?? '';
  form.period_end = budget.period_end ?? '';
  form.alert_threshold = budget.alert_threshold ?? 80;
  form.is_active = Boolean(budget.is_active);
  modalOpen.value = true;
};

const closeModal = () => {
  modalOpen.value = false;
  resetForm();
};

const handleSubmit = async () => {
  submitting.value = true;
  try {
    if (editingId.value) {
      await updateBudget(editingId.value, form);
    } else {
      await createBudget(form);
    }
    closeModal();
  } finally {
    submitting.value = false;
  }
};

const removeBudget = async (id) => {
  if (!window.confirm('Delete this budget?')) return;
  await deleteBudget(id);
};

onMounted(async () => {
  await Promise.all([loadBudgets(), loadCategories()]);
});
</script>
