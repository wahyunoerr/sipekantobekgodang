<template>
    <div>
        <Head title="Dashboard" />

        <AuthenticatedLayout>
            <template #header>
                <h1 class="section-title">Dashboard</h1>
            </template>
            <template #description>
                <p class="section-subtitle">Ringkasan layanan surat dan aktivitas pengajuan terkini</p>
            </template>

            <div class="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                <Link
                    v-for="card in statCards"
                    :key="card.label"
                    :href="card.href"
                    class="card-base group block p-5 transition hover:border-primary-300 hover:shadow-md"
                >
                    <div class="flex items-start justify-between gap-2">
                        <div>
                            <p class="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                                {{ card.label }}
                            </p>
                            <p class="mt-2 text-3xl font-bold text-neutral-900 group-hover:text-primary-700">
                                {{ card.value }}
                            </p>
                        </div>
                        <span :class="['flex h-9 w-9 shrink-0 items-center justify-center rounded-lg', card.iconClass]">
                            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="card.iconPath" />
                            </svg>
                        </span>
                    </div>
                </Link>
            </div>

            <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div class="space-y-6 lg:col-span-1">
                    <BaseCard additional-class="p-6">
                        <h2 class="mb-4 text-lg font-semibold text-neutral-900">Tindakan Cepat</h2>
                        <div class="space-y-3">
                            <Link
                                :href="route('admin.pengajuan.index')"
                                class="btn-primary btn-sm flex w-full items-center justify-start"
                            >
                                <svg class="mr-2 h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                                </svg>
                                Tinjau Pengajuan
                            </Link>
                            <Link
                                :href="route('jenis-surats.create')"
                                class="btn-secondary btn-sm flex w-full items-center justify-start"
                            >
                                <svg class="mr-2 h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                                </svg>
                                Tambah Jenis Surat
                            </Link>
                            <Link
                                :href="route('jenis-forms.create')"
                                class="btn-secondary btn-sm flex w-full items-center justify-start"
                            >
                                <svg class="mr-2 h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                                </svg>
                                Tambah Jenis Form
                            </Link>
                            <Link
                                :href="route('persyaratan.create')"
                                class="btn-secondary btn-sm flex w-full items-center justify-start"
                            >
                                <svg class="mr-2 h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                                </svg>
                                Tambah Persyaratan
                            </Link>
                            <Link
                                :href="route('users.create')"
                                class="btn-secondary btn-sm flex w-full items-center justify-start"
                            >
                                <svg class="mr-2 h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 4z" />
                                </svg>
                                Tambah Pengguna
                            </Link>
                        </div>
                    </BaseCard>

                    <BaseCard additional-class="p-6">
                        <h2 class="mb-4 text-lg font-semibold text-neutral-900">Ringkasan Penyelesaian</h2>
                        <div class="space-y-4">
                            <div>
                                <div class="mb-2 flex items-center justify-between text-sm">
                                    <span class="text-neutral-600">Rasio selesai</span>
                                    <span class="font-bold text-neutral-900">{{ completionRate }}%</span>
                                </div>
                                <div class="h-2.5 overflow-hidden rounded-full bg-neutral-100">
                                    <div
                                        class="h-full rounded-full bg-emerald-500 transition-all duration-300"
                                        :style="{ width: `${completionRate}%` }"
                                    />
                                </div>
                                <p class="mt-2 text-xs text-neutral-500">
                                    {{ activeQueueCount }} pengajuan aktif menunggu tindak lanjut admin.
                                </p>
                            </div>

                            <div class="border-t border-neutral-100 pt-4">
                                <p class="mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                                    Manajemen Master
                                </p>
                                <div class="grid grid-cols-2 gap-2">
                                    <Link
                                        :href="route('jenis-surats.index')"
                                        class="rounded-lg border border-neutral-200 px-3 py-2 text-center text-xs font-semibold text-neutral-700 transition hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700"
                                    >
                                        Jenis Surat
                                    </Link>
                                    <Link
                                        :href="route('jenis-forms.index')"
                                        class="rounded-lg border border-neutral-200 px-3 py-2 text-center text-xs font-semibold text-neutral-700 transition hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700"
                                    >
                                        Jenis Form
                                    </Link>
                                    <Link
                                        :href="route('persyaratan.index')"
                                        class="rounded-lg border border-neutral-200 px-3 py-2 text-center text-xs font-semibold text-neutral-700 transition hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700"
                                    >
                                        Persyaratan
                                    </Link>
                                    <Link
                                        :href="route('roles.index')"
                                        class="rounded-lg border border-neutral-200 px-3 py-2 text-center text-xs font-semibold text-neutral-700 transition hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700"
                                    >
                                        Peran
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </BaseCard>
                </div>

                <div class="lg:col-span-2">
                    <BaseCard additional-class="h-full">
                        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 px-6 py-5">
                            <div>
                                <h2 class="text-lg font-semibold text-neutral-900">Aktivitas Terkini</h2>
                                <p class="mt-0.5 text-xs text-neutral-500">{{ recentActivities.length }} pembaruan terbaru</p>
                            </div>
                            <Link
                                :href="route('admin.pengajuan.index')"
                                class="btn-primary btn-sm"
                            >
                                Lihat Semua →
                            </Link>
                        </div>

                        <div class="overflow-x-auto">
                            <table class="min-w-full divide-y divide-neutral-200">
                                <thead class="bg-neutral-50">
                                    <tr class="text-left text-xs font-semibold uppercase tracking-wider text-neutral-500">
                                        <th class="px-6 py-3">Pemohon</th>
                                        <th class="px-6 py-3">Status</th>
                                        <th class="px-6 py-3">Jenis Surat &amp; Nomor</th>
                                        <th class="px-6 py-3 text-right">Waktu</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-neutral-100 bg-white">
                                    <tr v-if="recentActivities.length === 0">
                                        <td colspan="4" class="px-6 py-12 text-center text-neutral-500">
                                            <div class="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
                                                <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                </svg>
                                            </div>
                                            <p class="text-sm text-neutral-500">Belum ada aktivitas terbaru</p>
                                        </td>
                                    </tr>
                                    <tr
                                        v-for="activity in recentActivities"
                                        :key="activity.id"
                                        class="transition-colors hover:bg-neutral-50"
                                    >
                                        <td class="whitespace-nowrap px-6 py-4 text-sm text-neutral-900">
                                            <Link
                                                :href="route('pengajuan.show', activity.id)"
                                                class="flex items-center gap-3 hover:text-primary-700"
                                            >
                                                <div
                                                    class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                                                    :class="getAvatarColor(activity.id)"
                                                >
                                                    <span class="text-xs font-semibold">
                                                        {{ activity.user_name.charAt(0).toUpperCase() }}
                                                    </span>
                                                </div>
                                                <span class="font-medium">{{ activity.user_name }}</span>
                                            </Link>
                                        </td>
                                        <td class="whitespace-nowrap px-6 py-4 text-sm">
                                            <span
                                                class="inline-flex rounded-full px-2.5 py-1 text-xs font-semibold"
                                                :class="getActivityBadgeClass(activity)"
                                            >
                                                {{ activity.action }}
                                            </span>
                                        </td>
                                        <td class="px-6 py-4 text-sm text-neutral-700">
                                            <Link
                                                :href="route('pengajuan.show', activity.id)"
                                                class="block hover:text-primary-700"
                                            >
                                                <span>{{ activity.jenis_surat }}</span>
                                                <span
                                                    v-if="activity.nomor_surat"
                                                    class="mt-0.5 block font-mono text-xs text-neutral-500"
                                                >
                                                    {{ activity.nomor_surat }}
                                                </span>
                                            </Link>
                                        </td>
                                        <td class="whitespace-nowrap px-6 py-4 text-right text-sm text-neutral-500">
                                            {{ activity.updated_at }}
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </BaseCard>
                </div>
            </div>
        </AuthenticatedLayout>
    </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { Head, Link } from "@inertiajs/vue3";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout.vue";
