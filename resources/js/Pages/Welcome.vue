<script setup lang="ts">
import { computed } from "vue";
import { Head, Link, usePage } from "@inertiajs/vue3";
import PortalLayout from "@/Layouts/PortalLayout.vue";
import { formatSubmissionDate, statusPresentation, type Submission } from "@/Pages/Pengajuan/presentation";

interface LetterType {
    id: number;
    name: string;
    form?: { name: string };
    persyaratans?: Array<{ id: number; name: string }>;
}

interface AuthUser {
    id: number;
    name: string;
    roles?: string[];
}

const page = usePage();

const letterTypes = computed<LetterType[]>(() => {
    return (page.props.jenisSurats as LetterType[] | undefined) ?? [];
});

const myApplications = computed<Submission[]>(() => {
    return (page.props.pengajuanSaya as Submission[] | undefined) ?? [];
});

const latestApplications = computed(() => myApplications.value.slice(0, 3));

const authUser = computed<AuthUser | null>(() => {
    return (page.props.auth as { user?: AuthUser | null } | undefined)?.user ?? null;
});

const serviceCards = computed(() => [
    {
        title: "Profil Kelurahan",
        text: "Identitas, wilayah, dan informasi kelurahan.",
        href: route("public.profile"),
    },
    {
        title: "Pengajuan Surat",
        text: "Layanan administrasi secara bertahap.",
        href: authUser.value ? route("pengajuan.riwayat") : `${route("home")}#pelayanan`,
    },
    {
        title: "Berita",
        text: "Pengumuman dan informasi publik.",
        href: route("public.news"),
    },
    {
        title: "Kegiatan",
        text: "Kegiatan dan aktivitas pelayanan.",
        href: route("public.activities"),
    },
]);
</script>

