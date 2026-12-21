import { defineComponent, computed, mergeProps, useSSRContext, ref, withCtx, createTextVNode, unref, createVNode, withKeys, nextTick } from "vue";
import { ssrRenderAttrs, ssrRenderClass, ssrRenderSlot, ssrRenderComponent } from "vue/server-renderer";
import { _ as _sfc_main$2 } from "./BaseButton-C6rEbm-i.js";
import { _ as _sfc_main$3 } from "./BaseInput-BBicd_KL.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import { useForm } from "@inertiajs/vue3";
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "BaseModal",
  __ssrInlineRender: true,
  props: {
    show: { type: Boolean },
    maxWidth: {}
  },
  emits: ["update:show", "close"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const maxWidthClass = computed(() => {
      const sizes = {
        sm: "max-w-sm",
        md: "max-w-md",
        lg: "max-w-lg",
        xl: "max-w-xl",
        "2xl": "max-w-2xl"
      };
      return sizes[props.maxWidth ?? "lg"];
    });
    return (_ctx, _push, _parent, _attrs) => {
      if (__props.show) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "fixed inset-0 z-50 flex items-center justify-center" }, _attrs))} data-v-93151a57><div class="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity opacity-0 enter-opacity-100 leave-opacity-0" data-v-93151a57></div><div class="relative w-full max-w-lg m-4 transform transition-all duration-300 scale-95 opacity-0 enter-scale-100 enter-opacity-100 leave-scale-95 leave-opacity-0" data-v-93151a57><div class="${ssrRenderClass([
          "rounded-xl border border-neutral-200 bg-white shadow-xl overflow-hidden",
          maxWidthClass.value
        ])}" data-v-93151a57>`);
        if (_ctx.$slots.header) {
          _push(`<div class="px-6 py-4 border-b border-neutral-100" data-v-93151a57>`);
          ssrRenderSlot(_ctx.$slots, "header", {}, null, _push, _parent);
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="px-6 py-5" data-v-93151a57>`);
        ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
        _push(`</div>`);
        if (_ctx.$slots.footer) {
          _push(`<div class="px-6 py-4 border-t border-neutral-100 bg-neutral-50 flex gap-3 justify-end" data-v-93151a57>`);
          ssrRenderSlot(_ctx.$slots, "footer", {}, null, _push, _parent);
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/ui/BaseModal.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const BaseModal = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-93151a57"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "DeleteUserForm",
  __ssrInlineRender: true,
  setup(__props) {
    const confirmingUserDeletion = ref(false);
    const passwordInput = ref(null);
    const form = useForm({
      password: ""
    });
    const confirmUserDeletion = () => {
      confirmingUserDeletion.value = true;
      nextTick(() => {
        var _a;
        return (_a = passwordInput.value) == null ? void 0 : _a.focus();
      });
    };
    const deleteUser = () => {
      form.delete(route("profile.destroy"), {
        preserveScroll: true,
        onSuccess: () => closeModal(),
        onError: (errors) => {
          var _a;
          if (errors.password) {
            (_a = passwordInput.value) == null ? void 0 : _a.focus();
          }
        },
        onFinish: () => form.reset()
      });
    };
    const closeModal = () => {
      confirmingUserDeletion.value = false;
      form.reset();
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><header><h2 class="text-lg font-medium text-neutral-900">Delete Account</h2><p class="mt-1 text-sm text-neutral-600"> Once your account is deleted, all of its resources and data will be permanently deleted. Before deleting your account, please download any data or information that you wish to retain. </p></header>`);
      _push(ssrRenderComponent(_sfc_main$2, {
        variant: "danger",
        onClick: confirmUserDeletion
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Delete Account`);
          } else {
            return [
              createTextVNode("Delete Account")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(BaseModal, {
        show: confirmingUserDeletion.value,
        onClose: closeModal,
        "max-width": "md"
      }, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h2 class="text-lg font-medium text-neutral-900"${_scopeId}>Are you sure you want to delete your account?</h2>`);
          } else {
            return [
              createVNode("h2", { class: "text-lg font-medium text-neutral-900" }, "Are you sure you want to delete your account?")
            ];
          }
        }),
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$2, {
              variant: "secondary",
              onClick: closeModal
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Cancel`);
                } else {
                  return [
                    createTextVNode("Cancel")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$2, {
              variant: "danger",
              class: { "opacity-25": unref(form).processing },
              disabled: unref(form).processing,
              onClick: deleteUser
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Delete Account `);
                } else {
                  return [
                    createTextVNode(" Delete Account ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_sfc_main$2, {
                variant: "secondary",
                onClick: closeModal
              }, {
                default: withCtx(() => [
                  createTextVNode("Cancel")
                ]),
                _: 1
              }),
              createVNode(_sfc_main$2, {
                variant: "danger",
                class: { "opacity-25": unref(form).processing },
                disabled: unref(form).processing,
                onClick: deleteUser
              }, {
                default: withCtx(() => [
                  createTextVNode(" Delete Account ")
                ]),
                _: 1
              }, 8, ["class", "disabled"])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="text-sm text-neutral-600"${_scopeId}> Once your account is deleted, all of its resources and data will be permanently deleted. Please enter your password to confirm you would like to permanently delete your account. </p><div class="mt-6"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$3, {
              id: "password",
              name: "password",
              ref_key: "passwordInput",
              ref: passwordInput,
              modelValue: unref(form).password,
              "onUpdate:modelValue": ($event) => unref(form).password = $event,
              type: "password",
              label: "Password",
              placeholder: "Password",
              autocomplete: "current-password",
              onKeyup: deleteUser,
              "error-message": unref(form).errors.password || unref(form).errors.account
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("p", { class: "text-sm text-neutral-600" }, " Once your account is deleted, all of its resources and data will be permanently deleted. Please enter your password to confirm you would like to permanently delete your account. "),
              createVNode("div", { class: "mt-6" }, [
                createVNode(_sfc_main$3, {
                  id: "password",
                  name: "password",
                  ref_key: "passwordInput",
                  ref: passwordInput,
                  modelValue: unref(form).password,
                  "onUpdate:modelValue": ($event) => unref(form).password = $event,
                  type: "password",
                  label: "Password",
                  placeholder: "Password",
                  autocomplete: "current-password",
                  onKeyup: withKeys(deleteUser, ["enter"]),
                  "error-message": unref(form).errors.password || unref(form).errors.account
                }, null, 8, ["modelValue", "onUpdate:modelValue", "error-message"])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</section>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Profile/Partials/DeleteUserForm.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
