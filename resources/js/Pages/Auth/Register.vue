<template>
    <Head title="Daftar Akun" />

    <GuestLayout>
        <div class="mb-7">
            <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Pendaftaran Warga</p>
            <h1 class="mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">Buat akun baru</h1>
            <p class="mt-2 text-sm leading-6 text-neutral-600">Daftar untuk mengajukan surat dan memantau prosesnya.</p>
        </div>

        <form @submit.prevent="submit" :aria-busy="form.processing" class="space-y-4">
            <div class="space-y-1">
                <BaseInput id="name" name="name" v-model="form.name" label="Nama lengkap" placeholder="Nama sesuai identitas" required autofocus autocomplete="name" :error-message="form.errors.name" />
                <BaseInput id="email" name="email" type="email" v-model="form.email" label="Alamat email" placeholder="nama@email.com" required autocomplete="username" :error-message="form.errors.email" />
                <BaseInput id="password" name="password" type="password" v-model="form.password" label="Kata sandi" placeholder="Buat kata sandi" required autocomplete="new-password" :error-message="form.errors.password" />
                <BaseInput id="password_confirmation" name="password_confirmation" type="password" v-model="form.password_confirmation" label="Ulangi kata sandi" placeholder="Masukkan kembali kata sandi" required autocomplete="new-password" :error-message="form.errors.password_confirmation" />
            </div>

            <BaseButton type="submit" variant="primary" size="lg" class="w-full" :is-loading="form.processing" :disabled="form.processing">
                {{ form.processing ? 'Sedang mendaftar...' : 'Buat akun' }}
            </BaseButton>

            <div class="border-t border-neutral-100 pt-6 text-center text-sm leading-6 text-neutral-600">
                Sudah punya akun?
                <Link :href="route('login')" class="font-semibold text-primary-600 hover:text-primary-700">Masuk</Link>
            </div>
        </form>
    </GuestLayout>
</template>

<script setup lang="ts">
import GuestLayout from '@/Layouts/GuestLayout.vue';
import BaseInput from '@/Components/ui/BaseInput.vue';
import BaseButton from '@/Components/ui/BaseButton.vue';
import { Head, Link, useForm } from '@inertiajs/vue3';
import { nextTick } from 'vue';

const form = useForm({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    terms: false,
});

const submit = () => {
    if (form.processing) return;

    form.post(route('register'), {
        onError: () => nextTick(() => {
            document.getElementById(Object.keys(form.errors)[0])?.focus();
        }),
        onFinish: () => form.reset('password', 'password_confirmation'),
    });
};
</script>
