<template>
    <Head title="Email Verification" />

    <GuestLayout>
        <Link href="/" class="mb-4 flex items-center justify-center">
            <ApplicationLogo class="h-20 w-20 fill-current text-neutral-500" />
        </Link>

        <div class="mb-4 text-sm text-neutral-600">
            Thanks for signing up! Before getting started, could you verify your email address by clicking on the link
            we just emailed to you? If you didn't receive the email, we will gladly send you another.
        </div>

        <div v-if="verificationLinkSent" class="mb-4 text-sm font-medium text-emerald-600">
            A new verification link has been sent to the email address you provided during registration.
        </div>

        <form @submit.prevent="submit">
            <div class="mt-4 flex items-center justify-between">
                <BaseButton variant="primary" :class="{ 'opacity-25': form.processing }" :disabled="form.processing">
                    Resend Verification Email
                </BaseButton>

                <Link :href="route('logout')" method="post" as="button" class="text-sm text-neutral-600 underline hover:text-neutral-900">
                    Log Out
                </Link>
            </div>
        </form>
    </GuestLayout>
</template>

<script setup lang="ts">
import ApplicationLogo from '@/Components/ApplicationLogo.vue';
import BaseButton from '@/Components/ui/BaseButton.vue';
import { computed } from 'vue';
import GuestLayout from '@/Layouts/GuestLayout.vue';
import { Head, Link, useForm } from '@inertiajs/vue3';

const props = defineProps<{
    status?: string;
}>();

const form = useForm();

const submit = () => {
    form.post(route('verification.send'));
};

const verificationLinkSent = computed(() => props.status === 'verification-link-sent');
</script>