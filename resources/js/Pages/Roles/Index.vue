<template>
    <div>
        <Head title="Manajemen Role" />

        <AuthenticatedLayout>
            <template #header>
                <h1 class="section-title">Manajemen Role</h1>
            </template>

            <template #description>
                <p class="section-subtitle">Kelola daftar peran dan hak akses pengguna di sistem.</p>
            </template>

            <div class="space-y-6">
                <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <form @submit.prevent="searchRoles" class="relative flex w-full items-center gap-2 sm:max-w-md">
                        <div class="relative flex-1">
                            <input
                                v-model="searchQuery"
                                type="search"
                                placeholder="Cari nama role..."
                                aria-label="Cari role"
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

                    <Link :href="route('roles.create')" class="btn-primary whitespace-nowrap py-2.5 px-5">
                        <svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                        </svg>
                        Tambah Role
                    </Link>
                </div>

                <div class="card-base">
                    <div class="overflow-x-auto">
                        <table class="w-full text-left">
                            <thead>
                                <tr class="border-b border-neutral-100 bg-neutral-50">
                                    <th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500">No</th>
                                    <th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500">Nama Role</th>
                                    <th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500">Jumlah Pengguna</th>
                                    <th class="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-neutral-500">Aksi</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-neutral-100">
                                <tr v-if="roles.length === 0">
                                    <td colspan="4" class="px-6 py-12 text-center text-sm text-neutral-500">
                                        Tidak ada role yang ditemukan. Coba ubah kata kunci pencarian Anda.
                                    </td>
                                </tr>
                                <tr
                                    v-for="(role, index) in roles"
                                    :key="role.id"
                                    class="transition-colors hover:bg-neutral-50"
                                >
                                    <td class="whitespace-nowrap px-6 py-4 text-sm text-neutral-500">
                                        {{ getRowNumber(index) }}
                                    </td>
                                    <td class="whitespace-nowrap px-6 py-4">
                                        <div class="flex items-center gap-2">
                                            <span class="text-sm font-medium text-neutral-900">{{ role.name }}</span>
                                            <span v-if="isCoreRole(role.name)" class="badge-primary">Role Inti</span>
                                        </div>
                                    </td>
                                    <td class="whitespace-nowrap px-6 py-4">
                                        <span class="badge-neutral">{{ role.users_count ?? 0 }} pengguna</span>
                                    </td>
                                    <td class="whitespace-nowrap px-6 py-4 text-right">
                                        <div class="flex items-center justify-end gap-1.5">
                                            <Link
                                                :href="route('roles.show', role.id)"
                                                class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-600 transition-colors hover:bg-primary-50 hover:text-primary-600"
                                                title="Lihat Detail"
                                                aria-label="Lihat detail role"
                                            >
                                                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.483 7.769 7.164 5 12 5c4.837 0 8.518 2.769 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                </svg>
                                            </Link>
                                            <Link
                                                v-if="!isCoreRole(role.name)"
                                                :href="route('roles.edit', role.id)"
                                                class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-600 transition-colors hover:bg-primary-50 hover:text-primary-600"
                                                title="Ubah Role"
                                                aria-label="Ubah role"
                                            >
                                                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.414l8.586-8.586z" />
                                                </svg>
                                            </Link>
                                            <span
                                                v-else
                                                class="inline-flex h-8 w-8 cursor-not-allowed items-center justify-center rounded-lg text-neutral-300"
                                                title="Role inti sistem tidak dapat diubah"
                                                aria-label="Role inti sistem tidak dapat diubah"
                                            >
                                                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.414l8.586-8.586z" />
                                                </svg>
                                            </span>
                                            <button
                                                type="button"
                                                :disabled="isDeleteDisabled(role)"
                                                :title="getDeleteTooltip(role)"
                                                :aria-label="getDeleteTooltip(role)"
                                                class="inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors"
                                                :class="isDeleteDisabled(role)
                                                    ? 'cursor-not-allowed text-neutral-300'
                                                    : 'text-red-600 hover:bg-red-50 hover:text-red-700'"
                                                @click="deleteRole(role)"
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
                        v-if="rolesPaginator.links && rolesPaginator.links.length > 3"
                        class="flex flex-col items-center justify-between gap-3 border-t border-neutral-100 bg-neutral-50 px-6 py-4 sm:flex-row"
                    >
                        <p class="text-sm text-neutral-500">
                            Menampilkan {{ rolesPaginator.from ?? 0 }}–{{ rolesPaginator.to ?? 0 }} dari {{ rolesPaginator.total ?? roles.length }} role
                        </p>
                        <Pagination :links="rolesPaginator.links" />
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

interface RoleItem {
    id: number;
    name: string;
    users_count?: number;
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

interface RolesIndexProps {
    roles: PaginatedResponse<RoleItem>;
    filters?: {
        q?: string;
    };
    [key: string]: unknown;
}

const coreRoleNames = ['admin', 'warga'];

const page = usePage<RolesIndexProps>();
const rolesPaginator = computed(() => page.props.roles);
const roles = computed(() => rolesPaginator.value?.data ?? []);
const activeFilterQuery = computed(() => page.props.filters?.q ?? '');
const searchQuery = ref(activeFilterQuery.value);
const hasActiveFilter = computed(() => Boolean(activeFilterQuery.value || searchQuery.value.trim()));

watch(activeFilterQuery, (nextQuery) => {
    searchQuery.value = nextQuery;
});

const getRowNumber = (index: number) => {
    const currentPage = rolesPaginator.value?.current_page ?? 1;
    const perPage = rolesPaginator.value?.per_page ?? 10;
    return (currentPage - 1) * perPage + index + 1;
};

const isCoreRole = (roleName: string) => {
    return coreRoleNames.includes(roleName.toLowerCase());
};

const isDeleteDisabled = (role: RoleItem) => {
    return isCoreRole(role.name) || (role.users_count ?? 0) > 0;
};

const getDeleteTooltip = (role: RoleItem) => {
    if (isCoreRole(role.name)) return 'Role inti sistem tidak dapat dihapus';
    if ((role.users_count ?? 0) > 0) return 'Role masih digunakan oleh pengguna';
    return 'Hapus Role';
};

const getFirstErrorMessage = (errors: Record<string, string | string[]>, fallback: string) => {
    const value = errors.role ?? Object.values(errors)[0];
    if (Array.isArray(value)) return value[0] || fallback;
    return value || fallback;
};

const searchRoles = () => {
    const query = searchQuery.value.trim();
    router.get(route('roles.index'), query ? { q: query } : {}, {
        preserveState: true,
        replace: true,
    });
};

const resetSearch = () => {
    searchQuery.value = '';
    router.get(route('roles.index'), {}, {
        preserveState: true,
        replace: true,
    });
};

const deleteRole = async (role: RoleItem) => {
    if (isDeleteDisabled(role)) {
        toast.warning(getDeleteTooltip(role));
        return;
    }

    const result = await toast.confirm({
        title: 'Hapus Role?',
        text: `Role "${role.name}" akan dihapus permanen.`,
        confirmButtonText: 'Ya, Hapus',
        cancelButtonText: 'Batal',
        icon: 'warning',
    });

    if (!result.isConfirmed) return;

    router.delete(route('roles.destroy', role.id), {
        preserveScroll: true,
        onSuccess: () => {
            toast.success('Role berhasil dihapus.');
        },
        onError: (errors) => {
            toast.error(getFirstErrorMessage(errors, 'Gagal menghapus role. Silakan coba lagi.'));
        },
    });
};
</script>
