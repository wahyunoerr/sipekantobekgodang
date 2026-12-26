import { defineComponent, computed, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, Fragment, renderList, createCommentVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderClass } from "vue/server-renderer";
import { usePage, Head, Link } from "@inertiajs/vue3";
import { _ as _sfc_main$1 } from "./PortalLayout-CmYKpv4R.js";
import { s as statusPresentation, f as formatSubmissionDate } from "./presentation-BQSfbNcE.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Welcome",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const letterTypes = computed(() => {
      return page.props.jenisSurats ?? [];
    });
    const myApplications = computed(() => {
      return page.props.pengajuanSaya ?? [];
    });
    const latestApplications = computed(() => myApplications.value.slice(0, 3));
    const authUser = computed(() => {
      var _a;
      return ((_a = page.props.auth) == null ? void 0 : _a.user) ?? null;
    });
    const serviceCards = computed(() => [
      {
        title: "Profil Kelurahan",
        text: "Identitas, wilayah, dan informasi kelurahan.",
        href: route("public.profile")
      },
      {
        title: "Pengajuan Surat",
        text: "Layanan administrasi secara bertahap.",
        href: authUser.value ? route("pengajuan.riwayat") : `${route("home")}#pelayanan`
      },
      {
        title: "Berita",
        text: "Pengumuman dan informasi publik.",
        href: route("public.news")
      },
      {
        title: "Kegiatan",
        text: "Kegiatan dan aktivitas pelayanan.",
        href: route("public.activities")
      }
    ]);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-white text-neutral-900" }, _attrs))}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Layanan Pengajuan Surat" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, { "full-bleed": "" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div${_scopeId}><section class="border-b border-neutral-200 bg-[#f3f6fb] text-neutral-950"${_scopeId}><div class="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:min-h-[520px] lg:grid-cols-[1fr_320px] lg:items-center lg:px-8 lg:py-18"${_scopeId}><div class="max-w-4xl"${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.24em] text-primary-700"${_scopeId}> Portal Kelurahan Tobek Godang </p><h1 class="mt-5 max-w-4xl font-serif text-5xl leading-[1.02] tracking-tight text-neutral-950 sm:text-6xl lg:text-[78px]"${_scopeId}> Layanan administrasi dan informasi warga. </h1><p class="mt-6 max-w-2xl text-lg leading-8 text-neutral-600"${_scopeId}> Akses profil kelurahan, informasi kegiatan, dan pengajuan surat melalui satu layanan resmi. </p><div class="mt-9 flex flex-col gap-3 sm:flex-row"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: `${_ctx.route("home")}#pelayanan`,
              class: "inline-flex min-h-12 items-center justify-center rounded-md bg-primary-600 px-6 text-sm font-bold text-white transition hover:bg-primary-700"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Ajukan Surat `);
                } else {
                  return [
                    createTextVNode(" Ajukan Surat ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("public.profile"),
              class: "inline-flex min-h-12 items-center justify-center rounded-md border border-neutral-300 bg-white px-6 text-sm font-bold text-neutral-900 transition hover:border-neutral-400"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Profil Kelurahan `);
                } else {
                  return [
                    createTextVNode(" Profil Kelurahan ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div><div class="hidden justify-end lg:flex"${_scopeId}><img src="/tobekgodang.png" alt="Logo Kelurahan Tobek Godang" class="h-auto w-72 object-contain lg:w-80"${_scopeId}></div></div></section>`);
            if (authUser.value && latestApplications.value.length > 0) {
              _push2(`<section class="border-b border-neutral-200 bg-white"${_scopeId}><div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"${_scopeId}><div class="flex flex-wrap items-center justify-between gap-3"${_scopeId}><div${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600"${_scopeId}>Aktivitas Anda</p><h2 class="mt-1 text-2xl font-bold tracking-tight text-neutral-950"${_scopeId}>Pengajuan Terakhir Anda</h2></div>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("pengajuan.riwayat"),
                class: "text-sm font-bold text-primary-600 hover:text-primary-700"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` Lihat semua riwayat → `);
                  } else {
                    return [
                      createTextVNode(" Lihat semua riwayat → ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div><div class="mt-5 grid gap-4 md:grid-cols-3"${_scopeId}><!--[-->`);
              ssrRenderList(latestApplications.value, (application) => {
                var _a, _b, _c;
                _push2(`<article class="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-surface-50 p-5"${_scopeId}><div${_scopeId}><div class="flex items-start justify-between gap-2"${_scopeId}><h3 class="font-semibold text-neutral-950"${_scopeId}>${ssrInterpolate(((_a = application.jenis_surat) == null ? void 0 : _a.name) || "Pengajuan surat")}</h3><span class="${ssrRenderClass([((_b = unref(statusPresentation)[application.status]) == null ? void 0 : _b.classes) || "bg-neutral-100 text-neutral-700", "shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold"])}"${_scopeId}>${ssrInterpolate(((_c = unref(statusPresentation)[application.status]) == null ? void 0 : _c.label) || application.status)}</span></div>`);
                if (application.nomor_surat) {
                  _push2(`<p class="mt-2 font-mono text-xs text-neutral-600"${_scopeId}>${ssrInterpolate(application.nomor_surat)}</p>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`<p class="mt-2 text-xs text-neutral-500"${_scopeId}>${ssrInterpolate(unref(formatSubmissionDate)(application.created_at))}</p></div>`);
                _push2(ssrRenderComponent(unref(Link), {
                  href: _ctx.route("pengajuan.show", application.id),
                  class: "mt-4 inline-flex text-sm font-semibold text-primary-700 hover:text-primary-800"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(application.status === "draft" ? "Lanjutkan draf" : "Lihat detail")} → `);
                    } else {
                      return [
                        createTextVNode(toDisplayString(application.status === "draft" ? "Lanjutkan draf" : "Lihat detail") + " → ", 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</article>`);
              });
              _push2(`<!--]--></div></div></section>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<section class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"${_scopeId}><div class="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-end"${_scopeId}><div${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600"${_scopeId}>Profil Kelurahan</p><h2 class="mt-3 text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl"${_scopeId}> Informasi dan pelayanan kelurahan. </h2></div><p class="max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg"${_scopeId}> Portal Kelurahan Tobek Godang menghadirkan akses informasi, kegiatan, dan layanan administrasi yang jelas, rapi, serta mudah diikuti. </p></div></section><section id="pelayanan" class="border-y border-neutral-200 bg-surface-50"${_scopeId}><div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"${_scopeId}><div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"${_scopeId}><div${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600"${_scopeId}>Layanan Publik</p><h2 class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"${_scopeId}>Apa yang dapat Anda lakukan?</h2></div>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("public.profile"),
              class: "text-sm font-bold text-primary-600"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Profil kelurahan → `);
                } else {
                  return [
                    createTextVNode(" Profil kelurahan → ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div><div class="mt-8 grid border-y border-neutral-300 sm:grid-cols-2 lg:grid-cols-4"${_scopeId}><!--[-->`);
            ssrRenderList(serviceCards.value, (service, index) => {
              _push2(`<article class="${ssrRenderClass([
                "group px-5 py-7 sm:px-6 lg:px-7",
                index < 3 ? "border-b border-neutral-300 lg:border-b-0 lg:border-r" : "",
                index === 1 ? "sm:border-r-0 lg:border-r" : ""
              ])}"${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-700"${_scopeId}>0${ssrInterpolate(index + 1)}</p><h3 class="mt-5 text-xl font-bold text-neutral-950"${_scopeId}>${ssrInterpolate(service.title)}</h3><p class="mt-3 min-h-12 text-sm leading-6 text-neutral-600"${_scopeId}>${ssrInterpolate(service.text)}</p>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: service.href,
                class: "mt-5 inline-flex border-b border-neutral-950 pb-1 text-sm font-bold text-neutral-950"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` Buka `);
                  } else {
                    return [
                      createTextVNode(" Buka ")
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(`</article>`);
            });
            _push2(`<!--]--></div></div></section><section class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"${_scopeId}><div class="flex items-end justify-between gap-4"${_scopeId}><div${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600"${_scopeId}>Administrasi</p><h2 class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"${_scopeId}>Jenis surat tersedia</h2></div>`);
            if (authUser.value) {
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("pengajuan.riwayat"),
                class: "hidden text-sm font-bold text-primary-600 sm:block"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` Lihat riwayat `);
                  } else {
                    return [
                      createTextVNode(" Lihat riwayat ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"${_scopeId}><!--[-->`);
            ssrRenderList(letterTypes.value, (letterType) => {
              var _a, _b;
              _push2(`<article class="group rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary-200 hover:shadow-md"${_scopeId}><div class="flex items-start justify-between gap-4"${_scopeId}><div${_scopeId}><h3 class="font-bold text-neutral-950"${_scopeId}>${ssrInterpolate(letterType.name)}</h3><p class="mt-1 text-sm text-neutral-500"${_scopeId}>${ssrInterpolate(((_a = letterType.form) == null ? void 0 : _a.name) || "Form pelayanan")}</p></div><span class="rounded-full bg-primary-50 px-2.5 py-1 text-xs font-bold text-primary-700"${_scopeId}>${ssrInterpolate(((_b = letterType.persyaratans) == null ? void 0 : _b.length) || 0)} berkas </span></div>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("pengajuan.create", letterType.id),
                class: "mt-6 inline-flex w-full justify-center rounded-xl bg-neutral-950 px-4 py-3 text-sm font-bold text-white transition group-hover:bg-primary-600"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` Ajukan surat `);
                  } else {
                    return [
                      createTextVNode(" Ajukan surat ")
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(`</article>`);
            });
            _push2(`<!--]-->`);
            if (letterTypes.value.length === 0) {
              _push2(`<div class="col-span-full rounded-2xl border border-dashed border-neutral-300 bg-surface-50 py-12 text-center text-neutral-500"${_scopeId}> Jenis surat belum tersedia dari dashboard admin. </div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></section><section class="border-t border-neutral-300"${_scopeId}><div class="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[.65fr_1.35fr] lg:px-8 lg:py-20"${_scopeId}><div${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-700"${_scopeId}>Informasi Terbaru</p><h2 class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"${_scopeId}>Pelayanan dan informasi</h2></div><div class="divide-y divide-neutral-300 border-y border-neutral-300"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("public.news"),
              class: "flex items-center justify-between gap-4 py-5"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div${_scopeId2}><p class="text-xs uppercase tracking-[0.14em] text-neutral-500"${_scopeId2}>Berita</p><p class="mt-1 font-bold"${_scopeId2}>Pengumuman dan informasi kelurahan</p></div><span class="text-xl" aria-hidden="true"${_scopeId2}>↗</span>`);
                } else {
                  return [
                    createVNode("div", null, [
                      createVNode("p", { class: "text-xs uppercase tracking-[0.14em] text-neutral-500" }, "Berita"),
                      createVNode("p", { class: "mt-1 font-bold" }, "Pengumuman dan informasi kelurahan")
                    ]),
                    createVNode("span", {
                      class: "text-xl",
                      "aria-hidden": "true"
                    }, "↗")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("public.activities"),
              class: "flex items-center justify-between gap-4 py-5"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div${_scopeId2}><p class="text-xs uppercase tracking-[0.14em] text-neutral-500"${_scopeId2}>Kegiatan</p><p class="mt-1 font-bold"${_scopeId2}>Kegiatan dan aktivitas pelayanan warga</p></div><span class="text-xl" aria-hidden="true"${_scopeId2}>↗</span>`);
                } else {
                  return [
                    createVNode("div", null, [
                      createVNode("p", { class: "text-xs uppercase tracking-[0.14em] text-neutral-500" }, "Kegiatan"),
                      createVNode("p", { class: "mt-1 font-bold" }, "Kegiatan dan aktivitas pelayanan warga")
                    ]),
                    createVNode("span", {
                      class: "text-xl",
                      "aria-hidden": "true"
                    }, "↗")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div></section></div>`);
          } else {
            return [
              createVNode("div", null, [
                createVNode("section", { class: "border-b border-neutral-200 bg-[#f3f6fb] text-neutral-950" }, [
                  createVNode("div", { class: "mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:min-h-[520px] lg:grid-cols-[1fr_320px] lg:items-center lg:px-8 lg:py-18" }, [
                    createVNode("div", { class: "max-w-4xl" }, [
                      createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.24em] text-primary-700" }, " Portal Kelurahan Tobek Godang "),
                      createVNode("h1", { class: "mt-5 max-w-4xl font-serif text-5xl leading-[1.02] tracking-tight text-neutral-950 sm:text-6xl lg:text-[78px]" }, " Layanan administrasi dan informasi warga. "),
                      createVNode("p", { class: "mt-6 max-w-2xl text-lg leading-8 text-neutral-600" }, " Akses profil kelurahan, informasi kegiatan, dan pengajuan surat melalui satu layanan resmi. "),
                      createVNode("div", { class: "mt-9 flex flex-col gap-3 sm:flex-row" }, [
                        createVNode(unref(Link), {
                          href: `${_ctx.route("home")}#pelayanan`,
                          class: "inline-flex min-h-12 items-center justify-center rounded-md bg-primary-600 px-6 text-sm font-bold text-white transition hover:bg-primary-700"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(" Ajukan Surat ")
                          ]),
                          _: 1
                        }, 8, ["href"]),
                        createVNode(unref(Link), {
                          href: _ctx.route("public.profile"),
                          class: "inline-flex min-h-12 items-center justify-center rounded-md border border-neutral-300 bg-white px-6 text-sm font-bold text-neutral-900 transition hover:border-neutral-400"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(" Profil Kelurahan ")
                          ]),
                          _: 1
                        }, 8, ["href"])
                      ])
                    ]),
                    createVNode("div", { class: "hidden justify-end lg:flex" }, [
                      createVNode("img", {
                        src: "/tobekgodang.png",
                        alt: "Logo Kelurahan Tobek Godang",
                        class: "h-auto w-72 object-contain lg:w-80"
                      })
                    ])
                  ])
                ]),
                authUser.value && latestApplications.value.length > 0 ? (openBlock(), createBlock("section", {
                  key: 0,
                  class: "border-b border-neutral-200 bg-white"
                }, [
                  createVNode("div", { class: "mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8" }, [
                    createVNode("div", { class: "flex flex-wrap items-center justify-between gap-3" }, [
                      createVNode("div", null, [
                        createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-600" }, "Aktivitas Anda"),
                        createVNode("h2", { class: "mt-1 text-2xl font-bold tracking-tight text-neutral-950" }, "Pengajuan Terakhir Anda")
                      ]),
                      createVNode(unref(Link), {
                        href: _ctx.route("pengajuan.riwayat"),
                        class: "text-sm font-bold text-primary-600 hover:text-primary-700"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(" Lihat semua riwayat → ")
                        ]),
                        _: 1
                      }, 8, ["href"])
                    ]),
                    createVNode("div", { class: "mt-5 grid gap-4 md:grid-cols-3" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(latestApplications.value, (application) => {
                        var _a, _b, _c;
                        return openBlock(), createBlock("article", {
                          key: application.id,
                          class: "flex flex-col justify-between rounded-2xl border border-neutral-200 bg-surface-50 p-5"
                        }, [
                          createVNode("div", null, [
                            createVNode("div", { class: "flex items-start justify-between gap-2" }, [
                              createVNode("h3", { class: "font-semibold text-neutral-950" }, toDisplayString(((_a = application.jenis_surat) == null ? void 0 : _a.name) || "Pengajuan surat"), 1),
                              createVNode("span", {
                                class: ["shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold", ((_b = unref(statusPresentation)[application.status]) == null ? void 0 : _b.classes) || "bg-neutral-100 text-neutral-700"]
                              }, toDisplayString(((_c = unref(statusPresentation)[application.status]) == null ? void 0 : _c.label) || application.status), 3)
                            ]),
                            application.nomor_surat ? (openBlock(), createBlock("p", {
                              key: 0,
                              class: "mt-2 font-mono text-xs text-neutral-600"
                            }, toDisplayString(application.nomor_surat), 1)) : createCommentVNode("", true),
                            createVNode("p", { class: "mt-2 text-xs text-neutral-500" }, toDisplayString(unref(formatSubmissionDate)(application.created_at)), 1)
                          ]),
                          createVNode(unref(Link), {
                            href: _ctx.route("pengajuan.show", application.id),
                            class: "mt-4 inline-flex text-sm font-semibold text-primary-700 hover:text-primary-800"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(application.status === "draft" ? "Lanjutkan draf" : "Lihat detail") + " → ", 1)
                            ]),
                            _: 2
                          }, 1032, ["href"])
                        ]);
                      }), 128))
                    ])
                  ])
                ])) : createCommentVNode("", true),
                createVNode("section", { class: "mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20" }, [
                  createVNode("div", { class: "grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-end" }, [
                    createVNode("div", null, [
                      createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-600" }, "Profil Kelurahan"),
                      createVNode("h2", { class: "mt-3 text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl" }, " Informasi dan pelayanan kelurahan. ")
                    ]),
                    createVNode("p", { class: "max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg" }, " Portal Kelurahan Tobek Godang menghadirkan akses informasi, kegiatan, dan layanan administrasi yang jelas, rapi, serta mudah diikuti. ")
                  ])
                ]),
                createVNode("section", {
                  id: "pelayanan",
                  class: "border-y border-neutral-200 bg-surface-50"
                }, [
                  createVNode("div", { class: "mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20" }, [
                    createVNode("div", { class: "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between" }, [
                      createVNode("div", null, [
                        createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-600" }, "Layanan Publik"),
                        createVNode("h2", { class: "mt-3 text-3xl font-bold tracking-tight sm:text-4xl" }, "Apa yang dapat Anda lakukan?")
                      ]),
                      createVNode(unref(Link), {
                        href: _ctx.route("public.profile"),
                        class: "text-sm font-bold text-primary-600"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(" Profil kelurahan → ")
                        ]),
                        _: 1
                      }, 8, ["href"])
                    ]),
                    createVNode("div", { class: "mt-8 grid border-y border-neutral-300 sm:grid-cols-2 lg:grid-cols-4" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(serviceCards.value, (service, index) => {
                        return openBlock(), createBlock("article", {
                          key: service.title,
                          class: [
                            "group px-5 py-7 sm:px-6 lg:px-7",
                            index < 3 ? "border-b border-neutral-300 lg:border-b-0 lg:border-r" : "",
                            index === 1 ? "sm:border-r-0 lg:border-r" : ""
                          ]
                        }, [
                          createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-700" }, "0" + toDisplayString(index + 1), 1),
                          createVNode("h3", { class: "mt-5 text-xl font-bold text-neutral-950" }, toDisplayString(service.title), 1),
                          createVNode("p", { class: "mt-3 min-h-12 text-sm leading-6 text-neutral-600" }, toDisplayString(service.text), 1),
                          createVNode(unref(Link), {
                            href: service.href,
                            class: "mt-5 inline-flex border-b border-neutral-950 pb-1 text-sm font-bold text-neutral-950"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(" Buka ")
                            ]),
                            _: 1
                          }, 8, ["href"])
                        ], 2);
                      }), 128))
                    ])
                  ])
                ]),
                createVNode("section", { class: "mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20" }, [
                  createVNode("div", { class: "flex items-end justify-between gap-4" }, [
                    createVNode("div", null, [
                      createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-600" }, "Administrasi"),
                      createVNode("h2", { class: "mt-3 text-3xl font-bold tracking-tight sm:text-4xl" }, "Jenis surat tersedia")
                    ]),
                    authUser.value ? (openBlock(), createBlock(unref(Link), {
                      key: 0,
                      href: _ctx.route("pengajuan.riwayat"),
                      class: "hidden text-sm font-bold text-primary-600 sm:block"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Lihat riwayat ")
                      ]),
                      _: 1
                    }, 8, ["href"])) : createCommentVNode("", true)
                  ]),
                  createVNode("div", { class: "mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(letterTypes.value, (letterType) => {
                      var _a, _b;
                      return openBlock(), createBlock("article", {
                        key: letterType.id,
                        class: "group rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary-200 hover:shadow-md"
                      }, [
                        createVNode("div", { class: "flex items-start justify-between gap-4" }, [
                          createVNode("div", null, [
                            createVNode("h3", { class: "font-bold text-neutral-950" }, toDisplayString(letterType.name), 1),
                            createVNode("p", { class: "mt-1 text-sm text-neutral-500" }, toDisplayString(((_a = letterType.form) == null ? void 0 : _a.name) || "Form pelayanan"), 1)
                          ]),
                          createVNode("span", { class: "rounded-full bg-primary-50 px-2.5 py-1 text-xs font-bold text-primary-700" }, toDisplayString(((_b = letterType.persyaratans) == null ? void 0 : _b.length) || 0) + " berkas ", 1)
                        ]),
                        createVNode(unref(Link), {
                          href: _ctx.route("pengajuan.create", letterType.id),
                          class: "mt-6 inline-flex w-full justify-center rounded-xl bg-neutral-950 px-4 py-3 text-sm font-bold text-white transition group-hover:bg-primary-600"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(" Ajukan surat ")
                          ]),
                          _: 1
                        }, 8, ["href"])
                      ]);
                    }), 128)),
                    letterTypes.value.length === 0 ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "col-span-full rounded-2xl border border-dashed border-neutral-300 bg-surface-50 py-12 text-center text-neutral-500"
                    }, " Jenis surat belum tersedia dari dashboard admin. ")) : createCommentVNode("", true)
                  ])
                ]),
                createVNode("section", { class: "border-t border-neutral-300" }, [
                  createVNode("div", { class: "mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[.65fr_1.35fr] lg:px-8 lg:py-20" }, [
                    createVNode("div", null, [
                      createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-700" }, "Informasi Terbaru"),
                      createVNode("h2", { class: "mt-3 text-3xl font-bold tracking-tight sm:text-4xl" }, "Pelayanan dan informasi")
                    ]),
                    createVNode("div", { class: "divide-y divide-neutral-300 border-y border-neutral-300" }, [
                      createVNode(unref(Link), {
                        href: _ctx.route("public.news"),
                        class: "flex items-center justify-between gap-4 py-5"
                      }, {
                        default: withCtx(() => [
                          createVNode("div", null, [
                            createVNode("p", { class: "text-xs uppercase tracking-[0.14em] text-neutral-500" }, "Berita"),
                            createVNode("p", { class: "mt-1 font-bold" }, "Pengumuman dan informasi kelurahan")
                          ]),
                          createVNode("span", {
                            class: "text-xl",
                            "aria-hidden": "true"
                          }, "↗")
                        ]),
                        _: 1
                      }, 8, ["href"]),
                      createVNode(unref(Link), {
                        href: _ctx.route("public.activities"),
                        class: "flex items-center justify-between gap-4 py-5"
                      }, {
                        default: withCtx(() => [
                          createVNode("div", null, [
                            createVNode("p", { class: "text-xs uppercase tracking-[0.14em] text-neutral-500" }, "Kegiatan"),
                            createVNode("p", { class: "mt-1 font-bold" }, "Kegiatan dan aktivitas pelayanan warga")
                          ]),
                          createVNode("span", {
                            class: "text-xl",
                            "aria-hidden": "true"
                          }, "↗")
                        ]),
                        _: 1
                      }, 8, ["href"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Welcome.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
