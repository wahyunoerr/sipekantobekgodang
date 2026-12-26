<template>
    <div class="mb-4">
        <label v-if="label" :for="id" class="label-base">
            {{ label }}
            <span v-if="required || markRequired" aria-hidden="true" class="ml-0.5 text-red-500">*</span>
        </label>

        <div class="relative mt-1">
            <input
                ref="inputRef"
                v-bind="$attrs"
                :id="id"
                :name="name"
                :type="resolvedType"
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

            <template v-if="isPasswordType && !$slots.append && !suffix">
                <button
                    type="button"
                    class="absolute inset-y-0 right-0 flex items-center pr-3 text-neutral-400 transition-colors hover:text-neutral-700 focus:outline-none focus-visible:text-primary-600"
                    :disabled="disabled"
                    :aria-label="isPasswordVisible ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'"
                    :aria-pressed="isPasswordVisible"
                    @click="isPasswordVisible = !isPasswordVisible"
                >
                    <svg
                        v-if="!isPasswordVisible"
                        class="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                    >
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.483 7.769 7.164 5 12 5c4.837 0 8.518 2.769 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    <svg
                        v-else
                        class="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                    >
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                </button>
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
        markRequired?: boolean;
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
        markRequired: false,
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
const isPasswordVisible = ref(false);

const isPasswordType = computed(() => props.type === "password");
const resolvedType = computed(() => (isPasswordType.value && isPasswordVisible.value ? "text" : props.type));
const isInvalid = computed(() => Boolean(props.hasError || props.errorMessage));
const hasPrepend = computed(() => Boolean(props.prefix || slots.prepend));
const hasAppend = computed(() => Boolean(props.suffix || slots.append || isPasswordType.value));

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
