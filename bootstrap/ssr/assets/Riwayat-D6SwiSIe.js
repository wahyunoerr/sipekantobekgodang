import { defineComponent, computed, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, createCommentVNode, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass } from "vue/server-renderer";
import { usePage, Head, Link } from "@inertiajs/vue3";
import { _ as _sfc_main$1 } from "./PortalLayout-Bc5iRSpX.js";
import { f as formatSubmissionDate, s as statusPresentation } from "./presentation-CDlUkOjs.js";
import "./SiteFooter-RhyNzJQN.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Riwayat",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const pengajuans = computed(() => page.props.pengajuans ?? []);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Riwayat Pengajuan" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="mx-auto max-w-5xl"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("home"),
              class: "mb-5 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-neutral-600 hover:text-primary-700"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`← Beranda`);
                } else {
                  return [
                    createTextVNode("← Beranda")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div class="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"${_scopeId}><div${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600"${_scopeId}>Layanan Surat</p><h1 class="mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"${_scopeId}>Riwayat pengajuan</h1><p class="mt-2 text-sm leading-6 text-neutral-600"${_scopeId}>Lanjutkan draf dan pantau proses pengajuan surat Anda.</p></div>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: `${_ctx.route("home")}#pelayanan`,
              class: "btn-primary w-full shrink-0 sm:w-auto"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Ajukan surat`);
                } else {
                  return [
                    createTextVNode("Ajukan surat")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div><div class="mt-8 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm"${_scopeId}>`);
            if (pengajuans.value.length) {
              _push2(`<div class="border-b border-neutral-200 px-5 py-4 text-sm font-semibold text-neutral-700"${_scopeId}>${ssrInterpolate(pengajuans.value.length)} pengajuan</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<!--[-->`);
            ssrRenderList(pengajuans.value, (item) => {
              var _a, _b, _c, _d;
              _push2(`<div class="flex min-w-0 flex-col gap-4 border-b border-neutral-100 p-5 last:border-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-6"${_scopeId}><div class="min-w-0"${_scopeId}><p class="break-words font-semibold text-neutral-900"${_scopeId}>${ssrInterpolate(((_a = item.jenis_surat) == null ? void 0 : _a.name) || "Jenis surat belum tersedia")}</p><p class="mt-2 text-sm text-neutral-500"${_scopeId}>Dibuat ${ssrInterpolate(unref(formatSubmissionDate)(item.created_at))}</p></div><div class="flex shrink-0 flex-wrap items-center justify-between gap-3 sm:justify-end"${_scopeId}><span class="${ssrRenderClass([((_b = unref(statusPresentation)[item.status]) == null ? void 0 : _b.classes) || "bg-neutral-100 text-neutral-700", "rounded-full px-3 py-1.5 text-xs font-semibold"])}"${_scopeId}>${ssrInterpolate(((_c = unref(statusPresentation)[item.status]) == null ? void 0 : _c.label) || "Status belum tersedia")}</span>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("pengajuan.show", item.id),
                "aria-label": `Lihat detail ${((_d = item.jenis_surat) == null ? void 0 : _d.name) || "pengajuan"}`,
                class: "rounded-lg px-2 py-2 text-sm font-semibold text-primary-700 hover:bg-primary-50"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(item.status === "draft" ? "Lanjutkan draf" : "Lihat detail")} →`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(item.status === "draft" ? "Lanjutkan draf" : "Lihat detail") + " →", 1)
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(`</div></div>`);
            });
            _push2(`<!--]-->`);
            if (!pengajuans.value.length) {
              _push2(`<div class="px-5 py-12 text-center sm:py-16"${_scopeId}><div class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-600"${_scopeId}><svg aria-hidden="true" class="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 3h7l5 5v13H5V3h2zm7 0v5h5M8 12h8M8 16h5"${_scopeId}></path></svg></div><h2 class="mt-5 text-lg font-semibold text-neutral-900"${_scopeId}>Belum ada pengajuan surat</h2><p class="mx-auto mt-2 max-w-sm text-sm leading-6 text-neutral-600"${_scopeId}>Pilih layanan yang dibutuhkan untuk mulai membuat pengajuan.</p>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: `${_ctx.route("home")}#pelayanan`,
                class: "btn-primary mt-6 w-full sm:w-auto"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`Pilih layanan surat`);
                  } else {
                    return [
                      createTextVNode("Pilih layanan surat")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "mx-auto max-w-5xl" }, [
                createVNode(unref(Link), {
                  href: _ctx.route("home"),
                  class: "mb-5 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-neutral-600 hover:text-primary-700"
                }, {
                  default: withCtx(() => [
                    createTextVNode("← Beranda")
                  ]),
                  _: 1
                }, 8, ["href"]),
                createVNode("div", { class: "flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between" }, [
                  createVNode("div", null, [
                    createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-600" }, "Layanan Surat"),
                    createVNode("h1", { class: "mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl" }, "Riwayat pengajuan"),
                    createVNode("p", { class: "mt-2 text-sm leading-6 text-neutral-600" }, "Lanjutkan draf dan pantau proses pengajuan surat Anda.")
                  ]),
                  createVNode(unref(Link), {
                    href: `${_ctx.route("home")}#pelayanan`,
                    class: "btn-primary w-full shrink-0 sm:w-auto"
                  }, {
                    default: withCtx(() => [
                      createTextVNode("Ajukan surat")
                    ]),
                    _: 1
                  }, 8, ["href"])
                ]),
                createVNode("div", { class: "mt-8 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm" }, [
                  pengajuans.value.length ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "border-b border-neutral-200 px-5 py-4 text-sm font-semibold text-neutral-700"
                  }, toDisplayString(pengajuans.value.length) + " pengajuan", 1)) : createCommentVNode("", true),
                  (openBlock(true), createBlock(Fragment, null, renderList(pengajuans.value, (item) => {
                    var _a, _b, _c, _d;
                    return openBlock(), createBlock("div", {
                      key: item.id,
                      class: "flex min-w-0 flex-col gap-4 border-b border-neutral-100 p-5 last:border-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-6"
                    }, [
                      createVNode("div", { class: "min-w-0" }, [
                        createVNode("p", { class: "break-words font-semibold text-neutral-900" }, toDisplayString(((_a = item.jenis_surat) == null ? void 0 : _a.name) || "Jenis surat belum tersedia"), 1),
                        createVNode("p", { class: "mt-2 text-sm text-neutral-500" }, "Dibuat " + toDisplayString(unref(formatSubmissionDate)(item.created_at)), 1)
                      ]),
                      createVNode("div", { class: "flex shrink-0 flex-wrap items-center justify-between gap-3 sm:justify-end" }, [
                        createVNode("span", {
                          class: ["rounded-full px-3 py-1.5 text-xs font-semibold", ((_b = unref(statusPresentation)[item.status]) == null ? void 0 : _b.classes) || "bg-neutral-100 text-neutral-700"]
                        }, toDisplayString(((_c = unref(statusPresentation)[item.status]) == null ? void 0 : _c.label) || "Status belum tersedia"), 3),
                        createVNode(unref(Link), {
                          href: _ctx.route("pengajuan.show", item.id),
                          "aria-label": `Lihat detail ${((_d = item.jenis_surat) == null ? void 0 : _d.name) || "pengajuan"}`,
                          class: "rounded-lg px-2 py-2 text-sm font-semibold text-primary-700 hover:bg-primary-50"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(item.status === "draft" ? "Lanjutkan draf" : "Lihat detail") + " →", 1)
                          ]),
                          _: 2
                        }, 1032, ["href", "aria-label"])
                      ])
                    ]);
                  }), 128)),
                  !pengajuans.value.length ? (openBlock(), createBlock("div", {
                    key: 1,
                    class: "px-5 py-12 text-center sm:py-16"
                  }, [
                    createVNode("div", { class: "mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-600" }, [
                      (openBlock(), createBlock("svg", {
                        "aria-hidden": "true",
                        class: "h-7 w-7",
                        fill: "none",
                        stroke: "currentColor",
                        viewBox: "0 0 24 24"
                      }, [
                        createVNode("path", {
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          "stroke-width": "1.5",
                          d: "M7 3h7l5 5v13H5V3h2zm7 0v5h5M8 12h8M8 16h5"
                        })
                      ]))
                    ]),
                    createVNode("h2", { class: "mt-5 text-lg font-semibold text-neutral-900" }, "Belum ada pengajuan surat"),
                    createVNode("p", { class: "mx-auto mt-2 max-w-sm text-sm leading-6 text-neutral-600" }, "Pilih layanan yang dibutuhkan untuk mulai membuat pengajuan."),
                    createVNode(unref(Link), {
                      href: `${_ctx.route("home")}#pelayanan`,
                      class: "btn-primary mt-6 w-full sm:w-auto"
                    }, {
                      default: withCtx(() => [
                        createTextVNode("Pilih layanan surat")
                      ]),
                      _: 1
                    }, 8, ["href"])
                  ])) : createCommentVNode("", true)
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Pengajuan/Riwayat.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
