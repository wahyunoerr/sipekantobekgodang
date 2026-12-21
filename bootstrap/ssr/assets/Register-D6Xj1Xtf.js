import { defineComponent, unref, withCtx, createTextVNode, toDisplayString, createVNode, withModifiers, nextTick, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
import { _ as _sfc_main$1 } from "./GuestLayout-jgx8ul2t.js";
import { _ as _sfc_main$2 } from "./BaseInput-BBicd_KL.js";
import { _ as _sfc_main$3 } from "./BaseButton-C6rEbm-i.js";
import { useForm, Head, Link } from "@inertiajs/vue3";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Register",
  __ssrInlineRender: true,
  setup(__props) {
    const form = useForm({
      name: "",
      email: "",
      password: "",
      password_confirmation: "",
      terms: false
    });
    const submit = () => {
      if (form.processing) return;
      form.post(route("register"), {
        onError: () => nextTick(() => {
          var _a;
          (_a = document.getElementById(Object.keys(form.errors)[0])) == null ? void 0 : _a.focus();
        }),
        onFinish: () => form.reset("password", "password_confirmation")
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Daftar Akun" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="mb-7"${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600"${_scopeId}>Pendaftaran Warga</p><h1 class="mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"${_scopeId}>Buat akun baru</h1><p class="mt-2 text-sm leading-6 text-neutral-600"${_scopeId}>Daftar untuk mengajukan surat dan memantau prosesnya.</p></div><form${ssrRenderAttr("aria-busy", unref(form).processing)} class="space-y-4"${_scopeId}><div class="space-y-1"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "name",
              name: "name",
              modelValue: unref(form).name,
              "onUpdate:modelValue": ($event) => unref(form).name = $event,
              label: "Nama lengkap",
              placeholder: "Nama sesuai identitas",
              required: "",
              autofocus: "",
              autocomplete: "name",
              "error-message": unref(form).errors.name
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "email",
              name: "email",
              type: "email",
              modelValue: unref(form).email,
              "onUpdate:modelValue": ($event) => unref(form).email = $event,
              label: "Alamat email",
              placeholder: "nama@email.com",
              required: "",
              autocomplete: "username",
              "error-message": unref(form).errors.email
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "password",
              name: "password",
              type: "password",
              modelValue: unref(form).password,
              "onUpdate:modelValue": ($event) => unref(form).password = $event,
              label: "Kata sandi",
              placeholder: "Buat kata sandi",
              required: "",
              autocomplete: "new-password",
              "error-message": unref(form).errors.password
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "password_confirmation",
              name: "password_confirmation",
              type: "password",
              modelValue: unref(form).password_confirmation,
              "onUpdate:modelValue": ($event) => unref(form).password_confirmation = $event,
              label: "Ulangi kata sandi",
              placeholder: "Masukkan kembali kata sandi",
              required: "",
              autocomplete: "new-password",
              "error-message": unref(form).errors.password_confirmation
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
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
                  _push3(`${ssrInterpolate(unref(form).processing ? "Sedang mendaftar..." : "Buat akun")}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(form).processing ? "Sedang mendaftar..." : "Buat akun"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div class="border-t border-neutral-100 pt-6 text-center text-sm leading-6 text-neutral-600"${_scopeId}> Sudah punya akun? `);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("login"),
              class: "font-semibold text-primary-600 hover:text-primary-700"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Masuk`);
                } else {
                  return [
                    createTextVNode("Masuk")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></form>`);
          } else {
            return [
              createVNode("div", { class: "mb-7" }, [
                createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-600" }, "Pendaftaran Warga"),
                createVNode("h1", { class: "mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl" }, "Buat akun baru"),
                createVNode("p", { class: "mt-2 text-sm leading-6 text-neutral-600" }, "Daftar untuk mengajukan surat dan memantau prosesnya.")
              ]),
              createVNode("form", {
                onSubmit: withModifiers(submit, ["prevent"]),
                "aria-busy": unref(form).processing,
                class: "space-y-4"
              }, [
                createVNode("div", { class: "space-y-1" }, [
                  createVNode(_sfc_main$2, {
                    id: "name",
                    name: "name",
                    modelValue: unref(form).name,
                    "onUpdate:modelValue": ($event) => unref(form).name = $event,
                    label: "Nama lengkap",
                    placeholder: "Nama sesuai identitas",
                    required: "",
                    autofocus: "",
                    autocomplete: "name",
                    "error-message": unref(form).errors.name
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "error-message"]),
                  createVNode(_sfc_main$2, {
                    id: "email",
                    name: "email",
                    type: "email",
                    modelValue: unref(form).email,
                    "onUpdate:modelValue": ($event) => unref(form).email = $event,
                    label: "Alamat email",
                    placeholder: "nama@email.com",
                    required: "",
                    autocomplete: "username",
                    "error-message": unref(form).errors.email
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "error-message"]),
                  createVNode(_sfc_main$2, {
                    id: "password",
                    name: "password",
                    type: "password",
                    modelValue: unref(form).password,
                    "onUpdate:modelValue": ($event) => unref(form).password = $event,
                    label: "Kata sandi",
                    placeholder: "Buat kata sandi",
                    required: "",
                    autocomplete: "new-password",
                    "error-message": unref(form).errors.password
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "error-message"]),
                  createVNode(_sfc_main$2, {
                    id: "password_confirmation",
                    name: "password_confirmation",
                    type: "password",
                    modelValue: unref(form).password_confirmation,
                    "onUpdate:modelValue": ($event) => unref(form).password_confirmation = $event,
                    label: "Ulangi kata sandi",
                    placeholder: "Masukkan kembali kata sandi",
                    required: "",
                    autocomplete: "new-password",
                    "error-message": unref(form).errors.password_confirmation
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "error-message"])
                ]),
                createVNode(_sfc_main$3, {
                  type: "submit",
                  variant: "primary",
                  size: "lg",
                  class: "w-full",
                  "is-loading": unref(form).processing,
                  disabled: unref(form).processing
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(form).processing ? "Sedang mendaftar..." : "Buat akun"), 1)
                  ]),
                  _: 1
                }, 8, ["is-loading", "disabled"]),
                createVNode("div", { class: "border-t border-neutral-100 pt-6 text-center text-sm leading-6 text-neutral-600" }, [
                  createTextVNode(" Sudah punya akun? "),
                  createVNode(unref(Link), {
                    href: _ctx.route("login"),
                    class: "font-semibold text-primary-600 hover:text-primary-700"
                  }, {
                    default: withCtx(() => [
                      createTextVNode("Masuk")
                    ]),
                    _: 1
                  }, 8, ["href"])
                ])
              ], 40, ["aria-busy"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Auth/Register.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
