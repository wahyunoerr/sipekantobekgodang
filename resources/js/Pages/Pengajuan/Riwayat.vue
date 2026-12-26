<script setup lang="ts">
import { Head, Link, router, usePage } from "@inertiajs/vue3";
import { computed, ref, watch } from "vue";
import PortalLayout from "@/Layouts/PortalLayout.vue";
import Pagination from "@/Components/Pagination.vue";
import BaseButton from "@/Components/ui/BaseButton.vue";
import BaseModal from "@/Components/ui/BaseModal.vue";
import { formatSubmissionDate, statusPresentation, type Submission } from "./presentation";

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface ApplicationPaginator {
    data: Submission[];
    links: PaginationLink[];
    current_page: number;
    last_page: number;
    total: number;
}

interface HistoryFilters {
    status?: string;
    q?: string;
}

const page = usePage();

const rawSource = computed(() => {
    return page.props.pengajuans as ApplicationPaginator | Submission[] | undefined;
});

const paginator = computed<ApplicationPaginator>(() => {
    const source = rawSource.value;
    if (Array.isArray(source)) {
        return {
            data: source,
            links: [],
            current_page: 1,
            last_page: 1,
            total: source.length,
        };
    }

    return (
        source ?? {
            data: [],
            links: [],
            current_page: 1,
            last_page: 1,
            total: 0,
        }
    );
});

const filters = computed<HistoryFilters>(() => {
    return (page.props.filters as HistoryFilters | undefined) ?? {};
});

const selectedStatus = ref(filters.value.status || "all");
const searchQuery = ref(filters.value.q ?? "");
const draftToDelete = ref<Submission | null>(null);
const isDeletingDraft = ref(false);

watch(
    () => filters.value,
    (nextFilters) => {
        selectedStatus.value = nextFilters.status || "all";
        searchQuery.value = nextFilters.q ?? "";
    },
    { deep: true },
);

const statusTabs = [
    { value: "all", label: "Semua" },
    { value: "draft", label: "Draf" },
    { value: "submitted", label: "Dikirim" },
    { value: "processing", label: "Diproses" },
    { value: "revision", label: "Perlu Revisi" },
    { value: "approved", label: "Disetujui" },
    { value: "rejected", label: "Ditolak" },
];

const isServerPaginated = computed(() => {
    return Boolean(rawSource.value && !Array.isArray(rawSource.value));
});

const hasActiveFilter = computed(() => {
    return (
        selectedStatus.value !== "all"
        || Boolean(searchQuery.value.trim())
        || Boolean(filters.value.status && filters.value.status !== "all")
        || Boolean(filters.value.q?.trim())
    );
});

const hasAppliedSearch = computed(() => {
    return isServerPaginated.value
        ? Boolean(filters.value.q?.trim())
        : Boolean(searchQuery.value.trim());
});

const displayedApplications = computed(() => {
    if (isServerPaginated.value) {
        return paginator.value.data;
    }

    let items = paginator.value.data;
    if (selectedStatus.value !== "all") {
        items = items.filter((application) => application.status === selectedStatus.value);
    }

    const query = searchQuery.value.trim().toLowerCase();
    if (query) {
        items = items.filter((application) => {
            return (
                (application.jenis_surat?.name ?? "").toLowerCase().includes(query) ||
                (application.nomor_surat ?? "").toLowerCase().includes(query)
            );
        });
    }

    return items;
});

const applyFilters = () => {
    router.get(
        route("pengajuan.riwayat"),
        {
            status: selectedStatus.value !== "all" ? selectedStatus.value : undefined,
            q: searchQuery.value.trim() || undefined,
        },
        {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        },
    );
};

const selectStatusTab = (statusValue: string) => {
    selectedStatus.value = statusValue;
    if (isServerPaginated.value) {
        applyFilters();
    }
};

const submitSearch = () => {
    if (isServerPaginated.value) {
        applyFilters();
    }
};

const resetFilters = () => {
    selectedStatus.value = "all";
    searchQuery.value = "";
    if (isServerPaginated.value) {
        applyFilters();
    }
};

