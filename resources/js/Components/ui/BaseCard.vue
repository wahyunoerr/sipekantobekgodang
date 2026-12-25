<template>
    <div :class="['card-base', { 'p-6': padding }, additionalClass]">
        <slot />
    </div>
</template>

<script setup lang="ts">
withDefaults(
    defineProps<{
        additionalClass?: string;
        padding?: boolean;
    }>(),
    {
        padding: false,
    },
);
</script>
