<template>
    <section class="space-y-6">
        <header>
            <h2 class="text-lg font-semibold text-neutral-900">Hapus Akun</h2>
            <p class="mt-1 text-sm text-neutral-600">
                Setelah akun Anda dihapus, seluruh data dan sumber daya di dalamnya akan dihapus secara permanen.
                Sebelum menghapus akun, pastikan Anda telah mengunduh informasi penting yang ingin disimpan.
            </p>
            <p class="mt-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-xs leading-5 text-neutral-600">
                Catatan: akun yang masih memiliki arsip pengajuan surat atau merupakan akun admin terakhir tidak dapat dihapus.
            </p>
        </header>

        <BaseButton type="button" variant="danger" @click="confirmUserDeletion">
            Hapus Akun
        </BaseButton>

        <BaseModal :show="confirmingUserDeletion" @close="closeModal" max-width="md">
            <template #header>
                <h2 class="text-lg font-semibold text-neutral-900">
                    Apakah Anda yakin ingin menghapus akun Anda?
                </h2>
            </template>

            <p class="text-sm leading-6 text-neutral-600">
                Setelah akun Anda dihapus, seluruh data akan dihapus secara permanen. Masukkan kata sandi Anda
                untuk mengonfirmasi penghapusan akun.
            </p>

            <div class="mt-6">
                <BaseInput
                    id="delete_account_password"
                    name="password"
                    ref="passwordInput"
                    v-model="form.password"
                    type="password"
                    label="Kata Sandi"
                    placeholder="Masukkan kata sandi Anda"
                    autocomplete="current-password"
                    :has-error="Boolean(passwordError)"
                    :error-message="passwordError"
                    @keyup.enter="deleteUser"
                />
            </div>

            <template #footer>
                <BaseButton type="button" variant="secondary" @click="closeModal">
                    Batal
                </BaseButton>
                <BaseButton
                    type="button"
                    variant="danger"
                    :is-loading="form.processing"
                    :disabled="form.processing"
                    @click="deleteUser"
                >
                    Hapus Akun
                </BaseButton>
            </template>
        </BaseModal>
    </section>
</template>

<script setup lang="ts">
import BaseButton from '@/Components/ui/BaseButton.vue';
import BaseInput from '@/Components/ui/BaseInput.vue';
import BaseModal from '@/Components/ui/BaseModal.vue';
import { useForm } from '@inertiajs/vue3';
import { computed, nextTick, ref } from 'vue';

interface FocusableInput {
    focus?: () => void;
}

const confirmingUserDeletion = ref(false);
const passwordInput = ref<FocusableInput | null>(null);

const form = useForm({
    password: '',
});

const passwordError = computed(() => form.errors.password || (form.errors as Record<string, string | undefined>).account || '');

const confirmUserDeletion = () => {
    confirmingUserDeletion.value = true;
    nextTick(() => passwordInput.value?.focus?.());
};

const closeModal = () => {
    confirmingUserDeletion.value = false;
    form.clearErrors();
    form.reset();
};

const deleteUser = () => {
    if (form.processing) return;

    form.delete(route('profile.destroy'), {
        preserveScroll: true,
        onSuccess: () => closeModal(),
        onError: () => {
            form.reset('password');
            nextTick(() => passwordInput.value?.focus?.());
        },
    });
};
</script>
