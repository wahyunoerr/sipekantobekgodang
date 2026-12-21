import { defineComponent, unref, withCtx, createTextVNode, createVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrInterpolate } from "vue/server-renderer";
import { usePage, Head, Link } from "@inertiajs/vue3";
import { _ as _sfc_main$1, a as _sfc_main$2 } from "./SiteFooter-RhyNzJQN.js";
const riwayatUrl = "/pengajuan/riwayat";
const loginUrl = "/login";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Welcome",
  __ssrInlineRender: true,
  setup(__props) {
    var _a;
    const page = usePage();
    const jenisSurats = page.props.jenisSurats;
    page.props.pengajuanSaya;
    const authUser = (_a = page.props.auth) == null ? void 0 : _a.user;
    return (_ctx, _push, _parent, _attrs) => {
      var _a2;
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Layanan Pengajuan Surat" }, null, _parent));
      _push(`<div class="min-h-screen overflow-x-hidden bg-white text-neutral-900">`);
      _push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
      _push(`<main><section class="border-b border-neutral-200 bg-[#f3f6fb] text-neutral-950"><div class="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:min-h-[520px] lg:grid-cols-[1fr_320px] lg:items-center lg:px-8 lg:py-18"><div class="max-w-4xl"><p class="text-xs font-bold uppercase tracking-[0.24em] text-primary-700">Portal Kelurahan Tobek Godang</p><h1 class="mt-5 max-w-4xl font-serif text-5xl leading-[1.02] tracking-tight text-neutral-950 sm:text-6xl lg:text-[78px]">Layanan administrasi dan informasi warga.</h1><p class="mt-6 max-w-2xl text-lg leading-8 text-neutral-600">Akses profil kelurahan, informasi kegiatan, dan pengajuan surat melalui satu layanan resmi.</p><div class="mt-9 flex flex-col gap-3 sm:flex-row">`);
      _push(ssrRenderComponent(unref(Link), {
        href: "/profil-kelurahan",
        class: "inline-flex min-h-12 items-center justify-center rounded-md bg-neutral-950 px-6 text-sm font-bold text-white"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Profil Kelurahan`);
          } else {
            return [
              createTextVNode("Profil Kelurahan")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(unref(Link), {
        href: "/#pelayanan",
        class: "inline-flex min-h-12 items-center justify-center rounded-md border border-neutral-300 bg-white px-6 text-sm font-bold text-neutral-900"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Lihat Pelayanan`);
          } else {
            return [
              createTextVNode("Lihat Pelayanan")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="hidden justify-end lg:flex"><img src="/tobekgodang.png" alt="Logo Kelurahan Tobek Godang" class="h-auto w-72 object-contain lg:w-80"></div></div></section><section class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"><div class="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-end"><div><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Profil Kelurahan</p><h2 class="mt-3 text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">Informasi dan pelayanan kelurahan.</h2></div><p class="max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">Portal Kelurahan Tobek Godang menghadirkan akses informasi, kegiatan, dan layanan administrasi yang jelas, rapi, serta mudah diikuti.</p></div></section><section id="pelayanan" class="border-y border-neutral-200 bg-surface-50"><div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"><div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Layanan Publik</p><h2 class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Apa yang dapat Anda lakukan?</h2></div>`);
      _push(ssrRenderComponent(unref(Link), {
        href: "/profil-kelurahan",
        class: "text-sm font-bold text-primary-600"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Profil kelurahan →`);
          } else {
            return [
              createTextVNode("Profil kelurahan →")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="mt-8 grid border-y border-neutral-300 sm:grid-cols-2 lg:grid-cols-4"><!--[-->`);
      ssrRenderList([{ title: "Profil Kelurahan", text: "Identitas, wilayah, dan informasi kelurahan.", href: "/profil-kelurahan" }, { title: "Pengajuan Surat", text: "Layanan administrasi secara bertahap.", href: unref(authUser) ? "/pengajuan/riwayat" : "/login" }, { title: "Berita", text: "Pengumuman dan informasi publik.", href: "/berita" }, { title: "Kegiatan", text: "Kegiatan dan aktivitas pelayanan.", href: "/kegiatan" }], (service, index) => {
        _push(`<article class="${ssrRenderClass(["group px-5 py-7 sm:px-6 lg:px-7", index < 3 ? "border-b border-neutral-300 lg:border-b-0 lg:border-r" : "", index === 1 ? "sm:border-r-0 lg:border-r" : ""])}"><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-700">0${ssrInterpolate(index + 1)}</p><h3 class="mt-5 text-xl font-bold text-neutral-950">${ssrInterpolate(service.title)}</h3><p class="mt-3 min-h-12 text-sm leading-6 text-neutral-600">${ssrInterpolate(service.text)}</p>`);
        _push(ssrRenderComponent(unref(Link), {
          href: service.href,
          class: "mt-5 inline-flex border-b border-neutral-950 pb-1 text-sm font-bold text-neutral-950"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Buka`);
            } else {
              return [
                createTextVNode("Buka")
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</article>`);
      });
      _push(`<!--]--></div></div></section><section class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"><div class="flex items-end justify-between gap-4"><div><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Administrasi</p><h2 class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Jenis surat tersedia</h2></div>`);
      if (unref(authUser)) {
        _push(ssrRenderComponent(unref(Link), {
          href: riwayatUrl,
          class: "hidden text-sm font-bold text-primary-600 sm:block"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Lihat riwayat`);
            } else {
              return [
                createTextVNode("Lihat riwayat")
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"><!--[-->`);
      ssrRenderList(unref(jenisSurats), (jenisSurat) => {
        var _a3, _b;
        _push(`<article class="group rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary-200 hover:shadow-elegant"><div class="flex items-start justify-between gap-4"><div><h3 class="font-bold text-neutral-950">${ssrInterpolate(jenisSurat.name)}</h3><p class="mt-1 text-sm text-neutral-500">${ssrInterpolate(((_a3 = jenisSurat.form) == null ? void 0 : _a3.name) || "Form pelayanan")}</p></div><span class="rounded-full bg-primary-50 px-2.5 py-1 text-xs font-bold text-primary-700">${ssrInterpolate(((_b = jenisSurat.persyaratans) == null ? void 0 : _b.length) || 0)} berkas </span></div>`);
        _push(ssrRenderComponent(unref(Link), {
          href: unref(authUser) ? `/pengajuan/jenis/${jenisSurat.id}` : loginUrl,
          class: "mt-6 inline-flex w-full justify-center rounded-xl bg-neutral-950 px-4 py-3 text-sm font-bold text-white transition group-hover:bg-primary-600"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Ajukan surat `);
            } else {
              return [
                createTextVNode(" Ajukan surat ")
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</article>`);
      });
      _push(`<!--]-->`);
      if (!((_a2 = unref(jenisSurats)) == null ? void 0 : _a2.length)) {
        _push(`<div class="col-span-full rounded-2xl border border-dashed border-neutral-300 bg-surface-50 py-12 text-center text-neutral-500"> Jenis surat belum tersedia dari dashboard admin. </div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></section><section class="border-t border-neutral-300"><div class="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[.65fr_1.35fr] lg:px-8 lg:py-20"><div><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-700">Informasi Terbaru</p><h2 class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Pelayanan dan informasi</h2></div><div class="divide-y divide-neutral-300 border-y border-neutral-300">`);
      _push(ssrRenderComponent(unref(Link), {
        href: "/berita",
        class: "flex items-center justify-between gap-4 py-5"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div${_scopeId}><p class="text-xs uppercase tracking-[0.14em] text-neutral-500"${_scopeId}>Berita</p><p class="mt-1 font-bold"${_scopeId}>Pengumuman dan informasi kelurahan</p></div><span class="text-xl"${_scopeId}>↗</span>`);
          } else {
            return [
              createVNode("div", null, [
                createVNode("p", { class: "text-xs uppercase tracking-[0.14em] text-neutral-500" }, "Berita"),
                createVNode("p", { class: "mt-1 font-bold" }, "Pengumuman dan informasi kelurahan")
              ]),
              createVNode("span", { class: "text-xl" }, "↗")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(unref(Link), {
        href: "/kegiatan",
        class: "flex items-center justify-between gap-4 py-5"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div${_scopeId}><p class="text-xs uppercase tracking-[0.14em] text-neutral-500"${_scopeId}>Kegiatan</p><p class="mt-1 font-bold"${_scopeId}>Kegiatan dan aktivitas pelayanan warga</p></div><span class="text-xl"${_scopeId}>↗</span>`);
          } else {
            return [
              createVNode("div", null, [
                createVNode("p", { class: "text-xs uppercase tracking-[0.14em] text-neutral-500" }, "Kegiatan"),
                createVNode("p", { class: "mt-1 font-bold" }, "Kegiatan dan aktivitas pelayanan warga")
              ]),
              createVNode("span", { class: "text-xl" }, "↗")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></section></main>`);
      _push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
      _push(`</div><!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Welcome.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
