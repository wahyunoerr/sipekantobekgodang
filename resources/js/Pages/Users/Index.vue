<template>
    <div>
        <Head title="Manajemen Pengguna" />

        <AuthenticatedLayout>
            <template #header>
                <h1 class="section-title">Manajemen Pengguna</h1>
            </template>

            <template #description>
                <p class="section-subtitle">Kelola data akun pengguna dan hak akses sistem.</p>
            </template>

            <div class="space-y-6">
                <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <form @submit.prevent="searchUsers" class="relative flex w-full items-center gap-2 sm:max-w-md">
                        <div class="relative flex-1">
                            <input
                                v-model="searchQuery"
                                type="search"
                                placeholder="Cari nama, email, atau NIK..."
                                aria-label="Cari pengguna"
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

                    <div class="flex flex-wrap items-center gap-2">
                        <a
                            :href="exportExcelUrl"
                            class="btn-outline whitespace-nowrap py-2.5 px-4"
                        >
                            <svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V4" />
                            </svg>
                            Export Excel
                        </a>

                        <button
                            type="button"
                            class="btn-secondary whitespace-nowrap py-2.5 px-4"
                            @click="openImportModal"
                        >
                            <svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M17 8l-5-5m0 0L7 8m5-5v12" />
                            </svg>
                            Import Warga
                        </button>

                        <Link :href="route('users.create')" class="btn-primary whitespace-nowrap py-2.5 px-5">
                            <svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                            </svg>
                            Tambah Pengguna
                        </Link>
                    </div>
                </div>

                <div
                    v-if="visibleImportSummary"
                    role="status"
                    class="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm"
                >
                    <div class="flex items-start justify-between gap-3">
                        <div class="space-y-1">
                            <h2 class="text-sm font-semibold text-neutral-900">Ringkasan Import Data Warga</h2>
                            <div class="flex flex-wrap items-center gap-3 text-xs font-medium">
                                <span class="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700">
                                    {{ visibleImportSummary.created }} dibuat
                                </span>
                                <span class="rounded-full bg-amber-50 px-2.5 py-1 text-amber-700">
                                    {{ visibleImportSummary.skipped }} dilewati
                                </span>
                                <span class="rounded-full bg-red-50 px-2.5 py-1 text-red-700">
                                    {{ visibleImportSummary.failed }} gagal
                                </span>
                            </div>
                        </div>
                        <button
                            type="button"
                            class="rounded-lg p-1 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700"
                            aria-label="Tutup ringkasan import"
                            @click="dismissImportSummary"
                        >
                            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                    <ul
                        v-if="visibleImportSummary.errors.length > 0"
                        class="mt-3 max-h-48 space-y-1 overflow-y-auto rounded-lg border border-neutral-100 bg-neutral-50 p-3 text-xs text-neutral-700"
                    >
                        <li
                            v-for="(item, errorIndex) in visibleImportSummary.errors"
                            :key="`import-error-${item.row}-${errorIndex}`"
                        >
                            <span class="font-semibold text-neutral-900">Baris {{ item.row }}:</span>
                            {{ item.message }}
                        </li>
                    </ul>
                </div>

                <div class="space-y-3 md:hidden">
                    <template v-if="groups.length === 0">
                        <div class="card-base px-5 py-10 text-center text-sm text-neutral-500">
                            Tidak ada pengguna yang ditemukan. Coba ubah kata kunci pencarian Anda.
                        </div>
                    </template>
                    <template v-if="groups.length > 0">
                        <article
                            v-for="(group, groupIndex) in groups"
                            :key="`mobile-group-${group.nokk ?? 'tanpa-kk'}-${groupIndex}`"
                            class="card-base space-y-3 p-4"
                        >
                            <div class="flex items-start justify-between gap-3">
                                <div>
                                    <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">No KK</p>
                                    <p class="mt-1 font-medium text-neutral-900">
                                        {{ group.nokk ? maskNokk(group.nokk) : '-' }}
                                    </p>
                                </div>
                                <span class="shrink-0 text-xs font-medium text-neutral-500">
                                    {{ group.users.length }} anggota
                                </span>
                            </div>

                            <div class="space-y-2">
                                <div
                                    v-for="(user, userIndex) in group.users"
                                    :key="`mobile-user-${user.uuid}`"
                                    class="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg border border-neutral-100 bg-neutral-50"
                                >
                                    <div class="flex items-center gap-3 flex-1 min-w-0">
                                        <div
                                            class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold"
                                            :class="getUserAvatarColor(user)"
                                        >
                                            {{ getUserInitial(user) }}
                                        </div>
                                        <div class="min-w-0">
                                            <p class="text-sm font-medium text-neutral-900 truncate">
                                                {{ user.name }}
                                            </p>
                                            <p class="text-xs text-neutral-500 truncate">
                                                NIK {{ maskNik(user.nik) }}
                                                <span class="text-neutral-400 mx-1">•</span>
                                                {{ getPrimaryRoleName(user) }}
                                            </p>
                                        </div>
                                    </div>
                                    <div class="flex items-center gap-1.5 shrink-0">
                                        <Link
                                            :href="route('users.show', user.uuid)"
                                            class="btn-secondary btn-sm"
                                        >
                                            Detail
                                        </Link>
                                        <Link
                                            :href="route('users.edit', user.uuid)"
                                            class="btn-outline btn-sm"
                                        >
                                            Ubah
                                        </Link>
                                        <button
                                            type="button"
                                            :disabled="isDeleteDisabled(user)"
                                            :title="getDeleteTooltip(user)"
                                            class="btn-sm rounded-lg border px-3 py-2 text-xs font-semibold transition-colors"
                                            :class="
                                                isDeleteDisabled(user)
                                                    ? 'cursor-not-allowed border-neutral-200 text-neutral-300'
                                                    : 'border-red-200 text-red-600 hover:bg-red-50'
                                            "
                                            @click="deleteUser(user)"
                                        >
                                            Hapus
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </article>
                    </template>
                </div>

                <div class="card-base">
                    <div class="hidden overflow-x-auto md:block">
                        <table class="w-full text-left">
                            <thead>
                                <tr class="border-b border-neutral-100 bg-neutral-50">
                                    <th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500">No</th>
                                    <th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500">Nama</th>
                                    <th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500">Email</th>
                                    <th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500">Peran</th>
                                    <th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500">No KK</th>
                                    <th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500">NIK</th>
                                    <th class="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-neutral-500">Aksi</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-neutral-100">
                                <tr v-if="groups.length === 0">
                                    <td colspan="7" class="px-6 py-12 text-center text-sm text-neutral-500">
                                        Tidak ada pengguna yang ditemukan. Coba ubah kata kunci pencarian Anda.
                                    </td>
                                </tr>
                                <tr
                                    v-for="row of userRows"
                                    :key="`desktop-${row.user.uuid}`"
                                    class="group transition-colors hover:bg-neutral-50"
                                >
                                    <td class="whitespace-nowrap px-6 py-4 text-sm text-neutral-500">
                                        #{{ row.rowNumber }}
                                    </td>
                                    <td class="px-6 py-4">
                                        <div class="flex items-center gap-3">
                                            <div
                                                class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold"
                                                :class="getUserAvatarColor(row.user)"
                                            >
                                                {{ getUserInitial(row.user) }}
                                            </div>
                                            <span class="text-sm font-medium text-neutral-900 transition-colors group-hover:text-primary-600">
                                                {{ row.user.name }}
                                            </span>
                                        </div>
                                    </td>
                                    <td class="whitespace-nowrap px-6 py-4 text-sm text-neutral-700">
                                        {{ row.user.email || '-' }}
                                    </td>
                                    <td class="whitespace-nowrap px-6 py-4">
                                        <span :class="getRoleBadgeClass(row.user)">
                                            {{ getPrimaryRoleName(row.user) }}
                                        </span>
                                    </td>
                                    <td class="whitespace-nowrap px-6 py-4 text-sm text-neutral-700">
                                        {{ row.nokk ? maskNokk(row.nokk) : '-' }}
                                    </td>
                                    <td class="whitespace-nowrap px-6 py-4 text-sm text-neutral-700">
                                        {{ maskNik(row.user.nik) }}
                                    </td>
                                    <td class="whitespace-nowrap px-6 py-4 text-right">
                                        <div class="flex items-center justify-end gap-1.5">
                                            <Link
                                                :href="route('users.show', row.user.uuid)"
                                                class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-600 transition-colors hover:bg-primary-50 hover:text-primary-600"
                                                title="Lihat Detail"
                                                aria-label="Lihat detail pengguna"
                                            >
                                                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.483 7.769 7.164 5 12 5c4.837 0 8.518 2.769 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                </svg>
                                            </Link>
                                            <Link
                                                :href="route('users.edit', row.user.uuid)"
                                                class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-600 transition-colors hover:bg-primary-50 hover:text-primary-600"
                                                title="Ubah Pengguna"
                                                aria-label="Ubah pengguna"
                                            >
                                                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.414l8.586-8.586z" />
                                                </svg>
                                            </Link>
                                            <button
                                                type="button"
                                                :disabled="isDeleteDisabled(row.user)"
                                                :title="getDeleteTooltip(row.user)"
                                                :aria-label="getDeleteTooltip(row.user)"
                                                class="inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors"
                                                :class="isDeleteDisabled(row.user)
                                                    ? 'cursor-not-allowed text-neutral-300'
                                                    : 'text-red-600 hover:bg-red-50 hover:text-red-700'"
                                                @click="deleteUser(row.user)"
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
                        v-if="usersPaginator.links && usersPaginator.links.length > 3"
                        class="flex flex-col items-center justify-between gap-3 border-t border-neutral-100 bg-neutral-50 px-6 py-4 sm:flex-row"
                    >
                        <p class="text-sm text-neutral-500">
                            Menampilkan {{ usersPaginator.from ?? 0 }}–{{ usersPaginator.to ?? 0 }} dari {{ usersPaginator.total ?? users.length }} kelompok
                        </p>
                        <Pagination :links="usersPaginator.links" />
                    </div>
                </div>
            </div>

            <BaseModal :show="isImportModalOpen" max-width="lg" @close="closeImportModal">
                <template #header>
                    <div>
                        <h2 class="text-lg font-semibold text-neutral-900">Import Data Warga (Excel)</h2>
                        <p class="mt-1 text-xs text-neutral-500">
                            Unggah berkas <strong>.xlsx</strong> untuk membuat akun warga secara massal.
                        </p>
                    </div>
                </template>

                <form id="import-warga-form" class="space-y-4" @submit.prevent="submitImport">
                    <div class="rounded-lg border border-primary-100 bg-primary-50/70 p-3.5 text-xs leading-5 text-primary-900">
                        <ul class="list-disc space-y-1 pl-4">
                            <li>Password default setiap akun baru adalah <strong>NIK (16 digit)</strong>.</li>
                            <li>Semua akun baru otomatis berperan <strong>warga</strong>.</li>
                            <li>NIK atau email yang sudah terdaftar akan <strong>dilewati</strong> (tidak menimpa akun lama).</li>
                            <li>Format wajib <strong>.xlsx</strong>, ukuran maksimal <strong>5 MB</strong>, hingga <strong>100 baris</strong> per unggahan.</li>
                            <li>Pastikan kolom <strong>nik</strong> dan <strong>nokk</strong> disimpan sebagai <strong>teks</strong> di Excel.</li>
                        </ul>
                        <a
                            :href="route('users.import.template')"
                            class="mt-3 inline-flex items-center font-semibold text-primary-700 underline underline-offset-2 hover:text-primary-800"
                        >
                            Unduh Template Excel (.xlsx)
                        </a>
                    </div>

                    <div>
                        <label for="import-warga-file" class="mb-1.5 block text-sm font-medium text-neutral-700">
                            Pilih Berkas Excel (.xlsx)
                        </label>
                        <input
                            id="import-warga-file"
                            ref="importFileInputRef"
                            type="file"
                            accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                            class="block w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-700 file:mr-3 file:rounded-md file:border-0 file:bg-primary-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-primary-700 hover:file:bg-primary-100"
                            @change="handleImportFileChange"
                        />
                        <p v-if="importFileError" role="alert" class="mt-1.5 text-xs text-red-600">
                            {{ importFileError }}
                        </p>
                    </div>
                </form>

                <template #footer>
                    <BaseButton
                        type="button"
                        variant="ghost"
                        size="sm"
                        :disabled="importForm.processing"
                        @click="closeImportModal"
                    >
                        Batal
                    </BaseButton>
                    <BaseButton
                        type="submit"
                        form="import-warga-form"
                        variant="primary"
                        size="sm"
                        :is-loading="importForm.processing"
                        :disabled="importForm.processing || !importForm.file"
                    >
                        {{ importForm.processing ? 'Mengimpor...' : 'Mulai Import' }}
                    </BaseButton>
                </template>
            </BaseModal>
        </AuthenticatedLayout>
    </div>
