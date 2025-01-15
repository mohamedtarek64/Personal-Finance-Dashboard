<template>
  <li class="goal-milestone">
    <div class="goal-milestone__status" :class="{ 'is-complete': milestone.completed_at }" />
    <div>
      <strong>{{ milestone.title }}</strong>
      <p>{{ milestone.description || 'No description provided.' }}</p>
      <small>{{ milestone.completed_at ? `Completed ${formattedDate}` : 'Pending' }}</small>
    </div>
  </li>
</template>

<script setup>
import { computed } from 'vue';
import '../../assets/styles/components/goals/goal-milestone.css';

const props = defineProps({
  milestone: {
    type: Object,
    required: true,
  },
});

const formattedDate = computed(() =>
  props.milestone.completed_at ? new Date(props.milestone.completed_at).toLocaleDateString() : '',
);
</script>
