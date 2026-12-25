import { defineComponent, useSlots, ref, computed, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate, ssrRenderSlot } from "vue/server-renderer";
const _sfc_main = /* @__PURE__ */ defineComponent({
  ...{
    inheritAttrs: false
  },
  __name: "BaseInput",
  __ssrInlineRender: true,
  props: {
    modelValue: {},
    label: {},
    placeholder: {},
    type: { default: "text" },
    id: {},
    name: {},
    required: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    hasError: { type: Boolean, default: false },
    errorMessage: {},
    prefix: {},
    suffix: {},
    additionalClass: {}
  },
  emits: ["update:modelValue", "blur"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const props = __props;
    const slots = useSlots();
    const inputRef = ref(null);
    const isInvalid = computed(() => Boolean(props.hasError || props.errorMessage));
    const hasPrepend = computed(() => Boolean(props.prefix || slots.prepend));
    const hasAppend = computed(() => Boolean(props.suffix || slots.append));
    __expose({
      focus: () => {
        var _a;
        return (_a = inputRef.value) == null ? void 0 : _a.focus();
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "mb-4" }, _attrs))}>`);
      if (__props.label) {
        _push(`<label${ssrRenderAttr("for", __props.id)} class="label-base">${ssrInterpolate(__props.label)} `);
        if (__props.required) {
          _push(`<span class="ml-0.5 text-red-500">*</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</label>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="relative mt-1"><input${ssrRenderAttrs(mergeProps({
        ref_key: "inputRef",
        ref: inputRef
      }, _ctx.$attrs, {
        id: __props.id,
        name: __props.name,
        type: __props.type,
        value: __props.modelValue,
        placeholder: __props.placeholder,
        required: __props.required,
        disabled: __props.disabled,
        "aria-invalid": isInvalid.value || void 0,
        "aria-describedby": __props.errorMessage && __props.id ? `${__props.id}-error` : void 0,
        class: [
          "input-base",
          {
            "border-red-500 focus:border-red-500 focus:ring-red-500": isInvalid.value,
            "pl-10": hasPrepend.value,
            "pr-10": hasAppend.value
          },
          __props.additionalClass
        ]
      }))}>`);
      if (__props.prefix) {
        _push(`<span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-neutral-400">${ssrInterpolate(__props.prefix)}</span>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.suffix) {
        _push(`<span class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-neutral-400">${ssrInterpolate(__props.suffix)}</span>`);
      } else {
        _push(`<!---->`);
      }
      if (_ctx.$slots.prepend) {
        _push(`<span class="absolute bottom-0 left-0 top-0 flex items-center pl-3">`);
        ssrRenderSlot(_ctx.$slots, "prepend", {}, null, _push, _parent);
        _push(`</span>`);
      } else {
        _push(`<!---->`);
      }
      if (_ctx.$slots.append) {
        _push(`<span class="absolute bottom-0 right-0 top-0 flex items-center pr-3">`);
        ssrRenderSlot(_ctx.$slots, "append", {}, null, _push, _parent);
        _push(`</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      if (__props.errorMessage) {
        _push(`<p${ssrRenderAttr("id", __props.id ? `${__props.id}-error` : void 0)} role="alert" class="mt-1 block text-xs text-red-600">${ssrInterpolate(__props.errorMessage)}</p>`);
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
