<script setup lang="ts">
import { Head, Link, router, usePage } from "@inertiajs/vue3";
import { computed, ref, watch } from "vue";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout.vue";
import Pagination from "@/Components/Pagination.vue";
import BaseButton from "@/Components/ui/BaseButton.vue";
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

interface AdminFilters {
    status?: string;
    q?: string;
}

interface StatusCounts {
    active?: number;
    all?: number;
    submitted?: number;
    processing?: number;
    approved?: number;
    rejected?: number;
}

const page = usePage();

const applications = computed<ApplicationPaginator>(() => {
    return (
        (page.props.pengajuans as ApplicationPaginator | undefined) ?? {
            data: [],
            links: [],
            current_page: 1,
            last_page: 1,
            total: 0,
        }
    );
});

const filters = computed<AdminFilters>(() => {
    return (page.props.filters as AdminFilters | undefined) ?? {};
});

const statusCounts = computed<StatusCounts>(() => {
    return (page.props.statusCounts as StatusCounts | undefined) ?? {};
});

const selectedStatus = ref(filters.value.status || "active");
const searchQuery = ref(filters.value.q ?? "");

watch(
    () => filters.value,
    (nextFilters) => {
        selectedStatus.value = nextFilters.status || "active";
        searchQuery.value = nextFilters.q ?? "";
    },
    { deep: true },
);

const statusMap = ref<Record<number, string>>({});
const notesMap = ref<Record<number, string>>({});
const rowErrors = ref<Record<number, string>>({});
const savingId = ref<number | null>(null);

watch(
    () => applications.value.data,
    (items) => {
        const nextStatusMap: Record<number, string> = {};
        const nextNotesMap: Record<number, string> = {};

        for (const item of items) {
            nextStatusMap[item.id] = item.status === "submitted" ? "processing" : "approved";
            nextNotesMap[item.id] = item.catatan_admin ?? "";
        }

        statusMap.value = nextStatusMap;
        notesMap.value = nextNotesMap;
    },
    { immediate: true },
);

const statusTabs = computed(() => [
    { value: "active", label: "Antrean Aktif", count: statusCounts.value.active },
    { value: "all", label: "Semua", count: statusCounts.value.all },
    { value: "submitted", label: "Dikirim", count: statusCounts.value.submitted },
    { value: "processing", label: "Diproses", count: statusCounts.value.processing },
    { value: "approved", label: "Disetujui", count: statusCounts.value.approved },
    { value: "rejected", label: "Ditolak", count: statusCounts.value.rejected },
]);

const isActionable = (application: Submission): boolean => {
    return application.status === "submitted" || application.status === "processing";
};

const getStatusOptions = (application: Submission) => {
    if (application.status === "submitted") {
        return [{ value: "processing", label: "Mulai diproses" }];
    }

    return [
        { value: "approved", label: "Setujui" },
        { value: "rejected", label: "Tolak" },
    ];
};

