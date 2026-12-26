import { defineComponent, computed, unref, withCtx, createTextVNode, createVNode, withModifiers, withDirectives, openBlock, createBlock, Fragment, renderList, toDisplayString, vModelSelect, createCommentVNode, vModelCheckbox, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrRenderClass, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrInterpolate, ssrRenderDynamicModel } from "vue/server-renderer";
import { _ as _sfc_main$3 } from "./BaseButton-Be2AQ8dW.js";
import { _ as _sfc_main$2 } from "./BaseInput-ylKUwkyE.js";
import { t as toast } from "./useToast-CnMoWclk.js";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-BTS35VOl.js";
import { usePage, useForm, Head, Link } from "@inertiajs/vue3";
import "sweetalert2";
import "./presentation-BQSfbNcE.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Create",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const formTypes = computed(() => page.props.forms ?? []);
    const requirements = computed(() => page.props.persyaratans ?? []);
    const form = useForm({
      name: "",
      form_id: "",
      persyaratan_ids: []
    });
    const getFirstErrorMessage = (errors, fallback) => {
      const value = Object.values(errors)[0];
      if (Array.isArray(value)) return value[0] || fallback;
      return value || fallback;
    };
    const submit = () => {
      if (form.processing) return;
      form.post(route("jenis-surats.store"), {
        preserveScroll: true,
        onError: (errors) => {
          toast.error(getFirstErrorMessage(errors, "Gagal menambahkan jenis surat. Periksa kembali data Anda."));
        }
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Tambah Jenis Surat" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h1 class="section-title"${_scopeId}>Tambah Jenis Surat</h1>`);
          } else {
            return [
              createVNode("h1", { class: "section-title" }, "Tambah Jenis Surat")
            ];
          }
        }),
        description: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="section-subtitle"${_scopeId}>Tambahkan layanan surat baru beserta jenis form dan persyaratannya.</p>`);
          } else {
            return [
              createVNode("p", { class: "section-subtitle" }, "Tambahkan layanan surat baru beserta jenis form dan persyaratannya.")
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="mx-auto max-w-3xl"${_scopeId}><div class="card-base p-6 sm:p-8"${_scopeId}><form${ssrRenderAttr("aria-busy", unref(form).processing)} class="space-y-6"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "name",
              name: "name",
              modelValue: unref(form).name,
              "onUpdate:modelValue": ($event) => unref(form).name = $event,
              label: "Nama Jenis Surat",
              placeholder: "Contoh: Surat Keterangan Domisili",
              required: "",
              autofocus: "",
              "has-error": Boolean(unref(form).errors.name),
              "error-message": unref(form).errors.name
            }, null, _parent2, _scopeId));
            _push2(`<div${_scopeId}><label for="form_id" class="label-base"${_scopeId}> Jenis Form <span class="ml-0.5 text-red-500"${_scopeId}>*</span></label><select id="form_id" name="form_id" required class="${ssrRenderClass([{ "border-red-500 focus:border-red-500 focus:ring-red-500": Boolean(unref(form).errors.form_id) }, "input-base mt-1"])}"${_scopeId}><option value="" disabled${ssrIncludeBooleanAttr(Array.isArray(unref(form).form_id) ? ssrLooseContain(unref(form).form_id, "") : ssrLooseEqual(unref(form).form_id, "")) ? " selected" : ""}${_scopeId}>Pilih jenis form</option><!--[-->`);
            ssrRenderList(formTypes.value, (formType) => {
              _push2(`<option${ssrRenderAttr("value", formType.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).form_id) ? ssrLooseContain(unref(form).form_id, formType.id) : ssrLooseEqual(unref(form).form_id, formType.id)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(formType.name)}</option>`);
            });
            _push2(`<!--]--></select>`);
            if (formTypes.value.length === 0) {
              _push2(`<p class="mt-2 text-xs text-amber-700"${_scopeId}> Belum ada jenis form. `);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("jenis-forms.create"),
                class: "font-semibold underline hover:text-amber-900"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` Tambah jenis form terlebih dahulu → `);
                  } else {
                    return [
                      createTextVNode(" Tambah jenis form terlebih dahulu → ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</p>`);
            } else {
              _push2(`<!---->`);
            }
            if (unref(form).errors.form_id) {
              _push2(`<p class="mt-1 text-xs text-red-600"${_scopeId}>${ssrInterpolate(unref(form).errors.form_id)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div${_scopeId}><span class="label-base"${_scopeId}>Persyaratan</span>`);
            if (requirements.value.length > 0) {
              _push2(`<div class="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2"${_scopeId}><!--[-->`);
              ssrRenderList(requirements.value, (requirement) => {
                _push2(`<label${ssrRenderAttr("for", `requirement-${requirement.id}`)} class="${ssrRenderClass([{ "border-primary-500 bg-primary-50/60 text-primary-900": unref(form).persyaratan_ids.includes(requirement.id) }, "flex cursor-pointer items-center gap-3 rounded-xl border border-neutral-200 px-4 py-3 text-sm text-neutral-700 transition-colors hover:border-primary-300 hover:bg-primary-50/40"])}"${_scopeId}><input${ssrRenderAttr("id", `requirement-${requirement.id}`)} type="checkbox"${ssrRenderAttr("value", requirement.id)}${ssrRenderDynamicModel("checkbox", unref(form).persyaratan_ids, requirement.id)} class="h-4 w-4 rounded border-neutral-300 text-primary-600 focus:ring-primary-500"${_scopeId}><span class="font-medium"${_scopeId}>${ssrInterpolate(requirement.name)}</span></label>`);
              });
              _push2(`<!--]--></div>`);
            } else {
              _push2(`<p class="mt-1 text-sm text-neutral-500"${_scopeId}> Belum ada data persyaratan yang tersedia. `);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("persyaratan.create"),
                class: "font-semibold text-primary-600 underline hover:text-primary-700"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` Tambah persyaratan → `);
                  } else {
                    return [
                      createTextVNode(" Tambah persyaratan → ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</p>`);
            }
            if (unref(form).errors.persyaratan_ids) {
              _push2(`<p class="mt-1 text-xs text-red-600"${_scopeId}>${ssrInterpolate(unref(form).errors.persyaratan_ids)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:flex-row sm:justify-end"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("jenis-surats.index"),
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
            _push2(ssrRenderComponent(_sfc_main$3, {
              type: "submit",
              variant: "primary",
              "is-loading": unref(form).processing,
              disabled: unref(form).processing
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Simpan Jenis Surat `);
                } else {
                  return [
                    createTextVNode(" Simpan Jenis Surat ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></form></div></div>`);
          } else {
            return [
              createVNode("div", { class: "mx-auto max-w-3xl" }, [
                createVNode("div", { class: "card-base p-6 sm:p-8" }, [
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
                      label: "Nama Jenis Surat",
                      placeholder: "Contoh: Surat Keterangan Domisili",
                      required: "",
                      autofocus: "",
                      "has-error": Boolean(unref(form).errors.name),
                      "error-message": unref(form).errors.name
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "has-error", "error-message"]),
                    createVNode("div", null, [
                      createVNode("label", {
                        for: "form_id",
                        class: "label-base"
                      }, [
                        createTextVNode(" Jenis Form "),
                        createVNode("span", { class: "ml-0.5 text-red-500" }, "*")
                      ]),
                      withDirectives(createVNode("select", {
                        id: "form_id",
                        name: "form_id",
                        "onUpdate:modelValue": ($event) => unref(form).form_id = $event,
                        required: "",
                        class: ["input-base mt-1", { "border-red-500 focus:border-red-500 focus:ring-red-500": Boolean(unref(form).errors.form_id) }]
                      }, [
                        createVNode("option", {
                          value: "",
                          disabled: ""
                        }, "Pilih jenis form"),
                        (openBlock(true), createBlock(Fragment, null, renderList(formTypes.value, (formType) => {
                          return openBlock(), createBlock("option", {
                            key: formType.id,
                            value: formType.id
                          }, toDisplayString(formType.name), 9, ["value"]);
                        }), 128))
                      ], 10, ["onUpdate:modelValue"]), [
                        [vModelSelect, unref(form).form_id]
                      ]),
                      formTypes.value.length === 0 ? (openBlock(), createBlock("p", {
                        key: 0,
                        class: "mt-2 text-xs text-amber-700"
                      }, [
                        createTextVNode(" Belum ada jenis form. "),
                        createVNode(unref(Link), {
                          href: _ctx.route("jenis-forms.create"),
                          class: "font-semibold underline hover:text-amber-900"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(" Tambah jenis form terlebih dahulu → ")
                          ]),
                          _: 1
                        }, 8, ["href"])
                      ])) : createCommentVNode("", true),
                      unref(form).errors.form_id ? (openBlock(), createBlock("p", {
                        key: 1,
                        class: "mt-1 text-xs text-red-600"
                      }, toDisplayString(unref(form).errors.form_id), 1)) : createCommentVNode("", true)
                    ]),
                    createVNode("div", null, [
                      createVNode("span", { class: "label-base" }, "Persyaratan"),
                      requirements.value.length > 0 ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2"
                      }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(requirements.value, (requirement) => {
                          return openBlock(), createBlock("label", {
                            key: requirement.id,
                            for: `requirement-${requirement.id}`,
                            class: ["flex cursor-pointer items-center gap-3 rounded-xl border border-neutral-200 px-4 py-3 text-sm text-neutral-700 transition-colors hover:border-primary-300 hover:bg-primary-50/40", { "border-primary-500 bg-primary-50/60 text-primary-900": unref(form).persyaratan_ids.includes(requirement.id) }]
                          }, [
                            withDirectives(createVNode("input", {
                              id: `requirement-${requirement.id}`,
                              type: "checkbox",
                              value: requirement.id,
                              "onUpdate:modelValue": ($event) => unref(form).persyaratan_ids = $event,
                              class: "h-4 w-4 rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
                            }, null, 8, ["id", "value", "onUpdate:modelValue"]), [
                              [vModelCheckbox, unref(form).persyaratan_ids]
                            ]),
                            createVNode("span", { class: "font-medium" }, toDisplayString(requirement.name), 1)
                          ], 10, ["for"]);
                        }), 128))
                      ])) : (openBlock(), createBlock("p", {
                        key: 1,
                        class: "mt-1 text-sm text-neutral-500"
                      }, [
                        createTextVNode(" Belum ada data persyaratan yang tersedia. "),
                        createVNode(unref(Link), {
                          href: _ctx.route("persyaratan.create"),
                          class: "font-semibold text-primary-600 underline hover:text-primary-700"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(" Tambah persyaratan → ")
                          ]),
                          _: 1
                        }, 8, ["href"])
                      ])),
                      unref(form).errors.persyaratan_ids ? (openBlock(), createBlock("p", {
                        key: 2,
                        class: "mt-1 text-xs text-red-600"
                      }, toDisplayString(unref(form).errors.persyaratan_ids), 1)) : createCommentVNode("", true)
                    ]),
                    createVNode("div", { class: "flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:flex-row sm:justify-end" }, [
                      createVNode(unref(Link), {
                        href: _ctx.route("jenis-surats.index"),
                        class: "btn-secondary text-center"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(" Kembali ")
                        ]),
                        _: 1
                      }, 8, ["href"]),
                      createVNode(_sfc_main$3, {
                        type: "submit",
                        variant: "primary",
                        "is-loading": unref(form).processing,
                        disabled: unref(form).processing
                      }, {
                        default: withCtx(() => [
                          createTextVNode(" Simpan Jenis Surat ")
                        ]),
                        _: 1
                      }, 8, ["is-loading", "disabled"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/JenisSurat/Create.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
