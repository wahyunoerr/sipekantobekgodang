import { defineComponent, onMounted, onUnmounted, computed, mergeProps, useSSRContext, ref, withCtx, createTextVNode, unref, createVNode, withKeys, nextTick } from "vue";
import { ssrRenderAttrs, ssrRenderClass, ssrRenderSlot, ssrRenderComponent } from "vue/server-renderer";
import { _ as _sfc_main$2 } from "./BaseButton-Be2AQ8dW.js";
import { _ as _sfc_main$3 } from "./BaseInput-Bg1vzM58.js";
import { useForm } from "@inertiajs/vue3";
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "BaseModal",
  __ssrInlineRender: true,
  props: {
    show: { type: Boolean },
    maxWidth: { default: "lg" },
    closeable: { type: Boolean, default: true }
  },
  emits: ["update:show", "close"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const close = () => {
      if (!props.closeable) {
        return;
      }
      emit("update:show", false);
      emit("close");
    };
    const handleKeydown = (event) => {
      if (event.key === "Escape" && props.show && props.closeable) {
        close();
      }
    };
    onMounted(() => {
      document.addEventListener("keydown", handleKeydown);
    });
    onUnmounted(() => {
      document.removeEventListener("keydown", handleKeydown);
    });
    const maxWidthClass = computed(() => {
      const sizes = {
        sm: "max-w-sm",
        md: "max-w-md",
        lg: "max-w-lg",
        xl: "max-w-xl",
        "2xl": "max-w-2xl"
      };
      return sizes[props.maxWidth];
    });
    return (_ctx, _push, _parent, _attrs) => {
      if (__props.show) {
        _push(`<div${ssrRenderAttrs(mergeProps({
          class: "fixed inset-0 z-50 flex items-center justify-center p-4",
          role: "dialog",
          "aria-modal": "true"
        }, _attrs))}><div class="fixed inset-0 bg-neutral-950/50 backdrop-blur-sm" aria-hidden="true"></div><div class="${ssrRenderClass([
          "relative z-10 w-full overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-xl",
          maxWidthClass.value
        ])}">`);
        if (_ctx.$slots.header) {
          _push(`<div class="flex items-start justify-between gap-4 border-b border-neutral-100 px-6 py-4"><div class="min-w-0 flex-1">`);
          ssrRenderSlot(_ctx.$slots, "header", {}, null, _push, _parent);
          _push(`</div>`);
          if (__props.closeable) {
            _push(`<button type="button" class="shrink-0 rounded-lg p-1 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700" aria-label="Tutup dialog"><svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="px-6 py-5">`);
        ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
        _push(`</div>`);
        if (_ctx.$slots.footer) {
          _push(`<div class="flex justify-end gap-3 border-t border-neutral-100 bg-neutral-50 px-6 py-4">`);
          ssrRenderSlot(_ctx.$slots, "footer", {}, null, _push, _parent);
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div>`);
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
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "DeleteUserForm",
  __ssrInlineRender: true,
  setup(__props) {
    const confirmingUserDeletion = ref(false);
    const passwordInput = ref(null);
    const form = useForm({
      password: ""
    });
    const passwordError = computed(() => form.errors.password || form.errors.account || "");
    const confirmUserDeletion = () => {
      confirmingUserDeletion.value = true;
      nextTick(() => {
        var _a, _b;
        return (_b = (_a = passwordInput.value) == null ? void 0 : _a.focus) == null ? void 0 : _b.call(_a);
      });
    };
    const closeModal = () => {
      confirmingUserDeletion.value = false;
      form.clearErrors();
      form.reset();
    };
    const deleteUser = () => {
      if (form.processing) return;
      form.delete(route("profile.destroy"), {
        preserveScroll: true,
        onSuccess: () => closeModal(),
        onError: () => {
          form.reset("password");
          nextTick(() => {
            var _a, _b;
            return (_b = (_a = passwordInput.value) == null ? void 0 : _a.focus) == null ? void 0 : _b.call(_a);
          });
        }
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><header><h2 class="text-lg font-semibold text-neutral-900">Hapus Akun</h2><p class="mt-1 text-sm text-neutral-600"> Setelah akun Anda dihapus, seluruh data dan sumber daya di dalamnya akan dihapus secara permanen. Sebelum menghapus akun, pastikan Anda telah mengunduh informasi penting yang ingin disimpan. </p></header>`);
      _push(ssrRenderComponent(_sfc_main$2, {
        type: "button",
        variant: "danger",
        onClick: confirmUserDeletion
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Hapus Akun `);
          } else {
            return [
              createTextVNode(" Hapus Akun ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$1, {
        show: confirmingUserDeletion.value,
        onClose: closeModal,
        "max-width": "md"
      }, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h2 class="text-lg font-semibold text-neutral-900"${_scopeId}> Apakah Anda yakin ingin menghapus akun Anda? </h2>`);
          } else {
            return [
              createVNode("h2", { class: "text-lg font-semibold text-neutral-900" }, " Apakah Anda yakin ingin menghapus akun Anda? ")
            ];
          }
        }),
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$2, {
              type: "button",
              variant: "secondary",
              onClick: closeModal
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Batal `);
                } else {
                  return [
                    createTextVNode(" Batal ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$2, {
              type: "button",
              variant: "danger",
              "is-loading": unref(form).processing,
              disabled: unref(form).processing,
              onClick: deleteUser
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Hapus Akun `);
                } else {
                  return [
                    createTextVNode(" Hapus Akun ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_sfc_main$2, {
                type: "button",
                variant: "secondary",
                onClick: closeModal
              }, {
                default: withCtx(() => [
                  createTextVNode(" Batal ")
                ]),
                _: 1
              }),
              createVNode(_sfc_main$2, {
                type: "button",
                variant: "danger",
                "is-loading": unref(form).processing,
                disabled: unref(form).processing,
                onClick: deleteUser
              }, {
                default: withCtx(() => [
                  createTextVNode(" Hapus Akun ")
                ]),
                _: 1
              }, 8, ["is-loading", "disabled"])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="text-sm leading-6 text-neutral-600"${_scopeId}> Setelah akun Anda dihapus, seluruh data akan dihapus secara permanen. Masukkan kata sandi Anda untuk mengonfirmasi penghapusan akun. </p><div class="mt-6"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$3, {
              id: "delete_account_password",
              name: "password",
              ref_key: "passwordInput",
              ref: passwordInput,
              modelValue: unref(form).password,
              "onUpdate:modelValue": ($event) => unref(form).password = $event,
              type: "password",
              label: "Kata Sandi",
              placeholder: "Masukkan kata sandi Anda",
              autocomplete: "current-password",
              "has-error": Boolean(passwordError.value),
              "error-message": passwordError.value,
              onKeyup: deleteUser
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("p", { class: "text-sm leading-6 text-neutral-600" }, " Setelah akun Anda dihapus, seluruh data akan dihapus secara permanen. Masukkan kata sandi Anda untuk mengonfirmasi penghapusan akun. "),
              createVNode("div", { class: "mt-6" }, [
                createVNode(_sfc_main$3, {
                  id: "delete_account_password",
                  name: "password",
                  ref_key: "passwordInput",
                  ref: passwordInput,
                  modelValue: unref(form).password,
                  "onUpdate:modelValue": ($event) => unref(form).password = $event,
                  type: "password",
                  label: "Kata Sandi",
                  placeholder: "Masukkan kata sandi Anda",
                  autocomplete: "current-password",
                  "has-error": Boolean(passwordError.value),
                  "error-message": passwordError.value,
                  onKeyup: withKeys(deleteUser, ["enter"])
                }, null, 8, ["modelValue", "onUpdate:modelValue", "has-error", "error-message"])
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