const applyFilters = () => {
    router.get(
        route("admin.pengajuan.index"),
        {
            status: selectedStatus.value !== "active" ? selectedStatus.value : undefined,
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
    applyFilters();
};

const submitSearch = () => {
    applyFilters();
};

const clearSearch = () => {
    searchQuery.value = "";
    applyFilters();
};

const updateApplicationStatus = (application: Submission) => {
    if (savingId.value !== null || !isActionable(application)) {
        return;
    }

    const nextStatus = statusMap.value[application.id];
    const nextNote = (notesMap.value[application.id] ?? "").trim();

    if (nextStatus === "rejected" && !nextNote) {
        rowErrors.value[application.id] = "Alasan penolakan wajib diisi.";
        return;
    }

    rowErrors.value[application.id] = "";
    savingId.value = application.id;

    router.patch(
        route("admin.pengajuan.status", application.id),
        {
            status: nextStatus,
            catatan_admin: nextNote || null,
        },
        {
            preserveScroll: true,
            onError: (responseErrors) => {
                rowErrors.value[application.id] =
                    Object.values(responseErrors)[0] ?? "Gagal memperbarui status pengajuan.";
            },
            onFinish: () => {
                savingId.value = null;
            },
        },
    );
};
</script>

<template>
    <div>
        <Head title="Antrean Pengajuan" />

        <AuthenticatedLayout>
            <template #header>
                <h1 class="section-title">Antrean Pengajuan Surat</h1>
            </template>
            <template #description>
                <p class="section-subtitle">
                    Tinjau, koreksi data pemohon, dan perbarui status pengajuan surat warga
                </p>
            </template>

            <div class="space-y-5">
                <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div class="flex flex-wrap gap-2" role="tablist" aria-label="Filter status antrean">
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
                            <span>{{ tab.label }}</span>
                            <span
                                v-if="typeof tab.count === 'number'"
                                :class="[
                                    'rounded-full px-2 py-0.5 text-xs',
                                    selectedStatus === tab.value
                                        ? 'bg-white/20 text-white'
                                        : 'bg-neutral-100 text-neutral-600',
                                ]"
                            >
                                {{ tab.count }}
                            </span>
                        </button>
                    </div>

                    <form class="flex w-full gap-2 lg:w-auto" @submit.prevent="submitSearch">
                        <div class="relative flex-1 lg:w-72">
                            <input
                                v-model="searchQuery"
                                type="search"
                                class="input-base py-2 pr-8 text-sm"
                                placeholder="Cari nama, nomor surat, jenis..."
                                aria-label="Cari pengajuan"
                            />
                        </div>
                        <BaseButton type="submit" size="sm" variant="secondary">Cari</BaseButton>
                        <BaseButton
                            v-if="searchQuery"
                            type="button"
                            size="sm"
                            variant="ghost"
                            @click="clearSearch"
                        >
                            Reset
                        </BaseButton>
                    </form>
                </div>

                <div class="space-y-3 sm:hidden">
                    <article
                        v-for="application in applications.data"
                        :key="application.id"
                        class="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm"
                    >
                        <div class="flex items-start justify-between gap-2">
                            <div class="min-w-0">
                                <p class="font-bold text-neutral-900">{{ application.user?.name }}</p>
                                <p class="mt-0.5 text-sm text-neutral-600">{{ application.jenis_surat?.name }}</p>
                            </div>
                            <span
                                class="shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold"
                                :class="
                                    statusPresentation[application.status]?.classes ||
                                    'bg-neutral-100 text-neutral-700'
                                "
                            >
                                {{ statusPresentation[application.status]?.label || application.status }}
                            </span>
                        </div>
                        <div class="mt-2 flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                            <span
                                v-if="application.nomor_surat"
                                class="rounded bg-neutral-100 px-2 py-0.5 font-mono text-neutral-700"
                            >
                                {{ application.nomor_surat }}
                            </span>
                            <span>
                                Dikirim {{ formatSubmissionDate(application.submitted_at || application.created_at, true) }}
                            </span>
                        </div>

                        <p
                            v-if="!isActionable(application) && application.catatan_admin"
                            class="mt-3 rounded-lg bg-neutral-50 px-3 py-2 text-xs text-neutral-700"
                        >
                            <span class="font-semibold">Catatan:</span> {{ application.catatan_admin }}
                        </p>

                        <Link
                            :href="route('pengajuan.show', application.id)"
                            class="mt-3 inline-flex text-sm font-semibold text-primary-600 hover:text-primary-700"
                        >
                            {{ isActionable(application) ? "Tinjau dan koreksi →" : "Lihat detail →" }}
                        </Link>

                        <template v-if="isActionable(application)">
                            <select
                                v-model="statusMap[application.id]"
                                aria-label="Pilih tindak lanjut status pengajuan"
                                class="input-base mt-4 py-2 text-sm"
                                :disabled="savingId === application.id"
                            >
                                <option
                                    v-for="option in getStatusOptions(application)"
                                    :key="option.value"
                                    :value="option.value"
                                >
                                    {{ option.label }}
                                </option>
                            </select>
                            <textarea
                                v-if="statusMap[application.id] === 'rejected'"
                                v-model="notesMap[application.id]"
                                class="input-base mt-3 text-sm"
                                rows="3"
                                :disabled="savingId === application.id"
                                placeholder="Alasan penolakan (wajib diisi)"
                            />
                            <p v-if="rowErrors[application.id]" role="alert" class="mt-2 text-sm text-red-600">
                                {{ rowErrors[application.id] }}
                            </p>
                            <BaseButton
                                type="button"
                                size="sm"
                                additional-class="mt-3 w-full"
                                :is-loading="savingId === application.id"
                                :disabled="savingId !== null"
                                @click="updateApplicationStatus(application)"
                            >
                                {{ savingId === application.id ? "Menyimpan..." : "Simpan status" }}
                            </BaseButton>
                        </template>
                    </article>

                    <div
                        v-if="applications.data.length === 0"
                        class="rounded-xl border border-dashed border-neutral-300 bg-white py-12 text-center text-sm text-neutral-500"
                    >
                        Tidak ada pengajuan yang sesuai filter.
                    </div>
                </div>

                <div class="hidden overflow-x-auto rounded-xl border border-neutral-200 bg-white shadow-sm sm:block">
                    <table class="min-w-full divide-y divide-neutral-200">
                        <thead class="bg-neutral-50 text-left text-xs font-semibold uppercase tracking-wider text-neutral-500">
                            <tr>
                                <th class="px-5 py-3">Pemohon &amp; Nomor Surat</th>
                                <th class="px-5 py-3">Jenis Surat</th>
                                <th class="px-5 py-3">Status &amp; Tindak Lanjut</th>
                                <th class="px-5 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-neutral-100">
                            <tr v-for="application in applications.data" :key="application.id" class="hover:bg-neutral-50/70">
                                <td class="px-5 py-4 align-top">
                                    <p class="font-semibold text-neutral-900">{{ application.user?.name }}</p>
                                    <p
                                        v-if="application.nomor_surat"
                                        class="mt-1 inline-block rounded bg-neutral-100 px-2 py-0.5 font-mono text-xs text-neutral-700"
                                    >
                                        {{ application.nomor_surat }}
                                    </p>
                                    <p class="mt-1 text-xs text-neutral-500">
                                        Dikirim {{ formatSubmissionDate(application.submitted_at || application.created_at, true) }}
                                    </p>
                                </td>
                                <td class="px-5 py-4 align-top text-sm text-neutral-800">
                                    {{ application.jenis_surat?.name }}
                                </td>
                                <td class="px-5 py-4 align-top">
                                    <span
                                        class="inline-flex rounded-full px-2.5 py-1 text-xs font-semibold"
                                        :class="
                                            statusPresentation[application.status]?.classes ||
                                            'bg-neutral-100 text-neutral-700'
                                        "
                                    >
                                        {{ statusPresentation[application.status]?.label || application.status }}
                                    </span>

                                    <template v-if="isActionable(application)">
                                        <select
                                            v-model="statusMap[application.id]"
                                            aria-label="Pilih tindak lanjut status pengajuan"
                                            class="input-base mt-2.5 max-w-[220px] py-2 text-sm"
                                            :disabled="savingId === application.id"
                                        >
                                            <option
                                                v-for="option in getStatusOptions(application)"
                                                :key="option.value"
                                                :value="option.value"
                                            >
                                                {{ option.label }}
                                            </option>
                                        </select>
                                        <textarea
                                            v-if="statusMap[application.id] === 'rejected'"
                                            v-model="notesMap[application.id]"
                                            class="input-base mt-2 max-w-xs text-sm"
                                            rows="2"
                                            :disabled="savingId === application.id"
                                            placeholder="Alasan penolakan (wajib diisi)"
                                        />
                                        <p v-if="rowErrors[application.id]" role="alert" class="mt-2 text-xs text-red-600">
                                            {{ rowErrors[application.id] }}
                                        </p>
                                    </template>
                                    <p
                                        v-else-if="application.catatan_admin"
                                        class="mt-2 max-w-xs text-xs text-neutral-600"
                                    >
                                        <span class="font-semibold">Catatan:</span> {{ application.catatan_admin }}
                                    </p>
                                </td>
                                <td class="px-5 py-4 text-right align-top">
                                    <div class="flex items-center justify-end gap-3">
                                        <Link
                                            :href="route('pengajuan.show', application.id)"
                                            class="text-sm font-semibold text-primary-600 hover:text-primary-700"
                                        >
                                            Tinjau
                                        </Link>
                                        <BaseButton
                                            v-if="isActionable(application)"
                                            type="button"
                                            size="sm"
                                            :is-loading="savingId === application.id"
                                            :disabled="savingId !== null"
                                            @click="updateApplicationStatus(application)"
                                        >
                                            {{ savingId === application.id ? "Menyimpan..." : "Simpan" }}
                                        </BaseButton>
                                    </div>
                                </td>
                            </tr>
                            <tr v-if="applications.data.length === 0">
                                <td colspan="4" class="px-5 py-12 text-center text-sm text-neutral-500">
                                    Tidak ada pengajuan yang sesuai filter.
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div v-if="applications.last_page > 1" class="flex justify-center pt-2">
                    <Pagination :links="applications.links" />
                </div>
            </div>
        </AuthenticatedLayout>
    </div>
</template>
