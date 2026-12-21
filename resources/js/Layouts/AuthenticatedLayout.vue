<template>
    <div class="min-h-screen bg-surface-50">
        <Navigation :mobile-open="mobileOpen" @close="mobileOpen = false" />

        <div class="flex min-h-screen flex-col lg:pl-64">
            <Header @toggle-navigation="mobileOpen = !mobileOpen" />

            <main class="flex-1 bg-surface-50 pt-16">
                <div class="mx-auto max-w-7xl px-3 py-5 sm:px-6 sm:py-8 lg:px-8">
                    <div class="page-header">
                        <div>
                            <slot name="header" />
                            <slot name="description" />
                        </div>
                    </div>

                    <Transition name="page" mode="out-in">
                        <slot />
                    </Transition>
                </div>
            </main>
        </div>
    </div>
</template>

<script setup lang="ts">
import Header from '@/Layouts/Header.vue';
import Navigation from '@/Layouts/Navigation.vue';
import { ref } from 'vue'

const mobileOpen = ref(false)
</script>

<style scoped></style>
