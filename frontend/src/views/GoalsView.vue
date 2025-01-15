<template>
  <section class="goals-page">
    <header class="goals-hero">
      <div class="goals-hero__copy">
        <p class="goals-hero__eyebrow">Savings journeys</p>
        <h1 class="goals-hero__title">Design milestones that keep momentum compounding forward</h1>
        <p class="goals-hero__description">
          Map out the targets that matter, track contributions, and stay on course with transparent progress signals.
        </p>
        <div class="goals-hero__cta">
          <button class="goals-hero__primary" type="button" @click="openModal">Create goal</button>
          <button class="goals-hero__secondary" type="button" @click="loadGoals">Refresh</button>
        </div>
      </div>
      <div class="goals-hero__metrics">
        <div class="goals-metric">
          <span>In progress</span>
          <strong>{{ inProgressGoals }}</strong>
        </div>
        <div class="goals-metric">
          <span>Completed</span>
          <strong>{{ completedGoals }}</strong>
        </div>
        <div class="goals-metric">
          <span>Total saved</span>
          <strong>{{ formatCurrency(totalSaved) }}</strong>
        </div>
      </div>
    </header>

    <BaseAlert v-if="error" variant="danger" title="Goals error">
      {{ error }}
    </BaseAlert>

    <div class="goals-layout">
      <aside class="goals-sidebar">
        <section class="goals-sidebar__card">
          <h2>Next milestone</h2>
          <p v-if="upcomingGoal">
            {{ upcomingGoal.name }} needs {{ formatCurrency(upcomingGoal.target_amount - upcomingGoal.current_amount) }}
            to reach the target by {{ formatDate(upcomingGoal.target_date) }}.
          </p>
          <p v-else>No upcoming deadlines yet. Create a goal to get started.</p>
        </section>

        <section class="goals-sidebar__card">
          <h2>Status breakdown</h2>
          <div class="goals-sidebar__progress">
            <div class="goals-sidebar__bar">
              <div class="goals-sidebar__fill" :style="{ width: `${completionRate}%` }" />
            </div>
            <span>{{ completionRate.toFixed(0) }}% of goals achieved</span>
          </div>
        </section>
      </aside>

      <section class="goals-list">
        <header class="goals-list__header">
          <div>
            <h2>Goals library</h2>
            <p>Your portfolio of savings targets and their trajectories.</p>
          </div>
        </header>

        <div v-if="loading" class="goals-list__loading">
          <BaseSpinner />
        </div>

        <ul v-else class="goals-list__items">
          <li v-for="goal in goals" :key="goal.id" class="goals-card">
            <div class="goals-card__heading">
              <div>
                <h3>{{ goal.name }}</h3>
                <p>{{ goal.description || 'No description provided.' }}</p>
              </div>
              <BaseBadge :variant="goal.status === 'completed' ? 'success' : 'primary'">{{ goal.status }}</BaseBadge>
            </div>
            <div class="goals-card__progress">
              <div class="goals-card__progress-bar">
                <div class="goals-card__progress-fill" :style="{ width: `${progress(goal)}%` }" />
              </div>
              <div class="goals-card__progress-meta">
                <span>{{ formatCurrency(goal.current_amount) }} saved</span>
                <span>{{ formatCurrency(goal.target_amount) }} target</span>
              </div>
            </div>
            <footer class="goals-card__footer">
              <div class="goals-card__deadline">
                <span>Deadline</span>
                <strong>{{ goal.target_date ? formatDate(goal.target_date) : 'Flexible' }}</strong>
              </div>
              <div class="goals-card__actions">
                <BaseButton size="sm" variant="ghost" @click="editGoal(goal)">Edit</BaseButton>
                <BaseButton size="sm" variant="danger" @click="removeGoal(goal.id)">Delete</BaseButton>
              </div>
            </footer>
          </li>
          <li v-if="!goals.length" class="goals-list__empty">
            No goals tracked yet. Create one to start visualising progress.
          </li>
        </ul>
      </section>
    </div>

    <BaseModal :open="modalOpen" :title="modalTitle" @close="closeModal">
      <form class="goals-modal" @submit.prevent="submitForm">
        <label>
          <span>Name</span>
          <input v-model="form.name" type="text" required />
        </label>

        <label>
          <span>Description</span>
          <textarea v-model="form.description" rows="3" />
        </label>

        <label>
          <span>Target amount</span>
          <input v-model.number="form.target_amount" type="number" min="0" required />
        </label>

        <label>
          <span>Current amount</span>
          <input v-model.number="form.current_amount" type="number" min="0" />
        </label>

        <label>
          <span>Target date</span>
          <input v-model="form.target_date" type="date" />
        </label>

        <label>
          <span>Status</span>
          <select v-model="form.status">
            <option value="planned">Planned</option>
            <option value="in_progress">In progress</option>
            <option value="completed">Completed</option>
          </select>
        </label>

        <footer class="goals-modal__actions">
          <BaseButton type="button" variant="ghost" @click="closeModal">Cancel</BaseButton>
          <BaseButton type="submit" :loading="submitting">{{ submitLabel }}</BaseButton>
        </footer>
      </form>
    </BaseModal>
  </section>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue';
