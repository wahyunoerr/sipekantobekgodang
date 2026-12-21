<template>
    <Head title="Forgot Password" />

    <GuestLayout>
        <Link href="/" class="flex justify-center items-center mb-4">
            <ApplicationLogo class="w-20 h-20 text-neutral-500 fill-current" />
        </Link>

        <div class="mb-4 text-sm text-neutral-600">
            Forgot your password? No problem. Just let us know your email address and we will email you a password reset
            link that will allow you to choose a new one.
        </div>

        <div v-if="status" class="mb-4 text-sm font-medium text-emerald-600">
            {{ status }}
        </div>

        <form @submit.prevent="submit">
            <BaseInput
                id="email"
                name="email"
                type="email"
                v-model="form.email"
                label="Email"
                required
                autofocus
                autocomplete="username"
                :error-message="form.errors.email"
            />

            <div class="mt-4">
                <BaseButton variant="primary" class="w-full" :class="{ 'opacity-25': form.processing }" :disabled="form.processing">
                    Email Password Reset Link
                </BaseButton>
            </div>
        </form>
    </GuestLayout>
</template>

<script setup lang="ts">
import ApplicationLogo from '@/Components/ApplicationLogo.vue';
import BaseButton from '@/Components/ui/BaseButton.vue';
import BaseInput from '@/Components/ui/BaseInput.vue';
import GuestLayout from '@/Layouts/GuestLayout.vue';
import { Head, useForm } from '@inertiajs/vue3';

interface ForgotPasswordProps {
    status?: string;
}

defineProps<ForgotPasswordProps>();

const form = useForm({
    email: '',
});

const submit = () => {
    form.post(route('password.email'));
};
</script>