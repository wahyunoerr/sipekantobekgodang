import { defineComponent, unref, withCtx, createTextVNode, createVNode, toDisplayString, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate } from "vue/server-renderer";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-BnQM3YiI.js";
import { usePage, Head, Link } from "@inertiajs/vue3";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Show",
  __ssrInlineRender: true,
  setup(__props) {
    const jenisSurat = usePage().props.jenisSurat;
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Detail Jenis Surat" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Detail Jenis Surat`);
          } else {
            return [
              createTextVNode("Detail Jenis Surat")
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b;
          if (_push2) {
            _push2(`<div class="card-base p-6"${_scopeId}><p class="text-xs font-bold uppercase text-neutral-500"${_scopeId}>Jenis Surat</p><h1 class="mt-2 text-2xl font-bold text-neutral-950"${_scopeId}>${ssrInterpolate(unref(jenisSurat).name)}</h1><p class="mt-3 text-sm text-neutral-600"${_scopeId}>Form: ${ssrInterpolate(((_a = unref(jenisSurat).form) == null ? void 0 : _a.name) || "-")}</p>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: "/jenis-surats",
              class: "btn-secondary mt-6 inline-flex"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Kembali`);
                } else {
                  return [
                    createTextVNode("Kembali")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "card-base p-6" }, [
                createVNode("p", { class: "text-xs font-bold uppercase text-neutral-500" }, "Jenis Surat"),
                createVNode("h1", { class: "mt-2 text-2xl font-bold text-neutral-950" }, toDisplayString(unref(jenisSurat).name), 1),
                createVNode("p", { class: "mt-3 text-sm text-neutral-600" }, "Form: " + toDisplayString(((_b = unref(jenisSurat).form) == null ? void 0 : _b.name) || "-"), 1),
                createVNode(unref(Link), {
                  href: "/jenis-surats",
                  class: "btn-secondary mt-6 inline-flex"
                }, {
                  default: withCtx(() => [
                    createTextVNode("Kembali")
                  ]),
                  _: 1
                })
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/JenisSurat/Show.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
