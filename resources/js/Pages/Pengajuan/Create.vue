<script setup lang="ts">
import { computed, nextTick, ref } from "vue";
import { Head, Link, useForm, usePage } from "@inertiajs/vue3";
import PortalLayout from "@/Layouts/PortalLayout.vue";
import BaseButton from "@/Components/ui/BaseButton.vue";
import UploadProgress from "@/Components/ui/UploadProgress.vue";
import ApplicantFields from "./Partials/ApplicantFields.vue";
import ExtraTemplateFields, { type SuratTemplateSchema } from "./Partials/ExtraTemplateFields.vue";
import RequirementUploads from "./Partials/RequirementUploads.vue";
import {
    applicantData,
    applicantFields,
    applicantValue,
    errorInputId,
    type ApplicantData,
    type Requirement,
} from "./presentation";

interface LetterTypeDetail {
    id: number;
    name: string;
    persyaratans: Requirement[];
}

const page = usePage();
const letterType = computed(() => page.props.jenisSurat as LetterTypeDetail);
const templateSchema = computed(() => (page.props.templateSchema as SuratTemplateSchema | null | undefined) ?? null);
const applicantDefaults = computed(() => (page.props.applicantDefaults as Record<string, string> | undefined) ?? {});
const referralForm = computed(
    () => (page.props.referralForm as { title: string; url: string; filename: string; size_label: string } | null | undefined) ?? null,
);
const currentStep = ref(1);

const stepKeys = ["biodata", "persyaratan", "tinjauan"] as const;
const stepLabels = ["Biodata", "Persyaratan", "Tinjau"];

const hasAutoFilledProfile = computed(() =>
    Boolean(applicantDefaults.value.nama || applicantDefaults.value.nik),
);

const initialFormData = (() => {
    const merged = {
        ...applicantData(applicantDefaults.value),
    } as Record<string, string>;

    for (const field of templateSchema.value?.extra_fields ?? []) {
        if (!(field.key in merged)) {
            merged[field.key] = applicantDefaults.value[field.key] ?? "";
        }
    }

    return merged as unknown as ApplicantData;
})();

const form = useForm({
    jenis_surat_id: letterType.value.id,
    step: "biodata" as (typeof stepKeys)[number],
    data_pemohon: initialFormData,
    berkas: {} as Record<number, File>,
});

const isLastStep = computed(() => currentStep.value === 3);

const missingBiodataLabels = computed(() => {
    const baseMissing = applicantFields
        .filter((field) => !field.optional && !form.data_pemohon[field.key]?.trim())
        .map((field) => field.label);

    const record = form.data_pemohon as unknown as Record<string, string>;
    const extraMissing = (templateSchema.value?.extra_fields ?? [])
        .filter((field) => field.required && !record[field.key]?.trim())
        .map((field) => field.label);

    return [...baseMissing, ...extraMissing];
});

const extraFieldReviewItems = computed(() => {
    const record = form.data_pemohon as unknown as Record<string, string>;

    return (templateSchema.value?.extra_fields ?? []).map((field) => {
        const rawValue = record[field.key]?.trim() || "";
        let displayValue = rawValue || "Belum diisi";

        if (rawValue && field.type === "select" && field.options) {
            displayValue = field.options.find((opt) => opt.value === rawValue)?.label ?? rawValue;
        }

        return {
            key: field.key,
            label: field.label,
            displayValue,
            isEmpty: !rawValue,
        };
    });
});

const missingRequirementLabels = computed(() => {
    return (letterType.value.persyaratans || [])
        .filter((requirement) => !form.berkas[requirement.id])
        .map((requirement) => requirement.name);
});

const goToStep = (stepNumber: number) => {
    if (form.processing || stepNumber < 1 || stepNumber > 3) {
        return;
    }

    currentStep.value = stepNumber;
    form.step = stepKeys[stepNumber - 1];
};

const goToNextStep = () => {
    if (currentStep.value < 3) {
        goToStep(currentStep.value + 1);
    }
};

const goToPreviousStep = () => {
    if (currentStep.value > 1) {
        goToStep(currentStep.value - 1);
    }
};

