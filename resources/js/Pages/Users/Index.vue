<template>
    <Head title="Users" />

    <AuthenticatedLayout
        header="Manajemen Pengguna"
        description="Kelola data pengguna dan hak akses sistem"
    >
        <!-- Header Actions -->
        <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
            <div>
                <div class="flex items-center gap-2">
                    <div class="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                        </svg>
                    </div>
                    <div>
                        <h2 class="text-heading-lg text-neutral-900 font-bold">{{ pageTitle }}</h2>
                        <p class="text-body-sm text-neutral-500">Kelola data pengguna dan hak akses sistem</p>
                    </div>
                </div>
            </div>

            <div class="flex items-center gap-3">
                <BaseInput
                    v-model="q"
                    placeholder="Cari pengguna..."
                    label=""
                    class="w-full sm:w-80"
                    :class="{ 'border-neutral-300 focus:ring-primary-500': true }"
                />
                <BaseButton
                    variant="primary"
                    size="md"
                    @click="createUser"
                    class="whitespace-nowrap"
                >
                    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                    </svg>
                    Tambah Pengguna
                </BaseButton>
            </div>
        </div>

        <!-- Users Table -->
        <div class="card-base">
            <div class="overflow-x-auto">
                <table class="w-full text-left">
                    <thead>
                        <tr class="border-b border-neutral-100 bg-neutral-50">
                            <th class="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider">No</th>
                            <th class="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Nama</th>
                            <th class="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Email</th>
                            <th class="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Role</th>
                            <th class="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider">NIK</th>
                            <th class="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-neutral-100">
                        <tr v-if="usersFiltered.length === 0" class="text-center py-12">
                            <td colspan="6" class="text-neutral-500 text-sm">
                                Tidak ada pengguna yang ditemukan. Coba kata kunci pencarian lain.
                            </td>
                        </tr>
                        <tr
                            v-for="(user, index) in usersFiltered"
                            :key="user.uuid"
                            class="hover:bg-neutral-50 transition-colors group"
                        >
                            <td class="px-6 py-4 text-sm text-neutral-500 whitespace-nowrap">
                                {{ index + 1 }}
                            </td>
                            <td class="px-6 py-4">
                                <div class="flex items-center gap-3">
                                    <div class="w-8 h-8 rounded-full flex items-center justify-center shrink-0" :class="userAvatarColor(user)">
                                        <span class="text-xs font-medium">{{ userInitial(user) }}</span>
                                    </div>
                                    <div>
                                        <p class="text-sm font-medium text-neutral-900 group-hover:text-primary-600 transition-colors">
                                            {{ user.name }}
                                        </p>
                                        <p v-if="user.email" class="text-xs text-neutral-400">
                                            {{ user.email }}
                                        </p>
                                    </div>
                                </div>
                            </td>
                            <td class="px-6 py-4 text-sm text-neutral-900 whitespace-nowrap">
                                {{ user.email }}
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap">
                                <span class="badge" :class="roleBadgeClass(user)">
                                    {{ user.roles && user.roles.length > 0 ? user.roles[0].name : 'No Role' }}
                                </span>
                            </td>
                            <td class="px-6 py-4 text-sm text-neutral-900 whitespace-nowrap">
                                {{ maskNik(user.nik) }}
                            </td>
                            <td class="px-6 py-4 text-right whitespace-nowrap">
                                <div class="flex items-center gap-2 justify-end">
                                    <BaseButton
                                        variant="ghost"
                                        size="sm"
                                        @click="showUser(user.uuid)"
                                        class="text-neutral-600 hover:text-primary-600 hover:bg-neutral-100"
                                        title="Lihat Detail"
                                    >
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.483 7.769 7.164 5 12 5c4.837 0 8.518 2.769 9.542 7m-1.956 0c0 .967-.087 1.891-.258 2.795-.258 1.365-.71 2.51-1.37 3.43-.58.82-1.283 1.52-2.07 2.07-.92.66-2.065 1.112-3.43 1.37-.904.171-1.828.258-2.795.258h-.014c-.967 0-1.891-.087-2.795-.258-.805-.25-1.49-.756-2.07-2.07-.66-.92-1.112-2.065-1.37-3.43-.17-.903-.258-1.828-.258-2.795z"></path>
                                        </svg>
                                    </BaseButton>
                                    <BaseButton
                                        variant="ghost"
                                        size="sm"
                                        @click="editUser(user.uuid)"
                                        class="text-neutral-600 hover:text-primary-600 hover:bg-neutral-100"
                                        title="Ubah Data"
                                    >
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.414l8.586-8.586z"></path>
                                        </svg>
                                    </BaseButton>
                                    <BaseButton
                                        variant="danger"
                                        size="sm"
                                        @click="confirmDelete(user)"
                                        class="text-red-500 hover:text-red-700 hover:bg-red-50"
                                        title="Hapus"
                                    >
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                        </svg>
                                    </BaseButton>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- Pagination -->
            <div v-if="usersFiltered.length > 0" class="px-6 py-4 border-t border-neutral-100 bg-neutral-50 flex items-center justify-between">
                <div class="text-sm text-neutral-500">
                    Menampilkan {{ usersFiltered.length }} data
                </div>
                <div class="flex items-center gap-2">
                    <button
                        v-if="pagination.current_page > 1"
                        @click="changePage(pagination.current_page - 1)"
                        class="px-3 py-2 rounded-lg border border-neutral-300 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                        Sebelumnya
                    </button>
                    <span class="text-sm text-neutral-600">
                        Halaman {{ pagination.current_page }} dari {{ pagination.last_page }}
                    </span>
                    <button
                        v-if="pagination.current_page < pagination.last_page"
                        @click="changePage(pagination.current_page + 1)"
                        class="px-3 py-2 rounded-lg border border-neutral-300 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                        Selanjutnya
                    </button>
                </div>
            </div>
        </div>
    </AuthenticatedLayout>
