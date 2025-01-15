<template>
  <section class="transactions-page">
    <header class="transactions-hero">
      <div class="transactions-hero__summary">
        <p class="transactions-hero__eyebrow">All activity</p>
        <h1 class="transactions-hero__title">Track every movement of your money in one ledger</h1>
        <p class="transactions-hero__description">
          Filter by envelope, catch unusual burn, and capture new transactions in seconds.
        </p>
      </div>
      <div class="transactions-hero__metrics">
        <div class="transactions-metric transactions-metric--income">
          <span>Income</span>
          <strong>{{ formatCurrency(incomeTotal) }}</strong>
        </div>
        <div class="transactions-metric transactions-metric--expense">
          <span>Expenses</span>
          <strong>{{ formatCurrency(expenseTotal) }}</strong>
        </div>
        <div class="transactions-metric transactions-metric--net">
          <span>Net position</span>
          <strong>{{ formatCurrency(balance) }}</strong>
        </div>
      </div>
    </header>

    <BaseAlert v-if="error" variant="danger" title="Transactions error">
      {{ error }}
    </BaseAlert>

    <div class="transactions-layout">
      <aside class="transactions-filters">
        <header>
          <h2>Refine timeline</h2>
          <p>Combine filters to explore any slice of your ledger.</p>
        </header>

        <label>
          <span>Type</span>
          <select v-model="filters.type" @change="applyFilters">
            <option value="">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>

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
          <span>From</span>
          <input v-model="filters.date_from" type="date" @change="applyFilters" />
        </label>

        <label>
          <span>To</span>
          <input v-model="filters.date_to" type="date" @change="applyFilters" />
        </label>

        <label>
          <span>Keyword</span>
          <input
            v-model="filters.search"
            type="search"
            placeholder="Notes or reference"
            @keyup.enter="applyFilters"
          />
        </label>

        <div class="transactions-filters__actions">
          <button type="button" @click="resetAndReload">Reset</button>
          <button type="button" class="primary" @click="openModal">Add transaction</button>
        </div>
      </aside>

      <section class="transactions-ledger">
        <header class="transactions-ledger__header">
          <div>
            <h2>Ledger</h2>
            <p>Chronological log of every inflow and outflow.</p>
          </div>
        </header>

        <div v-if="loading" class="transactions-ledger__loading">
          <BaseSpinner />
        </div>

        <div v-else class="transactions-ledger__table">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Reference</th>
                <th>Category</th>
                <th>Type</th>
                <th>Amount</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              <tr v-for="transaction in transactions" :key="transaction.id">
                <td>{{ formatDate(transaction.occurred_on) }}</td>
                <td>
                  <div class="transactions-ledger__cell">
                    <strong>{{ transaction.reference ?? 'Untitled' }}</strong>
                    <span>{{ transaction.notes || 'No notes' }}</span>
                  </div>
                </td>
                <td>{{ transaction.category?.name ?? 'Uncategorised' }}</td>
                <td>
                  <BaseBadge :variant="transaction.type === 'income' ? 'success' : 'danger'">
                    {{ transaction.type }}
                  </BaseBadge>
                </td>
                <td :class="`transactions-ledger__amount--${transaction.type}`">
                  {{ transaction.type === 'income' ? '+' : '-' }}{{ formatCurrency(transaction.amount) }}
                </td>
                <td class="transactions-ledger__actions">
                  <BaseButton size="sm" variant="ghost" @click="editTransaction(transaction)">Edit</BaseButton>
                  <BaseButton size="sm" variant="danger" @click="removeTransaction(transaction.id)">Delete</BaseButton>
                </td>
              </tr>
              <tr v-if="!transactions.length">
                <td colspan="6" class="transactions-ledger__empty">No transactions match the current filters.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <BasePagination
          :current-page="pagination.currentPage"
          :total-pages="pagination.totalPages"
          :can-go-prev="pagination.canGoPrev"
          :can-go-next="pagination.canGoNext"
          @change="changePage"
        />
      </section>
    </div>

    <BaseModal :open="modalOpen" :title="modalTitle" @close="closeModal">
      <form class="transactions-modal" @submit.prevent="submitForm">
        <label>
          <span>Type</span>
          <select v-model="form.type" required>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>

        <label>
          <span>Amount</span>
          <input v-model.number="form.amount" type="number" min="0" required />
        </label>

        <label>
          <span>Date</span>
          <input v-model="form.occurred_on" type="date" required />
        </label>

        <label>
          <span>Reference</span>
          <input v-model="form.reference" type="text" placeholder="Invoice #123" />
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

        <label class="transactions-modal__notes">
          <span>Notes</span>
          <textarea v-model="form.notes" rows="3" placeholder="Optional description" />
        </label>

        <footer class="transactions-modal__actions">
          <BaseButton type="button" variant="ghost" @click="closeModal">Cancel</BaseButton>
          <BaseButton type="submit" :loading="submitting">{{ submitLabel }}</BaseButton>
        </footer>
      </form>
    </BaseModal>
  </section>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue';
