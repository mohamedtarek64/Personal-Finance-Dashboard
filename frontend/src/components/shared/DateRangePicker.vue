<template>
  <div class="date-range-picker">
    <label>
      <span>From</span>
      <input v-model="localRange.from" type="date" @change="emitChange" />
    </label>
    <label>
      <span>To</span>
      <input v-model="localRange.to" type="date" @change="emitChange" />
    </label>
    <BaseButton variant="ghost" size="sm" @click="quickSelect('30d')">Last 30 days</BaseButton>
    <BaseButton variant="ghost" size="sm" @click="quickSelect('90d')">Last 90 days</BaseButton>
  </div>
</template>

<script setup>
import { reactive, watch } from 'vue';
import BaseButton from '../../components/ui/BaseButton.vue';
import '../../assets/styles/components/shared/date-range-picker.css';

const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({ from: '', to: '' }),
  },
});

const emit = defineEmits(['update:modelValue']);

const localRange = reactive({
  from: '',
  to: '',
});

watch(
  () => props.modelValue,
  (value) => Object.assign(localRange, value ?? { from: '', to: '' }),
  { immediate: true },
);

const emitChange = () => {
  emit('update:modelValue', { ...localRange });
};

const quickSelect = (range) => {
  const today = new Date();
  const end = today.toISOString().slice(0, 10);
  const startDate = new Date(today);
  if (range === '30d') startDate.setDate(today.getDate() - 30);
  if (range === '90d') startDate.setDate(today.getDate() - 90);
  localRange.from = startDate.toISOString().slice(0, 10);
  localRange.to = end;
  emitChange();
};
</script>
