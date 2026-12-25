<template>
    <section>
        <header>
            <h2 class="text-lg font-semibold text-neutral-900">Perbarui Kata Sandi</h2>
            <p class="mt-1 text-sm text-neutral-600">
                Pastikan akun Anda menggunakan kata sandi yang panjang dan acak agar tetap aman.
            </p>
        </header>

        <form @submit.prevent="updatePassword" :aria-busy="form.processing" class="mt-6 space-y-5">
            <BaseInput
                id="current_password"
                name="current_password"
                ref="currentPasswordInput"
                v-model="form.current_password"
                type="password"
                label="Kata Sandi Saat Ini"
                placeholder="Masukkan kata sandi saat ini"
                required
                autocomplete="current-password"
                :has-error="Boolean(form.errors.current_password)"
                :error-message="form.errors.current_password"
            />

            <BaseInput
                id="password"
                name="password"
                ref="passwordInput"
                v-model="form.password"
                type="password"
                label="Kata Sandi Baru"
                placeholder="Masukkan kata sandi baru"
                required
                autocomplete="new-password"
                :has-error="Boolean(form.errors.password)"
                :error-message="form.errors.password"
            />

            <BaseInput
                id="password_confirmation"
                name="password_confirmation"
                v-model="form.password_confirmation"
                type="password"
                label="Konfirmasi Kata Sandi Baru"
                placeholder="Ulangi kata sandi baru"
                required
                autocomplete="new-password"
                :has-error="Boolean(form.errors.password_confirmation)"
                :error-message="form.errors.password_confirmation"
            />

            <div class="flex items-center gap-4">
                <BaseButton
                    type="submit"
                    variant="primary"
                    :is-loading="form.processing"
                    :disabled="form.processing"
                >
                    Simpan Kata Sandi
                </BaseButton>

                <Transition
                    enter-active-class="transition ease-in-out"
                    enter-from-class="opacity-0"
                    leave-active-class="transition ease-in-out"
                    leave-to-class="opacity-0"
                >
                    <p v-if="form.recentlySuccessful" class="text-sm font-medium text-emerald-600">
                        Tersimpan.
                    </p>
                </Transition>
            </div>
        </form>
    </section>
</template>

<script setup lang="ts">
import BaseButton from '@/Components/ui/BaseButton.vue';
import BaseInput from '@/Components/ui/BaseInput.vue';
import { useForm } from '@inertiajs/vue3';
import { ref } from 'vue';

interface FocusableInput {
    focus?: () => void;
}

const passwordInput = ref<FocusableInput | null>(null);
const currentPasswordInput = ref<FocusableInput | null>(null);

const form = useForm({
    current_password: '',
    password: '',
    password_confirmation: '',
});

const updatePassword = () => {
    if (form.processing) return;

    form.put(route('password.update'), {
        preserveScroll: true,
        onSuccess: () => form.reset(),
        onError: () => {
            if (form.errors.password) {
                form.reset('password', 'password_confirmation');
                passwordInput.value?.focus?.();
            }
            if (form.errors.current_password) {
                form.reset('current_password');
                currentPasswordInput.value?.focus?.();
            }
        },
    });
};
</script>
