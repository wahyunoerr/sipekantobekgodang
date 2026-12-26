<template>
    <div>
        <Head title="Lupa Kata Sandi" />

        <GuestLayout>
            <div>
                <div class="mb-7">
                    <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Pemulihan Akun</p>
                    <h1 class="mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">Lupa kata sandi?</h1>
                    <p class="mt-2 text-sm leading-6 text-neutral-600">
                        Masukkan alamat email akun Anda, dan kami akan mengirimkan tautan untuk mengatur ulang kata sandi.
                    </p>
                </div>

                <div
                    v-if="status"
                    role="status"
                    class="mb-4 rounded-lg border border-accent-200 bg-accent-50 p-3 text-sm font-medium text-accent-700"
                >
                    {{ status }}
                </div>

                <form @submit.prevent="submit" :aria-busy="form.processing" class="space-y-4">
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
                    >
                        <template #helper>
                            Setelah membuka tautan dari email, buat kata sandi baru minimal 8 karakter.
                        </template>
                    </BaseInput>

                    <div
                        v-if="hasKelurahanContact"
                        class="rounded-lg border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-xs leading-5 text-neutral-600"
                    >
                        <p class="font-semibold text-neutral-800">Akun tanpa email? Hubungi Kelurahan</p>
                        <p v-if="kelurahan.address?.trim()">{{ kelurahan.address }}</p>
                        <p v-if="kelurahan.hours?.trim()">Jam layanan: {{ kelurahan.hours }}</p>
                        <p v-if="kelurahan.phone?.trim()">Telp: {{ kelurahan.phone }}</p>
                        <p v-if="kelurahan.email?.trim()" class="break-all">Email: {{ kelurahan.email }}</p>
                    </div>

                    <BaseButton
                        type="submit"
                        variant="primary"
                        size="lg"
                        class="w-full"
                        :is-loading="form.processing"
                        :disabled="form.processing"
                    >
                        {{ form.processing ? 'Mengirim...' : 'Kirim Tautan Atur Ulang' }}
                    </BaseButton>

                    <div class="border-t border-neutral-100 pt-6 text-center text-sm leading-6 text-neutral-600">
                        Sudah ingat kata sandi?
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
import type { KelurahanContact } from '@/Pages/Pengajuan/presentation';
import { Head, Link, useForm, usePage } from '@inertiajs/vue3';
import { computed, nextTick } from 'vue';

interface ForgotPasswordProps {
    status?: string;
}

defineProps<ForgotPasswordProps>();

const page = usePage();
const kelurahan = computed<KelurahanContact>(() => {
    return (page.props.kelurahan as KelurahanContact | undefined) ?? {};
});
const hasKelurahanContact = computed(() => {
    return Boolean(
        kelurahan.value.address?.trim() ||
            kelurahan.value.hours?.trim() ||
            kelurahan.value.phone?.trim() ||
            kelurahan.value.email?.trim(),
    );
});

const form = useForm({
    email: '',
});

const submit = () => {
    if (form.processing) return;

    form.post(route('password.email'), {
        onError: () => nextTick(() => {
            const firstErrorField = Object.keys(form.errors)[0];
            if (firstErrorField) {
                document.getElementById(firstErrorField)?.focus();
            }
        }),
    });
};
</script>
