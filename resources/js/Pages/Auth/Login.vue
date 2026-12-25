<template>
    <div>
        <Head title="Masuk" />

        <GuestLayout>
            <div>
                <div
                    v-if="status"
                    role="status"
                    class="mb-4 flex items-center gap-2 rounded-lg border border-accent-200 bg-accent-50 p-3 text-sm font-medium text-accent-700"
                >
                    <svg class="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {{ status }}
                </div>

                <div class="mb-7">
                    <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Portal Warga</p>
                    <h1 class="mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">Masuk ke akun</h1>
                    <p class="mt-2 text-sm leading-6 text-neutral-600">Masuk untuk mengajukan dan memantau layanan surat.</p>
                </div>

                <form @submit.prevent="submit" :aria-busy="form.processing" class="space-y-4">
                    <div class="space-y-1">
                        <BaseInput
                            v-model="form.email"
                            id="email"
                            name="email"
                            type="email"
                            label="Alamat Email"
                            placeholder="nama@email.com"
                            :has-error="Boolean(form.errors.email)"
                            :error-message="form.errors.email"
                            required
                            autocomplete="username"
                            autofocus
                        />

                        <BaseInput
                            v-model="form.password"
                            id="password"
                            name="password"
                            type="password"
                            label="Kata Sandi"
                            placeholder="Masukkan kata sandi"
                            :has-error="Boolean(form.errors.password)"
                            :error-message="form.errors.password"
                            required
                            autocomplete="current-password"
                        />
                    </div>

                    <div class="flex flex-wrap items-center justify-between gap-3">
                        <div class="flex items-center gap-2">
                            <input
                                id="remember"
                                name="remember"
                                type="checkbox"
                                class="rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
                                v-model="form.remember"
                            />
                            <label for="remember" class="text-sm text-neutral-600">Ingat saya</label>
                        </div>

                        <Link
                            v-if="canResetPassword"
                            :href="route('password.request')"
                            class="text-sm font-medium text-primary-600 transition-colors hover:text-primary-700"
                        >
                            Lupa kata sandi?
                        </Link>
                    </div>

                    <BaseButton
                        type="submit"
                        variant="primary"
                        size="lg"
                        :is-loading="form.processing"
                        :disabled="form.processing"
                        class="mt-2 w-full"
                    >
                        {{ form.processing ? 'Sedang masuk...' : 'Masuk' }}
                    </BaseButton>

                    <div class="mt-6 border-t border-neutral-100 pt-6">
                        <p class="text-center text-sm leading-6 text-neutral-600">
                            Belum punya akun?
                            <Link
                                :href="route('register')"
                                class="font-medium text-primary-600 transition-colors hover:text-primary-700"
                            >
                                Buat akun baru
                            </Link>
                        </p>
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

interface LoginProps {
    canResetPassword?: boolean;
    status?: string;
}

defineProps<LoginProps>();

const form = useForm({
    email: '',
    password: '',
    remember: false,
});

const submit = () => {
    if (form.processing) return;

    form.post(route('login'), {
        onError: () => nextTick(() => {
            const firstErrorField = form.errors.email ? 'email' : 'password';
            document.getElementById(firstErrorField)?.focus();
        }),
        onFinish: () => form.reset('password'),
    });
};
</script>
