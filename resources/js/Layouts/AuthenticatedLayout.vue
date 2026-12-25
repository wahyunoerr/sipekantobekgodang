<template>
    <div class="min-h-screen bg-surface-50">
        <Navigation :mobile-open="isMobileMenuOpen" @close="isMobileMenuOpen = false" />

        <div class="flex min-h-screen flex-col lg:pl-64">
            <Header @toggle-navigation="isMobileMenuOpen = !isMobileMenuOpen" />

            <main class="flex-1 bg-surface-50 pt-16">
                <div class="mx-auto max-w-7xl px-3 py-5 sm:px-6 sm:py-8 lg:px-8">
                    <div v-if="visibleSuccess" role="status" class="mb-5 flex items-start justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                        <span>{{ visibleSuccess }}</span>
                        <button
                            type="button"
                            class="shrink-0 rounded p-0.5 text-emerald-700 hover:bg-emerald-100"
                            aria-label="Tutup pesan sukses"
                            @click="dismissFlash('success')"
                        >
                            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    <div v-if="visibleInfo" role="status" class="mb-5 flex items-start justify-between gap-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-900">
                        <span>{{ visibleInfo }}</span>
                        <button
                            type="button"
                            class="shrink-0 rounded p-0.5 text-sky-700 hover:bg-sky-100"
                            aria-label="Tutup pesan informasi"
                            @click="dismissFlash('info')"
                        >
                            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    <div v-if="visibleError" role="alert" class="mb-5 flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                        <span>{{ visibleError }}</span>
                        <button
                            type="button"
                            class="shrink-0 rounded p-0.5 text-red-700 hover:bg-red-100"
                            aria-label="Tutup pesan kesalahan"
                            @click="dismissFlash('error')"
                        >
                            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    <div v-if="hasHeaderContent" class="page-header">
                        <div>
                            <slot name="header">
                                <h1 v-if="header" class="section-title">{{ header }}</h1>
                            </slot>
                            <slot name="description">
                                <p v-if="description" class="section-subtitle">{{ description }}</p>
                            </slot>
                        </div>
                    </div>

                    <Transition name="page" mode="out-in">
                        <div :key="currentPathname">
                            <slot />
                        </div>
                    </Transition>
                </div>
            </main>
        </div>
    </div>
</template>

<script setup lang="ts">
import Header from "@/Layouts/Header.vue";
import Navigation from "@/Layouts/Navigation.vue";
import { usePage } from "@inertiajs/vue3";
import { computed, reactive, ref, useSlots, watch } from "vue";

interface FlashMessages {
    success?: string | null;
    info?: string | null;
    error?: string | null;
}

const props = defineProps<{
    header?: string;
    description?: string;
}>();

const slots = useSlots();
const page = usePage();
const isMobileMenuOpen = ref(false);

const dismissedFlash = reactive<{
    success: boolean;
    info: boolean;
    error: boolean;
}>({
    success: false,
    info: false,
    error: false,
});

const flash = computed<FlashMessages>(() => {
    return (page.props.flash as FlashMessages | undefined) ?? {};
});

watch(
    () => flash.value.success,
    () => {
        dismissedFlash.success = false;
    },
);

watch(
    () => flash.value.info,
    () => {
        dismissedFlash.info = false;
    },
);

watch(
    () => flash.value.error,
    () => {
        dismissedFlash.error = false;
    },
);

const visibleSuccess = computed(() => (dismissedFlash.success ? null : flash.value.success));
const visibleInfo = computed(() => (dismissedFlash.info ? null : flash.value.info));
const visibleError = computed(() => (dismissedFlash.error ? null : flash.value.error));

const hasHeaderContent = computed(() => {
    return Boolean(slots.header || props.header || slots.description || props.description);
});

const currentPathname = computed(() => page.url.split("?")[0]);

const dismissFlash = (key: keyof typeof dismissedFlash) => {
    dismissedFlash[key] = true;
};
</script>
