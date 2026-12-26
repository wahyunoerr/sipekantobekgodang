import { defineComponent, ref, computed, mergeProps, withCtx, createTextVNode, unref, createVNode, withKeys, nextTick, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { _ as _sfc_main$1 } from "./BaseButton-Be2AQ8dW.js";
import { _ as _sfc_main$3 } from "./BaseInput-ylKUwkyE.js";
import { _ as _sfc_main$2 } from "./BaseModal-CpelXE2x.js";
import { useForm } from "@inertiajs/vue3";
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
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><header><h2 class="text-lg font-semibold text-neutral-900">Hapus Akun</h2><p class="mt-1 text-sm text-neutral-600"> Setelah akun Anda dihapus, seluruh data dan sumber daya di dalamnya akan dihapus secara permanen. Sebelum menghapus akun, pastikan Anda telah mengunduh informasi penting yang ingin disimpan. </p><p class="mt-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-xs leading-5 text-neutral-600"> Catatan: akun yang masih memiliki arsip pengajuan surat atau merupakan akun admin terakhir tidak dapat dihapus. </p></header>`);
      _push(ssrRenderComponent(_sfc_main$1, {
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
      _push(ssrRenderComponent(_sfc_main$2, {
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
            _push2(ssrRenderComponent(_sfc_main$1, {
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
            _push2(ssrRenderComponent(_sfc_main$1, {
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
              createVNode(_sfc_main$1, {
                type: "button",
                variant: "secondary",
                onClick: closeModal
              }, {
                default: withCtx(() => [
                  createTextVNode(" Batal ")
                ]),
                _: 1
              }),
              createVNode(_sfc_main$1, {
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