<template>
    <div class="bg-white text-neutral-900">
        <Head title="Layanan Pengajuan Surat" />

        <PortalLayout full-bleed>
            <div>
                <section class="border-b border-neutral-200 bg-[#f3f6fb] text-neutral-950">
                    <div class="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:min-h-[520px] lg:grid-cols-[1fr_320px] lg:items-center lg:px-8 lg:py-18">
                        <div class="max-w-4xl">
                            <p class="text-xs font-bold uppercase tracking-[0.24em] text-primary-700">
                                Portal Kelurahan Tobekgodang
                            </p>
                            <h1 class="mt-5 max-w-4xl font-serif text-5xl leading-[1.02] tracking-tight text-neutral-950 sm:text-6xl lg:text-[78px]">
                                Layanan administrasi dan informasi warga.
                            </h1>
                            <p class="mt-6 max-w-2xl text-lg leading-8 text-neutral-600">
                                Akses profil kelurahan, informasi kegiatan, dan pengajuan surat melalui satu layanan resmi.
                            </p>
                            <div class="mt-9 flex flex-col gap-3 sm:flex-row">
                                <Link
                                    :href="`${route('home')}#pelayanan`"
                                    class="inline-flex min-h-12 items-center justify-center rounded-md bg-primary-600 px-6 text-sm font-bold text-white transition hover:bg-primary-700"
                                >
                                    Ajukan Surat
                                </Link>
                                <Link
                                    :href="route('public.profile')"
                                    class="inline-flex min-h-12 items-center justify-center rounded-md border border-neutral-300 bg-white px-6 text-sm font-bold text-neutral-900 transition hover:border-neutral-400"
                                >
                                    Profil Kelurahan
                                </Link>
                            </div>
                        </div>
                        <div class="hidden justify-end lg:flex">
                            <img src="/tobekgodang.png" alt="Logo Kelurahan Tobekgodang" class="h-auto w-72 object-contain lg:w-80" />
                        </div>
                    </div>
                </section>

            <section v-if="authUser && latestApplications.length > 0" class="border-b border-neutral-200 bg-white">
                <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                    <div class="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Aktivitas Anda</p>
                            <h2 class="mt-1 text-2xl font-bold tracking-tight text-neutral-950">Pengajuan Terakhir Anda</h2>
                        </div>
                        <Link
                            :href="route('pengajuan.riwayat')"
                            class="text-sm font-bold text-primary-600 hover:text-primary-700"
                        >
                            Lihat semua riwayat →
                        </Link>
                    </div>
                    <div class="mt-5 grid gap-4 md:grid-cols-3">
                        <article
                            v-for="application in latestApplications"
                            :key="application.id"
                            class="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-surface-50 p-5"
                        >
                            <div>
                                <div class="flex items-start justify-between gap-2">
                                    <h3 class="font-semibold text-neutral-950">
                                        {{ application.jenis_surat?.name || "Pengajuan surat" }}
                                    </h3>
                                    <span
                                        class="shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold"
                                        :class="statusPresentation[application.status]?.classes || 'bg-neutral-100 text-neutral-700'"
                                    >
                                        {{ statusPresentation[application.status]?.label || application.status }}
                                    </span>
                                </div>
                                <p v-if="application.nomor_surat" class="mt-2 font-mono text-xs text-neutral-600">
                                    {{ application.nomor_surat }}
                                </p>
                                <p class="mt-2 text-xs text-neutral-500">
                                    {{ formatSubmissionDate(application.created_at) }}
                                </p>
                            </div>
                            <Link
                                :href="route('pengajuan.show', application.id)"
                                class="mt-4 inline-flex text-sm font-semibold text-primary-700 hover:text-primary-800"
                            >
                                {{ application.status === "draft" ? "Lanjutkan draf" : "Lihat detail" }} →
                            </Link>
                        </article>
                    </div>
                </div>
            </section>

            <section class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
                <div class="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
                    <div>
                        <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Profil Kelurahan</p>
                        <h2 class="mt-3 text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
                            Informasi dan pelayanan kelurahan.
                        </h2>
                    </div>
                    <p class="max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">
                        Portal Kelurahan Tobekgodang menghadirkan akses informasi, kegiatan, dan layanan administrasi yang jelas, rapi, serta mudah diikuti.
                    </p>
                </div>
            </section>

            <section id="pelayanan" class="border-y border-neutral-200 bg-surface-50">
                <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
                    <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Layanan Publik</p>
                            <h2 class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Apa yang dapat Anda lakukan?</h2>
                        </div>
                        <div class="flex flex-wrap items-center gap-4">
                            <Link :href="route('public.formulir-pengantar')" class="text-sm font-bold text-primary-700 hover:underline">
                                Unduh Pengantar RT/RW →
                            </Link>
                            <Link :href="route('public.profile')" class="text-sm font-bold text-primary-600">
                                Profil kelurahan →
                            </Link>
                        </div>
                    </div>
                    <div class="mt-8 grid border-y border-neutral-300 sm:grid-cols-2 lg:grid-cols-4">
                        <article
                            v-for="(service, index) in serviceCards"
                            :key="service.title"
                            :class="[
                                'group px-5 py-7 sm:px-6 lg:px-7',
                                index < 3 ? 'border-b border-neutral-300 lg:border-b-0 lg:border-r' : '',
                                index === 1 ? 'sm:border-r-0 lg:border-r' : '',
                            ]"
                        >
                            <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-700">0{{ index + 1 }}</p>
                            <h3 class="mt-5 text-xl font-bold text-neutral-950">{{ service.title }}</h3>
                            <p class="mt-3 min-h-12 text-sm leading-6 text-neutral-600">{{ service.text }}</p>
                            <Link
                                :href="service.href"
                                class="mt-5 inline-flex border-b border-neutral-950 pb-1 text-sm font-bold text-neutral-950"
                            >
                                Buka
                            </Link>
                        </article>
                    </div>
                </div>
            </section>

            <section class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
                <div class="flex items-end justify-between gap-4">
                    <div>
                        <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Administrasi</p>
                        <h2 class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Pelayanan Administrasi Kelurahan TobekGodang</h2>
                    </div>
                    <Link v-if="authUser" :href="route('pengajuan.riwayat')" class="hidden text-sm font-bold text-primary-600 sm:block">
                        Lihat riwayat
                    </Link>
                </div>
                <div class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <article
                        v-for="letterType in letterTypes"
                        :key="letterType.id"
                        class="group rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary-200 hover:shadow-md"
                    >
                        <div class="flex items-start justify-between gap-4">
                            <div>
                                <h3 class="font-bold text-neutral-950">{{ letterType.name }}</h3>
                                <p class="mt-1 text-sm text-neutral-500">{{ letterType.form?.name || "Form pelayanan" }}</p>
                            </div>
                            <span class="rounded-full bg-primary-50 px-2.5 py-1 text-xs font-bold text-primary-700">
                                {{ letterType.persyaratans?.length || 0 }} berkas
                            </span>
                        </div>
                        <Link
                            :href="route('pengajuan.create', letterType.id)"
                            class="mt-6 inline-flex w-full justify-center rounded-xl bg-neutral-950 px-4 py-3 text-sm font-bold text-white transition group-hover:bg-primary-600"
                        >
                            Ajukan surat
                        </Link>
                    </article>
                    <div
                        v-if="letterTypes.length === 0"
                        class="col-span-full rounded-2xl border border-dashed border-neutral-300 bg-surface-50 py-12 text-center text-neutral-500"
                    >
                        Pelayanan administrasi belum tersedia dari dashboard admin.
                    </div>
                </div>
            </section>

            <section class="border-t border-neutral-300">
                <div class="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[.65fr_1.35fr] lg:px-8 lg:py-20">
                    <div>
                        <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-700">Informasi Terbaru</p>
                        <h2 class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Pelayanan dan informasi</h2>
                    </div>
                    <div class="divide-y divide-neutral-300 border-y border-neutral-300">
                        <Link :href="route('public.news')" class="flex items-center justify-between gap-4 py-5">
                            <div>
                                <p class="text-xs uppercase tracking-[0.14em] text-neutral-500">Berita</p>
                                <p class="mt-1 font-bold">Pengumuman dan informasi kelurahan</p>
                            </div>
                            <span class="text-xl" aria-hidden="true">↗</span>
                        </Link>
                        <Link :href="route('public.activities')" class="flex items-center justify-between gap-4 py-5">
                            <div>
                                <p class="text-xs uppercase tracking-[0.14em] text-neutral-500">Kegiatan</p>
                                <p class="mt-1 font-bold">Kegiatan dan aktivitas pelayanan warga</p>
                            </div>
                            <span class="text-xl" aria-hidden="true">↗</span>
                        </Link>
                    </div>
                </div>
            </section>
            </div>
        </PortalLayout>
    </div>
</template>
