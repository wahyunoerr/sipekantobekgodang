import { defineComponent, computed, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderSlot } from "vue/server-renderer";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "BaseButton",
  __ssrInlineRender: true,
  props: {
    type: {},
    variant: {},
    size: {},
    isLoading: { type: Boolean },
    disabled: { type: Boolean },
    additionalClass: {}
  },
  setup(__props) {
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
          "btn-base transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
          variantClass.value,
          sizeClass.value,
          { "opacity-50 pointer-events-none": __props.isLoading },
          __props.additionalClass
        ],
        disabled: __props.isLoading || __props.disabled
      }, _attrs))}>`);
      if (__props.isLoading) {
        _push(`<span class="flex items-center mr-2" aria-hidden="true"><svg class="animate-[spin_1s_linear_infinite] h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg><span class="text-xs">Loading...</span></span>`);
      } else {
        _push(`<span>`);
        ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
        _push(`</span>`);
      }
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
