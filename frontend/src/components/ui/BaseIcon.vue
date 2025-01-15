<template>
  <component
    :is="iconComponent"
    v-bind="attrsWithoutClass"
    :class="iconClasses"
    :style="sizeStyle"
    :stroke-width="strokeWidth"
    aria-hidden="true"
  />
</template>

<script setup>
import { computed, useAttrs } from 'vue';
import { getIcon } from '../../icons';

defineOptions({ inheritAttrs: false });

const props = defineProps({
  name: {
    type: String,
    required: true,
  },
  size: {
    type: [Number, String],
    default: 20,
  },
  strokeWidth: {
    type: Number,
    default: 1.5,
  },
});

const attrs = useAttrs();

const iconComponent = computed(() => getIcon(props.name));

const sizeStyle = computed(() => {
  const value = typeof props.size === 'number' ? `${props.size}px` : props.size;
  return {
    width: value,
    height: value,
  };
});

const iconClasses = computed(() => {
  const classAttr = attrs.class;
  if (!classAttr) {
    return 'base-icon';
  }

  return ['base-icon', classAttr];
});

const attrsWithoutClass = computed(() => {
  const { class: _class, ...rest } = attrs;
  return rest;
});
</script>
