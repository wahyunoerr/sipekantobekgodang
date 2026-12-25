import { defineComponent, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from "vue/server-renderer";
import { Head } from "@inertiajs/vue3";
import { _ as _sfc_main$1, a as _sfc_main$2 } from "./SiteFooter-BqtTxP-6.js";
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
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-surface-50" }, _attrs))}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Berita Kelurahan" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
      _push(`<main class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600">Berita &amp; Informasi</p><h1 class="mt-3 text-4xl font-bold tracking-tight">Berita Kelurahan</h1><div class="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3"><!--[-->`);
      ssrRenderList(newsItems, (item) => {
        _push(`<article class="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"><span class="text-xs font-bold uppercase text-primary-600">${ssrInterpolate(item.category)}</span><h2 class="mt-3 text-xl font-bold">${ssrInterpolate(item.title)}</h2><p class="mt-3 text-sm leading-7 text-neutral-600">${ssrInterpolate(item.excerpt)}</p><p class="mt-5 text-xs text-neutral-400">${ssrInterpolate(item.date)}</p></article>`);
      });
      _push(`<!--]--></div></main>`);
      _push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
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
