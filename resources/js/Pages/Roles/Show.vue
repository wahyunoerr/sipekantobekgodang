<template>
    <div>
        <Head title="Detail Peran" />

        <AuthenticatedLayout>
            <template #header>
                <h1 class="section-title">Detail Peran</h1>
            </template>

            <template #description>
                <p class="section-subtitle">Informasi peran pengguna yang terdaftar di sistem.</p>
            </template>

            <div class="mx-auto max-w-2xl">
                <div class="card-base p-6 sm:p-8">
                    <dl class="space-y-4">
                        <div>
                            <dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500">Nama Peran</dt>
                            <dd class="mt-2 flex items-center gap-2">
                                <span class="text-2xl font-bold text-neutral-900">{{ role.name }}</span>
                                <span v-if="isCoreRole" class="badge-primary">Peran Inti</span>
                            </dd>
                        </div>
                        <div v-if="typeof role.users_count === 'number'">
                            <dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500">Jumlah Pengguna</dt>
                            <dd class="mt-1">
                                <span class="badge-neutral">{{ role.users_count }} pengguna</span>
                            </dd>
                        </div>
                    </dl>

                    <div class="mt-8 flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:flex-row sm:justify-end">
                        <Link :href="route('roles.index')" class="btn-secondary text-center">
                            Kembali
                        </Link>
                        <Link v-if="!isCoreRole" :href="route('roles.edit', role.id)" class="btn-primary text-center">
                            Ubah Peran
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

interface RoleDetail {
    id: number;
    name: string;
    users_count?: number;
}

interface RolesShowProps {
    role: RoleDetail;
    [key: string]: unknown;
}

const coreRoleNames = ['admin', 'warga'];

const page = usePage<RolesShowProps>();
const role = computed(() => page.props.role);
const isCoreRole = computed(() => coreRoleNames.includes((role.value?.name ?? '').toLowerCase()));
</script>
