<script setup lang="ts">
import { computed } from 'vue'
import { usePage } from '@inertiajs/vue3'
import SiteHeader from '@/Components/landing/SiteHeader.vue'
import SiteFooter from '@/Components/landing/SiteFooter.vue'

const page = usePage()
const success = computed(() => (page.props.flash as { success?: string } | undefined)?.success)
const info = computed(() => (page.props.flash as { info?: string } | undefined)?.info)
</script>

<template>
    <div class="flex min-h-screen flex-col bg-surface-50 text-neutral-900">
        <SiteHeader />
        <main class="mx-auto w-full min-w-0 max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
            <div v-if="success" role="status" class="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{{ success }}</div>
            <div v-if="info" role="status" class="mb-6 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-900">{{ info }}</div>
            <Transition name="page" mode="out-in">
                <slot />
            </Transition>
        </main>
        <SiteFooter />
    </div>
</template>
