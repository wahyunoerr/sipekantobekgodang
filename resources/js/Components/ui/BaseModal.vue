<template>
    <transition
        enter="duration-300"
        enter-from="opacity-0"
        enter-to="opacity-100"
        leave="duration-200"
        leave-from="opacity-100"
        leave-to="opacity-0"
    >
        <div
            v-if="show"
            class="fixed inset-0 z-50 flex items-center justify-center"
            @click.self="close"
        >
            <!-- Backdrop -->
            <div
                class="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity opacity-0 enter-opacity-100 leave-opacity-0"
            ></div>

            <!-- Modal Panel -->
            <div
                class="relative w-full max-w-lg m-4 transform transition-all duration-300 scale-95 opacity-0 enter-scale-100 enter-opacity-100 leave-scale-95 leave-opacity-0"
            >
                <div
                    :class="[
                        'rounded-xl border border-neutral-200 bg-white shadow-xl overflow-hidden',
                        maxWidthClass,
                    ]"
                >
                    <!-- Header -->
                    <div v-if="$slots.header" class="px-6 py-4 border-b border-neutral-100">
                        <slot name="header" />
                    </div>

                    <!-- Body -->
                    <div class="px-6 py-5">
                        <slot />
                    </div>

                    <!-- Footer -->
                    <div
                        v-if="$slots.footer"
                        class="px-6 py-4 border-t border-neutral-100 bg-neutral-50 flex gap-3 justify-end"
                    >
                        <slot name="footer" />
                    </div>
                </div>
            </div>
        </div>
    </transition>
</template>

<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
    show: boolean;
    maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl";
}>();

const emit = defineEmits(["update:show", "close"]);

const close = () => {
    emit("update:show", false);
    emit("close");
};

const maxWidthClass = computed(() => {
    const sizes = {
        sm: "max-w-sm",
        md: "max-w-md",
        lg: "max-w-lg",
        xl: "max-w-xl",
        "2xl": "max-w-2xl",
    };
    return sizes[props.maxWidth ?? "lg"];
});
</script>

<style scoped>
/* Modal animations */
.modal-enter-active,
.modal-leave-active {
    transition: opacity 0.3s ease, transform 0.3s ease;
}
.modal-enter-from,
.modal-leave-to {
    opacity: 0;
    transform: scale(0.95);
}
</style>
