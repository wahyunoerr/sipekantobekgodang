<template>
    <div class="mb-4">
        <label v-if="label" :for="id" class="label-base">
            {{ label }}
            <span v-if="required" class="text-red-500 ml-0.5">*</span>
        </label>

        <div class="relative mt-1">
            <select
                :id="id"
                :name="name"
                :value="modelValue"
                :disabled="disabled"
                :class="[
                    'select-base',
                    { 'border-red-500 focus:ring-red-500 focus:border-red-500': hasError },
                    additionalClass,
                ]"
                @change="$emit('update:modelValue', $event.target.value)"
            >
                <option
                    v-if="placeholder"
                    :value=""
                    :disabled="true"
                    class="text-neutral-400"
                >
                    {{ placeholder }}
                </option>
                <option
                    v-for="(option, index) in options"
                    :key="index"
                    :value="option.value"
                >
                    {{ option.label }}
                </option>
            </select>

            <svg
                class="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 w-4 h-4 pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 9l-7 7-7-7"
                ></path>
            </svg>
        </div>

        <span v-if="errorMessage" class="mt-1 text-xs text-red-600">
            {{ errorMessage }}
        </span>

        <div v-if="$slots.helper" class="mt-1 text-xs text-neutral-500">
            <slot name="helper" />
        </div>
    </div>
</template>

<script setup lang="ts">
const props = defineProps<{
    modelValue: string | number;
    label?: string;
    placeholder?: string;
    id?: string;
    name?: string;
    required?: boolean;
    disabled?: boolean;
    options?: Array<{ value: string | number; label: string }>;
    hasError?: boolean;
    errorMessage?: string;
    additionalClass?: string;
}>();

const emit = defineEmits(["update:modelValue"]);
</script>

<style scoped></style>
