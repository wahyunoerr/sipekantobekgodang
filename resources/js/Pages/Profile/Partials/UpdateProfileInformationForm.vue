<template>
    <section>
        <header>
            <h2 class="text-lg font-semibold text-neutral-900">Informasi Profil</h2>
            <p class="mt-1 text-sm text-neutral-600">
                Perbarui informasi profil dan alamat email akun Anda.
            </p>
        </header>

        <form @submit.prevent="updateProfile" :aria-busy="form.processing" class="mt-6 space-y-5">
            <BaseInput
                id="profile_name"
                name="name"
                v-model="form.name"
                label="Nama Lengkap"
                placeholder="Masukkan nama lengkap"
                required
                autofocus
                autocomplete="name"
                :has-error="Boolean(form.errors.name)"
                :error-message="form.errors.name"
            />

            <BaseInput
                id="profile_email"
                name="email"
                type="email"
                v-model="form.email"
                label="Alamat Email"
                placeholder="nama@email.com"
                required
                autocomplete="username"
                :has-error="Boolean(form.errors.email)"
                :error-message="form.errors.email"
            />

            <div v-if="mustVerifyEmail && user.email_verified_at === null" class="rounded-lg bg-amber-50 p-4 text-sm text-amber-800">
                <p>
                    Alamat email Anda belum diverifikasi.
                    <Link
                        :href="route('verification.send')"
                        method="post"
                        as="button"
                        class="font-medium underline hover:text-amber-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded"
                    >
                        Klik di sini untuk mengirim ulang email verifikasi.
                    </Link>
                </p>

                <div
                    v-show="status === 'verification-link-sent'"
                    class="mt-2 font-medium text-emerald-700"
                >
                    Tautan verifikasi baru telah dikirim ke alamat email Anda.
                </div>
            </div>

            <div class="flex items-center gap-4">
                <BaseButton
                    type="submit"
                    variant="primary"
                    :is-loading="form.processing"
                    :disabled="form.processing"
                    class="w-full sm:w-auto"
                >
                    Simpan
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
import { Link, useForm, usePage } from '@inertiajs/vue3';
import { computed } from 'vue';

interface AuthenticatedUser {
    name: string;
    email: string;
    email_verified_at: string | null;
}

interface ProfilePageProps {
    auth: {
        user: AuthenticatedUser;
    };
    [key: string]: unknown;
}

defineProps<{
    mustVerifyEmail?: boolean;
    status?: string;
}>();

const page = usePage<ProfilePageProps>();
const user = computed(() => page.props.auth.user);

const form = useForm({
    name: user.value.name,
    email: user.value.email,
});

const updateProfile = () => {
    if (form.processing) return;

    form.patch(route('profile.update'), {
        preserveScroll: true,
    });
};
</script>