const focusErrorField = async (errorKey: string) => {
    if (errorKey.startsWith("data_pemohon")) {
        goToStep(1);
    } else if (errorKey.startsWith("berkas")) {
        goToStep(2);
    }

    await nextTick();
    document.getElementById(errorInputId(errorKey))?.focus();
};

const submitDraft = () => {
    if (form.processing) {
        return;
    }

    form.step = stepKeys[currentStep.value - 1];
    form.post(route("pengajuan.store"), {
        onError: (errors) => focusErrorField(Object.keys(errors)[0] || ""),
    });
};

const handleUpdateField = (key: keyof ApplicantData, value: string) => {
    form.data_pemohon[key] = value;
};

const handleUpdateExtraField = (key: string, value: string) => {
    (form.data_pemohon as Record<string, string>)[key] = value;
};

const handleSelectFile = (requirementId: number, file: File) => {
    form.berkas[requirementId] = file;
};

const handleRemoveFile = (requirementId: number) => {
    delete form.berkas[requirementId];
};
</script>

<template>
    <div>
        <Head :title="`Ajukan ${letterType.name}`" />

        <PortalLayout>
            <div class="mx-auto max-w-5xl">
                <Link
                    :href="route('pengajuan.riwayat')"
                    class="mb-5 inline-flex rounded-lg text-sm font-semibold text-neutral-600 hover:text-primary-700"
                >
                    ← Riwayat surat
                </Link>
                <div class="mb-6">
                    <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Layanan Surat</p>
                    <h1 class="mt-2 break-words text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                        {{ letterType.name }}
                    </h1>
                    <p class="mt-2 text-sm leading-6 text-neutral-600">
                        Anda dapat menyimpan draf di setiap langkah dan melengkapinya nanti sebelum dikirim ke admin.
                    </p>
                </div>

                <ol
                    aria-label="Langkah pengajuan"
                    class="mb-6 grid grid-cols-3 gap-2 rounded-xl border border-neutral-200 bg-white p-3 sm:gap-4 sm:p-5"
                >
                    <li
                        v-for="(label, index) in stepLabels"
                        :key="label"
                        :aria-current="currentStep === index + 1 ? 'step' : undefined"
                    >
                        <button
                            type="button"
                            :disabled="form.processing"
                            class="flex w-full min-w-0 flex-col items-center gap-2 rounded-lg p-1.5 text-center transition hover:bg-neutral-50 disabled:opacity-60 sm:flex-row sm:text-left"
                            @click="goToStep(index + 1)"
                        >
                            <span
                                class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold"
                                :class="
                                    currentStep >= index + 1
                                        ? 'bg-primary-600 text-white'
                                        : 'bg-neutral-100 text-neutral-500'
                                "
                            >
                                {{ index + 1 }}
                            </span>
                            <span
                                class="text-xs font-semibold sm:text-sm"
                                :class="currentStep === index + 1 ? 'text-neutral-900' : 'text-neutral-500'"
                            >
                                {{ label }}
                            </span>
                        </button>
                    </li>
                </ol>

                <form
                    novalidate
                    :aria-busy="form.processing"
                    class="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-8"
                    @submit.prevent="isLastStep ? submitDraft() : goToNextStep()"
                >
                    <div
                        v-if="Object.keys(form.errors).length"
                        id="submission-errors"
                        tabindex="-1"
                        role="alert"
                        class="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                    >
                        <p class="font-semibold">Pengajuan belum dapat disimpan</p>
                        <ul class="mt-2 space-y-1">
                            <li v-for="(message, errorKey) in form.errors" :key="errorKey">
                                <button
                                    type="button"
                                    class="rounded text-left underline underline-offset-2"
                                    @click="focusErrorField(String(errorKey))"
                                >
                                    {{ message }}
                                </button>
                            </li>
                        </ul>
                    </div>

                    <section v-if="currentStep === 1">
                        <h2 class="text-xl font-semibold text-neutral-950">Biodata pemohon</h2>
                        <p class="mt-2 text-sm leading-6 text-neutral-600">
                            Gunakan data sesuai identitas. Kolom bertanda * wajib dilengkapi sebelum pengajuan dikirim ke admin, tetapi boleh disimpan sementara sebagai draf.
                        </p>
                        <div
                            v-if="hasAutoFilledProfile"
                            class="mt-4 flex items-center gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50/80 px-4 py-2.5 text-xs font-medium text-emerald-900"
                        >
                            <svg class="h-4 w-4 shrink-0 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>Data identitas otomatis diisi dari profil akun Anda. Periksa kembali dan lengkapi isian khusus surat di bawah.</span>
                        </div>
                        <div
                            v-if="missingBiodataLabels.length > 0"
                            class="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-900"
                        >
                            <span class="font-semibold">Belum diisi ({{ missingBiodataLabels.length }} kolom wajib):</span>
                            {{ missingBiodataLabels.join(", ") }}
                        </div>
                        <ApplicantFields
                            :model-value="form.data_pemohon"
                            :errors="form.errors"
                            :disabled="form.processing"
                            :required="false"
                            mark-required
                            class="mt-6"
                            @update-field="handleUpdateField"
                        />

                        <div v-if="templateSchema && templateSchema.extra_fields.length > 0" class="mt-8 border-t border-neutral-200 pt-6">
                            <h3 class="text-base font-semibold text-neutral-900">
                                Isian Khusus {{ letterType.name }}
                            </h3>
                            <p class="mt-1 text-xs leading-5 text-neutral-500">
                                Kolom di bawah ini otomatis mengisi bagian kosong pada format surat resmi Kelurahan Tobekgodang (PDF &amp; Word).
                            </p>
                            <ExtraTemplateFields
                                :schema="templateSchema"
                                :model-value="form.data_pemohon as Record<string, string>"
                                :errors="form.errors"
                                :disabled="form.processing"
                                mark-required
                                class="mt-4"
                                @update-field="handleUpdateExtraField"
                            />
                        </div>
                    </section>

                    <section v-else-if="currentStep === 2">
                        <h2 class="text-xl font-semibold text-neutral-950">Unggah persyaratan</h2>
                        <p class="mt-2 text-sm leading-6 text-neutral-600">
                            Pastikan berkas jelas dan sesuai persyaratan yang diminta. Anda tetap bisa menyimpan draf meski berkas belum lengkap.
                        </p>
                        <div
                            v-if="referralForm"
                            class="mt-4 flex flex-col gap-3 rounded-xl border border-primary-200 bg-primary-50/70 p-4 sm:flex-row sm:items-center sm:justify-between"
                        >
                            <div>
                                <p class="text-sm font-semibold text-primary-950">
                                    Belum punya {{ referralForm.title }} dari RT/RW?
                                </p>
                                <p class="mt-0.5 text-xs leading-5 text-primary-900/80">
                                    Unduh formulir kosong (.docx, {{ referralForm.size_label }}), cetak &amp; minta tanda tangan RT/RW, lalu unggah di bawah.
                                    <Link :href="route('public.formulir-pengantar')" class="font-semibold underline underline-offset-2">
                                        Lihat semua formulir
                                    </Link>
                                </p>
                            </div>
                            <a
                                :href="referralForm.url"
                                :download="referralForm.filename"
                                class="btn-primary btn-sm shrink-0 whitespace-nowrap"
                            >
                                Unduh {{ referralForm.title }}
                            </a>
                        </div>
                        <div
                            v-if="missingRequirementLabels.length > 0"
                            class="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-900"
                        >
                            <span class="font-semibold">Berkas belum dipilih ({{ missingRequirementLabels.length }}):</span>
                            {{ missingRequirementLabels.join(", ") }}
                        </div>
                        <RequirementUploads
                            :model-value="form.berkas"
                            :requirements="letterType.persyaratans || []"
                            :errors="form.errors"
                            :disabled="form.processing"
                            :required="false"
                            mark-required
                            class="mt-6"
                            @select-file="handleSelectFile"
                            @remove-file="handleRemoveFile"
                        />
                    </section>

                    <section v-else>
                        <h2 class="text-xl font-semibold text-neutral-950">Tinjau pengajuan</h2>
                        <p class="mt-2 text-sm leading-6 text-neutral-600">
                            Periksa kembali biodata dan berkas. Pengajuan akan disimpan sebagai draf terlebih dahulu sebelum dikirim ke admin.
                        </p>

                        <div
                            v-if="missingBiodataLabels.length > 0 || missingRequirementLabels.length > 0"
                            class="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
                        >
                            <p class="font-semibold">Ringkasan kelengkapan sebelum pengiriman ke admin:</p>
                            <ul class="mt-2 list-disc space-y-1 pl-5 text-xs leading-5">
                                <li v-if="missingBiodataLabels.length > 0">
                                    Biodata wajib belum lengkap: {{ missingBiodataLabels.join(", ") }}
                                </li>
                                <li v-if="missingRequirementLabels.length > 0">
                                    Berkas wajib belum dipilih: {{ missingRequirementLabels.join(", ") }}
                                </li>
                            </ul>
                        </div>

                        <dl class="mt-6 grid gap-4 sm:grid-cols-2">
                            <div
                                v-for="field in applicantFields"
                                :key="field.key"
                                class="min-w-0 rounded-lg bg-neutral-50 p-4"
                                :class="{ 'sm:col-span-2': field.fullWidth }"
                            >
                                <dt class="text-xs font-semibold text-neutral-500">{{ field.label }}</dt>
                                <dd class="mt-2 whitespace-pre-wrap break-words text-sm text-neutral-900">
                                    {{ applicantValue(form.data_pemohon, field.key) }}
                                </dd>
                            </div>
                        </dl>
                        <div v-if="extraFieldReviewItems.length > 0" class="mt-6">
                            <h3 class="text-sm font-semibold text-neutral-900">Isian Khusus {{ letterType.name }}</h3>
                            <dl class="mt-3 grid gap-3 sm:grid-cols-2">
                                <div
                                    v-for="item in extraFieldReviewItems"
                                    :key="item.key"
                                    class="min-w-0 rounded-lg border border-primary-100 bg-primary-50/40 p-3.5"
                                >
                                    <dt class="text-xs font-semibold text-primary-800">{{ item.label }}</dt>
                                    <dd
                                        class="mt-1.5 whitespace-pre-wrap break-words text-sm"
                                        :class="item.isEmpty ? 'italic text-amber-700' : 'text-neutral-900'"
                                    >
                                        {{ item.displayValue }}
                                    </dd>
                                </div>
                            </dl>
                        </div>

                        <h3 class="mt-6 text-sm font-semibold">Berkas yang akan disimpan</h3>
                        <ul class="mt-3 space-y-3">
                            <li
                                v-for="requirement in letterType.persyaratans"
                                :key="requirement.id"
                                class="rounded-lg border border-neutral-200 p-4 text-sm"
                            >
                                <p class="font-semibold">{{ requirement.name }}</p>
                                <p class="mt-1 break-all text-neutral-600">
                                    {{ form.berkas[requirement.id]?.name || "Belum dipilih" }}
                                </p>
                            </li>
                        </ul>
                    </section>

                    <UploadProgress v-if="form.progress" :progress="form.progress.percentage" class="mt-6" />

                    <div class="mt-6 flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:pt-6">
                        <div class="flex flex-col-reverse gap-3 sm:flex-row">
                            <button
                                v-if="currentStep > 1"
                                type="button"
                                :disabled="form.processing"
                                class="btn-secondary w-full sm:w-auto"
                                @click="goToPreviousStep"
                            >
                                Kembali
                            </button>
                            <BaseButton
                                v-if="!isLastStep"
                                type="button"
                                variant="outline"
                                additional-class="w-full sm:w-auto"
                                :disabled="form.processing"
                                :is-loading="form.processing"
                                @click="submitDraft"
                            >
                                {{ form.processing ? "Menyimpan draf..." : "Simpan Draf" }}
                            </BaseButton>
                        </div>
                        <BaseButton
                            type="submit"
                            additional-class="w-full sm:w-auto"
                            :disabled="form.processing"
                            :is-loading="form.processing && isLastStep"
                        >
                            {{
                                form.processing && isLastStep
                                    ? "Menyimpan draf..."
                                    : isLastStep
                                      ? "Simpan Draf"
                                      : "Lanjut"
                            }}
                        </BaseButton>
                    </div>
                </form>
            </div>
        </PortalLayout>
    </div>
</template>
