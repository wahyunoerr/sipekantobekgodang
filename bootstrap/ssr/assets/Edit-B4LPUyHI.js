import { defineComponent, unref, withCtx, createVNode, withModifiers, withDirectives, vModelText, createTextVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderAttr } from "vue/server-renderer";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-BnQM3YiI.js";
import { usePage, useForm, Head, router } from "@inertiajs/vue3";
import Swal from "sweetalert2";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Edit",
  __ssrInlineRender: true,
  setup(__props) {
    const { props } = usePage();
    const form = useForm({
      name: props.persyaratan.name
    });
    const submit = () => {
      form.put(
        route("persyaratan.update", { persyaratan: props.persyaratan.id }),
        {
          onSuccess: () => {
            Swal.fire({
              icon: "success",
              title: "Success",
              text: "Persyaratan updated successfully!"
            });
          },
          onError: (errors) => {
            Swal.fire({
              icon: "error",
              title: "Oops...",
              text: "Something went wrong!"
            });
          }
        }
      );
    };
    const goBack = () => {
      router.get(route("persyaratan.index"));
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Edit Persyaratan" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Edit Persyaratan `);
          } else {
            return [
              createTextVNode(" Edit Persyaratan ")
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="max-w-2xl mx-auto mt-8"${_scopeId}><div class="bg-white shadow-md rounded-lg p-6"${_scopeId}><form${_scopeId}><div class="mb-4"${_scopeId}><label for="name" class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>Name</label><input type="text"${ssrRenderAttr("value", unref(form).name)} id="name" required placeholder="Masukkan nama persyaratan" class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"${_scopeId}></div><div class="flex justify-end space-x-4"${_scopeId}><button type="button" class="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"${_scopeId}> Back </button><button type="submit" class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"${_scopeId}> Update </button></div></form></div></div>`);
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
                        placeholder: "Masukkan nama persyaratan",
                        class: "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [vModelText, unref(form).name]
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Persyaratan/Edit.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