const getNoteBoxClasses = (status: string): string => {
    if (status === "rejected") return "border-red-100 bg-red-50 text-red-700";
    if (status === "revision") return "border-orange-200 bg-orange-50 text-orange-800";
    return "border-neutral-200 bg-neutral-50 text-neutral-700";
};

const getNoteLabel = (status: string): string => {
    if (status === "rejected") return "Alasan penolakan:";
    if (status === "revision") return "Catatan revisi:";
    return "Catatan admin:";
};

const confirmDeleteDraft = () => {
    if (!draftToDelete.value || isDeletingDraft.value) {
        return;
    }

    const targetId = draftToDelete.value.id;
    isDeletingDraft.value = true;
    router.delete(route("pengajuan.destroy", targetId), {
        preserveScroll: true,
        onSuccess: () => {
            draftToDelete.value = null;
        },
        onFinish: () => {
            isDeletingDraft.value = false;
        },
    });
};
</script>

<template>
    <div>
        <Head title="Riwayat Pengajuan" />

        <PortalLayout>
            <div class="mx-auto max-w-5xl">
                <Link
                    :href="route('home')"
                    class="mb-5 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-neutral-600 hover:text-primary-700"
                >
                    ← Beranda
                </Link>
                <div class="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Layanan Surat</p>
                        <h1 class="mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                            Riwayat pengajuan
                        </h1>
                        <p class="mt-2 text-sm leading-6 text-neutral-600">
                            Lanjutkan draf, perbaiki revisi, dan pantau proses pengajuan surat Anda.
                        </p>
                    </div>
                    <Link :href="`${route('home')}#pelayanan`" class="btn-primary w-full shrink-0 sm:w-auto">
                        Ajukan surat
                    </Link>
                </div>

                <div class="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div
                        class="flex flex-wrap gap-2"
                        role="tablist"
                        aria-label="Filter status pengajuan"
                    >
                        <button
                            v-for="tab in statusTabs"
                            :key="tab.value"
                            type="button"
                            role="tab"
                            :aria-selected="selectedStatus === tab.value"
                            :class="[
                                'inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors',
                                selectedStatus === tab.value
                                    ? 'border-primary-600 bg-primary-600 text-white'
                                    : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50',
                            ]"
                            @click="selectStatusTab(tab.value)"
                        >
                            {{ tab.label }}
                        </button>
                    </div>

                    <form class="flex w-full gap-2 lg:w-auto" @submit.prevent="submitSearch">
                        <input
                            v-model="searchQuery"
                            type="search"
                            class="input-base flex-1 py-2 text-sm lg:w-64"
                            placeholder="Cari jenis surat atau nomor..."
                            aria-label="Cari riwayat pengajuan"
                        />
                        <BaseButton type="submit" size="sm" variant="secondary">Cari</BaseButton>
                        <BaseButton
                            v-if="hasActiveFilter"
                            type="button"
                            size="sm"
                            variant="ghost"
                            @click="resetFilters"
                        >
                            Reset
                        </BaseButton>
                    </form>
                </div>

                <div class="mt-6 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm">
                    <div
                        v-if="displayedApplications.length > 0"
                        class="border-b border-neutral-200 px-5 py-4 text-sm font-semibold text-neutral-700"
                    >
                        {{ isServerPaginated ? paginator.total : displayedApplications.length }} pengajuan
                    </div>

                    <div
                        v-for="application in displayedApplications"
                        :key="application.id"
                        class="flex min-w-0 flex-col gap-4 border-b border-neutral-100 p-5 last:border-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-6"
                    >
                        <div class="min-w-0 flex-1">
                            <p class="break-words font-semibold text-neutral-900">
                                {{ application.jenis_surat?.name || "Jenis surat belum tersedia" }}
                            </p>
                            <div class="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-500">
                                <span
                                    v-if="application.nomor_surat"
                                    class="rounded bg-neutral-100 px-2 py-0.5 font-mono text-xs font-medium text-neutral-700"
                                >
                                    {{ application.nomor_surat }}
                                </span>
                                <span>Dibuat {{ formatSubmissionDate(application.created_at) }}</span>
                            </div>
                            <p
                                v-if="application.catatan_admin"
                                class="mt-2 line-clamp-2 rounded-lg border px-3 py-2 text-xs"
                                :class="getNoteBoxClasses(application.status)"
                            >
                                <span class="font-semibold">{{ getNoteLabel(application.status) }}</span>
                                {{ application.catatan_admin }}
                            </p>
                        </div>
                        <div class="flex shrink-0 flex-wrap items-center justify-between gap-3 sm:justify-end">
                            <span
                                class="rounded-full px-3 py-1.5 text-xs font-semibold"
                                :class="
                                    statusPresentation[application.status]?.classes ||
                                    'bg-neutral-100 text-neutral-700'
                                "
                            >
                                {{ statusPresentation[application.status]?.label || "Status belum tersedia" }}
                            </span>
                            <div class="flex items-center gap-2">
                                <button
                                    v-if="application.status === 'draft'"
                                    type="button"
                                    class="rounded-lg px-2 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 hover:text-red-700"
                                    @click="draftToDelete = application"
                                >
                                    Hapus draf
                                </button>
                                <Link
                                    :href="route('pengajuan.show', application.id)"
                                    :aria-label="`Lihat detail ${application.jenis_surat?.name || 'pengajuan'}`"
                                    class="rounded-lg px-2 py-2 text-sm font-semibold text-primary-700 hover:bg-primary-50"
                                >
                                    {{
                                        application.status === "draft"
                                            ? "Lanjutkan draf"
                                            : application.status === "revision"
                                              ? "Perbaiki"
                                              : "Lihat detail"
                                    }} →
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div
                        v-if="displayedApplications.length === 0 && selectedStatus === 'all' && !hasAppliedSearch"
                        class="px-5 py-12 text-center sm:py-16"
                    >
                        <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                            <svg aria-hidden="true" class="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 3h7l5 5v13H5V3h2zm7 0v5h5M8 12h8M8 16h5" />
                            </svg>
                        </div>
                        <h2 class="mt-5 text-lg font-semibold text-neutral-900">Belum ada pengajuan surat</h2>
                        <p class="mx-auto mt-2 max-w-sm text-sm leading-6 text-neutral-600">
                            Pilih layanan yang dibutuhkan untuk mulai membuat pengajuan.
                        </p>
                        <Link :href="`${route('home')}#pelayanan`" class="btn-primary mt-6 w-full sm:w-auto">
                            Pilih layanan surat
                        </Link>
                    </div>

                    <div v-else-if="displayedApplications.length === 0" class="px-5 py-12 text-center">
                        <p class="text-sm text-neutral-500">
                            Tidak ada pengajuan yang sesuai filter atau pencarian.
                        </p>
                    </div>

                    <div
                        v-if="paginator.last_page > 1"
                        class="flex flex-col items-center justify-between gap-3 border-t border-neutral-100 bg-neutral-50 px-5 py-4 sm:flex-row"
                    >
                        <p class="text-sm text-neutral-500">
                            Halaman {{ paginator.current_page }} dari {{ paginator.last_page }}
                        </p>
                        <Pagination :links="paginator.links" />
                    </div>
                </div>
            </div>

            <BaseModal
                :show="Boolean(draftToDelete)"
                max-width="md"
                @close="draftToDelete = null"
            >
                <template #header>
                    <h2 class="text-lg font-semibold text-neutral-900">Hapus draf pengajuan?</h2>
                </template>
                <p class="text-sm leading-6 text-neutral-600">
                    Draf <strong>{{ draftToDelete?.jenis_surat?.name || "pengajuan" }}</strong> akan dihapus permanen.
                </p>
                <template #footer>
                    <BaseButton type="button" variant="secondary" @click="draftToDelete = null">
                        Batal
                    </BaseButton>
                    <BaseButton
                        type="button"
                        variant="danger"
                        :is-loading="isDeletingDraft"
                        @click="confirmDeleteDraft"
                    >
                        Ya, Hapus Draf
                    </BaseButton>
                </template>
            </BaseModal>
        </PortalLayout>
    </div>
</template>