import BaseCard from "@/Components/ui/BaseCard.vue";
import { statusPresentation } from "@/Pages/Pengajuan/presentation";

interface RecentActivityItem {
    id: number;
    user_name: string;
    action: string;
    status?: string;
    nomor_surat?: string | null;
    jenis_surat: string;
    updated_at: string;
}

interface DashboardProps {
    total_pengajuan: number;
    menunggu_diproses?: number;
    sedang_diproses?: number;
    perlu_revisi?: number;
    disetujui?: number;
    ditolak?: number;
    selesai?: number;
    recent_activity: RecentActivityItem[];
}

const props = defineProps<DashboardProps>();

const totalApplications = computed(() => props.total_pengajuan ?? 0);
const submittedCount = computed(() => props.menunggu_diproses ?? 0);
const processingCount = computed(() => props.sedang_diproses ?? 0);
const revisionCount = computed(() => props.perlu_revisi ?? 0);
const approvedCount = computed(() => props.disetujui ?? 0);
const rejectedCount = computed(() => props.ditolak ?? 0);
const completedCount = computed(() => {
    if (typeof props.disetujui === "number" || typeof props.ditolak === "number") {
        return approvedCount.value + rejectedCount.value;
    }

    return props.selesai ?? 0;
});
const recentActivities = computed(() => props.recent_activity ?? []);

