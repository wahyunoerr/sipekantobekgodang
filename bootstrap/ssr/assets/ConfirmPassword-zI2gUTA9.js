import { defineComponent, unref, withCtx, createTextVNode, toDisplayString, createVNode, withModifiers, nextTick, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
import { _ as _sfc_main$3 } from "./BaseButton-Be2AQ8dW.js";
import { _ as _sfc_main$2 } from "./BaseInput-Bg1vzM58.js";
import { _ as _sfc_main$1 } from "./GuestLayout-BpiCieHO.js";
import { useForm, Head, Link } from "@inertiajs/vue3";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ConfirmPassword",
  __ssrInlineRender: true,
  setup(__props) {
    const form = useForm({
      password: ""
    });
    const submit = () => {
      if (form.processing) return;
      form.post(route("password.confirm"), {
        onError: () => nextTick(() => {
          var _a;
          const firstErrorField = Object.keys(form.errors)[0];
          if (firstErrorField) {
            (_a = document.getElementById(firstErrorField)) == null ? void 0 : _a.focus();
          }
        }),
        onFinish: () => form.reset()
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Konfirmasi Kata Sandi" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div${_scopeId}><div class="mb-7"${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600"${_scopeId}>Verifikasi Keamanan</p><h1 class="mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"${_scopeId}>Konfirmasi kata sandi</h1><p class="mt-2 text-sm leading-6 text-neutral-600"${_scopeId}> Ini adalah area aman aplikasi. Harap konfirmasi kata sandi Anda sebelum melanjutkan. </p></div><form${ssrRenderAttr("aria-busy", unref(form).processing)} class="space-y-4"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "password",
              name: "password",
              type: "password",
              modelValue: unref(form).password,
              "onUpdate:modelValue": ($event) => unref(form).password = $event,
              label: "Kata Sandi",
              placeholder: "Masukkan kata sandi Anda",
              required: "",
              autocomplete: "current-password",
              autofocus: "",
              "has-error": Boolean(unref(form).errors.password),
              "error-message": unref(form).errors.password
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$3, {
              type: "submit",
              variant: "primary",
              size: "lg",
              class: "w-full",
              "is-loading": unref(form).processing,
              disabled: unref(form).processing
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(form).processing ? "Memverifikasi..." : "Konfirmasi")}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(form).processing ? "Memverifikasi..." : "Konfirmasi"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div class="border-t border-neutral-100 pt-6 text-center text-sm leading-6 text-neutral-600"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("home"),
              class: "font-semibold text-primary-600 hover:text-primary-700 transition-colors"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Kembali ke beranda `);
                } else {
                  return [
                    createTextVNode(" Kembali ke beranda ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></form></div>`);
          } else {
            return [
              createVNode("div", null, [
                createVNode("div", { class: "mb-7" }, [
                  createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-600" }, "Verifikasi Keamanan"),
                  createVNode("h1", { class: "mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl" }, "Konfirmasi kata sandi"),
                  createVNode("p", { class: "mt-2 text-sm leading-6 text-neutral-600" }, " Ini adalah area aman aplikasi. Harap konfirmasi kata sandi Anda sebelum melanjutkan. ")
                ]),
                createVNode("form", {
                  onSubmit: withModifiers(submit, ["prevent"]),
                  "aria-busy": unref(form).processing,
                  class: "space-y-4"
                }, [
                  createVNode(_sfc_main$2, {
                    id: "password",
                    name: "password",
                    type: "password",
                    modelValue: unref(form).password,
                    "onUpdate:modelValue": ($event) => unref(form).password = $event,
                    label: "Kata Sandi",
                    placeholder: "Masukkan kata sandi Anda",
                    required: "",
                    autocomplete: "current-password",
                    autofocus: "",
                    "has-error": Boolean(unref(form).errors.password),
                    "error-message": unref(form).errors.password
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "has-error", "error-message"]),
                  createVNode(_sfc_main$3, {
                    type: "submit",
                    variant: "primary",
                    size: "lg",
                    class: "w-full",
                    "is-loading": unref(form).processing,
                    disabled: unref(form).processing
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(form).processing ? "Memverifikasi..." : "Konfirmasi"), 1)
                    ]),
                    _: 1
                  }, 8, ["is-loading", "disabled"]),
                  createVNode("div", { class: "border-t border-neutral-100 pt-6 text-center text-sm leading-6 text-neutral-600" }, [
                    createVNode(unref(Link), {
                      href: _ctx.route("home"),
                      class: "font-semibold text-primary-600 hover:text-primary-700 transition-colors"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Kembali ke beranda ")
                      ]),
                      _: 1
                    }, 8, ["href"])
                  ])
                ], 40, ["aria-busy"])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Auth/ConfirmPassword.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
