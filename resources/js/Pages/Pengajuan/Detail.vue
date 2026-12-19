<script setup lang="ts">
import { Head, Link, useForm, usePage } from '@inertiajs/vue3'
import { computed, nextTick, ref } from 'vue'
import PortalLayout from '@/Layouts/PortalLayout.vue'
import BaseButton from '@/Components/ui/BaseButton.vue'
import ApplicantFields from './Partials/ApplicantFields.vue'
import RequirementUploads from './Partials/RequirementUploads.vue'
import UploadProgress from '@/Components/ui/UploadProgress.vue'
import {
    applicantData,
    applicantFields,
    applicantValue,
    errorInputId,
    formatSubmissionDate,
    formatLogData,
    logActionColors,
    logActionLabels,
    statusPresentation,
    type Submission,
} from './presentation'

const page = usePage()
const pengajuan = computed(() => page.props.pengajuan as Submission)
const canEditRequestData = computed(() => Boolean(page.props.canEditRequestData))
const canSubmit = computed(() => Boolean(page.props.canSubmit))
const operation = ref<'save' | 'submit' | null>(null)
const activeTab = ref<'detail' | 'history'>('detail')
const form = useForm({
    data_pemohon: applicantData(pengajuan.value.data_pemohon),
    berkas: {} as Record<number, File>,
})

async function focusError(key: string) {
    await nextTick()
    document.getElementById(errorInputId(key))?.focus()
}

function saveDraft() {
    if (form.processing || (!canEditRequestData.value && !canSubmit.value)) return
    operation.value = 'save'
    form.transform(data => canEditRequestData.value ? { data_pemohon: data.data_pemohon } : data)
    const options = {
        preserveScroll: true,
        onSuccess: () => form.reset('berkas'),
        onError: (errors: Record<string, string>) => focusError(Object.keys(errors)[0] || ''),
        onFinish: () => { operation.value = null },
    }

    if (canEditRequestData.value) form.patch(route('admin.pengajuan.data', pengajuan.value.id), options)
    else form.post(route('pengajuan.update', pengajuan.value.id), options)
}

function submitToAdmin() {
    if (form.processing || !canSubmit.value || Object.keys(form.berkas).length) return
    operation.value = 'submit'
    form.transform(data => ({ data_pemohon: data.data_pemohon }))
    form.post(route('pengajuan.submit', pengajuan.value.id), {
        preserveScroll: true,
        onError: errors => focusError(Object.keys(errors)[0] || ''),
        onFinish: () => { operation.value = null },
    })
}
</script>