import '../assets/styles/views/goals.css';
import BaseAlert from '../components/ui/BaseAlert.vue';
import BaseBadge from '../components/ui/BaseBadge.vue';
import BaseButton from '../components/ui/BaseButton.vue';
import BaseModal from '../components/ui/BaseModal.vue';
import BaseSpinner from '../components/ui/BaseSpinner.vue';
import { useGoals } from '../composables/useGoals';
import { formatCurrency, formatDate } from '../utils/formatters';

const { items: goals, loading, error, loadGoals, createGoal, updateGoal, deleteGoal } = useGoals({ immediate: false });

const modalOpen = ref(false);
const editingId = ref(null);
const submitting = ref(false);

const form = reactive({
  name: '',
  description: '',
  target_amount: null,
  current_amount: 0,
  target_date: '',
  status: 'planned',
});

const modalTitle = computed(() => (editingId.value ? 'Update Goal' : 'Create Goal'));
const submitLabel = computed(() => (editingId.value ? 'Save changes' : 'Create goal'));
const completedGoals = computed(() => goals.value.filter((goal) => goal.status === 'completed').length);
const inProgressGoals = computed(() => goals.value.filter((goal) => goal.status === 'in_progress').length);
const totalSaved = computed(() =>
  goals.value.reduce((sum, goal) => sum + Number(goal.current_amount ?? 0), 0),
);
const upcomingGoal = computed(() => {
  const upcoming = goals.value
    .filter((goal) => goal.target_date)
    .sort((a, b) => new Date(a.target_date) - new Date(b.target_date));
  return upcoming[0] ?? null;
});
const completionRate = computed(() => {
  if (!goals.value.length) return 0;
  return (completedGoals.value / goals.value.length) * 100;
});

const openModal = () => {
  resetForm();
  modalOpen.value = true;
};

const editGoal = (goal) => {
  editingId.value = goal.id;
  form.name = goal.name;
  form.description = goal.description ?? '';
  form.target_amount = goal.target_amount;
  form.current_amount = goal.current_amount;
  form.target_date = goal.target_date ?? '';
  form.status = goal.status ?? 'planned';
  modalOpen.value = true;
};

const closeModal = () => {
  modalOpen.value = false;
  resetForm();
};

const resetForm = () => {
  editingId.value = null;
  form.name = '';
  form.description = '';
  form.target_amount = null;
  form.current_amount = 0;
  form.target_date = '';
  form.status = 'planned';
};

const submitForm = async () => {
  submitting.value = true;
  try {
    if (editingId.value) {
      await updateGoal(editingId.value, form);
    } else {
      await createGoal(form);
    }
    closeModal();
  } finally {
    submitting.value = false;
  }
};

const removeGoal = async (id) => {
  if (!window.confirm('Delete this goal?')) return;
  await deleteGoal(id);
};

const progress = (goal) => {
  if (!goal.target_amount) return 0;
  return (goal.current_amount / goal.target_amount) * 100;
};

onMounted(async () => {
  await loadGoals();
});
</script>
