<template>
  <teleport to="body">
    <div v-if="open" class="base-modal" role="dialog" aria-modal="true">
      <div class="base-modal__overlay" @click="$emit('close')" />
      <div class="base-modal__content surface">
        <header v-if="$slots.header || title" class="base-modal__header">
          <h3 v-if="title">{{ title }}</h3>
          <slot v-else name="header" />
          <button class="base-modal__close" type="button" @click="$emit('close')" aria-label="Close modal">
            ✕
          </button>
        </header>
        <div class="base-modal__body">
          <slot />
        </div>
        <footer v-if="$slots.footer" class="base-modal__footer">
          <slot name="footer" />
        </footer>
      </div>
    </div>
  </teleport>
</template>

<script setup>
defineProps({
  open: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: '',
  },
});

defineEmits(['close']);
</script>
