import { defineComponent, useSlots, ref, computed, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate, ssrRenderSlot, ssrIncludeBooleanAttr } from "vue/server-renderer";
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
    markRequired: { type: Boolean, default: false },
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
    const isPasswordVisible = ref(false);
    const isPasswordType = computed(() => props.type === "password");
    const resolvedType = computed(() => isPasswordType.value && isPasswordVisible.value ? "text" : props.type);
    const isInvalid = computed(() => Boolean(props.hasError || props.errorMessage));
    const hasPrepend = computed(() => Boolean(props.prefix || slots.prepend));
    const hasAppend = computed(() => Boolean(props.suffix || slots.append || isPasswordType.value));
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
        if (__props.required || __props.markRequired) {
          _push(`<span aria-hidden="true" class="ml-0.5 text-red-500">*</span>`);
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
        type: resolvedType.value,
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
      if (isPasswordType.value && !_ctx.$slots.append && !__props.suffix) {
        _push(`<button type="button" class="absolute inset-y-0 right-0 flex items-center pr-3 text-neutral-400 transition-colors hover:text-neutral-700 focus:outline-none focus-visible:text-primary-600"${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""}${ssrRenderAttr("aria-label", isPasswordVisible.value ? "Sembunyikan kata sandi" : "Tampilkan kata sandi")}${ssrRenderAttr("aria-pressed", isPasswordVisible.value)}>`);
        if (!isPasswordVisible.value) {
          _push(`<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.483 7.769 7.164 5 12 5c4.837 0 8.518 2.769 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>`);
        } else {
          _push(`<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"></path></svg>`);
        }
        _push(`</button>`);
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
