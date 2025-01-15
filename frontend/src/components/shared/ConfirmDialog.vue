<template>
  <BaseModal :open="open" :title="title" size="sm" @close="$emit('cancel')">
    <div class="confirm-dialog">
      <p>{{ message }}</p>
      <footer class="confirm-dialog__actions">
        <BaseButton variant="ghost" @click="$emit('cancel')">Cancel</BaseButton>
        <BaseButton variant="danger" @click="$emit('confirm')" :loading="loading">
          {{ confirmLabel }}
        </BaseButton>
      </footer>
    </div>
  </BaseModal>
</template>

<script setup>
import BaseButton from '../../components/ui/BaseButton.vue';
import BaseModal from '../../components/ui/BaseModal.vue';
import '../../assets/styles/components/shared/confirm-dialog.css';

defineProps({
  open: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: 'Confirm action',
  },
  message: {
    type: String,
    default: 'Are you sure you want to proceed?',
  },
  confirmLabel: {
    type: String,
    default: 'Confirm',
  },
  loading: {
    type: Boolean,
    default: false,
  },
});

defineEmits(['confirm', 'cancel']);
</script>
