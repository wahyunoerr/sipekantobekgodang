<script setup lang="ts">
import BaseButton from '@/Components/ui/BaseButton.vue';
import BaseInput from '@/Components/ui/BaseInput.vue';
import BaseModal from '@/Components/ui/BaseModal.vue';
import { useForm } from '@inertiajs/vue3';
import { nextTick, ref } from 'vue';

const confirmingUserDeletion = ref(false);
const passwordInput = ref(null);

const form = useForm({
    password: '',
});

const confirmUserDeletion = () => {
    confirmingUserDeletion.value = true;

    nextTick(() => passwordInput.value?.focus());
};

const deleteUser = () => {
    form.delete(route('profile.destroy'), {
        preserveScroll: true,
        onSuccess: () => closeModal(),
        onError: (errors) => {
            if (errors.password) {
                passwordInput.value?.focus();
            }
        },
        onFinish: () => form.reset(),
    });
};

const closeModal = () => {
    confirmingUserDeletion.value = false;

    form.reset();
};
</script>

<template>
    <section class="space-y-6">
        <header>
            <h2 class="text-lg font-medium text-neutral-900">Delete Account</h2>

            <p class="mt-1 text-sm text-neutral-600">
                Once your account is deleted, all of its resources and data will be permanently deleted. Before deleting
                your account, please download any data or information that you wish to retain.
            </p>
        </header>

        <BaseButton variant="danger" @click="confirmUserDeletion">Delete Account</BaseButton>

        <BaseModal :show="confirmingUserDeletion" @close="closeModal" max-width="md">
            <template #header>
                <h2 class="text-lg font-medium text-neutral-900">Are you sure you want to delete your account?</h2>
            </template>

            <p class="text-sm text-neutral-600">
                Once your account is deleted, all of its resources and data will be permanently deleted. Please
                enter your password to confirm you would like to permanently delete your account.
            </p>

            <div class="mt-6">
                <BaseInput
                    id="password"
                    name="password"
                    ref="passwordInput"
                    v-model="form.password"
                    type="password"
                    label="Password"
                    placeholder="Password"
                    autocomplete="current-password"
                    @keyup.enter="deleteUser"
                    :error-message="form.errors.password || form.errors.account"
                />
            </div>

            <template #footer>
                <BaseButton variant="secondary" @click="closeModal">Cancel</BaseButton>
                <BaseButton
                    variant="danger"
                    :class="{ 'opacity-25': form.processing }"
                    :disabled="form.processing"
                    @click="deleteUser"
                >
                    Delete Account
                </BaseButton>
            </template>
        </BaseModal>
    </section>
</template>