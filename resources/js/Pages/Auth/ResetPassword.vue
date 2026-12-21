<template>
    <Head title="Reset Password" />

    <GuestLayout>
        <Link href="/" class="mb-4 flex items-center justify-center">
            <ApplicationLogo class="h-20 w-20 fill-current text-neutral-500" />
        </Link>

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

            <BaseInput
                id="password"
                name="password"
                type="password"
                v-model="form.password"
                label="Password"
                required
                autocomplete="new-password"
                :error-message="form.errors.password"
            />

            <BaseInput
                id="password_confirmation"
                name="password_confirmation"
                type="password"
                v-model="form.password_confirmation"
                label="Confirm Password"
                required
                autocomplete="new-password"
                :error-message="form.errors.password_confirmation"
            />

            <div class="mt-4">
                <BaseButton variant="primary" class="w-full" :class="{ 'opacity-25': form.processing }" :disabled="form.processing">
                    Reset Password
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
    form.post(route('password.update'), {
        onFinish: () => form.reset('password', 'password_confirmation'),
    });
};
</script>