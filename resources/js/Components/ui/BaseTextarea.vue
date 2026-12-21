<template>
    <div class="mb-4">
        <label v-if="label" :for="id" class="label-base">
            {{ label }}
            <span v-if="required" class="text-red-500 ml-0.5">*</span>
        </label>

        <div class="relative mt-1">
            <textarea
                :id="id"
                :name="name"
                :value="modelValue"
                :placeholder="placeholder"
                :rows="rows"
                :class="[
                    'textarea-base',
                    { 'border-red-500 focus:ring-red-500 focus:border-red-500': hasError },
                    additionalClass,
                ]"
                @input="$emit('update:modelValue', $event.target.value)"
                @blur="$emit('blur', $event)"
            />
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
    modelValue: string;
    label?: string;
    placeholder?: string;
    id?: string;
    name?: string;
    required?: boolean;
    rows?: number;
    hasError?: boolean;
    errorMessage?: string;
    additionalClass?: string;
}>();

const emit = defineEmits(["update:modelValue", "blur"]);
</script>

<style scoped></style>
