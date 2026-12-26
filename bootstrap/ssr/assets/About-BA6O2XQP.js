import { defineComponent, unref, withCtx, createVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-BTS35VOl.js";
import { Head } from "@inertiajs/vue3";
import "./presentation-BQSfbNcE.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "About",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Tentang Aplikasi" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div${_scopeId}><p class="text-caption uppercase text-primary-600"${_scopeId}>Tentang Kelurahan</p><h1 class="mt-2 text-3xl font-bold tracking-tight text-neutral-900"${_scopeId}>Portal Tobek Godang</h1></div>`);
          } else {
            return [
              createVNode("div", null, [
                createVNode("p", { class: "text-caption uppercase text-primary-600" }, "Tentang Kelurahan"),
                createVNode("h1", { class: "mt-2 text-3xl font-bold tracking-tight text-neutral-900" }, "Portal Tobek Godang")
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.6fr)]"${_scopeId}><section class="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8"${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600"${_scopeId}>Portal resmi</p><h2 class="mt-3 text-2xl font-bold tracking-tight text-neutral-900"${_scopeId}> Informasi dan layanan warga dalam satu tempat. </h2><p class="mt-4 max-w-2xl text-sm leading-7 text-neutral-600"${_scopeId}> Portal Kelurahan Tobek Godang menyediakan akses informasi kelurahan, kegiatan, dan layanan pengajuan surat dengan alur yang jelas dan mudah diikuti. </p></section><aside class="rounded-2xl bg-neutral-950 p-6 text-white shadow-sm sm:p-8"${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-300"${_scopeId}>Layanan warga</p><ul class="mt-5 grid gap-4 text-sm text-neutral-200"${_scopeId}><li class="border-t border-white/10 pt-4"${_scopeId}>Profil dan informasi kelurahan</li><li class="border-t border-white/10 pt-4"${_scopeId}>Berita dan kegiatan warga</li><li class="border-t border-white/10 pt-4"${_scopeId}>Pengajuan serta pemantauan surat</li></ul></aside></div>`);
          } else {
            return [
              createVNode("div", { class: "grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.6fr)]" }, [
                createVNode("section", { class: "rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8" }, [
                  createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-600" }, "Portal resmi"),
                  createVNode("h2", { class: "mt-3 text-2xl font-bold tracking-tight text-neutral-900" }, " Informasi dan layanan warga dalam satu tempat. "),
                  createVNode("p", { class: "mt-4 max-w-2xl text-sm leading-7 text-neutral-600" }, " Portal Kelurahan Tobek Godang menyediakan akses informasi kelurahan, kegiatan, dan layanan pengajuan surat dengan alur yang jelas dan mudah diikuti. ")
                ]),
                createVNode("aside", { class: "rounded-2xl bg-neutral-950 p-6 text-white shadow-sm sm:p-8" }, [
                  createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-300" }, "Layanan warga"),
                  createVNode("ul", { class: "mt-5 grid gap-4 text-sm text-neutral-200" }, [
                    createVNode("li", { class: "border-t border-white/10 pt-4" }, "Profil dan informasi kelurahan"),
                    createVNode("li", { class: "border-t border-white/10 pt-4" }, "Berita dan kegiatan warga"),
                    createVNode("li", { class: "border-t border-white/10 pt-4" }, "Pengajuan serta pemantauan surat")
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/About.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
