import { defineComponent, unref, withCtx, createTextVNode, toDisplayString, createVNode, withModifiers, nextTick, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
import { _ as _sfc_main$3 } from "./BaseButton-Be2AQ8dW.js";
import { _ as _sfc_main$2 } from "./BaseInput-Bg1vzM58.js";
import { _ as _sfc_main$1 } from "./GuestLayout-BpiCieHO.js";
import { useForm, Head, Link } from "@inertiajs/vue3";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ResetPassword",
  __ssrInlineRender: true,
  props: {
    email: {},
    token: {}
  },
  setup(__props) {
    const props = __props;
    const form = useForm({
      token: props.token,
      email: props.email,
      password: "",
      password_confirmation: ""
    });
    const submit = () => {
      if (form.processing) return;
      form.post(route("password.store"), {
        onError: () => nextTick(() => {
          var _a;
          const firstErrorField = Object.keys(form.errors)[0];
          if (firstErrorField) {
            (_a = document.getElementById(firstErrorField)) == null ? void 0 : _a.focus();
          }
        }),
        onFinish: () => form.reset("password", "password_confirmation")
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Atur Ulang Kata Sandi" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div${_scopeId}><div class="mb-7"${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600"${_scopeId}>Keamanan Akun</p><h1 class="mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"${_scopeId}>Atur ulang kata sandi</h1><p class="mt-2 text-sm leading-6 text-neutral-600"${_scopeId}> Masukkan kata sandi baru untuk mengamankan kembali akun Anda. </p></div><form${ssrRenderAttr("aria-busy", unref(form).processing)} class="space-y-4"${_scopeId}><div class="space-y-1"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "email",
              name: "email",
              type: "email",
              modelValue: unref(form).email,
              "onUpdate:modelValue": ($event) => unref(form).email = $event,
              label: "Alamat Email",
              placeholder: "nama@email.com",
              required: "",
              autofocus: "",
              autocomplete: "username",
              "has-error": Boolean(unref(form).errors.email),
              "error-message": unref(form).errors.email
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "password",
              name: "password",
              type: "password",
              modelValue: unref(form).password,
              "onUpdate:modelValue": ($event) => unref(form).password = $event,
              label: "Kata Sandi Baru",
              placeholder: "Masukkan kata sandi baru",
              required: "",
              autocomplete: "new-password",
              "has-error": Boolean(unref(form).errors.password),
              "error-message": unref(form).errors.password
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "password_confirmation",
              name: "password_confirmation",
              type: "password",
              modelValue: unref(form).password_confirmation,
              "onUpdate:modelValue": ($event) => unref(form).password_confirmation = $event,
              label: "Konfirmasi Kata Sandi",
              placeholder: "Ulangi kata sandi baru",
              required: "",
              autocomplete: "new-password",
              "has-error": Boolean(unref(form).errors.password_confirmation),
              "error-message": unref(form).errors.password_confirmation
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
            _push2(ssrRenderComponent(_sfc_main$3, {
              type: "submit",
              variant: "primary",
              size: "lg",
              class: "w-full mt-2",
              "is-loading": unref(form).processing,
              disabled: unref(form).processing
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(form).processing ? "Menyimpan..." : "Atur Ulang Kata Sandi")}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(form).processing ? "Menyimpan..." : "Atur Ulang Kata Sandi"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div class="border-t border-neutral-100 pt-6 text-center text-sm leading-6 text-neutral-600"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("login"),
              class: "font-semibold text-primary-600 hover:text-primary-700 transition-colors"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Kembali ke halaman masuk `);
                } else {
                  return [
                    createTextVNode(" Kembali ke halaman masuk ")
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
                  createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-600" }, "Keamanan Akun"),
                  createVNode("h1", { class: "mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl" }, "Atur ulang kata sandi"),
                  createVNode("p", { class: "mt-2 text-sm leading-6 text-neutral-600" }, " Masukkan kata sandi baru untuk mengamankan kembali akun Anda. ")
                ]),
                createVNode("form", {
                  onSubmit: withModifiers(submit, ["prevent"]),
                  "aria-busy": unref(form).processing,
                  class: "space-y-4"
                }, [
                  createVNode("div", { class: "space-y-1" }, [
                    createVNode(_sfc_main$2, {
                      id: "email",
                      name: "email",
                      type: "email",
                      modelValue: unref(form).email,
                      "onUpdate:modelValue": ($event) => unref(form).email = $event,
                      label: "Alamat Email",
                      placeholder: "nama@email.com",
                      required: "",
                      autofocus: "",
                      autocomplete: "username",
                      "has-error": Boolean(unref(form).errors.email),
                      "error-message": unref(form).errors.email
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "has-error", "error-message"]),
                    createVNode(_sfc_main$2, {
                      id: "password",
                      name: "password",
                      type: "password",
                      modelValue: unref(form).password,
                      "onUpdate:modelValue": ($event) => unref(form).password = $event,
                      label: "Kata Sandi Baru",
                      placeholder: "Masukkan kata sandi baru",
                      required: "",
                      autocomplete: "new-password",
                      "has-error": Boolean(unref(form).errors.password),
                      "error-message": unref(form).errors.password
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "has-error", "error-message"]),
                    createVNode(_sfc_main$2, {
                      id: "password_confirmation",
                      name: "password_confirmation",
                      type: "password",
                      modelValue: unref(form).password_confirmation,
                      "onUpdate:modelValue": ($event) => unref(form).password_confirmation = $event,
                      label: "Konfirmasi Kata Sandi",
                      placeholder: "Ulangi kata sandi baru",
                      required: "",
                      autocomplete: "new-password",
                      "has-error": Boolean(unref(form).errors.password_confirmation),
                      "error-message": unref(form).errors.password_confirmation
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "has-error", "error-message"])
                  ]),
                  createVNode(_sfc_main$3, {
                    type: "submit",
                    variant: "primary",
                    size: "lg",
                    class: "w-full mt-2",
                    "is-loading": unref(form).processing,
                    disabled: unref(form).processing
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(form).processing ? "Menyimpan..." : "Atur Ulang Kata Sandi"), 1)
                    ]),
                    _: 1
                  }, 8, ["is-loading", "disabled"]),
                  createVNode("div", { class: "border-t border-neutral-100 pt-6 text-center text-sm leading-6 text-neutral-600" }, [
                    createVNode(unref(Link), {
                      href: _ctx.route("login"),
                      class: "font-semibold text-primary-600 hover:text-primary-700 transition-colors"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Kembali ke halaman masuk ")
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Auth/ResetPassword.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
