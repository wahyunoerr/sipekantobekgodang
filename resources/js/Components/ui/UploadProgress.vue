<template>
    <div
        v-if="typeof progress === 'number' && progress > 0 && progress < 100"
        class="w-full"
        role="progressbar"
        :aria-valuenow="progress"
        aria-valuemin="0"
        aria-valuemax="100"
    >
        <div class="mb-1 flex items-center justify-between text-xs text-neutral-600">
            <span>Mengunggah berkas...</span>
            <span>{{ progress }}%</span>
        </div>
        <div class="h-2 overflow-hidden rounded-full bg-neutral-200">
            <div
                class="h-full rounded-full bg-primary-600 transition-all duration-300 ease-out"
                :style="{ width: `${progress}%` }"
            />
        </div>
    </div>
</template>

<script setup lang="ts">
defineProps<{
    progress?: number | null;
}>();
</script>
