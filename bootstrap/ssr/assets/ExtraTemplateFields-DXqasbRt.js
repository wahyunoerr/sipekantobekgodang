import { defineComponent, computed, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate, ssrRenderClass, ssrRenderAttr, ssrIncludeBooleanAttr } from "vue/server-renderer";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ExtraTemplateFields",
  __ssrInlineRender: true,
  props: {
    schema: { default: null },
    modelValue: {},
    errors: { default: () => ({}) },
    disabled: { type: Boolean, default: false },
    markRequired: { type: Boolean, default: false }
  },
  emits: ["update-field"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const groupedFields = computed(() => {
      var _a;
      const groups = [];
      const bySection = /* @__PURE__ */ new Map();
      for (const field of ((_a = props.schema) == null ? void 0 : _a.extra_fields) ?? []) {
        const sectionName = field.section || "Keterangan Tambahan";
        let list = bySection.get(sectionName);
        if (!list) {
          list = [];
          bySection.set(sectionName, list);
          groups.push({ section: sectionName, fields: list });
        }
        list.push(field);
      }
      return groups;
    });
    const getFieldValue = (key) => {
      const raw = props.modelValue[key];
      return typeof raw === "string" ? raw : "";
    };
    const getFieldError = (key) => {
      return props.errors[`data_pemohon.${key}`] || props.errors[key];
    };
    return (_ctx, _push, _parent, _attrs) => {
      if (groupedFields.value.length > 0) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><!--[-->`);
        ssrRenderList(groupedFields.value, (group) => {
          _push(`<div class="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm"><div class="flex items-center justify-between border-b border-neutral-100 bg-gradient-to-r from-primary-50/70 to-neutral-50 px-4 py-3 sm:px-5"><div class="flex items-center gap-2.5"><span class="h-4 w-1 rounded-full bg-primary-600" aria-hidden="true"></span><h3 class="text-sm font-semibold text-neutral-900">${ssrInterpolate(group.section)}</h3></div><span class="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-neutral-600 ring-1 ring-neutral-200">${ssrInterpolate(group.fields.length)} isian </span></div><div class="grid gap-4 p-4 sm:grid-cols-2 sm:p-5"><!--[-->`);
          ssrRenderList(group.fields, (field) => {
            _push(`<div class="${ssrRenderClass(field.type === "textarea" ? "sm:col-span-2" : "")}"><label${ssrRenderAttr("for", `extra-${field.key}`)} class="label-base">${ssrInterpolate(field.label)} `);
            if (__props.markRequired && field.required) {
              _push(`<span class="text-red-600">*</span>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</label>`);
            if (field.type === "select") {
              _push(`<select${ssrRenderAttr("id", `extra-${field.key}`)}${ssrRenderAttr("name", `data_pemohon[${field.key}]`)}${ssrRenderAttr("value", getFieldValue(field.key))}${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""} class="${ssrRenderClass([getFieldError(field.key) ? "border-red-400 focus:border-red-500 focus:ring-red-200" : "", "input-base"])}"><option value="">— Pilih —</option><!--[-->`);
              ssrRenderList(field.options || [], (option) => {
                _push(`<option${ssrRenderAttr("value", option.value)}>${ssrInterpolate(option.label)}</option>`);
              });
              _push(`<!--]--></select>`);
            } else if (field.type === "textarea") {
              _push(`<textarea${ssrRenderAttr("id", `extra-${field.key}`)}${ssrRenderAttr("name", `data_pemohon[${field.key}]`)}${ssrRenderAttr("placeholder", field.placeholder || "")}${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""} rows="2" class="${ssrRenderClass([getFieldError(field.key) ? "border-red-400 focus:border-red-500 focus:ring-red-200" : "", "input-base"])}">${ssrInterpolate(getFieldValue(field.key))}</textarea>`);
            } else {
              _push(`<input${ssrRenderAttr("id", `extra-${field.key}`)}${ssrRenderAttr("name", `data_pemohon[${field.key}]`)}${ssrRenderAttr("type", field.type === "date" ? "date" : "text")}${ssrRenderAttr("value", getFieldValue(field.key))}${ssrRenderAttr("placeholder", field.placeholder || "")}${ssrRenderAttr("maxlength", field.max_length || 255)}${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""} class="${ssrRenderClass([getFieldError(field.key) ? "border-red-400 focus:border-red-500 focus:ring-red-200" : "", "input-base"])}">`);
            }
            if (getFieldError(field.key)) {
              _push(`<p role="alert" class="mt-1 text-xs text-red-600">${ssrInterpolate(getFieldError(field.key))}</p>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</div>`);
          });
          _push(`<!--]--></div></div>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Pengajuan/Partials/ExtraTemplateFields.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
