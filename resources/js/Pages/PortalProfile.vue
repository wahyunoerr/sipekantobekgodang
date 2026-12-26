<script setup lang="ts">
import { computed } from "vue";
import { Head, usePage } from "@inertiajs/vue3";
import PortalLayout from "@/Layouts/PortalLayout.vue";
import type { KelurahanContact } from "@/Pages/Pengajuan/presentation";

const page = usePage();
const kelurahan = computed<KelurahanContact>(() => {
    return (page.props.kelurahan as KelurahanContact | undefined) ?? {};
});

const hasContactInfo = computed(() => {
    return Boolean(
        kelurahan.value.address?.trim() ||
            kelurahan.value.hours?.trim() ||
            kelurahan.value.phone?.trim() ||
            kelurahan.value.email?.trim(),
    );
});
</script>

<template>
    <div class="bg-white text-neutral-900">
        <Head title="Profil Kelurahan" />

        <PortalLayout full-bleed>
            <div>
                <section class="relative overflow-hidden bg-neutral-950 py-16 text-white sm:py-24">
                    <div class="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(99,102,241,.22),transparent_32%)]" />
                    <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <p class="text-xs font-bold uppercase tracking-[0.22em] text-primary-300">Profil Publik</p>
                        <h1 class="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
                            Kelurahan Tobek Godang
                        </h1>
                        <p class="mt-5 max-w-2xl text-lg leading-8 text-neutral-300">
                            Melayani masyarakat melalui pelayanan administrasi yang terbuka, mudah diakses, dan transparan.
                        </p>
                    </div>
                </section>

                <section class="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_.8fr] lg:px-8 lg:py-20">
                    <div>
                        <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Tentang Kelurahan</p>
                        <h2 class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                            Pusat layanan pemerintahan dan informasi warga.
                        </h2>
                        <p class="mt-5 leading-8 text-neutral-600">
                            Portal ini mempermudah warga memperoleh informasi pelayanan dan mengikuti proses pengajuan surat secara bertahap.
                        </p>
                    </div>

                    <div class="rounded-3xl border border-neutral-200 bg-surface-50 p-7 shadow-sm">
                        <p class="text-sm font-bold text-neutral-900">Layanan Daring &amp; Tatap Muka</p>
                        <p class="mt-3 text-sm leading-6 text-neutral-600">
                            Pengajuan surat daring dapat dibuat kapan saja melalui portal warga. Verifikasi berkas dan pelayanan tatap muka dilaksanakan di Kantor Kelurahan Tobek Godang pada hari kerja.
                        </p>
                        <p class="mt-6 text-sm font-bold text-neutral-900">Petunjuk Kunjungan</p>
                        <p class="mt-3 text-sm leading-6 text-neutral-600">
                            Siapkan identitas asli serta nomor pengajuan yang tertera di halaman riwayat surat saat mengambil dokumen atau berkonsultasi dengan petugas kelurahan.
                        </p>

                        <div v-if="hasContactInfo" class="mt-6 border-t border-neutral-200 pt-5">
                            <p class="text-sm font-bold text-neutral-900">Kontak &amp; Layanan</p>
                            <dl class="mt-3 space-y-2 text-sm text-neutral-700">
                                <div v-if="kelurahan.address?.trim()">
                                    <dt class="text-xs font-semibold uppercase tracking-wide text-neutral-500">Alamat</dt>
                                    <dd class="mt-0.5">{{ kelurahan.address }}</dd>
                                </div>
                                <div v-if="kelurahan.hours?.trim()">
                                    <dt class="text-xs font-semibold uppercase tracking-wide text-neutral-500">Jam Layanan</dt>
                                    <dd class="mt-0.5">{{ kelurahan.hours }}</dd>
                                </div>
                                <div v-if="kelurahan.phone?.trim()">
                                    <dt class="text-xs font-semibold uppercase tracking-wide text-neutral-500">Telepon</dt>
                                    <dd class="mt-0.5">{{ kelurahan.phone }}</dd>
                                </div>
                                <div v-if="kelurahan.email?.trim()">
                                    <dt class="text-xs font-semibold uppercase tracking-wide text-neutral-500">Email</dt>
                                    <dd class="mt-0.5 break-all">{{ kelurahan.email }}</dd>
                                </div>
                            </dl>
                        </div>
                    </div>
                </section>

                <section class="bg-neutral-50 py-14 sm:py-20">
                    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div class="mb-8 max-w-2xl">
                            <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Dokumentasi</p>
                            <h2 class="mt-3 text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
                                Kantor Kelurahan Tobek Godang
                            </h2>
                        </div>

                        <div class="grid gap-6 md:grid-cols-2">
                            <figure class="overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm">
                                <img
                                    src="/images/profil-kelurahan/kantor-depan.jpg"
                                    alt="Tampak depan kantor Kelurahan Tobek Godang"
                                    class="aspect-[4/3] w-full object-cover"
                                    loading="lazy"
                                />
                                <figcaption class="p-4 text-sm font-medium text-neutral-700">
                                    Tampak depan kantor kelurahan
                                </figcaption>
                            </figure>

                            <figure class="overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm">
                                <img
                                    src="/images/profil-kelurahan/kantor-samping.jpg"
                                    alt="Area kantor Kelurahan Tobek Godang dari sisi lain"
                                    class="aspect-[4/3] w-full object-cover"
                                    loading="lazy"
                                />
                                <figcaption class="p-4 text-sm font-medium text-neutral-700">
                                    Area pelayanan kelurahan
                                </figcaption>
                            </figure>
                        </div>
                    </div>
                </section>

                <section class="py-14 sm:py-20">
                    <div class="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_.7fr] lg:px-8">
                        <div>
                            <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Pimpinan Kelurahan</p>
                            <h2 class="mt-3 text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
                                Lurah Kelurahan Tobek Godang
                            </h2>
                        </div>

                        <figure class="relative isolate flex justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-primary-50 via-white to-neutral-100 pt-8">
                            <img
                                src="/images/profil-kelurahan/lurah.png"
                                alt="Potret Lurah Kelurahan Tobek Godang"
                                class="relative h-[22rem] w-auto object-contain object-bottom sm:h-[28rem]"
                                loading="lazy"
                            />
                        </figure>
                    </div>
                </section>
            </div>
        </PortalLayout>
    </div>
</template>
