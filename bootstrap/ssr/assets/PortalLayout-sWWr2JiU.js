import { defineComponent, reactive, computed, watch, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderSlot } from "vue/server-renderer";
import { usePage } from "@inertiajs/vue3";
import { _ as _sfc_main$1, a as _sfc_main$2 } from "./SiteFooter-BqtTxP-6.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "PortalLayout",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const dismissedFlash = reactive({
      success: false,
      info: false,
      error: false
    });
    const flash = computed(() => {
      return page.props.flash ?? {};
    });
    watch(
      () => flash.value.success,
      () => {
        dismissedFlash.success = false;
      }
    );
    watch(
      () => flash.value.info,
      () => {
        dismissedFlash.info = false;
      }
    );
    watch(
      () => flash.value.error,
      () => {
        dismissedFlash.error = false;
      }
    );
    const visibleSuccess = computed(() => dismissedFlash.success ? null : flash.value.success);
    const visibleInfo = computed(() => dismissedFlash.info ? null : flash.value.info);
    const visibleError = computed(() => dismissedFlash.error ? null : flash.value.error);
    computed(() => page.url.split("?")[0]);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex min-h-screen flex-col bg-surface-50 text-neutral-900" }, _attrs))}>`);
      _push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
      _push(`<main class="mx-auto w-full min-w-0 max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-10 lg:px-8">`);
      if (visibleSuccess.value) {
        _push(`<div role="status" class="mb-6 flex items-start justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"><span>${ssrInterpolate(visibleSuccess.value)}</span><button type="button" class="shrink-0 rounded p-0.5 text-emerald-700 hover:bg-emerald-100" aria-label="Tutup pesan sukses"><svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button></div>`);
      } else {
        _push(`<!---->`);
      }
      if (visibleInfo.value) {
        _push(`<div role="status" class="mb-6 flex items-start justify-between gap-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-900"><span>${ssrInterpolate(visibleInfo.value)}</span><button type="button" class="shrink-0 rounded p-0.5 text-sky-700 hover:bg-sky-100" aria-label="Tutup pesan informasi"><svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button></div>`);
      } else {
        _push(`<!---->`);
      }
      if (visibleError.value) {
        _push(`<div role="alert" class="mb-6 flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"><span>${ssrInterpolate(visibleError.value)}</span><button type="button" class="shrink-0 rounded p-0.5 text-red-700 hover:bg-red-100" aria-label="Tutup pesan kesalahan"><svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div></main>`);
      _push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Layouts/PortalLayout.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as _
};
