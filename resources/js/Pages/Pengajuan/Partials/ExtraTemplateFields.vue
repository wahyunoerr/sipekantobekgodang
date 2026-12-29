<script setup lang="ts">
import { computed } from "vue";

export interface TemplateFieldOption {
    value: string;
    label: string;
}

export interface TemplateFieldSchema {
    key: string;
    label: string;
    type: "text" | "textarea" | "date" | "select";
    required: boolean;
    placeholder?: string;
    options?: TemplateFieldOption[] | null;
    section?: string;
    max_length?: number;
}

export interface SuratTemplateSchema {
    name: string;
    document_title: string;
    code_path: string;
    variant: string;
    extra_fields: TemplateFieldSchema[];
}

interface ExtraTemplateFieldsProps {
    schema?: SuratTemplateSchema | null;
    modelValue: Record<string, string | undefined>;
    errors?: Record<string, string | undefined>;
    disabled?: boolean;
    markRequired?: boolean;
}

const props = withDefaults(defineProps<ExtraTemplateFieldsProps>(), {
    schema: null,
    errors: () => ({}),
    disabled: false,
    markRequired: false,
});

const emit = defineEmits<{
    (event: "update-field", key: string, value: string): void;
}>();

const groupedFields = computed(() => {
    const groups: Array<{ section: string; fields: TemplateFieldSchema[] }> = [];
    const bySection = new Map<string, TemplateFieldSchema[]>();

    for (const field of props.schema?.extra_fields ?? []) {
        const sectionName = field.section || "Keterangan Tambahan";
        let list = bySection.get(sectionName);
        if (!list) {
            list = [];
            bySection.set(sectionName, list);
            groups.push({ section: sectionName, fields: list });
        }
        list.push(field);
    }

    return groups;
});

const getFieldValue = (key: string): string => {
    const raw = props.modelValue[key];
    return typeof raw === "string" ? raw : "";
};

const getFieldError = (key: string): string | undefined => {
    return props.errors[`data_pemohon.${key}`] || props.errors[key];
};

const handleInput = (key: string, event: Event) => {
    const target = event.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
    emit("update-field", key, target.value);
};
</script>

<template>
    <div v-if="groupedFields.length > 0" class="space-y-6">
        <div
            v-for="group in groupedFields"
            :key="group.section"
            class="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm"
        >
            <div class="flex items-center justify-between border-b border-neutral-100 bg-gradient-to-r from-primary-50/70 to-neutral-50 px-4 py-3 sm:px-5">
                <div class="flex items-center gap-2.5">
                    <span class="h-4 w-1 rounded-full bg-primary-600" aria-hidden="true"></span>
                    <h3 class="text-sm font-semibold text-neutral-900">{{ group.section }}</h3>
                </div>
                <span class="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-neutral-600 ring-1 ring-neutral-200">
                    {{ group.fields.length }} isian
                </span>
            </div>
            <div class="grid gap-4 p-4 sm:grid-cols-2 sm:p-5">
                <div
                    v-for="field in group.fields"
                    :key="field.key"
                    :class="field.type === 'textarea' ? 'sm:col-span-2' : ''"
                >
                    <label :for="`extra-${field.key}`" class="label-base">
                        {{ field.label }}
                        <span v-if="markRequired && field.required" class="text-red-600">*</span>
                    </label>

                    <select
                        v-if="field.type === 'select'"
                        :id="`extra-${field.key}`"
                        :name="`data_pemohon[${field.key}]`"
                        :value="getFieldValue(field.key)"
                        :disabled="disabled"
                        class="input-base"
                        :class="getFieldError(field.key) ? 'border-red-400 focus:border-red-500 focus:ring-red-200' : ''"
                        @change="handleInput(field.key, $event)"
                    >
                        <option value="">— Pilih —</option>
                        <option
                            v-for="option in field.options || []"
                            :key="option.value"
                            :value="option.value"
                        >
                            {{ option.label }}
                        </option>
                    </select>

                    <textarea
                        v-else-if="field.type === 'textarea'"
                        :id="`extra-${field.key}`"
                        :name="`data_pemohon[${field.key}]`"
                        :value="getFieldValue(field.key)"
                        :placeholder="field.placeholder || ''"
                        :disabled="disabled"
                        rows="2"
                        class="input-base"
                        :class="getFieldError(field.key) ? 'border-red-400 focus:border-red-500 focus:ring-red-200' : ''"
                        @input="handleInput(field.key, $event)"
                    />

                    <input
                        v-else
                        :id="`extra-${field.key}`"
                        :name="`data_pemohon[${field.key}]`"
                        :type="field.type === 'date' ? 'date' : 'text'"
                        :value="getFieldValue(field.key)"
                        :placeholder="field.placeholder || ''"
                        :maxlength="field.max_length || 255"
                        :disabled="disabled"
                        class="input-base"
                        :class="getFieldError(field.key) ? 'border-red-400 focus:border-red-500 focus:ring-red-200' : ''"
                        @input="handleInput(field.key, $event)"
                    />

                    <p v-if="getFieldError(field.key)" role="alert" class="mt-1 text-xs text-red-600">
                        {{ getFieldError(field.key) }}
                    </p>
                </div>
            </div>
        </div>
    </div>
</template>
