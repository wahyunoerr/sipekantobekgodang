<script setup lang="ts">
import { Head, Link, usePage } from '@inertiajs/vue3'
import { computed } from 'vue'
import PortalLayout from '@/Layouts/PortalLayout.vue'
import { formatSubmissionDate, statusPresentation, type Submission } from './presentation'

const page = usePage()
const pengajuans = computed(() => (page.props.pengajuans as Submission[] | undefined) ?? [])
</script>

<template>
    <Head title="Riwayat Pengajuan" />
    <PortalLayout>
        <div class="mx-auto max-w-5xl">
            <Link :href="route('home')" class="mb-5 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-neutral-600 hover:text-primary-700">← Beranda</Link>
            <div class="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Layanan Surat</p>
                    <h1 class="mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">Riwayat pengajuan</h1>
                    <p class="mt-2 text-sm leading-6 text-neutral-600">Lanjutkan draf dan pantau proses pengajuan surat Anda.</p>
                </div>
                <Link :href="`${route('home')}#pelayanan`" class="btn-primary w-full shrink-0 sm:w-auto">Ajukan surat</Link>
            </div>

            <div class="mt-8 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm">
                <div v-if="pengajuans.length" class="border-b border-neutral-200 px-5 py-4 text-sm font-semibold text-neutral-700">{{ pengajuans.length }} pengajuan</div>
                <div v-for="item in pengajuans" :key="item.id" class="flex min-w-0 flex-col gap-4 border-b border-neutral-100 p-5 last:border-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-6">
                    <div class="min-w-0">
                        <p class="break-words font-semibold text-neutral-900">{{ item.jenis_surat?.name || 'Jenis surat belum tersedia' }}</p>
                        <p class="mt-2 text-sm text-neutral-500">Dibuat {{ formatSubmissionDate(item.created_at) }}</p>
                    </div>
                    <div class="flex shrink-0 flex-wrap items-center justify-between gap-3 sm:justify-end">
                        <span class="rounded-full px-3 py-1.5 text-xs font-semibold" :class="statusPresentation[item.status]?.classes || 'bg-neutral-100 text-neutral-700'">{{ statusPresentation[item.status]?.label || 'Status belum tersedia' }}</span>
                        <Link :href="route('pengajuan.show', item.id)" :aria-label="`Lihat detail ${item.jenis_surat?.name || 'pengajuan'}`" class="rounded-lg px-2 py-2 text-sm font-semibold text-primary-700 hover:bg-primary-50">{{ item.status === 'draft' ? 'Lanjutkan draf' : 'Lihat detail' }} →</Link>
                    </div>
                </div>
                <div v-if="!pengajuans.length" class="px-5 py-12 text-center sm:py-16">
                    <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                        <svg aria-hidden="true" class="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 3h7l5 5v13H5V3h2zm7 0v5h5M8 12h8M8 16h5" /></svg>
                    </div>
                    <h2 class="mt-5 text-lg font-semibold text-neutral-900">Belum ada pengajuan surat</h2>
                    <p class="mx-auto mt-2 max-w-sm text-sm leading-6 text-neutral-600">Pilih layanan yang dibutuhkan untuk mulai membuat pengajuan.</p>
                    <Link :href="`${route('home')}#pelayanan`" class="btn-primary mt-6 w-full sm:w-auto">Pilih layanan surat</Link>
                </div>
            </div>
        </div>
    </PortalLayout>
</template>
