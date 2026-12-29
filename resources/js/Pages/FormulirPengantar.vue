<script setup lang="ts">
import PortalLayout from "@/Layouts/PortalLayout.vue";
import { Head, Link, usePage } from "@inertiajs/vue3";
import { computed } from "vue";

interface ReferralFormItem {
    slug: string;
    title: string;
    description: string;
    filename: string;
    url: string;
    size_label: string;
    for_letters: string[];
}

const page = usePage();
const forms = computed<ReferralFormItem[]>(() => {
    return (page.props.forms as ReferralFormItem[] | undefined) ?? [];
});
</script>

<template>
    <div>
        <Head title="Formulir Pengantar RT/RW" />

        <PortalLayout>
            <div class="mx-auto max-w-6xl space-y-8">
                <header class="rounded-2xl border border-primary-100 bg-gradient-to-br from-primary-50/80 via-white to-white p-6 shadow-sm sm:p-8">
                    <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">
                        Unduhan Resmi &middot; Kelurahan Tobekgodang
                    </p>
                    <h1 class="mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
                        Formulir Pengantar RT/RW
                    </h1>
                    <p class="mt-2 max-w-3xl text-sm leading-6 text-neutral-600">
                        Unduh formulir kosong berformat <strong>Word (.docx)</strong> berikut, cetak dan lengkapi tanda tangan Ketua RT/RW, lalu unggah saat mengajukan surat secara daring di SIPEKANTOBEKGODANG.
                    </p>
                    <div class="mt-5 flex flex-wrap gap-3">
                        <Link :href="`${route('home')}#pelayanan`" class="btn-primary btn-sm">
                            Ajukan Surat Online
                        </Link>
                        <Link :href="route('home')" class="btn-outline btn-sm">
                            Kembali ke Beranda
                        </Link>
                    </div>
                </header>

                <section aria-label="Daftar formulir pengantar RT/RW" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    <article
                        v-for="item in forms"
                        :key="item.slug"
                        class="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5 shadow-sm transition hover:border-primary-200 hover:shadow-md"
                    >
                        <div>
                            <div class="flex items-start justify-between gap-3">
                                <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-700">
                                    <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <span class="rounded-full bg-neutral-100 px-2.5 py-0.5 text-[11px] font-semibold text-neutral-600">
                                    DOCX &middot; {{ item.size_label }}
                                </span>
                            </div>

                            <h2 class="mt-4 text-base font-bold text-neutral-950">{{ item.title }}</h2>
                            <p class="mt-2 text-sm leading-6 text-neutral-600">{{ item.description }}</p>

                            <div class="mt-4 flex flex-wrap gap-1.5">
                                <span
                                    v-for="letter in item.for_letters"
                                    :key="letter"
                                    class="rounded-md bg-neutral-50 px-2 py-0.5 text-[11px] font-medium text-neutral-700 ring-1 ring-neutral-200"
                                >
                                    {{ letter }}
                                </span>
                            </div>
                        </div>

                        <div class="mt-5 border-t border-neutral-100 pt-4">
                            <a
                                :href="item.url"
                                :download="item.filename"
                                class="btn-primary inline-flex w-full items-center justify-center gap-2 py-2.5 text-sm font-semibold"
                            >
                                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V4" />
                                </svg>
                                Unduh Formulir
                            </a>
                        </div>
                    </article>
                </section>
            </div>
        </PortalLayout>
    </div>
</template>
