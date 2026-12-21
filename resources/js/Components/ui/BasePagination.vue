<template>
    <div v-if="links.length > 1" class="flex flex-col sm:flex-row justify-between items-center gap-3">
        <div class="text-sm text-neutral-500">
            <span class="font-medium text-neutral-700">{{ from }}</span>
            to
            <span class="font-medium text-neutral-700">{{ to }}</span>
            of
            <span class="font-medium text-neutral-700">{{ total }}</span>
            results
        </div>

        <div class="flex items-center gap-1">
            <button
                :disabled="pagination.current_page <= 1"
                @click="changePage(pagination.current_page - 1)"
                class="px-3 py-2 rounded-lg border border-neutral-300 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-50 disabled:pointer-events-none"
            >
                Sebelumnya
            </button>

            <button
                v-for="(pageNum, index) in pagesArray"
                :key="index"
                :class="[
                    'px-3 py-1 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2',
                    pageNum === pagination.current_page
                        ? 'bg-primary-600 text-white'
                        : 'text-neutral-600 hover:bg-neutral-100 border border-transparent',
                ]"
                @click="changePage(pageNum)"
            >
                {{ pageNum }}
            </button>

            <button
                :disabled="pagination.current_page >= pagination.last_page"
                @click="changePage(pagination.current_page + 1)"
                class="px-3 py-2 rounded-lg border border-neutral-300 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-50 disabled:pointer-events-none"
            >
                Selanjutnya
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
const props = defineProps<{
    data: {
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
        from: number;
        to: number;
    };
}>();

const emit = defineEmits(["update:page"]);

const changePage = (page: number) => {
    emit("update:page", page);
};

const pagesArray = computed(() => {
    const { current_page, last_page } = props.data;
    const pages = [];
    const maxVisible = 5;

    if (last_page <= maxVisible) {
        for (let i = 1; i <= last_page; i++) pages.push(i);
    } else {
        let start = Math.max(1, current_page - Math.floor(maxVisible / 2));
        let end = Math.min(last_page, start + maxVisible - 1);
        start = Math.max(1, end - maxVisible + 1);
        for (let i = start; i <= end; i++) pages.push(i);
    }
    return pages;
});
</script>

<script setup lang="ts">
import { computed } from "vue";
</script>

<style scoped></style>
