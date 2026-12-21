<template>
    <Head title="Dashboard | SipekanTobekGodang" />

    <AuthenticatedLayout
        header="Dashboard"
        description="Selamat datang kembali ke sistem manajemen surat & dokumen"
    >
        <!-- Stats Cards -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div class="card-base p-6 relative overflow-hidden">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
                            Total Pengajuan
                        </p>
                        <p class="text-3xl font-bold text-neutral-900 mt-1">
                            {{ total_pengajuan }}
                        </p>
                    </div>
                    <div class="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                        </svg>
                    </div>
                </div>
            </div>

            <div class="card-base p-6 relative overflow-hidden">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
                            Menunggu Admin
                        </p>
                        <p class="text-3xl font-bold text-neutral-900 mt-1">
                            {{ menunggu_diproses }}
                        </p>
                    </div>
                    <div class="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center text-green-600">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6v6m0-3h6v-6m-6 0l-2 2m2-2l2-2"></path>
                        </svg>
                    </div>
                </div>
            </div>

            <div class="card-base p-6 relative overflow-hidden">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
                            Sedang Diproses
                        </p>
                        <p class="text-3xl font-bold text-neutral-900 mt-1">
                            {{ sedang_diproses }}
                        </p>
                    </div>
                    <div class="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center text-purple-600">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                    </div>
                </div>
            </div>

            <div class="card-base p-6 relative overflow-hidden">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
                            Selesai
                        </p>
                        <p class="text-3xl font-bold text-neutral-900 mt-1">
                            {{ selesai }}
                        </p>
                    </div>
                    <div class="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center text-amber-600">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                        </svg>
                    </div>
                </div>
            </div>
        </div>

        <!-- Action Cards & Recent Activity -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <!-- Quick Actions -->
            <div class="lg:col-span-1">
                <BaseCard class="p-6">
                    <h3 class="text-lg font-semibold text-neutral-900 mb-4">Tindakan Cepat</h3>
                    <div class="space-y-3">
                        <BaseButton
                            variant="primary"
                            size="sm"
                            class="w-full"
                            @click="router.get(route('admin.pengajuan.index'))"
                        >
                            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                            </svg>
                            Tinjau Pengajuan
                        </BaseButton>
                        <BaseButton
                            variant="secondary"
                            size="sm"
                            class="w-full"
                            @click="router.get(route('jenis-forms.create'))"
                        >
                            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v6a3 3 0 01-3 3H6a3 3 0 01-3-3v-6h5zM11 4a2 2 0 114 0v1a1 1 0 01-1 1H4a1 1 0 01-1-1V7a2 2 0 012-2zm2 11v2a2 2 0 002 2h6a2 2 0 002-2v-2z" />
                            </svg>
                            Tambah Jenis Form
                        </BaseButton>
                        <BaseButton
                            variant="secondary"
                            size="sm"
                            class="w-full"
                            @click="router.get(route('persyaratan.create'))"
                        >
                            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                            </svg>
                            Tambah Persyaratan
                        </BaseButton>
                        <BaseButton
                            variant="secondary"
                            size="sm"
                            class="w-full"
                            @click="router.get(route('users.create'))"
                        >
                            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 4z" />
                            </svg>
                            Tambah Pengguna
                        </BaseButton>
                    </div>
                </BaseCard>

                <!-- Quick Stats -->
                <BaseCard class="p-6 mt-6">
                    <h3 class="text-lg font-semibold text-neutral-900 font-bold mb-4">Statistik Cepat</h3>
                    <div class="space-y-6">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center gap-3">
                                <div class="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                    <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6-6l-2 2m2-2l2-2"></path>
                                    </svg>
                                </div>
                                <p class="text-sm text-neutral-600">Menunggu Admin</p>
                            </div>
                            <p class="text-sm font-semibold text-neutral-900">{{ menunggu_diproses }}</p>
                        </div>
                        <div class="flex items-center justify-between">
                            <div class="flex items-center gap-3">
                                <div class="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                                    <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                                    </svg>
                                </div>
                                <p class="text-sm text-neutral-600">Sedang Diproses</p>
                            </div>
                            <p class="text-sm font-semibold text-neutral-900">{{ sedang_diproses }}</p>
                        </div>
                        <div class="flex items-center justify-between">
                            <div class="flex items-center gap-3">
                                <div class="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                                    <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v12m6-4h4m0 0H4m0 0v4a2 2 0 002 2h12a2 2 0 002-2v-4z"></path>
                                    </svg>
                                </div>
                                <p class="text-sm text-neutral-600">Total Pengajuan</p>
                            </div>
                            <p class="text-sm font-semibold text-neutral-900">{{ total_pengajuan }}</p>
                        </div>
                        <div class="flex items-center justify-between">
                            <div class="flex items-center gap-3">
                                <div class="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                                    <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7m0 0v1c0 2.21-3.582 4-8 4s-8-1.79-8-4z"></path>
                                    </svg>
                                </div>
                                <p class="text-sm text-neutral-600">Pengajuan Selesai</p>
                            </div>
                            <p class="text-sm font-semibold text-neutral-900">{{ selesai }}</p>
                        </div>
                    </div>
                </BaseCard>

                <!-- Recent Activity Table -->
                <div class="lg:col-span-2">
                    <BaseCard class="p-6">
                        <div class="flex items-center justify-between mb-6">
                            <span class="text-sm text-neutral-600">Aktivitas Terkini</span>
                            <span class="text-sm font-medium text-neutral-900 font-bold">{{ recent_activity.length }} Item</span>
                            <BaseButton size="sm" @click="router.get(route('jenis-surats.index'))">
                                Lihat Semua &rarr;
                            </BaseButton>
                        </div>

                        <div class="overflow-x-auto">
                            <table class="min-w-full divide-y divide-neutral-200">
                                <thead class="bg-neutral-50">
                                    <tr class="text-left text-xs font-semibold uppercase tracking-wider text-neutral-500">
                                        <th class="px-6 py-3">Pengguna</th>
                                        <th class="px-6 py-3">Aksi</th>
                                        <th class="px-6 py-3">Jenis Surat</th>
                                        <th class="px-6 py-3 text-right">Waktu</th>
                                    </tr>
                                </thead>
                                <tbody class="bg-white divide-y divide-neutral-200">
                                    <tr v-if="recent_activity.length === 0" class="flex flex-col items-center justify-center py-12">
                                        <td colspan="4" class="text-center text-neutral-500">
                                            <div class="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-400 mb-3">
                                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                                </svg>
                                            </div>
                                            <p class="text-sm text-neutral-500">Tidak ada aktivitas terbaru</p>
                                        </td>
                                    </tr>
                                    <tr v-for="activity in recent_activity" :key="activity.id" class="hover:bg-neutral-50 transition-colors">
                                        <td class="px-6 py-4 whitespace-nowrap flex items-center gap-3 text-sm text-neutral-900">
                                            <div class="w-8 h-8 rounded-full flex items-center justify-center shrink-0" :class="avatarColorFor(activity.id)">
                                                <span class="text-xs font-medium">{{ activity.user_name.charAt(0) }}</span>
                                            </div>
                                            {{ activity.user_name }}
                                        </td>
                                        <td class="px-6 py-4 text-sm text-neutral-900">{{ activity.action }}</td>
                                        <td class="px-6 py-4 text-sm text-neutral-900">{{ activity.jenis_surat }}</td>
                                        <td class="px-6 py-4 text-sm text-neutral-500 text-right">{{ activity.updated_at }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </BaseCard>
                </div>
            </div>
        </div>
    </AuthenticatedLayout>
</template>

<script setup lang="ts">
import BaseCard from "@/Components/ui/BaseCard.vue";
import BaseButton from "@/Components/ui/BaseButton.vue";
import { router } from "@inertiajs/vue3";

interface DashboardData {
    total_pengajuan: number;
    menunggu_diproses: number;
    sedang_diproses: number;
    selesai: number;
    recent_activity: Array<{
        id: number;
        user_name: string;
        action: string;
        jenis_surat: string;
        updated_at: string;
    }>;
}

defineProps<DashboardData>();

const avatarColors = [
    "bg-blue-100 text-blue-600",
    "bg-green-100 text-green-600",
    "bg-purple-100 text-purple-600",
    "bg-indigo-100 text-indigo-600",
    "bg-pink-100 text-pink-600",
    "bg-teal-100 text-teal-600",
];

const avatarColorFor = (id: number) => avatarColors[id % avatarColors.length];
</script>

<style scoped></style>
