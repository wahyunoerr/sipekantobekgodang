<template>
    <button
        :type="type"
        :class="[
            'btn-base transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
            variantClass,
            sizeClass,
            { 'pointer-events-none opacity-60': isLoading },
            additionalClass,
        ]"
        :disabled="isLoading || disabled"
        :aria-busy="isLoading || undefined"
        @click="emit('click', $event)"
    >
        <svg
            v-if="isLoading"
            class="mr-2 h-4 w-4 shrink-0 animate-spin"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
        >
            <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
            />
            <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
        </svg>
        <slot />
    </button>
</template>

<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(
    defineProps<{
        type?: "button" | "submit" | "reset";
        variant?: "primary" | "secondary" | "ghost" | "danger" | "outline";
        size?: "sm" | "md" | "lg";
        isLoading?: boolean;
        disabled?: boolean;
        additionalClass?: string;
    }>(),
    {
        type: "button",
        variant: "primary",
        size: "md",
        isLoading: false,
        disabled: false,
    },
);

const emit = defineEmits<{
    click: [event: MouseEvent];
}>();

const variantClass = computed(() => {
    switch (props.variant) {
        case "secondary":
            return "btn-secondary";
        case "ghost":
            return "btn-ghost";
        case "danger":
            return "btn-danger";
        case "outline":
            return "btn-outline";
        case "primary":
        default:
            return "btn-primary";
    }
});

const sizeClass = computed(() => {
    switch (props.size) {
        case "sm":
            return "btn-sm";
        case "lg":
            return "btn-lg";
        case "md":
        default:
            return "";
    }
});
</script>
