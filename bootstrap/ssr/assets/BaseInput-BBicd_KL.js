import { defineComponent, ref, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate, ssrRenderClass, ssrRenderSlot } from "vue/server-renderer";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "BaseInput",
  __ssrInlineRender: true,
  props: {
    modelValue: {},
    label: {},
    placeholder: {},
    type: {},
    id: {},
    name: {},
    required: { type: Boolean },
    hasError: { type: Boolean },
    errorMessage: {},
    prefix: {},
    suffix: {},
    additionalClass: {}
  },
  emits: ["update:modelValue", "blur"],
  setup(__props, { emit: __emit }) {
    ref(null);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "mb-4" }, _attrs))}>`);
      if (__props.label) {
        _push(`<label${ssrRenderAttr("for", __props.id)} class="label-base">${ssrInterpolate(__props.label)} `);
        if (__props.required) {
          _push(`<span class="text-red-500 ml-0.5">*</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</label>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="relative mt-1"><input${ssrRenderAttr("id", __props.id)}${ssrRenderAttr("name", __props.name)}${ssrRenderAttr("type", __props.type)}${ssrRenderAttr("value", __props.modelValue)}${ssrRenderAttr("placeholder", __props.placeholder)} class="${ssrRenderClass([
        "input-base",
        { "border-red-500 focus:ring-red-500 focus:border-red-500": __props.hasError },
        __props.additionalClass
      ])}">`);
      if (__props.prefix) {
        _push(`<span class="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-sm">${ssrInterpolate(__props.prefix)}</span>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.suffix) {
        _push(`<span class="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 text-sm">${ssrInterpolate(__props.suffix)}</span>`);
      } else {
        _push(`<!---->`);
      }
      if (_ctx.$slots.prepend) {
        _push(`<span class="absolute left-0 top-0 bottom-0 flex items-center pl-3">`);
        ssrRenderSlot(_ctx.$slots, "prepend", {}, null, _push, _parent);
        _push(`</span>`);
      } else {
        _push(`<!---->`);
      }
      if (_ctx.$slots.append) {
        _push(`<span class="absolute right-0 top-0 bottom-0 flex items-center pr-3">`);
        ssrRenderSlot(_ctx.$slots, "append", {}, null, _push, _parent);
        _push(`</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      if (__props.errorMessage) {
        _push(`<span class="mt-1 text-xs text-red-600">${ssrInterpolate(__props.errorMessage)}</span>`);
      } else {
        _push(`<!---->`);
      }
      if (_ctx.$slots.helper) {
        _push(`<div class="mt-1 text-xs text-neutral-500">`);
        ssrRenderSlot(_ctx.$slots, "helper", {}, null, _push, _parent);
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/ui/BaseInput.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as _
};
