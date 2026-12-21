import { defineComponent, resolveComponent, unref, withCtx, createVNode, createTextVNode, withModifiers, useSSRContext } from "vue";
import { ssrRenderComponent } from "vue/server-renderer";
import { A as ApplicationLogo } from "./ApplicationLogo-CW8g-Kz-.js";
import { _ as _sfc_main$3 } from "./BaseButton-C6rEbm-i.js";
import { _ as _sfc_main$2 } from "./BaseInput-BBicd_KL.js";
import { _ as _sfc_main$1 } from "./GuestLayout-jgx8ul2t.js";
import { useForm, Head } from "@inertiajs/vue3";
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
      form.post(route("password.update"), {
        onFinish: () => form.reset("password", "password_confirmation")
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Link = resolveComponent("Link");
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Reset Password" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Link, {
              href: "/",
              class: "mb-4 flex items-center justify-center"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(ApplicationLogo, { class: "h-20 w-20 fill-current text-neutral-500" }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(ApplicationLogo, { class: "h-20 w-20 fill-current text-neutral-500" })
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<form${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "email",
              name: "email",
              type: "email",
              modelValue: unref(form).email,
              "onUpdate:modelValue": ($event) => unref(form).email = $event,
              label: "Email",
              required: "",
              autofocus: "",
              autocomplete: "username",
              "error-message": unref(form).errors.email
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "password",
              name: "password",
              type: "password",
              modelValue: unref(form).password,
              "onUpdate:modelValue": ($event) => unref(form).password = $event,
              label: "Password",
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
              label: "Confirm Password",
              required: "",
              autocomplete: "new-password",
              "error-message": unref(form).errors.password_confirmation
            }, null, _parent2, _scopeId));
            _push2(`<div class="mt-4"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$3, {
              variant: "primary",
              class: ["w-full", { "opacity-25": unref(form).processing }],
              disabled: unref(form).processing
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Reset Password `);
                } else {
                  return [
                    createTextVNode(" Reset Password ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></form>`);
          } else {
            return [
              createVNode(_component_Link, {
                href: "/",
                class: "mb-4 flex items-center justify-center"
              }, {
                default: withCtx(() => [
                  createVNode(ApplicationLogo, { class: "h-20 w-20 fill-current text-neutral-500" })
                ]),
                _: 1
              }),
              createVNode("form", {
                onSubmit: withModifiers(submit, ["prevent"])
              }, [
                createVNode(_sfc_main$2, {
                  id: "email",
                  name: "email",
                  type: "email",
                  modelValue: unref(form).email,
                  "onUpdate:modelValue": ($event) => unref(form).email = $event,
                  label: "Email",
                  required: "",
                  autofocus: "",
                  autocomplete: "username",
                  "error-message": unref(form).errors.email
                }, null, 8, ["modelValue", "onUpdate:modelValue", "error-message"]),
                createVNode(_sfc_main$2, {
                  id: "password",
                  name: "password",
                  type: "password",
                  modelValue: unref(form).password,
                  "onUpdate:modelValue": ($event) => unref(form).password = $event,
                  label: "Password",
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
                  label: "Confirm Password",
                  required: "",
                  autocomplete: "new-password",
                  "error-message": unref(form).errors.password_confirmation
                }, null, 8, ["modelValue", "onUpdate:modelValue", "error-message"]),
                createVNode("div", { class: "mt-4" }, [
                  createVNode(_sfc_main$3, {
                    variant: "primary",
                    class: ["w-full", { "opacity-25": unref(form).processing }],
                    disabled: unref(form).processing
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" Reset Password ")
                    ]),
                    _: 1
                  }, 8, ["class", "disabled"])
                ])
              ], 32)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Auth/ResetPassword.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
