<template>
    <span
        :class="[
            'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors',
            variantClasses,
            additionalClass,
        ]"
    >
        <slot />
    </span>
</template>

<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
    variant?: "primary" | "secondary" | "success" | "warning" | "danger" | "neutral";
    additionalClass?: string;
}>();

const variantClasses = computed(() => {
    switch (props.variant) {
        case "primary":
            return "bg-primary-100 text-primary-700";
        case "secondary":
            return "bg-neutral-100 text-neutral-600";
        case "success":
            return "bg-emerald-100 text-emerald-700";
        case "warning":
            return "bg-amber-100 text-amber-700";
        case "danger":
            return "bg-red-100 text-red-700";
        case "neutral":
        default:
            return "bg-neutral-100 text-neutral-600";
    }
});
</script>

<style scoped></style>
