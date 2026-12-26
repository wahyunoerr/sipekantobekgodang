<template>
    <div>
        <Head title="Jenis Surat" />

        <AuthenticatedLayout>
            <template #header>
                <h1 class="section-title">Jenis Surat</h1>
            </template>

            <template #description>
                <p class="section-subtitle">Kelola jenis layanan surat, formulir terkait, dan daftar persyaratannya.</p>
            </template>

            <div class="space-y-6">
                <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <form @submit.prevent="searchLetterTypes" class="relative flex w-full items-center gap-2 sm:max-w-md">
                        <div class="relative flex-1">
                            <input
                                v-model="searchQuery"
                                type="search"
                                placeholder="Cari jenis surat, form, atau persyaratan..."
                                aria-label="Cari jenis surat"
                                class="input-base pl-10 pr-4 py-2.5"
                            />
                            <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-400">
                                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35m1.35-5.65a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                        </div>
                        <BaseButton type="submit" variant="secondary" size="sm" additional-class="h-[42px] px-4 shrink-0">
                            Cari
                        </BaseButton>
                        <BaseButton
                            v-if="hasActiveFilter"
                            type="button"
                            variant="ghost"
                            size="sm"
                            additional-class="h-[42px] px-3 shrink-0"
                            @click="resetSearch"
                        >
                            Reset
                        </BaseButton>
                    </form>

                    <Link :href="route('jenis-surats.create')" class="btn-primary whitespace-nowrap py-2.5 px-5">
                        <svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                        </svg>
                        Tambah Jenis Surat
                    </Link>
                </div>

                <div class="space-y-3 md:hidden">
                    <div
                        v-if="letterTypes.length === 0"
                        class="card-base px-5 py-10 text-center text-sm text-neutral-500"
                    >
                        Tidak ada jenis surat yang ditemukan. Coba ubah kata kunci pencarian Anda.
                    </div>
                    <article
                        v-for="(letterType, index) in letterTypes"
                        :key="`mobile-${letterType.id}`"
                        class="card-base space-y-3 p-4"
                    >
                        <div class="flex items-start justify-between gap-2">
                            <div>
                                <p class="text-sm font-semibold text-neutral-900">{{ letterType.name }}</p>
                                <p class="mt-0.5 text-xs text-neutral-500">
                                    #{{ getRowNumber(index) }} · {{ letterType.form?.name || '-' }}
                                </p>
                            </div>
                            <span class="badge-neutral shrink-0">{{ letterType.pengajuans_count ?? 0 }} pengajuan</span>
                        </div>
                        <div
                            v-if="letterType.persyaratans && letterType.persyaratans.length > 0"
                            class="flex flex-wrap gap-1.5"
                        >
                            <span
                                v-for="requirement in letterType.persyaratans"
                                :key="requirement.id"
                                class="badge-primary"
                            >
                                {{ requirement.name }}
                            </span>
                        </div>
                        <div class="flex items-center justify-end gap-2 border-t border-neutral-100 pt-3">
                            <Link :href="route('jenis-surats.show', letterType.id)" class="btn-secondary btn-sm">Detail</Link>
                            <Link :href="route('jenis-surats.edit', letterType.id)" class="btn-outline btn-sm">Ubah</Link>
                            <button
                                type="button"
                                :disabled="isDeleteDisabled(letterType)"
                                :title="getDeleteTooltip(letterType)"
                                class="btn-sm rounded-lg border px-3 py-2 text-xs font-semibold transition-colors"
                                :class="
                                    isDeleteDisabled(letterType)
                                        ? 'cursor-not-allowed border-neutral-200 text-neutral-300'
                                        : 'border-red-200 text-red-600 hover:bg-red-50'
                                "
                                @click="deleteLetterType(letterType)"
                            >
                                Hapus
                            </button>
                        </div>
                    </article>
                </div>

                <div class="card-base">
                    <div class="hidden overflow-x-auto md:block">
                        <table class="w-full text-left">
                            <thead>
                                <tr class="border-b border-neutral-100 bg-neutral-50">
                                    <th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500">No</th>
                                    <th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500">Nama Jenis Surat</th>
                                    <th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500">Jenis Form</th>
                                    <th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500">Persyaratan</th>
                                    <th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500">Pengajuan</th>
                                    <th class="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-neutral-500">Aksi</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-neutral-100">
                                <tr v-if="letterTypes.length === 0">
                                    <td colspan="6" class="px-6 py-12 text-center text-sm text-neutral-500">
                                        Tidak ada jenis surat yang ditemukan. Coba ubah kata kunci pencarian Anda.
                                    </td>
                                </tr>
                                <tr
                                    v-for="(letterType, index) in letterTypes"
                                    :key="letterType.id"
                                    class="transition-colors hover:bg-neutral-50"
                                >
                                    <td class="whitespace-nowrap px-6 py-4 text-sm text-neutral-500">
                                        {{ getRowNumber(index) }}
                                    </td>
                                    <td class="px-6 py-4 text-sm font-medium text-neutral-900">
                                        {{ letterType.name }}
                                    </td>
                                    <td class="whitespace-nowrap px-6 py-4 text-sm text-neutral-700">
                                        {{ letterType.form?.name || '-' }}
                                    </td>
                                    <td class="px-6 py-4">
                                        <div v-if="letterType.persyaratans && letterType.persyaratans.length > 0" class="flex flex-wrap gap-1.5">
                                            <span
                                                v-for="requirement in letterType.persyaratans"
                                                :key="requirement.id"
                                                class="badge-primary"
                                            >
                                                {{ requirement.name }}
                                            </span>
                                        </div>
                                        <span v-else class="text-sm text-neutral-400">-</span>
                                    </td>
                                    <td class="whitespace-nowrap px-6 py-4">
                                        <span class="badge-neutral">{{ letterType.pengajuans_count ?? 0 }} pengajuan</span>
                                    </td>
                                    <td class="whitespace-nowrap px-6 py-4 text-right">
                                        <div class="flex items-center justify-end gap-1.5">
                                            <Link
                                                :href="route('jenis-surats.show', letterType.id)"
                                                class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-600 transition-colors hover:bg-primary-50 hover:text-primary-600"
                                                title="Lihat Detail"
                                                aria-label="Lihat detail jenis surat"
                                            >
                                                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.483 7.769 7.164 5 12 5c4.837 0 8.518 2.769 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                </svg>
                                            </Link>
                                            <Link
                                                :href="route('jenis-surats.edit', letterType.id)"
                                                class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-600 transition-colors hover:bg-primary-50 hover:text-primary-600"
                                                title="Ubah Jenis Surat"
                                                aria-label="Ubah jenis surat"
                                            >
                                                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.414l8.586-8.586z" />
                                                </svg>
                                            </Link>
                                            <button
                                                type="button"
                                                :disabled="isDeleteDisabled(letterType)"
                                                :title="getDeleteTooltip(letterType)"
                                                :aria-label="getDeleteTooltip(letterType)"
                                                class="inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors"
                                                :class="isDeleteDisabled(letterType)
                                                    ? 'cursor-not-allowed text-neutral-300'
                                                    : 'text-red-600 hover:bg-red-50 hover:text-red-700'"
                                                @click="deleteLetterType(letterType)"
                                            >
                                                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div
                        v-if="letterTypesPaginator.links && letterTypesPaginator.links.length > 3"
                        class="flex flex-col items-center justify-between gap-3 border-t border-neutral-100 bg-neutral-50 px-6 py-4 sm:flex-row"
                    >
                        <p class="text-sm text-neutral-500">
                            Menampilkan {{ letterTypesPaginator.from ?? 0 }}–{{ letterTypesPaginator.to ?? 0 }} dari {{ letterTypesPaginator.total ?? letterTypes.length }} jenis surat
                        </p>
                        <Pagination :links="letterTypesPaginator.links" />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    </div>
