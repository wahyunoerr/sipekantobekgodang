import { defineComponent, ref, watch, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderList, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr } from "vue/server-renderer";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "RequirementUploads",
  __ssrInlineRender: true,
  props: {
    modelValue: {},
    requirements: {},
    uploaded: { default: () => [] },
    errors: { default: () => ({}) },
    disabled: { type: Boolean, default: false },
    required: { type: Boolean, default: false },
    markRequired: { type: Boolean, default: false },
    pengajuanId: {}
  },
  emits: ["select-file", "remove-file", "preview-file"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const uploadFieldsRef = ref(null);
    const clientErrors = ref({});
    watch(
      () => props.modelValue,
      (selectedFiles) => {
        var _a;
        const inputs = ((_a = uploadFieldsRef.value) == null ? void 0 : _a.querySelectorAll('input[type="file"]')) ?? [];
        for (const input of inputs) {
          if (!selectedFiles[Number(input.dataset.requirementId)]) {
            input.value = "";
          }
        }
      },
      { deep: true, flush: "post" }
    );
    const findSavedFile = (requirementId) => {
      return props.uploaded.find((file) => file.persyaratan_id === requirementId);
    };
    const getRequirementError = (requirementId) => {
      return clientErrors.value[requirementId] || props.errors[`berkas.${requirementId}`];
    };
    const formatFileSize = (bytes) => {
      if (bytes < 1024 * 1024) {
        return `${Math.max(1, Math.round(bytes / 1024))} KB`;
      }
      return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        ref_key: "uploadFieldsRef",
        ref: uploadFieldsRef,
        class: "space-y-4"
      }, _attrs))}><!--[-->`);
      ssrRenderList(__props.requirements, (requirement) => {
        var _a, _b;
        _push(`<div class="min-w-0 rounded-xl border border-neutral-200 bg-white p-4 sm:p-5"><label${ssrRenderAttr("for", `requirement-${requirement.id}`)} class="block text-sm font-semibold text-neutral-900">${ssrInterpolate(requirement.name)} `);
        if (__props.required || __props.markRequired) {
          _push(`<span aria-hidden="true" class="ml-0.5 text-red-500">*</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</label><p${ssrRenderAttr("id", `requirement-${requirement.id}-helper`)} class="mt-1 text-xs leading-5 text-neutral-500"> PDF, JPG, atau PNG. Maksimal 5 MB per berkas. </p><input${ssrRenderAttr("id", `requirement-${requirement.id}`)}${ssrRenderAttr("name", `berkas[${requirement.id}]`)}${ssrRenderAttr("data-requirement-id", requirement.id)} type="file" accept=".pdf,.jpg,.jpeg,.png"${ssrIncludeBooleanAttr(__props.required && !__props.modelValue[requirement.id] && !findSavedFile(requirement.id)) ? " required" : ""}${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""}${ssrRenderAttr("aria-invalid", Boolean(getRequirementError(requirement.id)) || void 0)}${ssrRenderAttr("aria-describedby", `requirement-${requirement.id}-helper${getRequirementError(requirement.id) ? ` requirement-${requirement.id}-error` : ""}`)} class="mt-3 block w-full min-w-0 max-w-full text-sm text-neutral-600 file:mr-3 file:rounded-lg file:border-0 file:bg-primary-50 file:px-4 file:py-3 file:text-sm file:font-semibold file:text-primary-700 hover:file:bg-primary-100">`);
        if (__props.modelValue[requirement.id]) {
          _push(`<div class="mt-3 space-y-2 rounded-lg bg-primary-50 p-3"><div class="flex min-w-0 items-start justify-between gap-3"><p class="min-w-0 break-all text-sm text-primary-900"><span class="font-semibold">Berkas dipilih:</span> ${ssrInterpolate(__props.modelValue[requirement.id].name)} <span class="ml-1 text-xs text-primary-700">(${ssrInterpolate(formatFileSize(__props.modelValue[requirement.id].size))})</span></p><button type="button"${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""} class="shrink-0 rounded text-sm font-semibold text-red-700 hover:text-red-900 disabled:opacity-50"${ssrRenderAttr("aria-label", `Hapus pilihan berkas ${requirement.name}`)}> Hapus </button></div>`);
          if (findSavedFile(requirement.id)) {
            _push(`<p class="inline-flex rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900"> Akan mengganti berkas tersimpan saat disimpan </p>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        if (findSavedFile(requirement.id)) {
          _push(`<div class="mt-3 flex min-w-0 flex-col gap-2 rounded-lg border border-emerald-200 bg-emerald-50/50 p-3 sm:flex-row sm:items-center sm:justify-between"><p class="min-w-0 break-all text-sm text-emerald-900"><span class="font-semibold">Berkas tersimpan:</span> ${ssrInterpolate((_a = findSavedFile(requirement.id)) == null ? void 0 : _a.nama_asli)}</p>`);
          if (__props.pengajuanId) {
            _push(`<div class="flex shrink-0 flex-wrap items-center gap-3"><button type="button" class="rounded-lg text-sm font-semibold text-primary-700 hover:text-primary-900"> Pratinjau </button><a${ssrRenderAttr("href", _ctx.route("pengajuan.berkas", [__props.pengajuanId, (_b = findSavedFile(requirement.id)) == null ? void 0 : _b.id]))}${ssrRenderAttr("aria-label", `Unduh berkas ${requirement.name}`)} class="rounded-lg text-sm font-semibold text-primary-700 hover:text-primary-900"> Unduh berkas </a></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        } else if (!__props.modelValue[requirement.id]) {
          _push(`<p class="mt-3 text-sm text-neutral-500"> Belum ada berkas dipilih. </p>`);
        } else {
          _push(`<!---->`);
        }
        if (getRequirementError(requirement.id)) {
          _push(`<p${ssrRenderAttr("id", `requirement-${requirement.id}-error`)} role="alert" class="mt-2 text-sm text-red-600">${ssrInterpolate(getRequirementError(requirement.id))}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      });
      _push(`<!--]-->`);
      if (__props.requirements.length === 0) {
        _push(`<p class="rounded-xl border border-dashed border-neutral-300 p-5 text-sm text-neutral-600"> Jenis surat ini tidak memerlukan berkas tambahan. </p>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Pengajuan/Partials/RequirementUploads.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
