import { defineComponent, computed, unref, withCtx, createTextVNode, createVNode, openBlock, createBlock, createCommentVNode, withModifiers, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr } from "vue/server-renderer";
import { _ as _sfc_main$3 } from "./BaseButton-Be2AQ8dW.js";
import { _ as _sfc_main$2 } from "./BaseInput-Bg1vzM58.js";
import { t as toast } from "./useToast-CnMoWclk.js";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-CSjjudlm.js";
import { usePage, useForm, Head, Link } from "@inertiajs/vue3";
import "sweetalert2";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Edit",
  __ssrInlineRender: true,
  setup(__props) {
    var _a;
    const coreRoleNames = ["admin", "warga"];
    const page = usePage();
    const role = computed(() => page.props.role);
    const isCoreRole = computed(() => {
      var _a2;
      return coreRoleNames.includes((((_a2 = role.value) == null ? void 0 : _a2.name) ?? "").toLowerCase());
    });
    const form = useForm({
      name: ((_a = role.value) == null ? void 0 : _a.name) ?? ""
    });
    const getFirstErrorMessage = (errors, fallback) => {
      const value = errors.name ?? Object.values(errors)[0];
      if (Array.isArray(value)) return value[0] || fallback;
      return value || fallback;
    };
    const submit = () => {
      if (form.processing) return;
      form.put(route("roles.update", role.value.id), {
        preserveScroll: true,
        onSuccess: () => {
          toast.success("Role berhasil diperbarui.");
        },
        onError: (errors) => {
          toast.error(getFirstErrorMessage(errors, "Gagal memperbarui role. Periksa kembali data Anda."));
        }
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Ubah Role" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h1 class="section-title"${_scopeId}>Ubah Role</h1>`);
          } else {
            return [
              createVNode("h1", { class: "section-title" }, "Ubah Role")
            ];
          }
        }),
        description: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="section-subtitle"${_scopeId}>Perbarui nama peran pengguna di sistem.</p>`);
          } else {
            return [
              createVNode("p", { class: "section-subtitle" }, "Perbarui nama peran pengguna di sistem.")
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="mx-auto max-w-2xl"${_scopeId}><div class="card-base p-6 sm:p-8"${_scopeId}>`);
            if (isCoreRole.value) {
              _push2(`<div role="alert" class="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"${_scopeId}> Role inti sistem (admin/warga) tidak dapat diubah namanya untuk menjaga keamanan akses aplikasi. </div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<form${ssrRenderAttr("aria-busy", unref(form).processing)} class="space-y-6"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "name",
              name: "name",
              modelValue: unref(form).name,
              "onUpdate:modelValue": ($event) => unref(form).name = $event,
              label: "Nama Role",
              placeholder: "Masukkan nama role",
              required: "",
              autofocus: "",
              disabled: isCoreRole.value,
              "has-error": Boolean(unref(form).errors.name),
              "error-message": unref(form).errors.name
            }, null, _parent2, _scopeId));
            _push2(`<div class="flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:flex-row sm:justify-end"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("roles.index"),
              class: "btn-secondary text-center"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Kembali `);
                } else {
                  return [
                    createTextVNode(" Kembali ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            if (!isCoreRole.value) {
              _push2(ssrRenderComponent(_sfc_main$3, {
                type: "submit",
                variant: "primary",
                "is-loading": unref(form).processing,
                disabled: unref(form).processing
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` Simpan Perubahan `);
                  } else {
                    return [
                      createTextVNode(" Simpan Perubahan ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></form></div></div>`);
          } else {
            return [
              createVNode("div", { class: "mx-auto max-w-2xl" }, [
                createVNode("div", { class: "card-base p-6 sm:p-8" }, [
                  isCoreRole.value ? (openBlock(), createBlock("div", {
                    key: 0,
                    role: "alert",
                    class: "mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
                  }, " Role inti sistem (admin/warga) tidak dapat diubah namanya untuk menjaga keamanan akses aplikasi. ")) : createCommentVNode("", true),
                  createVNode("form", {
                    onSubmit: withModifiers(submit, ["prevent"]),
                    "aria-busy": unref(form).processing,
                    class: "space-y-6"
                  }, [
                    createVNode(_sfc_main$2, {
                      id: "name",
                      name: "name",
                      modelValue: unref(form).name,
                      "onUpdate:modelValue": ($event) => unref(form).name = $event,
                      label: "Nama Role",
                      placeholder: "Masukkan nama role",
                      required: "",
                      autofocus: "",
                      disabled: isCoreRole.value,
                      "has-error": Boolean(unref(form).errors.name),
                      "error-message": unref(form).errors.name
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled", "has-error", "error-message"]),
                    createVNode("div", { class: "flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:flex-row sm:justify-end" }, [
                      createVNode(unref(Link), {
                        href: _ctx.route("roles.index"),
                        class: "btn-secondary text-center"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(" Kembali ")
                        ]),
                        _: 1
                      }, 8, ["href"]),
                      !isCoreRole.value ? (openBlock(), createBlock(_sfc_main$3, {
                        key: 0,
                        type: "submit",
                        variant: "primary",
                        "is-loading": unref(form).processing,
                        disabled: unref(form).processing
                      }, {
                        default: withCtx(() => [
                          createTextVNode(" Simpan Perubahan ")
                        ]),
                        _: 1
                      }, 8, ["is-loading", "disabled"])) : createCommentVNode("", true)
                    ])
                  ], 40, ["aria-busy"])
                ])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Roles/Edit.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
