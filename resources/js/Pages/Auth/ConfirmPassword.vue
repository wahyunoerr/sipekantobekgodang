<template>
    <div>
        <Head title="Konfirmasi Kata Sandi" />

        <GuestLayout>
            <div>
                <div class="mb-7">
                    <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Verifikasi Keamanan</p>
                    <h1 class="mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">Konfirmasi kata sandi</h1>
                    <p class="mt-2 text-sm leading-6 text-neutral-600">
                        Ini adalah area aman aplikasi. Harap konfirmasi kata sandi Anda sebelum melanjutkan.
                    </p>
                </div>

                <form @submit.prevent="submit" :aria-busy="form.processing" class="space-y-4">
                    <BaseInput
                        id="password"
                        name="password"
                        type="password"
                        v-model="form.password"
                        label="Kata Sandi"
                        placeholder="Masukkan kata sandi Anda"
                        required
                        autocomplete="current-password"
                        autofocus
                        :has-error="Boolean(form.errors.password)"
                        :error-message="form.errors.password"
                    />

                    <BaseButton
                        type="submit"
                        variant="primary"
                        size="lg"
                        class="w-full"
                        :is-loading="form.processing"
                        :disabled="form.processing"
                    >
                        {{ form.processing ? 'Memverifikasi...' : 'Konfirmasi' }}
                    </BaseButton>

                    <div class="border-t border-neutral-100 pt-6 text-center text-sm leading-6 text-neutral-600">
                        <Link :href="route('home')" class="font-semibold text-primary-600 hover:text-primary-700 transition-colors">
                            Kembali ke beranda
                        </Link>
                    </div>
                </form>
            </div>
        </GuestLayout>
    </div>
</template>

<script setup lang="ts">
import BaseButton from '@/Components/ui/BaseButton.vue';
import BaseInput from '@/Components/ui/BaseInput.vue';
import GuestLayout from '@/Layouts/GuestLayout.vue';
import { Head, Link, useForm } from '@inertiajs/vue3';
import { nextTick } from 'vue';

const form = useForm({
    password: '',
});

const submit = () => {
    if (form.processing) return;

    form.post(route('password.confirm'), {
        onError: () => nextTick(() => {
            const firstErrorField = Object.keys(form.errors)[0];
            if (firstErrorField) {
                document.getElementById(firstErrorField)?.focus();
            }
        }),
        onFinish: () => form.reset(),
    });
};
</script>
