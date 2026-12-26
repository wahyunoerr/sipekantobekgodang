import { defineComponent, unref, withCtx, createVNode, openBlock, createBlock, Fragment, renderList, toDisplayString, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from "vue/server-renderer";
import { Head } from "@inertiajs/vue3";
import { _ as _sfc_main$1 } from "./PortalLayout-CmYKpv4R.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "PortalNews",
  __ssrInlineRender: true,
  setup(__props) {
    const newsItems = [
      {
        title: "Informasi Pelayanan Administrasi Kelurahan",
        category: "Pengumuman",
        excerpt: "Ringkasan kebutuhan dan tahapan untuk berbagai layanan administrasi yang tersedia di portal.",
        date: "Informasi portal"
      }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Berita Kelurahan" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, { "full-bleed": "" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600"${_scopeId}>Berita &amp; Informasi</p><h1 class="mt-3 text-4xl font-bold tracking-tight"${_scopeId}>Berita Kelurahan</h1><div class="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3"${_scopeId}><!--[-->`);
            ssrRenderList(newsItems, (item) => {
              _push2(`<article class="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"${_scopeId}><span class="text-xs font-bold uppercase text-primary-600"${_scopeId}>${ssrInterpolate(item.category)}</span><h2 class="mt-3 text-xl font-bold"${_scopeId}>${ssrInterpolate(item.title)}</h2><p class="mt-3 text-sm leading-7 text-neutral-600"${_scopeId}>${ssrInterpolate(item.excerpt)}</p><p class="mt-5 text-xs text-neutral-400"${_scopeId}>${ssrInterpolate(item.date)}</p></article>`);
            });
            _push2(`<!--]--></div></div>`);
          } else {
            return [
              createVNode("div", { class: "mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16" }, [
                createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-600" }, "Berita & Informasi"),
                createVNode("h1", { class: "mt-3 text-4xl font-bold tracking-tight" }, "Berita Kelurahan"),
                createVNode("div", { class: "mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3" }, [
                  (openBlock(), createBlock(Fragment, null, renderList(newsItems, (item) => {
                    return createVNode("article", {
                      key: item.title,
                      class: "rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
                    }, [
                      createVNode("span", { class: "text-xs font-bold uppercase text-primary-600" }, toDisplayString(item.category), 1),
                      createVNode("h2", { class: "mt-3 text-xl font-bold" }, toDisplayString(item.title), 1),
                      createVNode("p", { class: "mt-3 text-sm leading-7 text-neutral-600" }, toDisplayString(item.excerpt), 1),
                      createVNode("p", { class: "mt-5 text-xs text-neutral-400" }, toDisplayString(item.date), 1)
                    ]);
                  }), 64))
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/PortalNews.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
