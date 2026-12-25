<script setup lang="ts">
import BaseInput from "@/Components/ui/BaseInput.vue";
import { applicantFields, type ApplicantData } from "../presentation";

const props = withDefaults(
    defineProps<{
        modelValue: ApplicantData;
        errors?: Record<string, string | undefined>;
        required?: boolean;
        disabled?: boolean;
    }>(),
    {
        errors: () => ({}),
        required: false,
        disabled: false,
    },
);

const emit = defineEmits<{
    "update-field": [key: keyof ApplicantData, value: string];
}>();

const updateField = (key: keyof ApplicantData, value: string | number) => {
    emit("update-field", key, String(value));
};

const getFieldError = (key: keyof ApplicantData): string | undefined => {
    return props.errors[`data_pemohon.${key}`];
};
</script>

<template>
    <div class="grid gap-x-6 gap-y-2 sm:grid-cols-2">
        <div
            v-for="field in applicantFields"
            :key="field.key"
            :class="{ 'sm:col-span-2': field.fullWidth }"
        >
            <template v-if="field.kind">
                <label :for="`applicant-${field.key}`" class="label-base">
                    {{ field.label }}
                    <span v-if="required && !field.optional" aria-hidden="true" class="text-red-500">*</span>
                    <span v-if="field.optional" class="font-normal text-neutral-500">(opsional)</span>
                </label>
                <select
                    v-if="field.kind === 'select'"
                    :id="`applicant-${field.key}`"
                    :name="`data_pemohon[${field.key}]`"
                    :value="modelValue[field.key]"
                    class="input-base"
                    :required="required && !field.optional"
                    :disabled="disabled"
                    :aria-invalid="Boolean(getFieldError(field.key)) || undefined"
                    :aria-describedby="getFieldError(field.key) ? `applicant-${field.key}-error` : undefined"
                    @change="updateField(field.key, ($event.target as HTMLSelectElement).value)"
                >
                    <option value="">Pilih jenis kelamin</option>
                    <option value="L">Laki-laki</option>
                    <option value="P">Perempuan</option>
                </select>
                <textarea
                    v-else
                    :id="`applicant-${field.key}`"
                    :name="`data_pemohon[${field.key}]`"
                    :value="modelValue[field.key]"
                    rows="3"
                    class="input-base"
                    :required="required && !field.optional"
                    :disabled="disabled"
                    :maxlength="field.maxLength"
                    :autocomplete="field.autocomplete"
                    :aria-invalid="Boolean(getFieldError(field.key)) || undefined"
                    :aria-describedby="getFieldError(field.key) ? `applicant-${field.key}-error` : undefined"
                    @input="updateField(field.key, ($event.target as HTMLTextAreaElement).value)"
                />
                <p
                    v-if="getFieldError(field.key)"
                    :id="`applicant-${field.key}-error`"
                    role="alert"
                    class="mt-1 text-sm text-red-600"
                >
                    {{ getFieldError(field.key) }}
                </p>
                <div class="mb-4" />
            </template>
            <BaseInput
                v-else
                :id="`applicant-${field.key}`"
                :name="`data_pemohon[${field.key}]`"
                :label="field.label"
                :type="field.type || 'text'"
                :model-value="modelValue[field.key]"
                :required="required && !field.optional"
                :disabled="disabled"
                :maxlength="field.maxLength"
                :inputmode="field.inputMode"
                :pattern="field.pattern"
                :autocomplete="field.autocomplete"
                :error-message="getFieldError(field.key)"
                @update:model-value="updateField(field.key, $event)"
            />
        </div>
    </div>
</template>
