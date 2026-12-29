import { defineComponent, computed, unref, withCtx, createTextVNode, createVNode, openBlock, createBlock, Fragment, renderList, toDisplayString, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderAttr } from "vue/server-renderer";
import { _ as _sfc_main$1 } from "./PortalLayout-CIC1WI53.js";
import { usePage, Head, Link } from "@inertiajs/vue3";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "FormulirPengantar",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const forms = computed(() => {
      return page.props.forms ?? [];
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Formulir Pengantar RT/RW" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="mx-auto max-w-6xl space-y-8"${_scopeId}><header class="rounded-2xl border border-primary-100 bg-gradient-to-br from-primary-50/80 via-white to-white p-6 shadow-sm sm:p-8"${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600"${_scopeId}> Unduhan Resmi · Kelurahan Tobekgodang </p><h1 class="mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"${_scopeId}> Formulir Pengantar RT/RW </h1><p class="mt-2 max-w-3xl text-sm leading-6 text-neutral-600"${_scopeId}> Unduh formulir kosong berformat <strong${_scopeId}>Word (.docx)</strong> berikut, cetak dan lengkapi tanda tangan Ketua RT/RW, lalu unggah saat mengajukan surat secara daring di SIPEKANTOBEKGODANG. </p><div class="mt-5 flex flex-wrap gap-3"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: `${_ctx.route("home")}#pelayanan`,
              class: "btn-primary btn-sm"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Ajukan Surat Online `);
                } else {
                  return [
                    createTextVNode(" Ajukan Surat Online ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("home"),
              class: "btn-outline btn-sm"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Kembali ke Beranda `);
                } else {
                  return [
                    createTextVNode(" Kembali ke Beranda ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></header><section aria-label="Daftar formulir pengantar RT/RW" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"${_scopeId}><!--[-->`);
            ssrRenderList(forms.value, (item) => {
              _push2(`<article class="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5 shadow-sm transition hover:border-primary-200 hover:shadow-md"${_scopeId}><div${_scopeId}><div class="flex items-start justify-between gap-3"${_scopeId}><div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-700"${_scopeId}><svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"${_scopeId}></path></svg></div><span class="rounded-full bg-neutral-100 px-2.5 py-0.5 text-[11px] font-semibold text-neutral-600"${_scopeId}> DOCX · ${ssrInterpolate(item.size_label)}</span></div><h2 class="mt-4 text-base font-bold text-neutral-950"${_scopeId}>${ssrInterpolate(item.title)}</h2><p class="mt-2 text-sm leading-6 text-neutral-600"${_scopeId}>${ssrInterpolate(item.description)}</p><div class="mt-4 flex flex-wrap gap-1.5"${_scopeId}><!--[-->`);
              ssrRenderList(item.for_letters, (letter) => {
                _push2(`<span class="rounded-md bg-neutral-50 px-2 py-0.5 text-[11px] font-medium text-neutral-700 ring-1 ring-neutral-200"${_scopeId}>${ssrInterpolate(letter)}</span>`);
              });
              _push2(`<!--]--></div></div><div class="mt-5 border-t border-neutral-100 pt-4"${_scopeId}><a${ssrRenderAttr("href", item.url)}${ssrRenderAttr("download", item.filename)} class="btn-primary inline-flex w-full items-center justify-center gap-2 py-2.5 text-sm font-semibold"${_scopeId}><svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V4"${_scopeId}></path></svg> Unduh Formulir </a></div></article>`);
            });
            _push2(`<!--]--></section></div>`);
          } else {
            return [
              createVNode("div", { class: "mx-auto max-w-6xl space-y-8" }, [
                createVNode("header", { class: "rounded-2xl border border-primary-100 bg-gradient-to-br from-primary-50/80 via-white to-white p-6 shadow-sm sm:p-8" }, [
                  createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-600" }, " Unduhan Resmi · Kelurahan Tobekgodang "),
                  createVNode("h1", { class: "mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl" }, " Formulir Pengantar RT/RW "),
                  createVNode("p", { class: "mt-2 max-w-3xl text-sm leading-6 text-neutral-600" }, [
                    createTextVNode(" Unduh formulir kosong berformat "),
                    createVNode("strong", null, "Word (.docx)"),
                    createTextVNode(" berikut, cetak dan lengkapi tanda tangan Ketua RT/RW, lalu unggah saat mengajukan surat secara daring di SIPEKANTOBEKGODANG. ")
                  ]),
                  createVNode("div", { class: "mt-5 flex flex-wrap gap-3" }, [
                    createVNode(unref(Link), {
                      href: `${_ctx.route("home")}#pelayanan`,
                      class: "btn-primary btn-sm"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Ajukan Surat Online ")
                      ]),
                      _: 1
                    }, 8, ["href"]),
                    createVNode(unref(Link), {
                      href: _ctx.route("home"),
                      class: "btn-outline btn-sm"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Kembali ke Beranda ")
                      ]),
                      _: 1
                    }, 8, ["href"])
                  ])
                ]),
                createVNode("section", {
                  "aria-label": "Daftar formulir pengantar RT/RW",
                  class: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
                }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(forms.value, (item) => {
                    return openBlock(), createBlock("article", {
                      key: item.slug,
                      class: "flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5 shadow-sm transition hover:border-primary-200 hover:shadow-md"
                    }, [
                      createVNode("div", null, [
                        createVNode("div", { class: "flex items-start justify-between gap-3" }, [
                          createVNode("div", { class: "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-700" }, [
                            (openBlock(), createBlock("svg", {
                              class: "h-5 w-5",
                              fill: "none",
                              stroke: "currentColor",
                              viewBox: "0 0 24 24",
                              "aria-hidden": "true"
                            }, [
                              createVNode("path", {
                                "stroke-linecap": "round",
                                "stroke-linejoin": "round",
                                "stroke-width": "2",
                                d: "M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                              })
                            ]))
                          ]),
                          createVNode("span", { class: "rounded-full bg-neutral-100 px-2.5 py-0.5 text-[11px] font-semibold text-neutral-600" }, " DOCX · " + toDisplayString(item.size_label), 1)
                        ]),
                        createVNode("h2", { class: "mt-4 text-base font-bold text-neutral-950" }, toDisplayString(item.title), 1),
                        createVNode("p", { class: "mt-2 text-sm leading-6 text-neutral-600" }, toDisplayString(item.description), 1),
                        createVNode("div", { class: "mt-4 flex flex-wrap gap-1.5" }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(item.for_letters, (letter) => {
                            return openBlock(), createBlock("span", {
                              key: letter,
                              class: "rounded-md bg-neutral-50 px-2 py-0.5 text-[11px] font-medium text-neutral-700 ring-1 ring-neutral-200"
                            }, toDisplayString(letter), 1);
                          }), 128))
                        ])
                      ]),
                      createVNode("div", { class: "mt-5 border-t border-neutral-100 pt-4" }, [
                        createVNode("a", {
                          href: item.url,
                          download: item.filename,
                          class: "btn-primary inline-flex w-full items-center justify-center gap-2 py-2.5 text-sm font-semibold"
                        }, [
                          (openBlock(), createBlock("svg", {
                            class: "h-4 w-4",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24",
                            "aria-hidden": "true"
                          }, [
                            createVNode("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              "stroke-width": "2",
                              d: "M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V4"
                            })
                          ])),
                          createTextVNode(" Unduh Formulir ")
                        ], 8, ["href", "download"])
                      ])
                    ]);
                  }), 128))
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/FormulirPengantar.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
