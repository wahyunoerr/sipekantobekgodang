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
            :aria-labelledby="$slots.header ? modalTitleId : undefined"
            @click.self="close"
        >
            <div
                class="fixed inset-0 bg-neutral-950/50 backdrop-blur-sm"
                aria-hidden="true"
                @click="close"
            />

            <div
                ref="dialogPanelRef"
                tabindex="-1"
                :class="[
                    'relative z-10 flex max-h-[90vh] w-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-xl focus:outline-none',
                    maxWidthClass,
                ]"
            >
                <div
                    v-if="$slots.header"
                    class="flex shrink-0 items-start justify-between gap-4 border-b border-neutral-100 px-6 py-4"
                >
                    <div :id="modalTitleId" class="min-w-0 flex-1">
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

                <div class="overflow-y-auto px-6 py-5">
                    <slot />
                </div>

                <div
                    v-if="$slots.footer"
                    class="flex shrink-0 flex-wrap justify-end gap-3 border-t border-neutral-100 bg-neutral-50 px-6 py-4"
                >
                    <slot name="footer" />
                </div>
            </div>
        </div>
    </Transition>
</template>

<script setup lang="ts">
import { computed, getCurrentInstance, nextTick, onMounted, onUnmounted, ref, watch } from "vue";

const props = withDefaults(
    defineProps<{
        show: boolean;
        maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "4xl";
        closeable?: boolean;
        titleId?: string;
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

const instance = getCurrentInstance();
const modalTitleId = computed(() => props.titleId || `base-modal-title-${instance?.uid ?? 0}`);
const dialogPanelRef = ref<HTMLElement | null>(null);
let previouslyFocusedElement: HTMLElement | null = null;
let previousBodyOverflow = "";
let hasLockedBody = false;

const focusableSelector =
    'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const lockBodyScroll = () => {
    if (typeof document === "undefined" || hasLockedBody) {
        return;
    }
    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    hasLockedBody = true;
};

const unlockBodyScroll = () => {
    if (typeof document === "undefined" || !hasLockedBody) {
        return;
    }
    document.body.style.overflow = previousBodyOverflow;
    hasLockedBody = false;
};

const close = () => {
    if (!props.closeable) {
        return;
    }

    emit("update:show", false);
    emit("close");
};

const trapFocus = (event: KeyboardEvent) => {
    if (!dialogPanelRef.value) {
        return;
    }

    const focusableElements = Array.from(
        dialogPanelRef.value.querySelectorAll<HTMLElement>(focusableSelector),
    ).filter((element) => element.offsetParent !== null);

    if (focusableElements.length === 0) {
        event.preventDefault();
        dialogPanelRef.value.focus();
        return;
    }

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    const activeElement = document.activeElement as HTMLElement | null;

    if (event.shiftKey) {
        if (!activeElement || activeElement === firstElement || !dialogPanelRef.value.contains(activeElement)) {
            event.preventDefault();
            lastElement.focus();
        }
    } else if (!activeElement || activeElement === lastElement || !dialogPanelRef.value.contains(activeElement)) {
        event.preventDefault();
        firstElement.focus();
    }
};

const handleKeydown = (event: KeyboardEvent) => {
    if (!props.show) {
        return;
    }

    if (event.key === "Escape" && props.closeable) {
        event.preventDefault();
        close();
        return;
    }

    if (event.key === "Tab") {
        trapFocus(event);
    }
};

watch(
    () => props.show,
    (isOpen) => {
        if (typeof document === "undefined") {
            return;
        }

        if (isOpen) {
            previouslyFocusedElement = document.activeElement as HTMLElement | null;
            lockBodyScroll();
            nextTick(() => {
                const firstFocusable = dialogPanelRef.value
                    ? Array.from(dialogPanelRef.value.querySelectorAll<HTMLElement>(focusableSelector)).find(
                          (element) => element.offsetParent !== null,
                      )
                    : undefined;
                if (firstFocusable) {
                    firstFocusable.focus();
                } else {
                    dialogPanelRef.value?.focus();
                }
            });
        } else {
            unlockBodyScroll();
            previouslyFocusedElement?.focus?.();
            previouslyFocusedElement = null;
        }
    },
    { immediate: true },
);

onMounted(() => {
    document.addEventListener("keydown", handleKeydown);
});

onUnmounted(() => {
    document.removeEventListener("keydown", handleKeydown);
    unlockBodyScroll();
});

const maxWidthClass = computed(() => {
    const sizes: Record<NonNullable<typeof props.maxWidth>, string> = {
        sm: "max-w-sm",
        md: "max-w-md",
        lg: "max-w-lg",
        xl: "max-w-xl",
        "2xl": "max-w-2xl",
        "4xl": "max-w-4xl",
    };

    return sizes[props.maxWidth];
});
</script>
