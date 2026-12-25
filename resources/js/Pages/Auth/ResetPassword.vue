<template>
    <div>
        <Head title="Atur Ulang Kata Sandi" />

        <GuestLayout>
            <div>
                <div class="mb-7">
                    <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Keamanan Akun</p>
                    <h1 class="mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">Atur ulang kata sandi</h1>
                    <p class="mt-2 text-sm leading-6 text-neutral-600">
                        Masukkan kata sandi baru untuk mengamankan kembali akun Anda.
                    </p>
                </div>

                <form @submit.prevent="submit" :aria-busy="form.processing" class="space-y-4">
                    <div class="space-y-1">
                        <BaseInput
                            id="email"
                            name="email"
                            type="email"
                            v-model="form.email"
                            label="Alamat Email"
                            placeholder="nama@email.com"
                            required
                            autofocus
                            autocomplete="username"
                            :has-error="Boolean(form.errors.email)"
                            :error-message="form.errors.email"
                        />

                        <BaseInput
                            id="password"
                            name="password"
                            type="password"
                            v-model="form.password"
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
                            type="password"
                            v-model="form.password_confirmation"
                            label="Konfirmasi Kata Sandi"
                            placeholder="Ulangi kata sandi baru"
                            required
                            autocomplete="new-password"
                            :has-error="Boolean(form.errors.password_confirmation)"
                            :error-message="form.errors.password_confirmation"
                        />
                    </div>

                    <BaseButton
                        type="submit"
                        variant="primary"
                        size="lg"
                        class="w-full mt-2"
                        :is-loading="form.processing"
                        :disabled="form.processing"
                    >
                        {{ form.processing ? 'Menyimpan...' : 'Atur Ulang Kata Sandi' }}
                    </BaseButton>

                    <div class="border-t border-neutral-100 pt-6 text-center text-sm leading-6 text-neutral-600">
                        <Link :href="route('login')" class="font-semibold text-primary-600 hover:text-primary-700 transition-colors">
                            Kembali ke halaman masuk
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

const props = defineProps<{
    email: string;
    token: string;
}>();

const form = useForm({
    token: props.token,
    email: props.email,
    password: '',
    password_confirmation: '',
});

const submit = () => {
    if (form.processing) return;

    form.post(route('password.store'), {
        onError: () => nextTick(() => {
            const firstErrorField = Object.keys(form.errors)[0];
            if (firstErrorField) {
                document.getElementById(firstErrorField)?.focus();
            }
        }),
        onFinish: () => form.reset('password', 'password_confirmation'),
    });
};
</script>
