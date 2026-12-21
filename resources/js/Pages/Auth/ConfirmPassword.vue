<template>
    <Head title="Confirm Password" />

    <GuestLayout>
        <Link href="/" class="mb-4 flex items-center justify-center">
            <ApplicationLogo class="h-10 w-10 fill-current text-neutral-500" />
        </Link>

        <div class="mb-4 text-sm text-neutral-600">
            This is a secure area of the application. Please confirm your password before continuing.
        </div>

        <form @submit.prevent="submit">
            <BaseInput
                id="password"
                name="password"
                type="password"
                v-model="form.password"
                label="Password"
                required
                autocomplete="current-password"
                autofocus
                :error-message="form.errors.password"
            />

            <div class="mt-4">
                <BaseButton variant="primary" class="w-full" :class="{ 'opacity-25': form.processing }" :disabled="form.processing">
                    Confirm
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

const form = useForm({
    password: '',
});

const submit = () => {
    form.post(route('password.confirm'), {
        onFinish: () => form.reset(),
    });
};
</script>