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
                        {{ activeTab === 'nik' ? 'Portal Warga' : 'Portal Admin' }}
                    </p>
                    <h1 class="mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">Masuk ke akun</h1>
                    <p class="mt-2 text-sm leading-6 text-neutral-600">
                        {{
                            activeTab === 'nik'
                                ? 'Masuk menggunakan NIK 16 digit untuk mengajukan dan memantau layanan surat.'
                                : 'Masuk menggunakan email admin untuk mengelola layanan surat kelurahan.'
                        }}
                    </p>
                </div>

                <div
                    role="tablist"
                    aria-label="Metode masuk"
                    class="mb-6 grid grid-cols-2 gap-1 rounded-xl border border-neutral-200 bg-neutral-100 p-1"
                    @keydown.left.prevent="switchTab(activeTab === 'nik' ? 'email' : 'nik', 'tab')"
                    @keydown.right.prevent="switchTab(activeTab === 'nik' ? 'email' : 'nik', 'tab')"
                >
                    <button
                        id="tab-nik"
                        ref="nikTabRef"
                        type="button"
                        role="tab"
                        :tabindex="activeTab === 'nik' ? 0 : -1"
                        :aria-selected="activeTab === 'nik'"
                        aria-controls="login-panel"
                        class="rounded-lg px-3 py-2 text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-primary-500"
                        :class="
                            activeTab === 'nik'
                                ? 'bg-white text-primary-700 shadow-sm'
                                : 'text-neutral-600 hover:text-neutral-900'
                        "
                        @click="switchTab('nik', 'input')"
                    >
                        Warga (NIK)
                    </button>
                    <button
                        id="tab-email"
                        ref="emailTabRef"
                        type="button"
                        role="tab"
                        :tabindex="activeTab === 'email' ? 0 : -1"
                        :aria-selected="activeTab === 'email'"
                        aria-controls="login-panel"
                        class="rounded-lg px-3 py-2 text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-primary-500"
                        :class="
                            activeTab === 'email'
                                ? 'bg-white text-primary-700 shadow-sm'
                                : 'text-neutral-600 hover:text-neutral-900'
                        "
                        @click="switchTab('email', 'input')"
                    >
                        Admin (Email)
                    </button>
                </div>

                <div
                    id="login-panel"
                    role="tabpanel"
                    :aria-labelledby="activeTab === 'nik' ? 'tab-nik' : 'tab-email'"
                >
                    <form @submit.prevent="submit" :aria-busy="form.processing" class="space-y-4">
                        <div
                            v-if="formErrors.identifier"
                            role="alert"
                            class="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
                        >
                            {{ formErrors.identifier }}
                        </div>

                        <div class="space-y-1">
                            <BaseInput
                                v-if="activeTab === 'nik'"
                                ref="nikInputRef"
                                v-model="form.nik"
                                id="nik"
                                name="nik"
                                type="text"
                                inputmode="numeric"
                                maxlength="16"
                                pattern="[0-9]{16}"
                                label="NIK (16 Digit)"
                                placeholder="Masukkan 16 digit NIK"
                                :has-error="Boolean(formErrors.nik || formErrors.identifier)"
                                :error-message="formErrors.nik"
                                required
                                autocomplete="username"
                                autofocus
                            />

                            <BaseInput
                                v-else
                                ref="emailInputRef"
                                v-model="form.email"
                                id="email"
                                name="email"
                                type="email"
                                label="Alamat Email"
                                placeholder="admin@kelurahan.go.id"
                                :has-error="Boolean(formErrors.email || formErrors.identifier)"
                                :error-message="formErrors.email"
                                required
                                autocomplete="username"
                            />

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
                                    v-if="activeTab === 'email' && canResetPassword"
                                    :href="route('password.request')"
                                    class="text-sm font-medium text-primary-600 transition-colors hover:text-primary-700"
                                >
                                    Lupa kata sandi?
                                </Link>
                            </div>

                            <div v-if="activeTab === 'nik'" class="space-y-1.5 text-xs leading-5 text-neutral-500">
                                <p>
                                    <Link
                                        v-if="canResetPassword"
                                        :href="route('password.request')"
                                        class="font-medium text-primary-600 transition-colors hover:text-primary-700"
                                    >
                                        Lupa kata sandi (untuk akun ber-email)?
                                    </Link>
                                </p>
                                <p>Akun tanpa email dapat menghubungi admin kelurahan untuk mengatur ulang kata sandi.</p>
                            </div>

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

const activeTab = ref<LoginMode>('nik');
const nikTabRef = ref<HTMLButtonElement | null>(null);
const emailTabRef = ref<HTMLButtonElement | null>(null);
const nikInputRef = ref<{ focus: () => void } | null>(null);
const emailInputRef = ref<{ focus: () => void } | null>(null);

const form = useForm({
    login_type: 'nik' as LoginMode,
    nik: '',
    email: '',
    password: '',
    remember: false,
});

const formErrors = computed(() => form.errors as LoginFormErrors);

const switchTab = (mode: LoginMode, focusTarget: 'input' | 'tab' = 'input') => {
    if (activeTab.value === mode) return;

    activeTab.value = mode;
    form.login_type = mode;
    form.clearErrors();

    nextTick(() => {
        if (focusTarget === 'tab') {
            if (mode === 'nik') {
                nikTabRef.value?.focus();
            } else {
                emailTabRef.value?.focus();
            }
            return;
        }

        if (mode === 'nik') {
            nikInputRef.value?.focus();
            return;
        }

        emailInputRef.value?.focus();
    });
};

const submit = () => {
    if (form.processing) return;

    form.transform((data) => {
        if (activeTab.value === 'nik') {
            return {
                login_type: 'nik',
                nik: data.nik.trim(),
                password: data.password,
                remember: data.remember,
            };
        }

        return {
            login_type: 'email',
            email: data.email.trim(),
            password: data.password,
            remember: data.remember,
        };
    }).post(route('login'), {
        onError: () =>
            nextTick(() => {
                const errors = formErrors.value;
                if (activeTab.value === 'nik' && (errors.nik || errors.identifier)) {
                    nikInputRef.value?.focus();
                } else if (activeTab.value === 'email' && (errors.email || errors.identifier)) {
                    emailInputRef.value?.focus();
                } else if (errors.password) {
                    document.getElementById('password')?.focus();
                }
            }),
        onFinish: () => form.reset('password'),
    });
};
</script>
