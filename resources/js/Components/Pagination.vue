<template>
    <nav v-if="links && links.length > 3" aria-label="Navigasi halaman">
        <div class="flex flex-wrap items-center gap-1.5">
            <template v-for="(link, index) in links" :key="`page-${index}-${link.label}`">
                <span
                    v-if="!link.url"
                    class="rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm leading-4 text-neutral-400"
                >
                    {{ formatPaginationLabel(link.label) }}
                </span>
                <Link
                    v-else
                    :href="link.url"
                    preserve-scroll
                    :aria-current="link.active ? 'page' : undefined"
                    :class="[
                        'rounded-lg border px-3 py-2 text-sm leading-4 transition-colors',
                        link.active
                            ? 'border-primary-600 bg-primary-600 font-semibold text-white'
                            : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50 hover:text-primary-700',
                    ]"
                >
                    {{ formatPaginationLabel(link.label) }}
                </Link>
            </template>
        </div>
    </nav>
</template>

<script setup lang="ts">
import { Link } from "@inertiajs/vue3";

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

withDefaults(
    defineProps<{
        links?: PaginationLink[];
    }>(),
    {
        links: () => [],
    },
);

const formatPaginationLabel = (rawLabel: string): string => {
    const normalized = rawLabel
        .replace(/&laquo;/g, "")
        .replace(/&raquo;/g, "")
        .replace(/«/g, "")
        .replace(/»/g, "")
        .replace(/&hellip;/g, "…")
        .trim();

    if (/^previous$/i.test(normalized)) {
        return "Sebelumnya";
    }

    if (/^next$/i.test(normalized)) {
        return "Selanjutnya";
    }

    return normalized;
};
</script>
