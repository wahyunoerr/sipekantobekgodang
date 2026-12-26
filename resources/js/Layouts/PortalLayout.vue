<script setup lang="ts">
import { computed, reactive, watch } from "vue";
import { usePage } from "@inertiajs/vue3";
import SiteHeader from "@/Components/landing/SiteHeader.vue";
import SiteFooter from "@/Components/landing/SiteFooter.vue";

interface FlashMessages {
    success?: string | null;
    info?: string | null;
    error?: string | null;
}

const props = withDefaults(
    defineProps<{
        fullBleed?: boolean;
    }>(),
    {
        fullBleed: false,
    },
);

const page = usePage();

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
    () => page.props.flash,
    () => {
        dismissedFlash.success = false;
        dismissedFlash.info = false;
        dismissedFlash.error = false;
    },
);

const visibleSuccess = computed(() => (dismissedFlash.success ? null : flash.value.success));
const visibleInfo = computed(() => (dismissedFlash.info ? null : flash.value.info));
const visibleError = computed(() => (dismissedFlash.error ? null : flash.value.error));

const currentPathname = computed(() => page.url.split("?")[0]);

const dismissFlash = (key: keyof typeof dismissedFlash) => {
    dismissedFlash[key] = true;
};
</script>

<template>
    <div class="flex min-h-screen flex-col bg-surface-50 text-neutral-900">
        <SiteHeader />
        <main
            :class="
                props.fullBleed
                    ? 'w-full min-w-0 flex-1 overflow-x-hidden'
                    : 'mx-auto w-full min-w-0 max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-10 lg:px-8'
            "
        >
            <div
                v-if="visibleSuccess || visibleInfo || visibleError"
                :class="
                    props.fullBleed
                        ? 'print:hidden mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8'
                        : 'print:hidden'
                "
            >
                <div v-if="visibleSuccess" role="status" class="mb-6 flex items-start justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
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
                <div v-if="visibleInfo" role="status" class="mb-6 flex items-start justify-between gap-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-900">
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
                <div v-if="visibleError" role="alert" class="mb-6 flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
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
            </div>
            <Transition name="page" mode="out-in">
                <div :key="currentPathname">
                    <slot />
                </div>
            </Transition>
        </main>
        <SiteFooter />
    </div>
</template>
