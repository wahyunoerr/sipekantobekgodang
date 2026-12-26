import { defineComponent, computed, unref, withCtx, createTextVNode, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from "vue/server-renderer";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-BTS35VOl.js";
import { usePage, Head, Link } from "@inertiajs/vue3";
import "./presentation-BQSfbNcE.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Show",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const formType = computed(() => page.props.jenisForm);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Detail Jenis Form" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h1 class="section-title"${_scopeId}>Detail Jenis Form</h1>`);
          } else {
            return [
              createVNode("h1", { class: "section-title" }, "Detail Jenis Form")
            ];
          }
        }),
        description: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="section-subtitle"${_scopeId}>Informasi lengkap kategori formulir layanan surat.</p>`);
          } else {
            return [
              createVNode("p", { class: "section-subtitle" }, "Informasi lengkap kategori formulir layanan surat.")
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="mx-auto max-w-2xl"${_scopeId}><div class="card-base p-6 sm:p-8"${_scopeId}><dl class="space-y-4"${_scopeId}><div${_scopeId}><dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}>Nama Jenis Form</dt><dd class="mt-2 text-2xl font-bold text-neutral-900"${_scopeId}>${ssrInterpolate(formType.value.name)}</dd></div>`);
            if (typeof formType.value.jenis_surats_count === "number") {
              _push2(`<div${_scopeId}><dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}>Jumlah Jenis Surat</dt><dd class="mt-1"${_scopeId}><span class="badge-neutral"${_scopeId}>${ssrInterpolate(formType.value.jenis_surats_count)} jenis surat</span></dd></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</dl><div class="mt-8 flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:flex-row sm:justify-end"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("jenis-forms.index"),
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
              href: _ctx.route("jenis-forms.edit", formType.value.id),
              class: "btn-primary text-center"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Ubah Jenis Form `);
                } else {
                  return [
                    createTextVNode(" Ubah Jenis Form ")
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
                  createVNode("dl", { class: "space-y-4" }, [
                    createVNode("div", null, [
                      createVNode("dt", { class: "text-xs font-semibold uppercase tracking-wider text-neutral-500" }, "Nama Jenis Form"),
                      createVNode("dd", { class: "mt-2 text-2xl font-bold text-neutral-900" }, toDisplayString(formType.value.name), 1)
                    ]),
                    typeof formType.value.jenis_surats_count === "number" ? (openBlock(), createBlock("div", { key: 0 }, [
                      createVNode("dt", { class: "text-xs font-semibold uppercase tracking-wider text-neutral-500" }, "Jumlah Jenis Surat"),
                      createVNode("dd", { class: "mt-1" }, [
                        createVNode("span", { class: "badge-neutral" }, toDisplayString(formType.value.jenis_surats_count) + " jenis surat", 1)
                      ])
                    ])) : createCommentVNode("", true)
                  ]),
                  createVNode("div", { class: "mt-8 flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:flex-row sm:justify-end" }, [
                    createVNode(unref(Link), {
                      href: _ctx.route("jenis-forms.index"),
                      class: "btn-secondary text-center"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Kembali ")
                      ]),
                      _: 1
                    }, 8, ["href"]),
                    createVNode(unref(Link), {
                      href: _ctx.route("jenis-forms.edit", formType.value.id),
                      class: "btn-primary text-center"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Ubah Jenis Form ")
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/JenisForms/Show.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
