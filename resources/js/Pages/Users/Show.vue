<template>
    <div>
        <Head title="Detail Pengguna" />

        <AuthenticatedLayout>
            <template #header>
                <h1 class="section-title">Detail Pengguna</h1>
            </template>

            <template #description>
                <p class="section-subtitle">Informasi lengkap akun dan data identitas pengguna.</p>
            </template>

            <div class="mx-auto max-w-3xl">
                <div class="card-base p-6 sm:p-8">
                    <div class="mb-6 flex flex-col gap-4 border-b border-neutral-100 pb-6 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 class="text-xl font-bold text-neutral-900">{{ user.name }}</h2>
                            <p class="mt-1 text-sm text-neutral-600">{{ user.email || '-' }}</p>
                        </div>
                        <span :class="roleBadgeClass">
                            {{ primaryRoleName }}
                        </span>
                    </div>

                    <dl class="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div>
                            <dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500">NIK</dt>
                            <dd class="mt-1 text-sm font-medium text-neutral-900">{{ maskIdentifier(user.nik) }}</dd>
                        </div>
                        <div>
                            <dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500">Nomor KK</dt>
                            <dd class="mt-1 text-sm font-medium text-neutral-900">{{ maskIdentifier(user.nokk) }}</dd>
                        </div>
                        <div>
                            <dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500">Jenis Kelamin</dt>
                            <dd class="mt-1 text-sm font-medium text-neutral-900">{{ formatGender(user.jenis_kelamin) }}</dd>
                        </div>
                        <div>
                            <dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500">Tempat Lahir</dt>
                            <dd class="mt-1 text-sm font-medium text-neutral-900">{{ user.tempat_lahir || 'Belum diisi' }}</dd>
                        </div>
                        <div>
                            <dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500">Tanggal Lahir</dt>
                            <dd class="mt-1 text-sm font-medium text-neutral-900">{{ formatDate(user.tanggal_lahir) }}</dd>
                        </div>
                        <div>
                            <dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500">Agama</dt>
                            <dd class="mt-1 text-sm font-medium text-neutral-900">{{ user.agama || 'Belum diisi' }}</dd>
                        </div>
                        <div>
                            <dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500">Pekerjaan</dt>
                            <dd class="mt-1 text-sm font-medium text-neutral-900">{{ user.pekerjaan || 'Belum diisi' }}</dd>
                        </div>
                        <div v-if="typeof user.pengajuans_count === 'number'">
                            <dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500">Riwayat Pengajuan</dt>
                            <dd class="mt-1 text-sm font-medium text-neutral-900">{{ user.pengajuans_count }} pengajuan</dd>
                        </div>
                        <div class="sm:col-span-2">
                            <dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500">Alamat</dt>
                            <dd class="mt-1 text-sm font-medium text-neutral-900">{{ user.alamat || 'Belum diisi' }}</dd>
                        </div>
                    </dl>

                    <div class="mt-8 flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:flex-row sm:justify-end">
                        <Link :href="route('users.index')" class="btn-secondary text-center">
                            Kembali
                        </Link>
                        <Link :href="route('users.edit', user.uuid)" class="btn-primary text-center">
                            Ubah Pengguna
                        </Link>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    </div>
</template>

<script setup lang="ts">
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import { Head, Link, usePage } from '@inertiajs/vue3';
import { computed } from 'vue';

interface RoleSummary {
    id: number;
    name: string;
}

interface UserDetail {
    uuid: string;
    name: string;
    email: string | null;
    nik?: string | null;
    nokk?: string | null;
    alamat?: string | null;
    jenis_kelamin?: string | null;
    tempat_lahir?: string | null;
    tanggal_lahir?: string | null;
    agama?: string | null;
    pekerjaan?: string | null;
    pengajuans_count?: number;
    roles?: RoleSummary[];
}

interface UsersShowProps {
    user: UserDetail;
    [key: string]: unknown;
}

const page = usePage<UsersShowProps>();
const user = computed(() => page.props.user);

const primaryRoleName = computed(() => {
    return user.value?.roles && user.value.roles.length > 0 ? user.value.roles[0].name : 'Tanpa Peran';
});

const roleBadgeClass = computed(() => {
    const roleName = primaryRoleName.value.toLowerCase();
    if (roleName === 'admin') return 'badge-primary';
    if (roleName === 'warga') return 'badge-success';
    return 'badge-neutral';
});

const maskIdentifier = (value?: string | null) => {
    if (!value) return 'Belum diisi';
    if (value.length <= 3) return value;
    return `${value.substring(0, 3)}****`;
};

const formatGender = (gender?: string | null) => {
    if (gender === 'L') return 'Laki-laki';
    if (gender === 'P') return 'Perempuan';
    return 'Belum diisi';
};

const formatDate = (dateString?: string | null) => {
    if (!dateString) return 'Belum diisi';
    const normalizedDate = /^\d{4}-\d{2}-\d{2}$/.test(dateString) ? `${dateString}T12:00:00` : dateString;
    const parsedDate = new Date(normalizedDate);
    if (Number.isNaN(parsedDate.getTime())) return 'Belum diisi';
    return parsedDate.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
};
</script>