<template>
    <Head title="Detail Pengajuan" />
    <PortalLayout>
        <div class="mx-auto max-w-5xl">
            <Link :href="route('pengajuan.riwayat')" class="mb-5 inline-flex rounded-lg text-sm font-semibold text-neutral-600 hover:text-primary-700">← Riwayat surat</Link>
            <div class="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div class="min-w-0">
                    <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Detail Pengajuan</p>
                    <h1 class="mt-2 break-words text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">{{ pengajuan.jenis_surat?.name || 'Pengajuan surat' }}</h1>
                </div>
                <span class="shrink-0 rounded-full px-4 py-2 text-sm font-semibold" :class="statusPresentation[pengajuan.status]?.classes || 'bg-neutral-100 text-neutral-700'">{{ statusPresentation[pengajuan.status]?.label || 'Status belum tersedia' }}</span>
            </div>

            <!-- Tabs -->
            <div class="mt-6 border-b border-neutral-200">
                <nav class="flex gap-1" aria-label="Tab navigasi detail pengajuan">
                    <button
                        type="button"
                        :class="[
                            'px-4 py-3 text-sm font-semibold rounded-t-lg border-b-2 transition-colors',
                            activeTab === 'detail'
                                ? 'border-primary-600 text-primary-600'
                                : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300',
                        ]"
                        @click="activeTab = 'detail'"
                        :aria-selected="activeTab === 'detail'"
                        role="tab"
                    >
                        Detail
                    </button>
                    <button
                        type="button"
                        :class="[
                            'px-4 py-3 text-sm font-semibold rounded-t-lg border-b-2 transition-colors',
                            activeTab === 'history'
                                ? 'border-primary-600 text-primary-600'
                                : 'border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300',
                        ]"
                        @click="activeTab = 'history'"
                        :aria-selected="activeTab === 'history'"
                        role="tab"
                    >
                        Riwayat Perubahan
                        <span v-if="pengajuan.logs?.length" class="ml-2 px-2 py-0.5 text-xs font-medium bg-neutral-100 text-neutral-600 rounded-full">{{ pengajuan.logs.length }}</span>
                    </button>
                </nav>
            </div>

            <div v-if="Object.keys(form.errors).length" id="submission-errors" tabindex="-1" role="alert" class="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                <p class="font-semibold">Periksa kembali pengajuan</p>
                <ul class="mt-2 space-y-1"><li v-for="(message, key) in form.errors" :key="key"><button type="button" class="rounded text-left underline underline-offset-2" @click="focusError(String(key))">{{ message }}</button></li></ul>
            </div>

            <!-- Detail Tab -->
            <div v-show="activeTab === 'detail'" role="tabpanel" aria-labelledby="detail-tab">
                <dl class="mt-6 grid gap-4 rounded-xl border border-neutral-200 bg-white p-5 sm:grid-cols-2 sm:p-6">
                    <div><dt class="text-xs font-semibold text-neutral-500">Tanggal dibuat</dt><dd class="mt-2 text-sm font-medium text-neutral-900">{{ formatSubmissionDate(pengajuan.created_at, true) }}</dd></div>
                    <div><dt class="text-xs font-semibold text-neutral-500">Tanggal dikirim</dt><dd class="mt-2 text-sm font-medium text-neutral-900">{{ pengajuan.submitted_at ? formatSubmissionDate(pengajuan.submitted_at, true) : 'Belum dikirim' }}</dd></div>
                    <div v-if="pengajuan.nomor_surat" class="sm:col-span-2"><dt class="text-xs font-semibold text-neutral-500">Nomor Surat</dt><dd class="mt-2 text-sm font-medium text-neutral-900 font-mono">{{ pengajuan.nomor_surat }}</dd></div>
                </dl>
                <div v-if="pengajuan.catatan_admin" class="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4">
                    <p class="text-sm font-semibold text-amber-900">Catatan admin</p>
                    <p class="mt-1 whitespace-pre-wrap text-sm text-amber-800">{{ pengajuan.catatan_admin }}</p>
                </div>
                <section v-if="canEditRequestData || canSubmit" class="mt-6 rounded-xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-8">
                    <h2 class="text-xl font-semibold text-neutral-950">{{ canEditRequestData ? 'Periksa biodata pemohon' : 'Lengkapi draf pengajuan' }}</h2>
                    <p class="mt-2 text-sm leading-6 text-neutral-600">{{ canEditRequestData ? 'Koreksi data yang akan digunakan untuk membuat surat.' : 'Simpan perubahan biodata dan berkas sebelum mengirim pengajuan ke admin.' }}</p>
                    <form novalidate :aria-busy="form.processing" class="mt-6" @submit.prevent="saveDraft">
                        <ApplicantFields :model-value="form.data_pemohon" :errors="form.errors" :disabled="form.processing" @update-field="(key, value) => form.data_pemohon[key] = value" />
                        <section v-if="canSubmit" class="mt-4 border-t border-neutral-200 pt-6">
                            <h3 class="text-base font-semibold text-neutral-900">Berkas persyaratan</h3>
                            <RequirementUploads :model-value="form.berkas" :requirements="pengajuan.jenis_surat?.persyaratans || []" :uploaded="pengajuan.berkas || []" :pengajuan-id="pengajuan.id" :errors="form.errors" :disabled="form.processing" class="mt-4" @select-file="(id, file) => form.berkas[id] = file" @remove-file="id => delete form.berkas[id]" />
                        </section>
                        <UploadProgress v-if="form.progress" :progress="form.progress.percentage" class="mt-5" />
                        <div class="mt-6 flex flex-col gap-3 border-t border-neutral-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
                            <BaseButton type="submit" variant="secondary" class="w-full sm:w-auto" :disabled="form.processing" :is-loading="form.processing && operation === 'save'">{{ form.processing && operation === 'save' ? 'Menyimpan perubahan...' : canEditRequestData ? 'Simpan koreksi' : 'Simpan perubahan' }}</BaseButton>
                            <p v-if="form.recentlySuccessful" role="status" class="text-sm text-emerald-800">Perubahan tersimpan.</p>
                            <BaseButton v-if="canSubmit" type="button" class="w-full sm:w-auto" :disabled="form.processing || Boolean(Object.keys(form.berkas).length)" :is-loading="form.processing && operation === 'submit'" @click="submitToAdmin">{{ form.processing && operation === 'submit' ? 'Mengirim pengajuan...' : 'Kirim ke admin' }}</BaseButton>
                        </div>
                        <p v-if="canSubmit && Object.keys(form.berkas).length" class="mt-3 text-sm leading-6 text-amber-800">Simpan berkas yang baru dipilih sebelum mengirim pengajuan.</p>
                    </form>
                </section>
                <section v-else class="mt-6 rounded-xl border border-neutral-200 bg-white p-5 sm:p-8">
                    <h2 class="text-xl font-semibold text-neutral-950">Biodata pemohon</h2>
                    <dl class="mt-5 grid gap-4 sm:grid-cols-2">
                        <div v-for="field in applicantFields" :key="field.key" class="min-w-0 rounded-lg bg-neutral-50 p-4" :class="{ 'sm:col-span-2': field.fullWidth }">
                            <dt class="text-xs font-semibold text-neutral-500">{{ field.label }}</dt>
                            <dd class="mt-2 whitespace-pre-wrap break-words text-sm text-neutral-900">{{ applicantValue(pengajuan.data_pemohon, field.key) }}</dd>
                        </div>
                    </dl>
                </section>
                <section v-if="!canSubmit" class="mt-6 rounded-xl border border-neutral-200 bg-white p-5 sm:p-8">
                    <h2 class="text-xl font-semibold text-neutral-950">Berkas persyaratan</h2>
                    <ul v-if="pengajuan.berkas?.length" class="mt-4 divide-y divide-neutral-200 rounded-lg border border-neutral-200">
                        <li v-for="berkas in pengajuan.berkas" :key="berkas.id" class="flex min-w-0 flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                            <div class="min-w-0">
                                <p class="break-all font-medium text-neutral-900">{{ berkas.nama_asli }}</p>
                                <p class="mt-1 text-sm text-neutral-500">{{ berkas.persyaratan?.name || berkas.mime_type }}</p>
                            </div>
                            <a
                                :href="route('pengajuan.berkas', [pengajuan.id, berkas.id])"
                                class="shrink-0 rounded-lg px-2 py-2 text-sm font-semibold text-primary-700 hover:bg-primary-50"
                            >
                                Unduh berkas
                            </a>
                        </li>
                    </ul>
                    <p v-else class="mt-3 text-sm text-neutral-500">Belum ada berkas yang diunggah.</p>
                </section>
            </div>

            <!-- History Tab -->
            <div v-show="activeTab === 'history'" role="tabpanel" aria-labelledby="history-tab" class="mt-6">
                <section class="rounded-xl border border-neutral-200 bg-white">
                    <div class="border-b border-neutral-200 px-5 py-4">
                        <h2 class="text-xl font-semibold text-neutral-950">Riwayat Perubahan</h2>
                        <p class="mt-1 text-sm text-neutral-600">Catatan aktivitas pada pengajuan ini, termasuk pembuatan, pengiriman, perubahan data, unggah berkas, dan keputusan admin.</p>
                    </div>
                    <div v-if="pengajuan.logs?.length" class="divide-y divide-neutral-200 p-5">
                        <div v-for="log in pengajuan.logs" :key="log.id" class="py-4 first:pt-0 last:pb-0">
                            <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                <div class="flex items-center gap-3">
                                    <span
                                        class="shrink-0 rounded-full px-3 py-1 text-xs font-semibold border"
                                        :class="logActionColors[log.action] || 'bg-neutral-100 text-neutral-700 border-neutral-200'"
                                    >
                                        {{ logActionLabels[log.action] || log.action }}
                                    </span>
                                    <time class="text-sm text-neutral-500 whitespace-nowrap">{{ formatSubmissionDate(log.created_at, true) }}</time>
                                </div>
                                <div v-if="log.user" class="flex items-center gap-2 text-sm text-neutral-500">
                                    <span class="font-medium text-neutral-700">{{ log.user.name }}</span>
                                </div>
                            </div>
                            <div v-if="log.old_data || log.new_data" class="mt-3 text-sm">
                                <div v-if="log.old_data" class="mb-2">
                                    <p class="font-medium text-neutral-700">Sebelumnya:</p>
                                    <pre class="mt-1 whitespace-pre-wrap text-neutral-600 bg-neutral-50 rounded-lg p-3 font-mono text-xs overflow-x-auto">{{ formatLogData(log.old_data) }}</pre>
                                </div>
                                <div v-if="log.new_data">
                                    <p class="font-medium text-neutral-700">Menjadi:</p>
                                    <pre class="mt-1 whitespace-pre-wrap text-neutral-600 bg-neutral-50 rounded-lg p-3 font-mono text-xs overflow-x-auto">{{ formatLogData(log.new_data) }}</pre>
                                </div>
                            </div>
                            <div v-else class="mt-3 text-sm text-neutral-500">Tidak ada detail perubahan.</div>
                        </div>
                    </div>
                    <div v-else class="px-5 py-12 text-center">
                        <p class="text-neutral-500">Belum ada riwayat perubahan untuk pengajuan ini.</p>
                    </div>
                </section>
            </div>
        </div>
    </PortalLayout>
</template>