</template>

<script setup lang="ts">
import BaseButton from "@/Components/ui/BaseButton.vue";
import BaseInput from "@/Components/ui/BaseInput.vue";
import { Head, usePage, router } from "@inertiajs/vue3";
import { ref, computed } from "vue";

const page = usePage();

const users = ref(page.props.users?.data || []);
const q = ref("");
const pagination = ref(page.props.users || {});

const usersFiltered = computed(() => {
    if (!q.value) return users.value;
    const query = q.value.toLowerCase();
    return users.value.filter(
        (user: any) =>
            user.name?.toLowerCase().includes(query) ||
            user.email?.toLowerCase().includes(query) ||
            user.nik?.includes(query)
    );
});

const pageTitle = "Manajemen Pengguna";

const userInitial = (user: any) => {
    const name = user.name || "U";
    return name.charAt(0).toUpperCase();
};

const userAvatarColor = (user: any) => {
    const colors = [
        "bg-blue-100 text-blue-600",
        "bg-green-100 text-green-600",
        "bg-purple-100 text-purple-600",
        "bg-indigo-100 text-indigo-600",
        "bg-pink-100 text-pink-600",
        "bg-teal-100 text-teal-600",
    ];
    const index = (user.id || user.uuid || 0) % colors.length;
    return colors[index];
};

const maskNik = (nik: string) => {
    if (!nik) return "—";
    if (nik.length <= 3) return nik;
    return nik.substring(0, 3) + "****";
};

const roleBadgeClass = (user: any) => {
    const roleName = (user.roles && user.roles.length > 0 ? user.roles[0].name : "")?.toLowerCase();
    if (roleName === "admin") return "badge-primary";
    if (roleName === "user" || roleName === "member") return "badge-neutral";
    return "badge-success";
};

const createUser = () => {
    router.get(route("users.create"));
};

const showUser = (uuid: string) => {
    router.get(route("users.show", { uuid }));
};

const editUser = (uuid: string) => {
    router.get(route("users.edit", { uuid }));
};

const confirmDelete = (user: any) => {
    if (window.confirm(`Yakin ingin menghapus pengguna ${user.name}?`)) {
        router.delete(route("users.destroy", { uuid: user.uuid }), {
            onSuccess: () => {
                const idx = users.value.findIndex((u: any) => u.uuid === user.uuid);
                if (idx > -1) users.value.splice(idx, 1);
            },
            onError: () => {
                alert("Gagal menghapus pengguna. Coba lagi.");
            },
        });
    }
};

const changePage = (pageNum: number) => {
    router.get(route("users.index"), { page: pageNum, q: q.value }, {
        preserveState: true,
        onSuccess: (page: any) => {
            users.value = page.props.users?.data || [];
            pagination.value = page.props.users || {};
        },
    });
};
</script>

<style scoped></style>
