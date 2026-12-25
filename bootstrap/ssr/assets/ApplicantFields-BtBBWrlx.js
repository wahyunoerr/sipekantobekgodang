import { defineComponent, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderList, ssrRenderClass, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderComponent } from "vue/server-renderer";
import { _ as _sfc_main$1 } from "./BaseInput-Bg1vzM58.js";
import { b as applicantFields } from "./presentation-X9HpHulb.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ApplicantFields",
  __ssrInlineRender: true,
  props: {
    modelValue: {},
    errors: { default: () => ({}) },
    required: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false }
  },
  emits: ["update-field"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const updateField = (key, value) => {
      emit("update-field", key, String(value));
    };
    const getFieldError = (key) => {
      return props.errors[`data_pemohon.${key}`];
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "grid gap-x-6 gap-y-2 sm:grid-cols-2" }, _attrs))}><!--[-->`);
      ssrRenderList(unref(applicantFields), (field) => {
        _push(`<div class="${ssrRenderClass({ "sm:col-span-2": field.fullWidth })}">`);
        if (field.kind) {
          _push(`<!--[--><label${ssrRenderAttr("for", `applicant-${field.key}`)} class="label-base">${ssrInterpolate(field.label)} `);
          if (__props.required && !field.optional) {
            _push(`<span aria-hidden="true" class="text-red-500">*</span>`);
          } else {
            _push(`<!---->`);
          }
          if (field.optional) {
            _push(`<span class="font-normal text-neutral-500">(opsional)</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</label>`);
          if (field.kind === "select") {
            _push(`<select${ssrRenderAttr("id", `applicant-${field.key}`)}${ssrRenderAttr("name", `data_pemohon[${field.key}]`)}${ssrRenderAttr("value", __props.modelValue[field.key])} class="input-base"${ssrIncludeBooleanAttr(__props.required && !field.optional) ? " required" : ""}${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""}${ssrRenderAttr("aria-invalid", Boolean(getFieldError(field.key)) || void 0)}${ssrRenderAttr("aria-describedby", getFieldError(field.key) ? `applicant-${field.key}-error` : void 0)}><option value="">Pilih jenis kelamin</option><option value="L">Laki-laki</option><option value="P">Perempuan</option></select>`);
          } else {
            _push(`<textarea${ssrRenderAttr("id", `applicant-${field.key}`)}${ssrRenderAttr("name", `data_pemohon[${field.key}]`)} rows="3" class="input-base"${ssrIncludeBooleanAttr(__props.required && !field.optional) ? " required" : ""}${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""}${ssrRenderAttr("maxlength", field.maxLength)}${ssrRenderAttr("autocomplete", field.autocomplete)}${ssrRenderAttr("aria-invalid", Boolean(getFieldError(field.key)) || void 0)}${ssrRenderAttr("aria-describedby", getFieldError(field.key) ? `applicant-${field.key}-error` : void 0)}>${ssrInterpolate(__props.modelValue[field.key])}</textarea>`);
          }
          if (getFieldError(field.key)) {
            _push(`<p${ssrRenderAttr("id", `applicant-${field.key}-error`)} role="alert" class="mt-1 text-sm text-red-600">${ssrInterpolate(getFieldError(field.key))}</p>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<div class="mb-4"></div><!--]-->`);
        } else {
          _push(ssrRenderComponent(_sfc_main$1, {
            id: `applicant-${field.key}`,
            name: `data_pemohon[${field.key}]`,
            label: field.label,
            type: field.type || "text",
            "model-value": __props.modelValue[field.key],
            required: __props.required && !field.optional,
            disabled: __props.disabled,
            maxlength: field.maxLength,
            inputmode: field.inputMode,
            pattern: field.pattern,
            autocomplete: field.autocomplete,
            "error-message": getFieldError(field.key),
            "onUpdate:modelValue": ($event) => updateField(field.key, $event)
          }, null, _parent));
        }
        _push(`</div>`);
      });
      _push(`<!--]--></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Pengajuan/Partials/ApplicantFields.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
