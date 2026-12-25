import { defineComponent, ref, unref, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderComponent } from "vue/server-renderer";
import { _ as _sfc_main$2 } from "./BaseButton-Be2AQ8dW.js";
import { _ as _sfc_main$1 } from "./BaseInput-Bg1vzM58.js";
import { useForm } from "@inertiajs/vue3";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "UpdatePasswordForm",
  __ssrInlineRender: true,
  setup(__props) {
    const passwordInput = ref(null);
    const currentPasswordInput = ref(null);
    const form = useForm({
      current_password: "",
      password: "",
      password_confirmation: ""
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(_attrs)}><header><h2 class="text-lg font-semibold text-neutral-900">Perbarui Kata Sandi</h2><p class="mt-1 text-sm text-neutral-600"> Pastikan akun Anda menggunakan kata sandi yang panjang dan acak agar tetap aman. </p></header><form${ssrRenderAttr("aria-busy", unref(form).processing)} class="mt-6 space-y-5">`);
      _push(ssrRenderComponent(_sfc_main$1, {
        id: "current_password",
        name: "current_password",
        ref_key: "currentPasswordInput",
        ref: currentPasswordInput,
        modelValue: unref(form).current_password,
        "onUpdate:modelValue": ($event) => unref(form).current_password = $event,
        type: "password",
        label: "Kata Sandi Saat Ini",
        placeholder: "Masukkan kata sandi saat ini",
        required: "",
        autocomplete: "current-password",
        "has-error": Boolean(unref(form).errors.current_password),
        "error-message": unref(form).errors.current_password
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, {
        id: "password",
        name: "password",
        ref_key: "passwordInput",
        ref: passwordInput,
        modelValue: unref(form).password,
        "onUpdate:modelValue": ($event) => unref(form).password = $event,
        type: "password",
        label: "Kata Sandi Baru",
        placeholder: "Masukkan kata sandi baru",
        required: "",
        autocomplete: "new-password",
        "has-error": Boolean(unref(form).errors.password),
        "error-message": unref(form).errors.password
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, {
        id: "password_confirmation",
        name: "password_confirmation",
        modelValue: unref(form).password_confirmation,
        "onUpdate:modelValue": ($event) => unref(form).password_confirmation = $event,
        type: "password",
        label: "Konfirmasi Kata Sandi Baru",
        placeholder: "Ulangi kata sandi baru",
        required: "",
        autocomplete: "new-password",
        "has-error": Boolean(unref(form).errors.password_confirmation),
        "error-message": unref(form).errors.password_confirmation
      }, null, _parent));
      _push(`<div class="flex items-center gap-4">`);
      _push(ssrRenderComponent(_sfc_main$2, {
        type: "submit",
        variant: "primary",
        "is-loading": unref(form).processing,
        disabled: unref(form).processing
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Simpan Kata Sandi `);
          } else {
            return [
              createTextVNode(" Simpan Kata Sandi ")
            ];
          }
        }),
        _: 1
      }, _parent));
      if (unref(form).recentlySuccessful) {
        _push(`<p class="text-sm font-medium text-emerald-600"> Tersimpan. </p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></form></section>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Profile/Partials/UpdatePasswordForm.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
