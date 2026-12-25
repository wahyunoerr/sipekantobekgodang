<template>
    <Transition
        enter-active-class="transition ease-out duration-200"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition ease-in duration-150"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
    >
        <div
            v-if="show"
            class="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            @click.self="close"
        >
            <div
                class="fixed inset-0 bg-neutral-950/50 backdrop-blur-sm"
                aria-hidden="true"
                @click="close"
            />

            <div
                :class="[
                    'relative z-10 w-full overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-xl',
                    maxWidthClass,
                ]"
            >
                <div
                    v-if="$slots.header"
                    class="flex items-start justify-between gap-4 border-b border-neutral-100 px-6 py-4"
                >
                    <div class="min-w-0 flex-1">
                        <slot name="header" />
                    </div>
                    <button
                        v-if="closeable"
                        type="button"
                        class="shrink-0 rounded-lg p-1 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700"
                        aria-label="Tutup dialog"
                        @click="close"
                    >
                        <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div class="px-6 py-5">
                    <slot />
                </div>

                <div
                    v-if="$slots.footer"
                    class="flex justify-end gap-3 border-t border-neutral-100 bg-neutral-50 px-6 py-4"
                >
                    <slot name="footer" />
                </div>
            </div>
        </div>
    </Transition>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted } from "vue";

const props = withDefaults(
    defineProps<{
        show: boolean;
        maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl";
        closeable?: boolean;
    }>(),
    {
        maxWidth: "lg",
        closeable: true,
    },
);

const emit = defineEmits<{
    "update:show": [value: boolean];
    close: [];
}>();

const close = () => {
    if (!props.closeable) {
        return;
    }

    emit("update:show", false);
    emit("close");
};

const handleKeydown = (event: KeyboardEvent) => {
    if (event.key === "Escape" && props.show && props.closeable) {
        close();
    }
};

onMounted(() => {
    document.addEventListener("keydown", handleKeydown);
});

onUnmounted(() => {
    document.removeEventListener("keydown", handleKeydown);
});

const maxWidthClass = computed(() => {
    const sizes: Record<NonNullable<typeof props.maxWidth>, string> = {
        sm: "max-w-sm",
        md: "max-w-md",
        lg: "max-w-lg",
        xl: "max-w-xl",
        "2xl": "max-w-2xl",
    };

    return sizes[props.maxWidth];
});
</script>
