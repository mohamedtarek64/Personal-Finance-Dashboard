<template>
  <form class="goal-form" @submit.prevent="handleSubmit">
    <div class="goal-form__grid">
      <label>
        <span>Name</span>
        <input v-model="localGoal.name" type="text" required />
      </label>

      <label>
        <span>Target amount</span>
        <input v-model.number="localGoal.target_amount" type="number" min="0" step="0.01" required />
      </label>

      <label>
        <span>Current amount</span>
        <input v-model.number="localGoal.current_amount" type="number" min="0" step="0.01" />
      </label>

      <label>
        <span>Target date</span>
        <input v-model="localGoal.target_date" type="date" />
      </label>

      <label>
        <span>Status</span>
        <select v-model="localGoal.status">
          <option value="planned">Planned</option>
          <option value="in_progress">In progress</option>
          <option value="completed">Completed</option>
        </select>
      </label>
    </div>

    <label>
      <span>Description</span>
      <textarea v-model="localGoal.description" rows="3" placeholder="Add additional details" />
    </label>

    <footer class="goal-form__actions">
      <BaseButton type="button" variant="ghost" @click="$emit('cancel')">Cancel</BaseButton>
      <BaseButton type="submit" :loading="submitting">{{ submitLabel }}</BaseButton>
    </footer>
  </form>
</template>

<script setup>
import { computed, reactive, watch } from 'vue';
import BaseButton from '../../components/ui/BaseButton.vue';
import '../../assets/styles/components/goals/goal-form.css';

const props = defineProps({
  goal: {
    type: Object,
    default: () => ({}),
  },
  submitting: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['submit', 'cancel']);

const localGoal = reactive({
  id: null,
  name: '',
  description: '',
  target_amount: null,
  current_amount: 0,
  target_date: '',
  status: 'planned',
});

watch(
  () => props.goal,
  (value) => {
    Object.assign(localGoal, {
      id: value?.id ?? null,
      name: value?.name ?? '',
      description: value?.description ?? '',
      target_amount: value?.target_amount ?? null,
      current_amount: value?.current_amount ?? 0,
      target_date: value?.target_date ?? '',
      status: value?.status ?? 'planned',
    });
  },
  { immediate: true },
);

const submitLabel = computed(() => (localGoal.id ? 'Save goal' : 'Create goal'));

const handleSubmit = () => {
  emit('submit', { ...localGoal });
};
</script>
