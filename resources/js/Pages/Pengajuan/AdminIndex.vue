<script setup lang="ts">
import { Head, Link, router, usePage } from '@inertiajs/vue3'
import { ref } from 'vue'

const pengajuans = (usePage().props as any).pengajuans
const status = ref<Record<number, string>>({})
const notes = ref<Record<number, string>>({})
const errors = ref<Record<number, string>>({})

for (const item of pengajuans.data) {
    status.value[item.id] = item.status === 'submitted' ? 'processing' : 'approved'
    notes.value[item.id] = item.catatan_admin ?? ''
}

function statusOptions(item: any) {
    return item.status === 'submitted'
        ? [{ value: 'processing', label: 'Mulai diproses' }]
        : [
            { value: 'approved', label: 'Setujui' },
            { value: 'rejected', label: 'Tolak' },
        ]
}

function updateStatus(item: any) {
    errors.value[item.id] = ''

    router.patch(route('admin.pengajuan.status', item.id), {
        status: status.value[item.id],
        catatan_admin: notes.value[item.id],
    }, {
        preserveScroll: true,
        onError: (responseErrors) => {
            errors.value[item.id] = Object.values(responseErrors)[0] as string
        },
    })
}

function paginationLabel(label: string) {
    return label.replace('&laquo;', '').replace('&raquo;', '').trim()
}
</script>

<template>
    <Head title="Antrean Pengajuan" />
    <div class="min-h-screen bg-surface-50 p-3 sm:p-6 lg:p-10">
        <div class="mx-auto max-w-7xl">
            <h1 class="text-2xl font-bold text-neutral-950 sm:text-3xl">Antrean Pengajuan Surat</h1>

            <div class="mt-5 space-y-3 sm:hidden">
                <article v-for="item in pengajuans.data" :key="item.id" class="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm">
                    <p class="font-bold text-neutral-900">{{ item.user?.name }}</p>
                    <p class="mt-1 text-sm text-neutral-500">{{ item.jenis_surat?.name }}</p>
                    <p class="mt-2 text-xs font-semibold uppercase text-neutral-500">Status: {{ item.status }}</p>
                    <Link :href="route('pengajuan.show', item.id)" class="mt-3 inline-flex text-sm font-semibold text-primary-600">Tinjau dan koreksi</Link>
                    <select v-model="status[item.id]" class="input-base mt-4 py-2">
                        <option v-for="option in statusOptions(item)" :key="option.value" :value="option.value">{{ option.label }}</option>
                    </select>
                    <textarea v-if="status[item.id] === 'rejected'" v-model="notes[item.id]" class="input-base mt-3" rows="3" placeholder="Alasan penolakan (wajib diisi)"></textarea>
                    <p v-if="errors[item.id]" class="mt-2 text-sm text-red-600">{{ errors[item.id] }}</p>
                    <button type="button" class="btn-primary mt-3 w-full py-2.5" @click="updateStatus(item)">Simpan status</button>
                </article>
                <div v-if="!pengajuans.data?.length" class="rounded-xl border border-dashed border-neutral-300 bg-white py-12 text-center text-neutral-500">Belum ada pengajuan.</div>
            </div>

            <div class="mt-8 hidden overflow-x-auto rounded-xl border border-neutral-200 bg-white shadow-sm sm:block">
                <table class="min-w-full divide-y divide-neutral-200">
                    <thead class="bg-neutral-50 text-left text-xs uppercase text-neutral-500"><tr><th class="px-5 py-3">Pemohon</th><th class="px-5 py-3">Jenis Surat</th><th class="px-5 py-3">Status</th><th class="px-5 py-3 text-right">Aksi</th></tr></thead>
                    <tbody class="divide-y divide-neutral-100">
                        <tr v-for="item in pengajuans.data" :key="item.id">
                            <td class="px-5 py-4 font-medium">
                                {{ item.user?.name }}
                                <p v-if="item.catatan_admin" class="mt-1 max-w-xs truncate text-xs font-normal text-neutral-500">{{ item.catatan_admin }}</p>
                            </td>
                            <td class="px-5 py-4">{{ item.jenis_surat?.name }}</td>
                            <td class="px-5 py-4">
                                <p class="mb-2 text-xs font-semibold uppercase text-neutral-500">{{ item.status }}</p>
                                <select v-model="status[item.id]" class="input-base py-2">
                                    <option v-for="option in statusOptions(item)" :key="option.value" :value="option.value">{{ option.label }}</option>
                                </select>
                                <textarea v-if="status[item.id] === 'rejected'" v-model="notes[item.id]" class="input-base mt-2" rows="2" placeholder="Alasan penolakan (wajib diisi)"></textarea>
                                <p v-if="errors[item.id]" class="mt-2 text-sm text-red-600">{{ errors[item.id] }}</p>
                            </td>
                            <td class="px-5 py-4 text-right">
                                <div class="flex items-center justify-end gap-3">
                                    <Link :href="route('pengajuan.show', item.id)" class="text-sm font-semibold text-primary-600">Tinjau</Link>
                                    <button type="button" class="btn-primary py-2" @click="updateStatus(item)">Simpan</button>
                                </div>
                            </td>
                        </tr>
                        <tr v-if="!pengajuans.data?.length"><td colspan="4" class="px-5 py-12 text-center text-neutral-500">Belum ada pengajuan.</td></tr>
                    </tbody>
                </table>
            </div>

            <nav v-if="pengajuans.last_page > 1" class="mt-5 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination">
                <template v-for="link in pengajuans.links" :key="link.label">
                    <Link
                        v-if="link.url"
                        :href="link.url"
                        preserve-scroll
                        class="rounded-lg border px-3 py-2 text-sm"
                        :class="link.active ? 'border-primary-600 bg-primary-600 text-white' : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'"
                    >
                        {{ paginationLabel(link.label) }}
                    </Link>
                    <span v-else class="rounded-lg border border-neutral-200 px-3 py-2 text-sm text-neutral-400">
                        {{ paginationLabel(link.label) }}
                    </span>
                </template>
            </nav>
        </div>
    </div>
</template>