</template>

<script setup lang="ts">
import Pagination from '@/Components/Pagination.vue';
import BaseButton from '@/Components/ui/BaseButton.vue';
import { toast } from '@/composables/useToast';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import { Head, Link, router, usePage } from '@inertiajs/vue3';
import { computed, ref, watch } from 'vue';

interface RequirementSummary {
    id: number;
    name: string;
}

interface FormTypeSummary {
    id: number;
    name: string;
}

interface LetterTypeItem {
    id: number;
    name: string;
    form?: FormTypeSummary | null;
    persyaratans?: RequirementSummary[];
    pengajuans_count?: number;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginatedResponse<T> {
    data: T[];
    links: PaginationLink[];
    current_page: number;
    per_page: number;
    from: number | null;
    to: number | null;
    total: number;
}

interface LetterTypesIndexProps {
    jenisSurats: PaginatedResponse<LetterTypeItem>;
    filters?: {
        q?: string;
    };
    [key: string]: unknown;
}

const page = usePage<LetterTypesIndexProps>();
const letterTypesPaginator = computed(() => page.props.jenisSurats);
const letterTypes = computed(() => letterTypesPaginator.value?.data ?? []);
const activeFilterQuery = computed(() => page.props.filters?.q ?? '');
const searchQuery = ref(activeFilterQuery.value);
const hasActiveFilter = computed(() => Boolean(activeFilterQuery.value || searchQuery.value.trim()));

watch(activeFilterQuery, (nextQuery) => {
    searchQuery.value = nextQuery;
});

const getRowNumber = (index: number) => {
    const currentPage = letterTypesPaginator.value?.current_page ?? 1;
    const perPage = letterTypesPaginator.value?.per_page ?? 10;
    return (currentPage - 1) * perPage + index + 1;
};

const isDeleteDisabled = (letterType: LetterTypeItem) => {
    return (letterType.pengajuans_count ?? 0) > 0;
};

const getDeleteTooltip = (letterType: LetterTypeItem) => {
    if (isDeleteDisabled(letterType)) return 'Jenis surat sudah memiliki riwayat pengajuan';
    return 'Hapus Jenis Surat';
};

const getFirstErrorMessage = (errors: Record<string, string | string[]>, fallback: string) => {
    const value = errors.jenis_surat ?? Object.values(errors)[0];
    if (Array.isArray(value)) return value[0] || fallback;
    return value || fallback;
};

const searchLetterTypes = () => {
    const query = searchQuery.value.trim();
    router.get(route('jenis-surats.index'), query ? { q: query } : {}, {
        preserveState: true,
        replace: true,
    });
};

const resetSearch = () => {
    searchQuery.value = '';
    router.get(route('jenis-surats.index'), {}, {
        preserveState: true,
        replace: true,
    });
};

const deleteLetterType = async (letterType: LetterTypeItem) => {
    if (isDeleteDisabled(letterType)) {
        toast.warning(getDeleteTooltip(letterType));
        return;
    }

    const result = await toast.confirm({
        title: 'Hapus Jenis Surat?',
        text: `Jenis surat "${letterType.name}" akan dihapus permanen.`,
        confirmButtonText: 'Ya, Hapus',
        cancelButtonText: 'Batal',
        icon: 'warning',
    });

    if (!result.isConfirmed) return;

    router.delete(route('jenis-surats.destroy', letterType.id), {
        preserveScroll: true,
        onError: (errors) => {
            toast.error(getFirstErrorMessage(errors, 'Gagal menghapus jenis surat. Silakan coba lagi.'));
        },
    });
};
</script>
