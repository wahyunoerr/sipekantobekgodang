<template>
    <div>
        <button v-if="mobileOpen" type="button" aria-label="Tutup menu" class="fixed inset-0 z-40 bg-neutral-950/30 lg:hidden" @click="$emit('close')"></button>
        <aside :class="[mobileOpen ? 'translate-x-0' : '-translate-x-full', 'fixed inset-y-0 left-0 z-50 w-64 border-r border-neutral-200 bg-white shadow-xl transition-transform duration-200 lg:translate-x-0 lg:shadow-sm']">
            <!-- Logo & App Name -->
            <div class="h-16 flex items-center justify-between px-5 border-b border-neutral-100">
                <div class="flex h-12 w-12 items-center justify-center rounded-xl border border-neutral-200 bg-white p-1 shadow-sm">
                    <img src="/tobekgodang.png" alt="Logo TobekGodang" class="h-full w-full object-contain" />
                </div>
                <button type="button" class="rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 lg:hidden" aria-label="Tutup menu" @click="$emit('close')">
                    <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </div>

            <!-- Navigation -->
            <nav class="mt-6 px-3 space-y-1">
                <template v-if="isAdmin">
                    <nav-link href="/dashboard" :active="currentPath === '/dashboard'" icon="dashboard">
                        Dashboard
                    </nav-link>
                    <nav-link href="/users" :active="currentPath.startsWith('/users')" icon="users">
                        Users
                    </nav-link>
                    <nav-link href="/roles" :active="currentPath.startsWith('/roles')" icon="roles">
                        Roles
                    </nav-link>

                    <div class="mt-4 border-t border-neutral-100 pt-4">
                        <div class="mb-2 flex items-center px-3">
                            <span class="rounded bg-surface-100 px-2 py-1 text-xs font-semibold uppercase text-neutral-600">Surat</span>
                        </div>
                        <nav-link href="/jenis-forms" :active="currentPath.startsWith('/jenis-forms')" icon="jenis-forms" size="sm">
                            Jenis Form
                        </nav-link>
                        <nav-link href="/persyaratan" :active="currentPath.startsWith('/persyaratan')" icon="persyaratan" size="sm">
                            Persyaratan
                        </nav-link>
                        <nav-link href="/jenis-surats" :active="currentPath.startsWith('/jenis-surats')" icon="jenis-surats" size="sm">
                            Jenis Surat
                        </nav-link>
                        <nav-link href="/admin/pengajuan" :active="currentPath.startsWith('/admin/pengajuan')" icon="jenis-surats" size="sm">
                            Pengajuan Masuk
                        </nav-link>
                    </div>
                </template>
                <template v-else>
                    <nav-link href="/pengajuan/riwayat" :active="currentPath.startsWith('/pengajuan/riwayat')" icon="dashboard">
                        Riwayat Pengajuan
                    </nav-link>
                    <nav-link href="/profile" :active="currentPath.startsWith('/profile')" icon="users">
                        Profil Saya
                    </nav-link>
                </template>
            </nav>
        </aside>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { usePage } from '@inertiajs/vue3'
import NavLink from '@/Components/ui/NavLink.vue'

const page = usePage<{
    auth: {
        user: {
            roles: string[]
        } | null
    }
}>()
const isAdmin = computed(() => page.props.auth?.user?.roles?.includes('admin') ?? false)
const currentPath = typeof window !== 'undefined' ? window.location.pathname : ''
defineProps<{ mobileOpen: boolean }>()
defineEmits<{ close: [] }>()
</script>

<style scoped></style>
