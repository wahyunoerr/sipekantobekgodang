<template>
    <div class="mb-4">
        <label v-if="label" :for="id" class="label-base">
            {{ label }}
            <span v-if="required" class="text-red-500 ml-0.5">*</span>
        </label>

        <div class="relative mt-1">
            <input
                :id="id"
                :name="name"
                :type="type"
                :value="modelValue"
                :placeholder="placeholder"
                :class="[
                    'input-base',
                    { 'border-red-500 focus:ring-red-500 focus:border-red-500': hasError },
                    additionalClass,
                ]"
                @input="$emit('update:modelValue', $event.target.value)"
                @blur="$emit('blur', $event)"
                ref="input"
            />

            <span v-if="prefix" class="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-sm">
                {{ prefix }}
            </span>

            <span v-if="suffix" class="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 text-sm">
                {{ suffix }}
            </span>

            <template v-if="$slots.prepend">
                <span class="absolute left-0 top-0 bottom-0 flex items-center pl-3">
                    <slot name="prepend" />
                </span>
            </template>

            <template v-if="$slots.append">
                <span class="absolute right-0 top-0 bottom-0 flex items-center pr-3">
                    <slot name="append" />
                </span>
            </template>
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
import { ref } from "vue";

const props = defineProps<{
    modelValue: string | number;
    label?: string;
    placeholder?: string;
    type?: string;
    id?: string;
    name?: string;
    required?: boolean;
    hasError?: boolean;
    errorMessage?: string;
    prefix?: string;
    suffix?: string;
    additionalClass?: string;
}>();

const emit = defineEmits(["update:modelValue", "blur"]);

const input = ref<HTMLInputElement | null>(null);
</script>

<style scoped></style>
