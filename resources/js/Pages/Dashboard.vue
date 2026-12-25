<template>
    <div>
        <Head title="Dashboard | SipekanTobekGodang" />

        <AuthenticatedLayout>
            <template #header>
                <h1 class="section-title">Dashboard</h1>
            </template>
            <template #description>
                <p class="section-subtitle">Ringkasan layanan surat dan aktivitas pengajuan terkini</p>
            </template>

            <div class="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                <div class="card-base relative overflow-hidden p-6">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="mb-1 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                                Total Pengajuan
                            </p>
                            <p class="mt-1 text-3xl font-bold text-neutral-900">
                                {{ totalApplications }}
                            </p>
                        </div>
                        <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </div>
                    </div>
                </div>

                <div class="card-base relative overflow-hidden p-6">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="mb-1 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                                Menunggu Admin
                            </p>
                            <p class="mt-1 text-3xl font-bold text-neutral-900">
                                {{ waitingAdmin }}
                            </p>
                        </div>
                        <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
                            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                    </div>
                </div>

                <div class="card-base relative overflow-hidden p-6">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="mb-1 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                                Sedang Diproses
                            </p>
                            <p class="mt-1 text-3xl font-bold text-neutral-900">
                                {{ inProgress }}
                            </p>
                        </div>
                        <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 text-primary-700">
                            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                        </div>
                    </div>
                </div>

                <div class="card-base relative overflow-hidden p-6">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="mb-1 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                                Selesai
                            </p>
                            <p class="mt-1 text-3xl font-bold text-neutral-900">
                                {{ completed }}
                            </p>
                        </div>
                        <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div class="space-y-6 lg:col-span-1">
                    <BaseCard additional-class="p-6">
                        <h2 class="mb-4 text-lg font-semibold text-neutral-900">Tindakan Cepat</h2>
                        <div class="space-y-3">
                            <BaseButton
                                variant="primary"
                                size="sm"
                                additional-class="w-full justify-start"
                                @click="router.get(route('admin.pengajuan.index'))"
                            >
                                <svg class="mr-2 h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                                </svg>
                                Tinjau Pengajuan
                            </BaseButton>
                            <BaseButton
                                variant="secondary"
                                size="sm"
                                additional-class="w-full justify-start"
                                @click="router.get(route('jenis-forms.create'))"
                            >
                                <svg class="mr-2 h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                                </svg>
                                Tambah Jenis Form
                            </BaseButton>
                            <BaseButton
                                variant="secondary"
                                size="sm"
                                additional-class="w-full justify-start"
                                @click="router.get(route('persyaratan.create'))"
                            >
                                <svg class="mr-2 h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                                </svg>
                                Tambah Persyaratan
                            </BaseButton>
                            <BaseButton
                                variant="secondary"
                                size="sm"
                                additional-class="w-full justify-start"
                                @click="router.get(route('users.create'))"
                            >
                                <svg class="mr-2 h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 4z" />
                                </svg>
                                Tambah Pengguna
                            </BaseButton>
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
                                        <th class="px-6 py-3">Pengguna</th>
                                        <th class="px-6 py-3">Status</th>
                                        <th class="px-6 py-3">Jenis Surat</th>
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
                                        class="cursor-pointer transition-colors hover:bg-neutral-50"
                                        @click="openApplication(activity.id)"
                                    >
                                        <td class="whitespace-nowrap px-6 py-4 text-sm text-neutral-900">
                                            <Link
                                                :href="route('pengajuan.show', activity.id)"
                                                class="flex items-center gap-3"
                                                @click.stop
                                            >
                                                <div
                                                    class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                                                    :class="getAvatarColor(activity.id)"
                                                >
                                                    <span class="text-xs font-semibold">
                                                        {{ activity.user_name.charAt(0).toUpperCase() }}
                                                    </span>
                                                </div>
                                                <span class="font-medium text-neutral-900">{{ activity.user_name }}</span>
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
                                        <td class="px-6 py-4 text-sm text-neutral-700">{{ activity.jenis_surat }}</td>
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
import { Head, Link, router } from "@inertiajs/vue3";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout.vue";
import BaseCard from "@/Components/ui/BaseCard.vue";
import BaseButton from "@/Components/ui/BaseButton.vue";

interface RecentActivityItem {
    id: number;
    user_name: string;
    action: string;
    status?: string;
    jenis_surat: string;
    updated_at: string;
}

interface DashboardProps {
    total_pengajuan: number;
    menunggu_diproses: number;
    sedang_diproses: number;
    selesai: number;
    recent_activity: RecentActivityItem[];
}

const props = defineProps<DashboardProps>();

const totalApplications = computed(() => props.total_pengajuan ?? 0);
const waitingAdmin = computed(() => props.menunggu_diproses ?? 0);
const inProgress = computed(() => props.sedang_diproses ?? 0);
const completed = computed(() => props.selesai ?? 0);
const recentActivities = computed(() => props.recent_activity ?? []);

const activeQueueCount = computed(() => waitingAdmin.value + inProgress.value);
const completionRate = computed(() => {
    if (totalApplications.value === 0) {
        return 0;
    }

    return Math.round((completed.value / totalApplications.value) * 100);
});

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
    const normalizedAction = activity.action.toLowerCase();
    const statusKey = activity.status ?? "";

    if (statusKey === "approved" || normalizedAction.includes("disetujui")) {
        return "bg-emerald-50 text-emerald-700";
    }
    if (statusKey === "rejected" || normalizedAction.includes("ditolak")) {
        return "bg-red-50 text-red-700";
    }
    if (statusKey === "processing" || normalizedAction.includes("diproses")) {
        return "bg-amber-50 text-amber-800";
    }
    if (statusKey === "submitted" || normalizedAction.includes("dikirim")) {
        return "bg-blue-50 text-blue-700";
    }

    return "bg-neutral-100 text-neutral-700";
};

const openApplication = (applicationId: number) => {
    router.visit(route("pengajuan.show", applicationId));
};
</script>