</template>

<script setup lang="ts">
import Pagination from '@/Components/Pagination.vue';
import BaseButton from '@/Components/ui/BaseButton.vue';
import BaseModal from '@/Components/ui/BaseModal.vue';
import { toast } from '@/composables/useToast';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import { Head, Link, router, useForm, usePage } from '@inertiajs/vue3';
import { computed, ref, watch } from 'vue';

interface RoleSummary {
    id: number;
    name: string;
}

interface UserItem {
    id: number;
    uuid: string;
    name: string;
    email: string | null;
    nik?: string | null;
    nokk?: string | null;
    pengajuans_count?: number;
    roles?: RoleSummary[];
}

/**
 * Satu kelompok hasil pengelompokan dari server: semua anggota dengan nomor KK
 * yang sama, atau satu pengguna tanpa nomor KK.
 */
interface GroupRow {
    nokk: string | null;
    users: UserItem[];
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

interface ImportSummaryError {
    row: number;
    message: string;
}

interface ImportSummary {
    created: number;
    skipped: number;
    failed: number;
    errors: ImportSummaryError[];
}

interface UsersIndexProps {
    users: PaginatedResponse<GroupRow>;
    filters?: {
        q?: string;
    };
    flash?: {
        import_summary?: ImportSummary | null;
    };
    auth?: {
        user?: {
            id?: number;
        };
    };
    [key: string]: unknown;
}

const page = usePage<UsersIndexProps>();

const usersPaginator = computed(() => page.props.users);
const groups = computed<GroupRow[]>(() => usersPaginator.value?.data ?? []);
const users = computed(() => groups.value.flatMap((group) => group.users));
const currentUserId = computed(() => page.props.auth?.user?.id ?? null);

/**
 * Setiap baris yang akan ditampilkan di tabel desktop: satu baris per anggota
 * keluarga, dengan nomor KK yang diulang agar setiap anggota tetap teridentifikasi
 * kelompoknya. Nomor urut baru diatur per halaman agar tidak ada pengguna yang
 * muncul lebih dari sekali atau diabaikan saat berpindah halaman.
 */
const userRows = computed(() => {
    const rows: Array<{ rowNumber: number; nokk: string | null; user: UserItem }> = [];
    let counter = 0;

    for (const group of groups.value) {
        for (const user of group.users) {
            rows.push({ rowNumber: ++counter, nokk: group.nokk, user });
        }
    }

    return rows;
});
const activeFilterQuery = computed(() => page.props.filters?.q ?? '');
const searchQuery = ref(activeFilterQuery.value);
const hasActiveFilter = computed(() => Boolean(activeFilterQuery.value || searchQuery.value.trim()));
const exportExcelUrl = computed(() =>
    route('users.export', activeFilterQuery.value ? { q: activeFilterQuery.value } : {}),
);

const isImportModalOpen = ref(false);
const importFileInputRef = ref<HTMLInputElement | null>(null);
const localImportFileError = ref<string | null>(null);
const dismissedImportSummary = ref(false);
const importForm = useForm<{ file: File | null }>({
    file: null,
});

const visibleImportSummary = computed<ImportSummary | null>(() => {
    if (dismissedImportSummary.value) return null;
    return page.props.flash?.import_summary ?? null;
});

const importFileError = computed(() => localImportFileError.value || importForm.errors.file || null);

watch(
    () => page.props.flash?.import_summary,
    (nextSummary) => {
        if (nextSummary) {
            dismissedImportSummary.value = false;
        }
    },
);

const openImportModal = () => {
    localImportFileError.value = null;
    importForm.clearErrors();
    isImportModalOpen.value = true;
};

const closeImportModal = () => {
    if (importForm.processing) return;
    isImportModalOpen.value = false;
    localImportFileError.value = null;
    importForm.reset();
    importForm.clearErrors();
    if (importFileInputRef.value) {
        importFileInputRef.value.value = '';
    }
};

const dismissImportSummary = () => {
    dismissedImportSummary.value = true;
};

const handleImportFileChange = (event: Event) => {
    const input = event.target as HTMLInputElement;
    const selectedFile = input.files?.[0] ?? null;
    localImportFileError.value = null;
    importForm.clearErrors('file');

    if (!selectedFile) {
        importForm.file = null;
        return;
    }

    if (!selectedFile.name.toLowerCase().endsWith('.xlsx')) {
        localImportFileError.value = 'Format berkas harus Excel (.xlsx).';
        importForm.file = null;
        input.value = '';
        return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
        localImportFileError.value = 'Ukuran berkas Excel maksimal 5 MB.';
        importForm.file = null;
        input.value = '';
        return;
    }

    importForm.file = selectedFile;
};

const submitImport = () => {
    if (!importForm.file || importForm.processing) return;

    importForm.post(route('users.import'), {
        forceFormData: true,
        preserveScroll: true,
        onSuccess: () => {
            isImportModalOpen.value = false;
            importForm.reset();
            if (importFileInputRef.value) {
                importFileInputRef.value.value = '';
            }
        },
    });
};

watch(activeFilterQuery, (nextQuery) => {
    searchQuery.value = nextQuery;
});

const getUserInitial = (user: UserItem) => {
    return (user.name || 'U').trim().charAt(0).toUpperCase();
};

const getUserAvatarColor = (user: UserItem) => {
    const palette = [
        'bg-blue-100 text-blue-700',
        'bg-emerald-100 text-emerald-700',
        'bg-purple-100 text-purple-700',
        'bg-indigo-100 text-indigo-700',
        'bg-pink-100 text-pink-700',
        'bg-teal-100 text-teal-700',
    ];
    const seed = typeof user.id === 'number' ? user.id : user.name.length;
    return palette[Math.abs(seed) % palette.length];
};

const maskNik = (nik?: string | null) => {
    if (!nik) return '—';
    if (nik.length <= 3) return nik;
    return `${nik.substring(0, 3)}****`;
};

const maskNokk = (nokk?: string | null) => {
    if (!nokk) return '-';
    if (nokk.length <= 3) return nokk;
    return `${nokk.substring(0, 3)}****`;
};


const getPrimaryRoleName = (user: UserItem) => {
    return user.roles && user.roles.length > 0 ? user.roles[0].name : 'Tanpa Peran';
};

const getRoleBadgeClass = (user: UserItem) => {
    const roleName = getPrimaryRoleName(user).toLowerCase();
    if (roleName === 'admin') return 'badge-primary';
    if (roleName === 'warga') return 'badge-success';
    return 'badge-neutral';
};

const isCurrentUser = (user: UserItem) => {
    return currentUserId.value !== null && user.id === currentUserId.value;
};

const hasSubmissions = (user: UserItem) => {
    return (user.pengajuans_count ?? 0) > 0;
};

const isDeleteDisabled = (user: UserItem) => {
    return isCurrentUser(user) || hasSubmissions(user);
};

const getDeleteTooltip = (user: UserItem) => {
    if (isCurrentUser(user)) return 'Tidak dapat menghapus akun sendiri';
    if (hasSubmissions(user)) return 'Pengguna masih memiliki riwayat pengajuan surat';
    return 'Hapus Pengguna';
};

const getFirstErrorMessage = (errors: Record<string, string | string[]>, fallback: string) => {
    const value = errors.user ?? Object.values(errors)[0];
    if (Array.isArray(value)) return value[0] || fallback;
    return value || fallback;
};

const searchUsers = () => {
    const query = searchQuery.value.trim();
    router.get(route('users.index'), query ? { q: query } : {}, {
        preserveState: true,
        replace: true,
    });
};

const resetSearch = () => {
    searchQuery.value = '';
    router.get(route('users.index'), {}, {
        preserveState: true,
        replace: true,
    });
};

const deleteUser = async (user: UserItem) => {
    if (isDeleteDisabled(user)) {
        toast.warning(getDeleteTooltip(user));
        return;
    }

    const result = await toast.confirm({
        title: 'Hapus Pengguna?',
        text: `Pengguna "${user.name}" akan dihapus permanen.`,
        confirmButtonText: 'Ya, Hapus',
        cancelButtonText: 'Batal',
        icon: 'warning',
    });

    if (!result.isConfirmed) return;

    router.delete(route('users.destroy', user.uuid), {
        preserveScroll: true,
        onError: (errors) => {
            toast.error(getFirstErrorMessage(errors, 'Gagal menghapus pengguna. Silakan coba lagi.'));
        },
    });
};
</script>
