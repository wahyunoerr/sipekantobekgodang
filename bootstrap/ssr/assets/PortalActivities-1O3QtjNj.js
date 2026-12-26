import { defineComponent, mergeProps, unref, withCtx, createVNode, openBlock, createBlock, Fragment, renderList, toDisplayString, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from "vue/server-renderer";
import { Head } from "@inertiajs/vue3";
import { _ as _sfc_main$1 } from "./PortalLayout-CmYKpv4R.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "PortalActivities",
  __ssrInlineRender: true,
  setup(__props) {
    const activityItems = [
      {
        title: "Pelayanan Administrasi Warga",
        description: "Aktivitas layanan administrasi yang dapat diakses melalui portal pengajuan surat."
      },
      {
        title: "Informasi dan Edukasi Publik",
        description: "Aktivitas komunikasi kelurahan untuk penyampaian informasi dan pengumuman kepada warga."
      }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-white" }, _attrs))}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Kegiatan Kelurahan" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, { "full-bleed": "" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="bg-white"${_scopeId}><div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600"${_scopeId}>Aktivitas Kelurahan</p><h1 class="mt-3 text-4xl font-bold tracking-tight"${_scopeId}>Kegiatan Pelayanan</h1><div class="mt-8 grid gap-5 md:grid-cols-2"${_scopeId}><!--[-->`);
            ssrRenderList(activityItems, (item) => {
              _push2(`<article class="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8"${_scopeId}><h2 class="text-xl font-bold"${_scopeId}>${ssrInterpolate(item.title)}</h2><p class="mt-3 leading-7 text-neutral-600"${_scopeId}>${ssrInterpolate(item.description)}</p></article>`);
            });
            _push2(`<!--]--></div></div></div>`);
          } else {
            return [
              createVNode("div", { class: "bg-white" }, [
                createVNode("div", { class: "mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16" }, [
                  createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-600" }, "Aktivitas Kelurahan"),
                  createVNode("h1", { class: "mt-3 text-4xl font-bold tracking-tight" }, "Kegiatan Pelayanan"),
                  createVNode("div", { class: "mt-8 grid gap-5 md:grid-cols-2" }, [
                    (openBlock(), createBlock(Fragment, null, renderList(activityItems, (item) => {
                      return createVNode("article", {
                        key: item.title,
                        class: "rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8"
                      }, [
                        createVNode("h2", { class: "text-xl font-bold" }, toDisplayString(item.title), 1),
                        createVNode("p", { class: "mt-3 leading-7 text-neutral-600" }, toDisplayString(item.description), 1)
                      ]);
                    }), 64))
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/PortalActivities.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