import '../assets/styles/views/transactions.css';
import BaseAlert from '../components/ui/BaseAlert.vue';
import BaseBadge from '../components/ui/BaseBadge.vue';
import BaseButton from '../components/ui/BaseButton.vue';
import BaseModal from '../components/ui/BaseModal.vue';
import BasePagination from '../components/ui/BasePagination.vue';
import BaseSpinner from '../components/ui/BaseSpinner.vue';
import { useTransactions } from '../composables/useTransactions';
import { useCategories } from '../composables/useCategories';
import { usePagination } from '../composables/usePagination';
import { formatCurrency, formatDate } from '../utils/formatters';

const {
  items: transactions,
  loading,
  error,
  filters,
  meta,
  loadTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  setFilters,
  resetFilters,
  incomeTotal,
  expenseTotal,
  balance,
} = useTransactions({ immediate: false });

const { items: categories, loadCategories } = useCategories();

const modalOpen = ref(false);
const editingId = ref(null);
const submitting = ref(false);

const form = reactive({
  type: 'expense',
  amount: null,
  occurred_on: new Date().toISOString().slice(0, 10),
  reference: '',
  notes: '',
  category_id: null,
});

const applyFilters = () => {
  const normalised = {
    ...filters.value,
    type: filters.value.type || null,
    category_id: filters.value.category_id || null,
    date_from: filters.value.date_from || null,
    date_to: filters.value.date_to || null,
    search: filters.value.search || null,
  };
  setFilters(normalised);
  loadTransactions();
};

const resetAndReload = () => {
  resetFilters();
  loadTransactions();
};

const changePage = (page) => {
  loadTransactions({ page });
};

const modalTitle = computed(() => (editingId.value ? 'Update Transaction' : 'Add Transaction'));
const submitLabel = computed(() => (editingId.value ? 'Save changes' : 'Save transaction'));
const pagination = usePagination(meta, (page) => loadTransactions({ page }));

const openModal = () => {
  resetForm();
  modalOpen.value = true;
};

const editTransaction = (transaction) => {
  editingId.value = transaction.id;
  form.type = transaction.type;
  form.amount = transaction.amount;
  form.occurred_on = transaction.occurred_on;
  form.reference = transaction.reference ?? '';
  form.notes = transaction.notes ?? '';
  form.category_id = transaction.category?.id ?? null;
  modalOpen.value = true;
};

const closeModal = () => {
  modalOpen.value = false;
  resetForm();
};

const resetForm = () => {
  editingId.value = null;
  form.type = 'expense';
  form.amount = null;
  form.occurred_on = new Date().toISOString().slice(0, 10);
  form.reference = '';
  form.notes = '';
  form.category_id = null;
};

const submitForm = async () => {
  submitting.value = true;
  try {
    if (editingId.value) {
      await updateTransaction(editingId.value, form);
    } else {
      await createTransaction(form);
    }
    closeModal();
  } finally {
    submitting.value = false;
  }
};

const removeTransaction = async (id) => {
  if (!window.confirm('Delete this transaction?')) return;
  await deleteTransaction(id);
};

onMounted(async () => {
  await Promise.all([loadTransactions(), loadCategories()]);
});
</script>
