import { defineComponent, computed, mergeProps, unref, withCtx, createVNode, openBlock, createBlock, toDisplayString, createCommentVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from "vue/server-renderer";
import { usePage, Head } from "@inertiajs/vue3";
import { _ as _sfc_main$1 } from "./PortalLayout-CmYKpv4R.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "PortalProfile",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const kelurahan = computed(() => {
      return page.props.kelurahan ?? {};
    });
    const hasContactInfo = computed(() => {
      var _a, _b, _c, _d;
      return Boolean(
        ((_a = kelurahan.value.address) == null ? void 0 : _a.trim()) || ((_b = kelurahan.value.hours) == null ? void 0 : _b.trim()) || ((_c = kelurahan.value.phone) == null ? void 0 : _c.trim()) || ((_d = kelurahan.value.email) == null ? void 0 : _d.trim())
      );
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-white text-neutral-900" }, _attrs))}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Profil Kelurahan" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, { "full-bleed": "" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b, _c, _d, _e, _f, _g, _h;
          if (_push2) {
            _push2(`<div${_scopeId}><section class="relative overflow-hidden bg-neutral-950 py-16 text-white sm:py-24"${_scopeId}><div class="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(99,102,241,.22),transparent_32%)]"${_scopeId}></div><div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.22em] text-primary-300"${_scopeId}>Profil Publik</p><h1 class="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl"${_scopeId}> Kelurahan Tobek Godang </h1><p class="mt-5 max-w-2xl text-lg leading-8 text-neutral-300"${_scopeId}> Melayani masyarakat melalui pelayanan administrasi yang terbuka, mudah diakses, dan transparan. </p></div></section><section class="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_.8fr] lg:px-8 lg:py-20"${_scopeId}><div${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600"${_scopeId}>Tentang Kelurahan</p><h2 class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"${_scopeId}> Pusat layanan pemerintahan dan informasi warga. </h2><p class="mt-5 leading-8 text-neutral-600"${_scopeId}> Portal ini mempermudah warga memperoleh informasi pelayanan dan mengikuti proses pengajuan surat secara bertahap. </p></div><div class="rounded-3xl border border-neutral-200 bg-surface-50 p-7 shadow-sm"${_scopeId}><p class="text-sm font-bold text-neutral-900"${_scopeId}>Layanan Daring &amp; Tatap Muka</p><p class="mt-3 text-sm leading-6 text-neutral-600"${_scopeId}> Pengajuan surat daring dapat dibuat kapan saja melalui portal warga. Verifikasi berkas dan pelayanan tatap muka dilaksanakan di Kantor Kelurahan Tobek Godang pada hari kerja. </p><p class="mt-6 text-sm font-bold text-neutral-900"${_scopeId}>Petunjuk Kunjungan</p><p class="mt-3 text-sm leading-6 text-neutral-600"${_scopeId}> Siapkan identitas asli serta nomor pengajuan yang tertera di halaman riwayat surat saat mengambil dokumen atau berkonsultasi dengan petugas kelurahan. </p>`);
            if (hasContactInfo.value) {
              _push2(`<div class="mt-6 border-t border-neutral-200 pt-5"${_scopeId}><p class="text-sm font-bold text-neutral-900"${_scopeId}>Kontak &amp; Layanan</p><dl class="mt-3 space-y-2 text-sm text-neutral-700"${_scopeId}>`);
              if ((_a = kelurahan.value.address) == null ? void 0 : _a.trim()) {
                _push2(`<div${_scopeId}><dt class="text-xs font-semibold uppercase tracking-wide text-neutral-500"${_scopeId}>Alamat</dt><dd class="mt-0.5"${_scopeId}>${ssrInterpolate(kelurahan.value.address)}</dd></div>`);
              } else {
                _push2(`<!---->`);
              }
              if ((_b = kelurahan.value.hours) == null ? void 0 : _b.trim()) {
                _push2(`<div${_scopeId}><dt class="text-xs font-semibold uppercase tracking-wide text-neutral-500"${_scopeId}>Jam Layanan</dt><dd class="mt-0.5"${_scopeId}>${ssrInterpolate(kelurahan.value.hours)}</dd></div>`);
              } else {
                _push2(`<!---->`);
              }
              if ((_c = kelurahan.value.phone) == null ? void 0 : _c.trim()) {
                _push2(`<div${_scopeId}><dt class="text-xs font-semibold uppercase tracking-wide text-neutral-500"${_scopeId}>Telepon</dt><dd class="mt-0.5"${_scopeId}>${ssrInterpolate(kelurahan.value.phone)}</dd></div>`);
              } else {
                _push2(`<!---->`);
              }
              if ((_d = kelurahan.value.email) == null ? void 0 : _d.trim()) {
                _push2(`<div${_scopeId}><dt class="text-xs font-semibold uppercase tracking-wide text-neutral-500"${_scopeId}>Email</dt><dd class="mt-0.5 break-all"${_scopeId}>${ssrInterpolate(kelurahan.value.email)}</dd></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</dl></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></section><section class="bg-neutral-50 py-14 sm:py-20"${_scopeId}><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"${_scopeId}><div class="mb-8 max-w-2xl"${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600"${_scopeId}>Dokumentasi</p><h2 class="mt-3 text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl"${_scopeId}> Kantor Kelurahan Tobek Godang </h2></div><div class="grid gap-6 md:grid-cols-2"${_scopeId}><figure class="overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm"${_scopeId}><img src="/images/profil-kelurahan/kantor-depan.jpg" alt="Tampak depan kantor Kelurahan Tobek Godang" class="aspect-[4/3] w-full object-cover" loading="lazy"${_scopeId}><figcaption class="p-4 text-sm font-medium text-neutral-700"${_scopeId}> Tampak depan kantor kelurahan </figcaption></figure><figure class="overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm"${_scopeId}><img src="/images/profil-kelurahan/kantor-samping.jpg" alt="Area kantor Kelurahan Tobek Godang dari sisi lain" class="aspect-[4/3] w-full object-cover" loading="lazy"${_scopeId}><figcaption class="p-4 text-sm font-medium text-neutral-700"${_scopeId}> Area pelayanan kelurahan </figcaption></figure></div></div></section><section class="py-14 sm:py-20"${_scopeId}><div class="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_.7fr] lg:px-8"${_scopeId}><div${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600"${_scopeId}>Pimpinan Kelurahan</p><h2 class="mt-3 text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl"${_scopeId}> Lurah Kelurahan Tobek Godang </h2></div><figure class="relative isolate flex justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-primary-50 via-white to-neutral-100 pt-8"${_scopeId}><img src="/images/profil-kelurahan/lurah.png" alt="Potret Lurah Kelurahan Tobek Godang" class="relative h-[22rem] w-auto object-contain object-bottom sm:h-[28rem]" loading="lazy"${_scopeId}></figure></div></section></div>`);
          } else {
            return [
              createVNode("div", null, [
                createVNode("section", { class: "relative overflow-hidden bg-neutral-950 py-16 text-white sm:py-24" }, [
                  createVNode("div", { class: "absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(99,102,241,.22),transparent_32%)]" }),
                  createVNode("div", { class: "relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" }, [
                    createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.22em] text-primary-300" }, "Profil Publik"),
                    createVNode("h1", { class: "mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl" }, " Kelurahan Tobek Godang "),
                    createVNode("p", { class: "mt-5 max-w-2xl text-lg leading-8 text-neutral-300" }, " Melayani masyarakat melalui pelayanan administrasi yang terbuka, mudah diakses, dan transparan. ")
                  ])
                ]),
                createVNode("section", { class: "mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_.8fr] lg:px-8 lg:py-20" }, [
                  createVNode("div", null, [
                    createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-600" }, "Tentang Kelurahan"),
                    createVNode("h2", { class: "mt-3 text-3xl font-bold tracking-tight sm:text-4xl" }, " Pusat layanan pemerintahan dan informasi warga. "),
                    createVNode("p", { class: "mt-5 leading-8 text-neutral-600" }, " Portal ini mempermudah warga memperoleh informasi pelayanan dan mengikuti proses pengajuan surat secara bertahap. ")
                  ]),
                  createVNode("div", { class: "rounded-3xl border border-neutral-200 bg-surface-50 p-7 shadow-sm" }, [
                    createVNode("p", { class: "text-sm font-bold text-neutral-900" }, "Layanan Daring & Tatap Muka"),
                    createVNode("p", { class: "mt-3 text-sm leading-6 text-neutral-600" }, " Pengajuan surat daring dapat dibuat kapan saja melalui portal warga. Verifikasi berkas dan pelayanan tatap muka dilaksanakan di Kantor Kelurahan Tobek Godang pada hari kerja. "),
                    createVNode("p", { class: "mt-6 text-sm font-bold text-neutral-900" }, "Petunjuk Kunjungan"),
                    createVNode("p", { class: "mt-3 text-sm leading-6 text-neutral-600" }, " Siapkan identitas asli serta nomor pengajuan yang tertera di halaman riwayat surat saat mengambil dokumen atau berkonsultasi dengan petugas kelurahan. "),
                    hasContactInfo.value ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "mt-6 border-t border-neutral-200 pt-5"
                    }, [
                      createVNode("p", { class: "text-sm font-bold text-neutral-900" }, "Kontak & Layanan"),
                      createVNode("dl", { class: "mt-3 space-y-2 text-sm text-neutral-700" }, [
                        ((_e = kelurahan.value.address) == null ? void 0 : _e.trim()) ? (openBlock(), createBlock("div", { key: 0 }, [
                          createVNode("dt", { class: "text-xs font-semibold uppercase tracking-wide text-neutral-500" }, "Alamat"),
                          createVNode("dd", { class: "mt-0.5" }, toDisplayString(kelurahan.value.address), 1)
                        ])) : createCommentVNode("", true),
                        ((_f = kelurahan.value.hours) == null ? void 0 : _f.trim()) ? (openBlock(), createBlock("div", { key: 1 }, [
                          createVNode("dt", { class: "text-xs font-semibold uppercase tracking-wide text-neutral-500" }, "Jam Layanan"),
                          createVNode("dd", { class: "mt-0.5" }, toDisplayString(kelurahan.value.hours), 1)
                        ])) : createCommentVNode("", true),
                        ((_g = kelurahan.value.phone) == null ? void 0 : _g.trim()) ? (openBlock(), createBlock("div", { key: 2 }, [
                          createVNode("dt", { class: "text-xs font-semibold uppercase tracking-wide text-neutral-500" }, "Telepon"),
                          createVNode("dd", { class: "mt-0.5" }, toDisplayString(kelurahan.value.phone), 1)
                        ])) : createCommentVNode("", true),
                        ((_h = kelurahan.value.email) == null ? void 0 : _h.trim()) ? (openBlock(), createBlock("div", { key: 3 }, [
                          createVNode("dt", { class: "text-xs font-semibold uppercase tracking-wide text-neutral-500" }, "Email"),
                          createVNode("dd", { class: "mt-0.5 break-all" }, toDisplayString(kelurahan.value.email), 1)
                        ])) : createCommentVNode("", true)
                      ])
                    ])) : createCommentVNode("", true)
                  ])
                ]),
                createVNode("section", { class: "bg-neutral-50 py-14 sm:py-20" }, [
                  createVNode("div", { class: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" }, [
                    createVNode("div", { class: "mb-8 max-w-2xl" }, [
                      createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-600" }, "Dokumentasi"),
                      createVNode("h2", { class: "mt-3 text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl" }, " Kantor Kelurahan Tobek Godang ")
                    ]),
                    createVNode("div", { class: "grid gap-6 md:grid-cols-2" }, [
                      createVNode("figure", { class: "overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm" }, [
                        createVNode("img", {
                          src: "/images/profil-kelurahan/kantor-depan.jpg",
                          alt: "Tampak depan kantor Kelurahan Tobek Godang",
                          class: "aspect-[4/3] w-full object-cover",
                          loading: "lazy"
                        }),
                        createVNode("figcaption", { class: "p-4 text-sm font-medium text-neutral-700" }, " Tampak depan kantor kelurahan ")
                      ]),
                      createVNode("figure", { class: "overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm" }, [
                        createVNode("img", {
                          src: "/images/profil-kelurahan/kantor-samping.jpg",
                          alt: "Area kantor Kelurahan Tobek Godang dari sisi lain",
                          class: "aspect-[4/3] w-full object-cover",
                          loading: "lazy"
                        }),
                        createVNode("figcaption", { class: "p-4 text-sm font-medium text-neutral-700" }, " Area pelayanan kelurahan ")
                      ])
                    ])
                  ])
                ]),
                createVNode("section", { class: "py-14 sm:py-20" }, [
                  createVNode("div", { class: "mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_.7fr] lg:px-8" }, [
                    createVNode("div", null, [
                      createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-600" }, "Pimpinan Kelurahan"),
                      createVNode("h2", { class: "mt-3 text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl" }, " Lurah Kelurahan Tobek Godang ")
                    ]),
                    createVNode("figure", { class: "relative isolate flex justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-primary-50 via-white to-neutral-100 pt-8" }, [
                      createVNode("img", {
                        src: "/images/profil-kelurahan/lurah.png",
                        alt: "Potret Lurah Kelurahan Tobek Godang",
                        class: "relative h-[22rem] w-auto object-contain object-bottom sm:h-[28rem]",
                        loading: "lazy"
                      })
                    ])
                  ])
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/PortalProfile.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
