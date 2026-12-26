<script setup lang="ts">
import { ref, watch } from "vue";
import { type Requirement, type SubmissionFile } from "../presentation";

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = ["pdf", "jpg", "jpeg", "png"];
const ALLOWED_MIME_TYPES = ["application/pdf", "image/jpeg", "image/png"];

const props = withDefaults(
    defineProps<{
        modelValue: Record<number, File>;
        requirements: Requirement[];
        uploaded?: SubmissionFile[];
        errors?: Record<string, string | undefined>;
        disabled?: boolean;
        required?: boolean;
        markRequired?: boolean;
        pengajuanId?: number;
    }>(),
    {
        uploaded: () => [],
        errors: () => ({}),
        disabled: false,
        required: false,
        markRequired: false,
    },
);

const emit = defineEmits<{
    "select-file": [id: number, file: File];
    "remove-file": [id: number];
    "preview-file": [file: SubmissionFile];
}>();

const uploadFieldsRef = ref<HTMLElement | null>(null);
const clientErrors = ref<Record<number, string>>({});

watch(
    () => props.modelValue,
    (selectedFiles) => {
        const inputs = uploadFieldsRef.value?.querySelectorAll<HTMLInputElement>('input[type="file"]') ?? [];
        for (const input of inputs) {
            if (!selectedFiles[Number(input.dataset.requirementId)]) {
                input.value = "";
            }
        }
    },
    { deep: true, flush: "post" },
);

const findSavedFile = (requirementId: number): SubmissionFile | undefined => {
    return props.uploaded.find((file) => file.persyaratan_id === requirementId);
};

const getRequirementError = (requirementId: number): string | undefined => {
    return clientErrors.value[requirementId] || props.errors[`berkas.${requirementId}`];
};

const isAllowedFile = (file: File): boolean => {
    const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
    const extensionValid = ALLOWED_EXTENSIONS.includes(extension);
    const mimeValid = !file.type || ALLOWED_MIME_TYPES.includes(file.type);
    return extensionValid && mimeValid;
};

const formatFileSize = (bytes: number): string => {
    if (bytes < 1024 * 1024) {
        return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const handleSelectFile = (requirementId: number, event: Event) => {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) {
        return;
    }

    if (!isAllowedFile(file)) {
        clientErrors.value[requirementId] = "Format berkas tidak didukung. Gunakan PDF, JPG, atau PNG.";
        input.value = "";
        return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
        clientErrors.value[requirementId] = `Ukuran berkas melebihi batas maksimal 5 MB (${formatFileSize(file.size)}).`;
        input.value = "";
        return;
    }

    delete clientErrors.value[requirementId];
    emit("select-file", requirementId, file);
};

const handleRemoveFile = (requirementId: number) => {
    delete clientErrors.value[requirementId];
    emit("remove-file", requirementId);
};
</script>

<template>
    <div ref="uploadFieldsRef" class="space-y-4">
        <div
            v-for="requirement in requirements"
            :key="requirement.id"
            class="min-w-0 rounded-xl border border-neutral-200 bg-white p-4 sm:p-5"
        >
            <label :for="`requirement-${requirement.id}`" class="block text-sm font-semibold text-neutral-900">
                {{ requirement.name }}
                <span v-if="required || markRequired" aria-hidden="true" class="ml-0.5 text-red-500">*</span>
            </label>
            <p :id="`requirement-${requirement.id}-helper`" class="mt-1 text-xs leading-5 text-neutral-500">
                PDF, JPG, atau PNG. Maksimal 5 MB per berkas.
            </p>
            <input
                :id="`requirement-${requirement.id}`"
                :name="`berkas[${requirement.id}]`"
                :data-requirement-id="requirement.id"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                :required="required && !modelValue[requirement.id] && !findSavedFile(requirement.id)"
                :disabled="disabled"
                :aria-invalid="Boolean(getRequirementError(requirement.id)) || undefined"
                :aria-describedby="`requirement-${requirement.id}-helper${getRequirementError(requirement.id) ? ` requirement-${requirement.id}-error` : ''}`"
                class="mt-3 block w-full min-w-0 max-w-full text-sm text-neutral-600 file:mr-3 file:rounded-lg file:border-0 file:bg-primary-50 file:px-4 file:py-3 file:text-sm file:font-semibold file:text-primary-700 hover:file:bg-primary-100"
                @change="handleSelectFile(requirement.id, $event)"
            />

            <div
                v-if="modelValue[requirement.id]"
                class="mt-3 space-y-2 rounded-lg bg-primary-50 p-3"
            >
                <div class="flex min-w-0 items-start justify-between gap-3">
                    <p class="min-w-0 break-all text-sm text-primary-900">
                        <span class="font-semibold">Berkas dipilih:</span>
                        {{ modelValue[requirement.id].name }}
                        <span class="ml-1 text-xs text-primary-700">({{ formatFileSize(modelValue[requirement.id].size) }})</span>
                    </p>
                    <button
                        type="button"
                        :disabled="disabled"
                        class="shrink-0 rounded text-sm font-semibold text-red-700 hover:text-red-900 disabled:opacity-50"
                        :aria-label="`Hapus pilihan berkas ${requirement.name}`"
                        @click="handleRemoveFile(requirement.id)"
                    >
                        Hapus
                    </button>
                </div>
                <p
                    v-if="findSavedFile(requirement.id)"
                    class="inline-flex rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900"
                >
                    Akan mengganti berkas tersimpan saat disimpan
                </p>
            </div>

            <div
                v-if="findSavedFile(requirement.id)"
                class="mt-3 flex min-w-0 flex-col gap-2 rounded-lg border border-emerald-200 bg-emerald-50/50 p-3 sm:flex-row sm:items-center sm:justify-between"
            >
                <p class="min-w-0 break-all text-sm text-emerald-900">
                    <span class="font-semibold">Berkas tersimpan:</span>
                    {{ findSavedFile(requirement.id)?.nama_asli }}
                </p>
                <div v-if="pengajuanId" class="flex shrink-0 flex-wrap items-center gap-3">
                    <button
                        type="button"
                        class="rounded-lg text-sm font-semibold text-primary-700 hover:text-primary-900"
                        @click="emit('preview-file', findSavedFile(requirement.id)!)"
                    >
                        Pratinjau
                    </button>
                    <a
                        :href="route('pengajuan.berkas', [pengajuanId, findSavedFile(requirement.id)?.id])"
                        :aria-label="`Unduh berkas ${requirement.name}`"
                        class="rounded-lg text-sm font-semibold text-primary-700 hover:text-primary-900"
                    >
                        Unduh berkas
                    </a>
                </div>
            </div>
            <p v-else-if="!modelValue[requirement.id]" class="mt-3 text-sm text-neutral-500">
                Belum ada berkas dipilih.
            </p>
            <p
                v-if="getRequirementError(requirement.id)"
                :id="`requirement-${requirement.id}-error`"
                role="alert"
                class="mt-2 text-sm text-red-600"
            >
                {{ getRequirementError(requirement.id) }}
            </p>
        </div>
        <p
            v-if="requirements.length === 0"
            class="rounded-xl border border-dashed border-neutral-300 p-5 text-sm text-neutral-600"
        >
            Jenis surat ini tidak memerlukan berkas tambahan.
        </p>
    </div>
</template>
