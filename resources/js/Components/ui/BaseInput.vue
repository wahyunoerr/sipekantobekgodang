<template>
    <div class="mb-4">
        <label v-if="label" :for="id" class="label-base">
            {{ label }}
            <span v-if="required" class="ml-0.5 text-red-500">*</span>
        </label>

        <div class="relative mt-1">
            <input
                ref="inputRef"
                v-bind="$attrs"
                :id="id"
                :name="name"
                :type="type"
                :value="modelValue"
                :placeholder="placeholder"
                :required="required"
                :disabled="disabled"
                :aria-invalid="isInvalid || undefined"
                :aria-describedby="errorMessage && id ? `${id}-error` : undefined"
                :class="[
                    'input-base',
                    {
                        'border-red-500 focus:border-red-500 focus:ring-red-500': isInvalid,
                        'pl-10': hasPrepend,
                        'pr-10': hasAppend,
                    },
                    additionalClass,
                ]"
                @input="handleInput"
                @blur="handleBlur"
            />

            <span v-if="prefix" class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-neutral-400">
                {{ prefix }}
            </span>

            <span v-if="suffix" class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-neutral-400">
                {{ suffix }}
            </span>

            <template v-if="$slots.prepend">
                <span class="absolute bottom-0 left-0 top-0 flex items-center pl-3">
                    <slot name="prepend" />
                </span>
            </template>

            <template v-if="$slots.append">
                <span class="absolute bottom-0 right-0 top-0 flex items-center pr-3">
                    <slot name="append" />
                </span>
            </template>
        </div>

        <p
            v-if="errorMessage"
            :id="id ? `${id}-error` : undefined"
            role="alert"
            class="mt-1 block text-xs text-red-600"
        >
            {{ errorMessage }}
        </p>

        <div v-if="$slots.helper" class="mt-1 text-xs text-neutral-500">
            <slot name="helper" />
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, ref, useSlots } from "vue";

defineOptions({
    inheritAttrs: false,
});

const props = withDefaults(
    defineProps<{
        modelValue: string | number;
        label?: string;
        placeholder?: string;
        type?: string;
        id?: string;
        name?: string;
        required?: boolean;
        disabled?: boolean;
        hasError?: boolean;
        errorMessage?: string;
        prefix?: string;
        suffix?: string;
        additionalClass?: string;
    }>(),
    {
        type: "text",
        required: false,
        disabled: false,
        hasError: false,
    },
);

const emit = defineEmits<{
    "update:modelValue": [value: string];
    blur: [event: FocusEvent];
}>();

const slots = useSlots();
const inputRef = ref<HTMLInputElement | null>(null);

const isInvalid = computed(() => Boolean(props.hasError || props.errorMessage));
const hasPrepend = computed(() => Boolean(props.prefix || slots.prepend));
const hasAppend = computed(() => Boolean(props.suffix || slots.append));

const handleInput = (event: Event) => {
    emit("update:modelValue", (event.target as HTMLInputElement).value);
};

const handleBlur = (event: FocusEvent) => {
    emit("blur", event);
};

defineExpose({
    focus: () => inputRef.value?.focus(),
});
</script>
