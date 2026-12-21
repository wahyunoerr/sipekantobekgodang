<template>
    <div v-if="progress !== null && progress > 0 && progress < 100" class="w-full" role="progressbar" :aria-valuenow="progress" aria-valuemin="0" aria-valuemax="100">
        <div class="flex items-center justify-between text-xs text-neutral-600 mb-1">
            <span>Mengunggah berkas...</span>
            <span>{{ progress }}%</span>
        </div>
        <div class="h-2 bg-neutral-200 rounded-full overflow-hidden">
            <div
                class="h-full bg-primary-600 rounded-full transition-all duration-300 ease-out"
                :style="{ width: progress + '%' }"
            ></div>
        </div>
    </div>
</template>

<script setup lang="ts">
const props = defineProps<{
    progress: number | null;
}>();
</script>

<style scoped></style>