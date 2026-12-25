import { defineComponent, computed, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderSlot } from "vue/server-renderer";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "BaseButton",
  __ssrInlineRender: true,
  props: {
    type: { default: "button" },
    variant: { default: "primary" },
    size: { default: "md" },
    isLoading: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    additionalClass: {}
  },
  emits: ["click"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const variantClass = computed(() => {
      switch (props.variant) {
        case "secondary":
          return "btn-secondary";
        case "ghost":
          return "btn-ghost";
        case "danger":
          return "btn-danger";
        case "outline":
          return "btn-outline";
        case "primary":
        default:
          return "btn-primary";
      }
    });
    const sizeClass = computed(() => {
      switch (props.size) {
        case "sm":
          return "btn-sm";
        case "lg":
          return "btn-lg";
        case "md":
        default:
          return "";
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<button${ssrRenderAttrs(mergeProps({
        type: __props.type,
        class: [
          "btn-base transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
          variantClass.value,
          sizeClass.value,
          { "pointer-events-none opacity-60": __props.isLoading },
          __props.additionalClass
        ],
        disabled: __props.isLoading || __props.disabled,
        "aria-busy": __props.isLoading || void 0
      }, _attrs))}>`);
      if (__props.isLoading) {
        _push(`<svg class="mr-2 h-4 w-4 shrink-0 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>`);
      } else {
        _push(`<!---->`);
      }
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</button>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/ui/BaseButton.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as _
};