const activeQueueCount = computed(() => submittedCount.value + processingCount.value + revisionCount.value);
const completionRate = computed(() => {
    if (totalApplications.value === 0) {
        return 0;
    }

    return Math.round((completedCount.value / totalApplications.value) * 100);
});

const statCards = computed(() => [
    {
        label: "Total",
        value: totalApplications.value,
        href: route("admin.pengajuan.index", { status: "all" }),
        iconClass: "bg-neutral-100 text-neutral-700",
        iconPath: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
    },
    {
        label: "Dikirim",
        value: submittedCount.value,
        href: route("admin.pengajuan.index", { status: "submitted" }),
        iconClass: "bg-blue-100 text-blue-700",
        iconPath: "M12 19l9 2-9-18-9 18 9-2zm0 0v-8",
    },
    {
        label: "Diproses",
        value: processingCount.value,
        href: route("admin.pengajuan.index", { status: "processing" }),
        iconClass: "bg-amber-100 text-amber-700",
        iconPath: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
    },
    {
        label: "Perlu Revisi",
        value: revisionCount.value,
        href: route("admin.pengajuan.index", { status: "revision" }),
        iconClass: "bg-orange-100 text-orange-700",
        iconPath: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.414l8.586-8.586z",
    },
    {
        label: "Disetujui",
        value: approvedCount.value,
        href: route("admin.pengajuan.index", { status: "approved" }),
        iconClass: "bg-emerald-100 text-emerald-700",
        iconPath: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
    },
    {
        label: "Ditolak",
        value: rejectedCount.value,
        href: route("admin.pengajuan.index", { status: "rejected" }),
        iconClass: "bg-red-100 text-red-700",
        iconPath: "M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z",
    },
]);

const avatarColors = [
    "bg-blue-100 text-blue-700",
    "bg-emerald-100 text-emerald-700",
    "bg-purple-100 text-purple-700",
    "bg-primary-100 text-primary-700",
    "bg-pink-100 text-pink-700",
    "bg-teal-100 text-teal-700",
];

const getAvatarColor = (id: number): string => avatarColors[id % avatarColors.length];

const getActivityBadgeClass = (activity: RecentActivityItem): string => {
    if (activity.status && statusPresentation[activity.status]) {
        return statusPresentation[activity.status].classes;
    }

    const normalizedAction = activity.action.toLowerCase();
    if (normalizedAction.includes("disetujui")) return statusPresentation.approved.classes;
    if (normalizedAction.includes("ditolak")) return statusPresentation.rejected.classes;
    if (normalizedAction.includes("revisi")) return statusPresentation.revision.classes;
    if (normalizedAction.includes("diproses")) return statusPresentation.processing.classes;
    if (normalizedAction.includes("dikirim")) return statusPresentation.submitted.classes;

    return "bg-neutral-100 text-neutral-700";
};
</script>
