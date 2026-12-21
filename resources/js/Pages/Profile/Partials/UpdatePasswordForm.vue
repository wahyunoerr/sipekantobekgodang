<script setup lang="ts">
import BaseButton from '@/Components/ui/BaseButton.vue';
import BaseInput from '@/Components/ui/BaseInput.vue';
import { useForm } from '@inertiajs/vue3';
import { ref } from 'vue';

const passwordInput = ref(null);
const currentPasswordInput = ref(null);

const form = useForm({
    current_password: '',
    password: '',
    password_confirmation: '',
});

const updatePassword = () => {
    form.put(route('password.update'), {
        preserveScroll: true,
        onSuccess: () => form.reset(),
        onError: () => {
            if (form.errors.password) {
                form.reset('password', 'password_confirmation');
                passwordInput.value.focus();
            }
            if (form.errors.current_password) {
                form.reset('current_password');
                currentPasswordInput.value.focus();
            }
        },
    });
};
</script>

<template>
    <section>
        <header>
            <h2 class="text-lg font-medium text-neutral-900">Update Password</h2>

            <p class="mt-1 text-sm text-neutral-600">
                Ensure your account is using a long, random password to stay secure.
            </p>
        </header>

        <form @submit.prevent="updatePassword" class="mt-6 space-y-6">
            <BaseInput
                id="current_password"
                name="current_password"
                ref="currentPasswordInput"
                v-model="form.current_password"
                type="password"
                label="Current Password"
                autocomplete="current-password"
                :error-message="form.errors.current_password"
            />

            <BaseInput
                id="password"
                name="password"
                ref="passwordInput"
                v-model="form.password"
                type="password"
                label="New Password"
                autocomplete="new-password"
                :error-message="form.errors.password"
            />

            <BaseInput
                id="password_confirmation"
                name="password_confirmation"
                v-model="form.password_confirmation"
                type="password"
                label="Confirm Password"
                autocomplete="new-password"
                :error-message="form.errors.password_confirmation"
            />

            <div class="flex items-center gap-4">
                <BaseButton variant="primary" :disabled="form.processing">Save</BaseButton>

                <Transition
                    enter-active-class="transition ease-in-out"
                    enter-from-class="opacity-0"
                    leave-active-class="transition ease-in-out"
                    leave-to-class="opacity-0"
                >
                    <p v-if="form.recentlySuccessful" class="text-sm text-neutral-600">Saved.</p>
                </Transition>
            </div>
        </form>
    </section>
</template>