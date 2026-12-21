<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { Head, Link, useForm, usePage } from '@inertiajs/vue3'
import PortalLayout from '@/Layouts/PortalLayout.vue'
import BaseButton from '@/Components/ui/BaseButton.vue'
import ApplicantFields from './Partials/ApplicantFields.vue'
import RequirementUploads from './Partials/RequirementUploads.vue'
import UploadProgress from '@/Components/ui/UploadProgress.vue'
import { applicantData, applicantFields, applicantValue, errorInputId, type Requirement } from './presentation'

const page = usePage()
const jenisSurat = computed(() => page.props.jenisSurat as { id: number; name: string; persyaratans: Requirement[] })
const step = ref(1)
const wizardForm = ref<HTMLFormElement | null>(null)

const form = useForm({
    jenis_surat_id: jenisSurat.value.id,
    step: 'biodata',
    data_pemohon: applicantData(),
    berkas: {} as Record<number, File>,
})

const steps = ['Biodata', 'Persyaratan', 'Tinjau']

function nextStep() {
    if (form.processing) return
    const activeSection = wizardForm.value?.querySelector('section')

    if (activeSection) {
        const fields = activeSection.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('[required]')

        for (const field of fields) {
            if (!field.reportValidity()) return
        }
    }

    if (step.value < 3) step.value += 1
}

function previousStep() {
    if (form.processing) return
    if (step.value > 1) step.value -= 1
}

async function focusError(key: string) {
    if (key.startsWith('data_pemohon')) step.value = 1
    if (key.startsWith('berkas')) step.value = 2
    await nextTick()
    document.getElementById(errorInputId(key))?.focus()
}

function submit() {
    if (form.processing) return
    form.post(route('pengajuan.store'), {
        onError: errors => focusError(Object.keys(errors)[0] || ''),
    })
}

const isLastStep = computed(() => step.value === 3)
</script>

<template>
    <Head :title="`Ajukan ${jenisSurat.name}`" />

    <PortalLayout>
        <div class="mx-auto max-w-5xl">
            <Link :href="route('pengajuan.riwayat')" class="mb-5 inline-flex rounded-lg text-sm font-semibold text-neutral-600 hover:text-primary-700">← Riwayat surat</Link>
            <div class="mb-6">
                <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Layanan Surat</p>
                <h1 class="mt-2 break-words text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">{{ jenisSurat.name }}</h1>
                <p class="mt-2 text-sm leading-6 text-neutral-600">Lengkapi pengajuan. Anda dapat meninjaunya sebelum dikirim ke admin.</p>
            </div>
            <ol aria-label="Langkah pengajuan" class="mb-6 grid grid-cols-3 gap-2 rounded-xl border border-neutral-200 bg-white p-3 sm:gap-4 sm:p-5">
                <li v-for="(label, index) in steps" :key="label" :aria-current="step === index + 1 ? 'step' : undefined" class="flex min-w-0 flex-col items-center gap-2 text-center sm:flex-row sm:text-left">
                    <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold" :class="step >= index + 1 ? 'bg-primary-600 text-white' : 'bg-neutral-100 text-neutral-500'">{{ index + 1 }}</span>
                    <span class="text-xs font-semibold sm:text-sm" :class="step === index + 1 ? 'text-neutral-900' : 'text-neutral-500'">{{ label }}</span>
                </li>
            </ol>

            <form ref="wizardForm" novalidate :aria-busy="form.processing" class="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-8" @submit.prevent="isLastStep ? submit() : nextStep()">
                <div v-if="Object.keys(form.errors).length" id="submission-errors" tabindex="-1" role="alert" class="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                    <p class="font-semibold">Pengajuan belum dapat disimpan</p>
                    <ul class="mt-2 space-y-1">
                        <li v-for="(message, key) in form.errors" :key="key"><button type="button" class="rounded text-left underline underline-offset-2" @click="focusError(String(key))">{{ message }}</button></li>
                    </ul>
                </div>
                <section v-if="step === 1">
                    <h2 class="text-xl font-semibold text-neutral-950">Biodata pemohon</h2>
                    <p class="mt-2 text-sm leading-6 text-neutral-600">Gunakan data sesuai identitas. Kolom bertanda * wajib dilengkapi.</p>
                    <ApplicantFields :model-value="form.data_pemohon" :errors="form.errors" :disabled="form.processing" required class="mt-6" @update-field="(key, value) => form.data_pemohon[key] = value" />
                </section>

                <section v-else-if="step === 2">
                    <h2 class="text-xl font-semibold text-neutral-950">Unggah persyaratan</h2>
                    <p class="mt-2 text-sm leading-6 text-neutral-600">Pastikan berkas jelas dan sesuai persyaratan yang diminta.</p>
                    <RequirementUploads :model-value="form.berkas" :requirements="jenisSurat.persyaratans || []" :errors="form.errors" :disabled="form.processing" required class="mt-6" @select-file="(id, file) => form.berkas[id] = file" @remove-file="id => delete form.berkas[id]" />
                </section>

                <section v-else>
                    <h2 class="text-xl font-semibold text-neutral-950">Tinjau pengajuan</h2>
                    <p class="mt-2 text-sm leading-6 text-neutral-600">Periksa kembali biodata dan berkas. Pengajuan akan disimpan sebagai draf terlebih dahulu.</p>
                    <dl class="mt-6 grid gap-4 sm:grid-cols-2">
                        <div v-for="field in applicantFields" :key="field.key" class="min-w-0 rounded-lg bg-neutral-50 p-4" :class="{ 'sm:col-span-2': field.fullWidth }">
                            <dt class="text-xs font-semibold text-neutral-500">{{ field.label }}</dt>
                            <dd class="mt-2 whitespace-pre-wrap break-words text-sm text-neutral-900">{{ applicantValue(form.data_pemohon, field.key) }}</dd>
                        </div>
                    </dl>
                    <h3 class="mt-6 text-sm font-semibold">Berkas yang akan disimpan</h3>
                    <ul class="mt-3 space-y-3">
                        <li v-for="requirement in jenisSurat.persyaratans" :key="requirement.id" class="rounded-lg border border-neutral-200 p-4 text-sm"><p class="font-semibold">{{ requirement.name }}</p><p class="mt-1 break-all text-neutral-600">{{ form.berkas[requirement.id]?.name || 'Belum dipilih' }}</p></li>
                    </ul>
                </section>

                <UploadProgress v-if="form.progress" :progress="form.progress.percentage" class="mt-6" />

                <div class="mt-6 flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:mt-8 sm:flex-row sm:justify-between sm:pt-6">
                    <button v-if="step > 1" type="button" :disabled="form.processing" class="btn-secondary w-full sm:w-auto" @click="previousStep">Kembali</button>
                    <span v-else></span>
                    <BaseButton type="submit" class="w-full sm:w-auto" :disabled="form.processing" :is-loading="form.processing">{{ form.processing ? 'Menyimpan draf...' : isLastStep ? 'Simpan draf' : 'Lanjut' }}</BaseButton>
                </div>
            </form>
        </div>
    </PortalLayout>
</template>
