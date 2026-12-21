import { defineComponent, ref, unref, withCtx, createVNode, withModifiers, withDirectives, vModelText, openBlock, createBlock, Fragment, renderList, toDisplayString, vModelSelect, vModelCheckbox, createTextVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderAttr, ssrRenderList, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrInterpolate, ssrRenderDynamicModel } from "vue/server-renderer";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-BnQM3YiI.js";
import { usePage, useForm, Head, router } from "@inertiajs/vue3";
import Swal from "sweetalert2";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Edit",
  __ssrInlineRender: true,
  setup(__props) {
    const { props } = usePage();
    const forms = ref(props.forms);
    const persyaratans = ref(props.persyaratans);
    const form = useForm({
      name: props.jenisSurat.name,
      form_id: props.jenisSurat.form_id,
      persyaratan_ids: props.jenisSurat.persyaratans ? props.jenisSurat.persyaratans.map((p) => p.id) : []
    });
    const submit = () => {
      form.put(route("jenis-surats.update", { jenis_surat: props.jenisSurat.id }), {
        onSuccess: () => {
          Swal.fire({
            icon: "success",
            title: "Success",
            text: "Jenis Surat updated successfully!"
          });
        },
        onError: (errors) => {
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Something went wrong!"
          });
        }
      });
    };
    const goBack = () => {
      router.get(route("jenis-surats.index"));
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Edit Jenis Surat" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Edit Jenis Surat `);
          } else {
            return [
              createTextVNode(" Edit Jenis Surat ")
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="max-w-2xl mx-auto mt-8"${_scopeId}><div class="bg-white shadow-md rounded-lg p-6"${_scopeId}><form${_scopeId}><div class="mb-4"${_scopeId}><label for="name" class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>Name</label><input type="text"${ssrRenderAttr("value", unref(form).name)} id="name" required placeholder="Masukkan nama jenis surat" class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"${_scopeId}></div><div class="mb-4"${_scopeId}><label for="form_id" class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>Form</label><select id="form_id" class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"${_scopeId}><!--[-->`);
            ssrRenderList(forms.value, (form2) => {
              _push2(`<option${ssrRenderAttr("value", form2.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(form2).form_id) ? ssrLooseContain(unref(form2).form_id, form2.id) : ssrLooseEqual(unref(form2).form_id, form2.id)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(form2.name)}</option>`);
            });
            _push2(`<!--]--></select></div><div class="mb-4"${_scopeId}><label class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>Persyaratan</label><div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"${_scopeId}><!--[-->`);
            ssrRenderList(persyaratans.value, (persyaratan) => {
              _push2(`<div class="flex items-center mb-2"${_scopeId}><input type="checkbox"${ssrRenderAttr("value", persyaratan.id)}${ssrRenderDynamicModel("checkbox", unref(form).persyaratan_ids, persyaratan.id)} class="form-checkbox h-5 w-5 text-blue-600 transition duration-150 ease-in-out"${ssrIncludeBooleanAttr(unref(form).persyaratan_ids.includes(persyaratan.id)) ? " checked" : ""}${_scopeId}><label class="ml-2 text-gray-700"${_scopeId}>${ssrInterpolate(persyaratan.name)}</label></div>`);
            });
            _push2(`<!--]--></div></div><div class="flex justify-end space-x-4"${_scopeId}><button type="button" class="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"${_scopeId}> Back </button><button type="submit" class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"${_scopeId}> Update </button></div></form></div></div>`);
          } else {
            return [
              createVNode("div", { class: "max-w-2xl mx-auto mt-8" }, [
                createVNode("div", { class: "bg-white shadow-md rounded-lg p-6" }, [
                  createVNode("form", {
                    onSubmit: withModifiers(submit, ["prevent"])
                  }, [
                    createVNode("div", { class: "mb-4" }, [
                      createVNode("label", {
                        for: "name",
                        class: "block text-gray-700 text-sm font-bold mb-2"
                      }, "Name"),
                      withDirectives(createVNode("input", {
                        type: "text",
                        "onUpdate:modelValue": ($event) => unref(form).name = $event,
                        id: "name",
                        required: "",
                        placeholder: "Masukkan nama jenis surat",
                        class: "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [vModelText, unref(form).name]
                      ])
                    ]),
                    createVNode("div", { class: "mb-4" }, [
                      createVNode("label", {
                        for: "form_id",
                        class: "block text-gray-700 text-sm font-bold mb-2"
                      }, "Form"),
                      withDirectives(createVNode("select", {
                        "onUpdate:modelValue": ($event) => unref(form).form_id = $event,
                        id: "form_id",
                        class: "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                      }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(forms.value, (form2) => {
                          return openBlock(), createBlock("option", {
                            key: form2.id,
                            value: form2.id
                          }, toDisplayString(form2.name), 9, ["value"]);
                        }), 128))
                      ], 8, ["onUpdate:modelValue"]), [
                        [vModelSelect, unref(form).form_id]
                      ])
                    ]),
                    createVNode("div", { class: "mb-4" }, [
                      createVNode("label", { class: "block text-gray-700 text-sm font-bold mb-2" }, "Persyaratan"),
                      createVNode("div", { class: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(persyaratans.value, (persyaratan) => {
                          return openBlock(), createBlock("div", {
                            key: persyaratan.id,
                            class: "flex items-center mb-2"
                          }, [
                            withDirectives(createVNode("input", {
                              type: "checkbox",
                              value: persyaratan.id,
                              "onUpdate:modelValue": ($event) => unref(form).persyaratan_ids = $event,
                              class: "form-checkbox h-5 w-5 text-blue-600 transition duration-150 ease-in-out",
                              checked: unref(form).persyaratan_ids.includes(persyaratan.id)
                            }, null, 8, ["value", "onUpdate:modelValue", "checked"]), [
                              [vModelCheckbox, unref(form).persyaratan_ids]
                            ]),
                            createVNode("label", { class: "ml-2 text-gray-700" }, toDisplayString(persyaratan.name), 1)
                          ]);
                        }), 128))
                      ])
                    ]),
                    createVNode("div", { class: "flex justify-end space-x-4" }, [
                      createVNode("button", {
                        type: "button",
                        onClick: goBack,
                        class: "bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
                      }, " Back "),
                      createVNode("button", {
                        type: "submit",
                        class: "bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                      }, " Update ")
                    ])
                  ], 32)
                ])
              ])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/JenisSurat/Edit.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
