import { defineComponent, mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate, ssrRenderComponent } from "vue/server-renderer";
import { Link } from "@inertiajs/vue3";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Pagination",
  __ssrInlineRender: true,
  props: {
    links: { default: () => [] }
  },
  setup(__props) {
    const formatPaginationLabel = (rawLabel) => {
      const normalized = rawLabel.replace(/&laquo;/g, "").replace(/&raquo;/g, "").replace(/«/g, "").replace(/»/g, "").replace(/&hellip;/g, "…").trim();
      if (/^previous$/i.test(normalized)) {
        return "Sebelumnya";
      }
      if (/^next$/i.test(normalized)) {
        return "Selanjutnya";
      }
      return normalized;
    };
    return (_ctx, _push, _parent, _attrs) => {
      if (__props.links && __props.links.length > 3) {
        _push(`<nav${ssrRenderAttrs(mergeProps({ "aria-label": "Navigasi halaman" }, _attrs))}><div class="flex flex-wrap items-center gap-1.5"><!--[-->`);
        ssrRenderList(__props.links, (link, index) => {
          _push(`<!--[-->`);
          if (!link.url) {
            _push(`<span class="rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm leading-4 text-neutral-400">${ssrInterpolate(formatPaginationLabel(link.label))}</span>`);
          } else {
            _push(ssrRenderComponent(unref(Link), {
              href: link.url,
              "preserve-scroll": "",
              "aria-current": link.active ? "page" : void 0,
              class: [
                "rounded-lg border px-3 py-2 text-sm leading-4 transition-colors",
                link.active ? "border-primary-600 bg-primary-600 font-semibold text-white" : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50 hover:text-primary-700"
              ]
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(formatPaginationLabel(link.label))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(formatPaginationLabel(link.label)), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
          }
          _push(`<!--]-->`);
        });
        _push(`<!--]--></div></nav>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/Pagination.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as _
};
