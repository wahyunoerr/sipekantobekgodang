<template>
    <div>
        <Head title="Verifikasi Email" />

        <GuestLayout>
            <div>
                <div class="mb-7">
                    <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Verifikasi Akun</p>
                    <h1 class="mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">Verifikasi alamat email</h1>
                    <p class="mt-2 text-sm leading-6 text-neutral-600">
                        Terima kasih telah mendaftar! Sebelum memulai, silakan verifikasi alamat email Anda dengan mengklik
                        tautan yang telah kami kirimkan. Jika Anda belum menerima email tersebut, kami akan dengan senang hati mengirim ulang.
                    </p>
                </div>

                <div
                    v-if="verificationLinkSent"
                    role="status"
                    class="mb-4 rounded-lg border border-accent-200 bg-accent-50 p-3 text-sm font-medium text-accent-700"
                >
                    Tautan verifikasi baru telah dikirim ke alamat email yang Anda daftarkan.
                </div>

                <div
                    v-if="errorMessages.length > 0"
                    role="alert"
                    class="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                >
                    <p v-for="(message, index) in errorMessages" :key="index">{{ message }}</p>
                </div>

                <form @submit.prevent="submit" :aria-busy="form.processing" class="space-y-4">
                    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <BaseButton
                            type="submit"
                            variant="primary"
                            :is-loading="form.processing"
                            :disabled="form.processing"
                        >
                            {{ form.processing ? 'Mengirim...' : 'Kirim Ulang Email Verifikasi' }}
                        </BaseButton>

                        <Link
                            :href="route('logout')"
                            method="post"
                            as="button"
                            class="text-sm font-medium text-neutral-600 underline hover:text-neutral-900 transition-colors"
                        >
                            Keluar
                        </Link>
                    </div>

                    <div class="border-t border-neutral-100 pt-4 text-center">
                        <Link
                            :href="route('home')"
                            class="text-sm font-medium text-primary-600 transition-colors hover:text-primary-700"
                        >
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
import GuestLayout from '@/Layouts/GuestLayout.vue';
import { Head, Link, useForm } from '@inertiajs/vue3';
import { computed } from 'vue';

const props = defineProps<{
    status?: string;
}>();

const form = useForm({});

const verificationLinkSent = computed(() => props.status === 'verification-link-sent');
const errorMessages = computed(() => {
    return Object.values(form.errors).filter((message): message is string => Boolean(message));
});

const submit = () => {
    if (form.processing) return;

    form.post(route('verification.send'));
};
</script>
