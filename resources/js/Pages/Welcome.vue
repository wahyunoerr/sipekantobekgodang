<script setup lang="ts">
import { Head, Link, usePage } from '@inertiajs/vue3'
import SiteHeader from '@/Components/landing/SiteHeader.vue'
import SiteFooter from '@/Components/landing/SiteFooter.vue'

interface JenisSurat {
    id: number
    name: string
    form?: { name: string }
    persyaratans?: Array<{ id: number; name: string }>
}

const page = usePage()
const jenisSurats = (page.props as any).jenisSurats as JenisSurat[]
const pengajuanSaya = (page.props as any).pengajuanSaya as Array<any>
const authUser = (page.props as any).auth?.user
const riwayatUrl = '/pengajuan/riwayat'
const loginUrl = '/login'
const registerUrl = '/register'
</script>

<template>
    <Head title="Layanan Pengajuan Surat" />

    <div class="min-h-screen overflow-x-hidden bg-white text-neutral-900">
        <SiteHeader />

        <main>
            <section class="border-b border-neutral-200 bg-[#f3f6fb] text-neutral-950">
                <div class="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:min-h-[520px] lg:grid-cols-[1fr_320px] lg:items-center lg:px-8 lg:py-18">
                    <div class="max-w-4xl">
                        <p class="text-xs font-bold uppercase tracking-[0.24em] text-primary-700">Portal Kelurahan Tobek Godang</p>
                        <h1 class="mt-5 max-w-4xl font-serif text-5xl leading-[1.02] tracking-tight text-neutral-950 sm:text-6xl lg:text-[78px]">Layanan administrasi dan informasi warga.</h1>
                        <p class="mt-6 max-w-2xl text-lg leading-8 text-neutral-600">Akses profil kelurahan, informasi kegiatan, dan pengajuan surat melalui satu layanan resmi.</p>
                        <div class="mt-9 flex flex-col gap-3 sm:flex-row">
                            <Link href="/profil-kelurahan" class="inline-flex min-h-12 items-center justify-center rounded-md bg-neutral-950 px-6 text-sm font-bold text-white">Profil Kelurahan</Link>
                            <Link href="/#pelayanan" class="inline-flex min-h-12 items-center justify-center rounded-md border border-neutral-300 bg-white px-6 text-sm font-bold text-neutral-900">Lihat Pelayanan</Link>
                        </div>
                    </div>
                    <div class="hidden justify-end lg:flex">
                        <img src="/tobekgodang.png" alt="Logo Kelurahan Tobek Godang" class="h-auto w-72 object-contain lg:w-80" />
                    </div>
                </div>
            </section>

            <section class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
                <div class="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
                    <div>
                        <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Profil Kelurahan</p>
                        <h2 class="mt-3 text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">Informasi dan pelayanan kelurahan.</h2>
                    </div>
                    <p class="max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">Portal Kelurahan Tobek Godang menghadirkan akses informasi, kegiatan, dan layanan administrasi yang jelas, rapi, serta mudah diikuti.</p>
                </div>
            </section>

            <section id="pelayanan" class="border-y border-neutral-200 bg-surface-50">
                <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
                    <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Layanan Publik</p>
                            <h2 class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Apa yang dapat Anda lakukan?</h2>
                        </div>
                        <Link href="/profil-kelurahan" class="text-sm font-bold text-primary-600">Profil kelurahan →</Link>
                    </div>
                    <div class="mt-8 grid border-y border-neutral-300 sm:grid-cols-2 lg:grid-cols-4">
                        <article v-for="(service, index) in [{title:'Profil Kelurahan',text:'Identitas, wilayah, dan informasi kelurahan.',href:'/profil-kelurahan'},{title:'Pengajuan Surat',text:'Layanan administrasi secara bertahap.',href:authUser ? '/pengajuan/riwayat' : '/login'},{title:'Berita',text:'Pengumuman dan informasi publik.',href:'/berita'},{title:'Kegiatan',text:'Kegiatan dan aktivitas pelayanan.',href:'/kegiatan'}]" :key="service.title" :class="['group px-5 py-7 sm:px-6 lg:px-7', index < 3 ? 'border-b border-neutral-300 lg:border-b-0 lg:border-r' : '', index === 1 ? 'sm:border-r-0 lg:border-r' : '']">
                            <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-700">0{{ index + 1 }}</p>
                            <h3 class="mt-5 text-xl font-bold text-neutral-950">{{ service.title }}</h3>
                            <p class="mt-3 min-h-12 text-sm leading-6 text-neutral-600">{{ service.text }}</p>
                            <Link :href="service.href" class="mt-5 inline-flex border-b border-neutral-950 pb-1 text-sm font-bold text-neutral-950">Buka</Link>
                        </article>
                    </div>
                </div>
            </section>

            <section class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
                <div class="flex items-end justify-between gap-4">
                    <div>
                        <p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Administrasi</p>
                        <h2 class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Jenis surat tersedia</h2>
                    </div>
                    <Link v-if="authUser" :href="riwayatUrl" class="hidden text-sm font-bold text-primary-600 sm:block">Lihat riwayat</Link>
                </div>
                <div class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <article v-for="jenisSurat in jenisSurats" :key="jenisSurat.id" class="group rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary-200 hover:shadow-elegant">
                        <div class="flex items-start justify-between gap-4">
                            <div>
                                <h3 class="font-bold text-neutral-950">{{ jenisSurat.name }}</h3>
                                <p class="mt-1 text-sm text-neutral-500">{{ jenisSurat.form?.name || 'Form pelayanan' }}</p>
                            </div>
                            <span class="rounded-full bg-primary-50 px-2.5 py-1 text-xs font-bold text-primary-700">
                                {{ jenisSurat.persyaratans?.length || 0 }} berkas
                            </span>
                        </div>
                        <Link :href="authUser ? `/pengajuan/jenis/${jenisSurat.id}` : loginUrl" class="mt-6 inline-flex w-full justify-center rounded-xl bg-neutral-950 px-4 py-3 text-sm font-bold text-white transition group-hover:bg-primary-600">
                            Ajukan surat
                        </Link>
                    </article>
                    <div v-if="!jenisSurats?.length" class="col-span-full rounded-2xl border border-dashed border-neutral-300 bg-surface-50 py-12 text-center text-neutral-500">
                        Jenis surat belum tersedia dari dashboard admin.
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
                        <Link href="/berita" class="flex items-center justify-between gap-4 py-5"><div><p class="text-xs uppercase tracking-[0.14em] text-neutral-500">Berita</p><p class="mt-1 font-bold">Pengumuman dan informasi kelurahan</p></div><span class="text-xl">↗</span></Link>
                        <Link href="/kegiatan" class="flex items-center justify-between gap-4 py-5"><div><p class="text-xs uppercase tracking-[0.14em] text-neutral-500">Kegiatan</p><p class="mt-1 font-bold">Kegiatan dan aktivitas pelayanan warga</p></div><span class="text-xl">↗</span></Link>
                    </div>
                </div>
            </section>
        </main>
        <SiteFooter />
    </div>
</template>
