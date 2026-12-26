import { defineComponent, computed, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList } from "vue/server-renderer";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-BTS35VOl.js";
import { usePage, Head, Link } from "@inertiajs/vue3";
import "./presentation-BQSfbNcE.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Show",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const requirement = computed(() => page.props.persyaratan);
    const relatedLetterTypes = computed(() => {
      var _a;
      return ((_a = requirement.value) == null ? void 0 : _a.jenis_surats) ?? [];
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Detail Persyaratan" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h1 class="section-title"${_scopeId}>Detail Persyaratan</h1>`);
          } else {
            return [
              createVNode("h1", { class: "section-title" }, "Detail Persyaratan")
            ];
          }
        }),
        description: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="section-subtitle"${_scopeId}>Informasi dokumen persyaratan beserta jenis surat yang menggunakannya.</p>`);
          } else {
            return [
              createVNode("p", { class: "section-subtitle" }, "Informasi dokumen persyaratan beserta jenis surat yang menggunakannya.")
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="mx-auto max-w-2xl"${_scopeId}><div class="card-base p-6 sm:p-8"${_scopeId}><dl class="space-y-6"${_scopeId}><div${_scopeId}><dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}>Nama Persyaratan</dt><dd class="mt-2 text-2xl font-bold text-neutral-900"${_scopeId}>${ssrInterpolate(requirement.value.name)}</dd></div><div${_scopeId}><dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}> Digunakan oleh Jenis Surat (${ssrInterpolate(relatedLetterTypes.value.length)}) </dt><dd class="mt-2"${_scopeId}>`);
            if (relatedLetterTypes.value.length > 0) {
              _push2(`<ul class="flex flex-wrap gap-2"${_scopeId}><!--[-->`);
              ssrRenderList(relatedLetterTypes.value, (letterType) => {
                _push2(`<li${_scopeId}>`);
                _push2(ssrRenderComponent(unref(Link), {
                  href: _ctx.route("jenis-surats.show", letterType.id),
                  class: "badge-primary hover:bg-primary-200"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(letterType.name)}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(letterType.name), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</li>`);
              });
              _push2(`<!--]--></ul>`);
            } else {
              _push2(`<p class="text-sm text-neutral-500"${_scopeId}> Persyaratan ini belum digunakan oleh jenis surat mana pun. </p>`);
            }
            _push2(`</dd></div></dl><div class="mt-8 flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:flex-row sm:justify-end"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("persyaratan.index"),
              class: "btn-secondary text-center"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Kembali `);
                } else {
                  return [
                    createTextVNode(" Kembali ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("persyaratan.edit", requirement.value.id),
              class: "btn-primary text-center"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Ubah Persyaratan `);
                } else {
                  return [
                    createTextVNode(" Ubah Persyaratan ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div></div>`);
          } else {
            return [
              createVNode("div", { class: "mx-auto max-w-2xl" }, [
                createVNode("div", { class: "card-base p-6 sm:p-8" }, [
                  createVNode("dl", { class: "space-y-6" }, [
                    createVNode("div", null, [
                      createVNode("dt", { class: "text-xs font-semibold uppercase tracking-wider text-neutral-500" }, "Nama Persyaratan"),
                      createVNode("dd", { class: "mt-2 text-2xl font-bold text-neutral-900" }, toDisplayString(requirement.value.name), 1)
                    ]),
                    createVNode("div", null, [
                      createVNode("dt", { class: "text-xs font-semibold uppercase tracking-wider text-neutral-500" }, " Digunakan oleh Jenis Surat (" + toDisplayString(relatedLetterTypes.value.length) + ") ", 1),
                      createVNode("dd", { class: "mt-2" }, [
                        relatedLetterTypes.value.length > 0 ? (openBlock(), createBlock("ul", {
                          key: 0,
                          class: "flex flex-wrap gap-2"
                        }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(relatedLetterTypes.value, (letterType) => {
                            return openBlock(), createBlock("li", {
                              key: letterType.id
                            }, [
                              createVNode(unref(Link), {
                                href: _ctx.route("jenis-surats.show", letterType.id),
                                class: "badge-primary hover:bg-primary-200"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(letterType.name), 1)
                                ]),
                                _: 2
                              }, 1032, ["href"])
                            ]);
                          }), 128))
                        ])) : (openBlock(), createBlock("p", {
                          key: 1,
                          class: "text-sm text-neutral-500"
                        }, " Persyaratan ini belum digunakan oleh jenis surat mana pun. "))
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "mt-8 flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:flex-row sm:justify-end" }, [
                    createVNode(unref(Link), {
                      href: _ctx.route("persyaratan.index"),
                      class: "btn-secondary text-center"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Kembali ")
                      ]),
                      _: 1
                    }, 8, ["href"]),
                    createVNode(unref(Link), {
                      href: _ctx.route("persyaratan.edit", requirement.value.id),
                      class: "btn-primary text-center"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Ubah Persyaratan ")
                      ]),
                      _: 1
                    }, 8, ["href"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Persyaratan/Show.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
