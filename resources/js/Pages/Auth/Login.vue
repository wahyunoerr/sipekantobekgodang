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

                <div class="mb-6">
                    <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">
                        {{ detectedModeLabel }}
                    </p>
                    <h1 class="mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">Masuk ke akun</h1>
                    <p class="mt-2 text-sm leading-6 text-neutral-600">
                        Masukkan NIK 16 digit untuk warga atau alamat email untuk admin. Sistem akan mendeteksi otomatis.
                    </p>
                </div>

                <form @submit.prevent="submit" :aria-busy="form.processing" class="space-y-4">
                    <div class="space-y-1">
                        <BaseInput
                            ref="identifierInputRef"
                            v-model="form.identifier"
                            id="identifier"
                            name="identifier"
                            type="text"
                            label="NIK atau Email"
                            placeholder="16 digit NIK (warga) atau email admin"
                            :has-error="Boolean(identifierError)"
                            :error-message="identifierError"
                            required
                            autocomplete="username"
                            autofocus
                        />

                        <p
                            v-if="detectedMode"
                            role="status"
                            aria-live="polite"
                            class="flex items-center gap-1.5 text-xs font-medium text-primary-700"
                        >
                            <span class="inline-block h-1.5 w-1.5 rounded-full bg-primary-600" aria-hidden="true"></span>
                            {{
                                detectedMode === 'nik'
                                    ? 'Terdeteksi sebagai NIK — masuk sebagai Warga'
                                    : 'Terdeteksi sebagai email — masuk sebagai Admin'
                            }}
                        </p>

                        <BaseInput
                            v-model="form.password"
                            id="password"
                            name="password"
                            type="password"
                            label="Kata Sandi"
                            placeholder="Masukkan kata sandi"
                            :has-error="Boolean(formErrors.password)"
                            :error-message="formErrors.password"
                            required
                            autocomplete="current-password"
                        />
                    </div>

                    <div class="space-y-2">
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

                        <p class="text-xs leading-5 text-neutral-500">
                            Warga tanpa email dapat menghubungi admin kelurahan untuk mengatur ulang kata sandi.
                        </p>

                        <div
                            v-if="hasKelurahanContact"
                            class="rounded-lg border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-xs leading-5 text-neutral-600"
                        >
                            <p class="font-semibold text-neutral-800">Bantuan &amp; Layanan Kelurahan</p>
                            <p v-if="kelurahan.address?.trim()">{{ kelurahan.address }}</p>
                            <p v-if="kelurahan.hours?.trim()">Jam layanan: {{ kelurahan.hours }}</p>
                            <p v-if="kelurahan.phone?.trim()">Telp: {{ kelurahan.phone }}</p>
                            <p v-if="kelurahan.email?.trim()" class="break-all">Email: {{ kelurahan.email }}</p>
                        </div>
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
import type { KelurahanContact } from '@/Pages/Pengajuan/presentation';
import { Head, Link, useForm, usePage } from '@inertiajs/vue3';
import { computed, nextTick, ref } from 'vue';

type LoginMode = 'nik' | 'email';

type LoginFormErrors = Partial<
    Record<'login_type' | 'nik' | 'email' | 'identifier' | 'password' | 'remember', string>
>;

interface LoginProps {
    canResetPassword?: boolean;
    status?: string;
}

defineProps<LoginProps>();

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

const identifierInputRef = ref<{ focus: () => void } | null>(null);

const form = useForm({
    identifier: '',
    password: '',
    remember: false,
});

const formErrors = computed(() => form.errors as LoginFormErrors);
const identifierError = computed(() => formErrors.value.identifier || formErrors.value.nik || formErrors.value.email);

const detectedMode = computed<LoginMode | null>(() => {
    const trimmedIdentifier = form.identifier.trim();
    if (!trimmedIdentifier) return null;
    if (/^\d{16}$/.test(trimmedIdentifier)) return 'nik';
    if (trimmedIdentifier.includes('@')) return 'email';
    return null;
});

const detectedModeLabel = computed(() => {
    if (detectedMode.value === 'nik') return 'Portal Warga';
    if (detectedMode.value === 'email') return 'Portal Admin';
    return 'SIPEKANTOBEKGODANG';
});

const submit = () => {
    if (form.processing) return;

    form.transform((data) => ({
        identifier: data.identifier.trim(),
        password: data.password,
        remember: data.remember,
    })).post(route('login'), {
        onError: () =>
            nextTick(() => {
                if (identifierError.value) {
                    identifierInputRef.value?.focus();
                } else if (formErrors.value.password) {
                    document.getElementById('password')?.focus();
                }
            }),
        onFinish: () => form.reset('password'),
    });
};
</script>
