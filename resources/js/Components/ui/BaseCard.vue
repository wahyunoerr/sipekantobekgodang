<template>
    <div :class="['card-base', additionalClass]">
        <slot />
    </div>
</template>

<script setup lang="ts">
const props = defineProps<{
    additionalClass?: string;
    padding?: boolean;
}>();
</script>

<style scoped></style>
