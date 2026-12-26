import { defineComponent, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderStyle } from "vue/server-renderer";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "UploadProgress",
  __ssrInlineRender: true,
  props: {
    progress: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      if (typeof __props.progress === "number" && __props.progress > 0 && __props.progress < 100) {
        _push(`<div${ssrRenderAttrs(mergeProps({
          class: "w-full",
          role: "progressbar",
          "aria-valuenow": __props.progress,
          "aria-valuemin": "0",
          "aria-valuemax": "100"
        }, _attrs))}><div class="mb-1 flex items-center justify-between text-xs text-neutral-600"><span>Mengunggah berkas...</span><span>${ssrInterpolate(__props.progress)}%</span></div><div class="h-2 overflow-hidden rounded-full bg-neutral-200"><div class="h-full rounded-full bg-primary-600 transition-all duration-300 ease-out" style="${ssrRenderStyle({ width: `${__props.progress}%` })}"></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/ui/UploadProgress.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as _
};
