<template>
  <teleport to="body">
    <div class="toast-stack">
      <transition-group name="toast" tag="div">
        <article
          v-for="toast in toasts"
          :key="toast.id"
          class="toast"
          :class="`toast--${toast.variant}`"
          role="status"
        >
          <div class="toast__content">
            <p class="toast__message">{{ toast.message }}</p>
            <p v-if="toast.description" class="toast__description">{{ toast.description }}</p>
          </div>
          <button class="toast__dismiss" type="button" @click="dismiss(toast.id)">
            <span aria-hidden="true">✕</span>
            <span class="sr-only">Dismiss</span>
          </button>
        </article>
      </transition-group>
    </div>
  </teleport>
</template>

<script setup>
import { useNotifications } from '../../composables/useNotifications';

const { toasts, dismiss } = useNotifications();
</script>
