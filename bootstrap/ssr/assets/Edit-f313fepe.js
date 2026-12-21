import { defineComponent, ref, onMounted, unref, withCtx, createVNode, withModifiers, withDirectives, vModelText, openBlock, createBlock, Fragment, renderList, toDisplayString, vModelSelect, createTextVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderAttr, ssrRenderList, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrInterpolate } from "vue/server-renderer";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-BnQM3YiI.js";
import { usePage, useForm, Head, router } from "@inertiajs/vue3";
import Swal from "sweetalert2";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Edit",
  __ssrInlineRender: true,
  setup(__props) {
    const { props } = usePage();
    const roles = props.roles || [];
    const retypePassword = ref("");
    const form = useForm({
      name: "",
      email: "",
      password: "",
      role: "",
      nik: "",
      nokk: "",
      alamat: "",
      jenis_kelamin: "",
      tempat_lahir: "",
      tanggal_lahir: "",
      agama: "",
      pekerjaan: ""
    });
    onMounted(() => {
      form.name = props.user.name;
      form.email = props.user.email;
      form.role = props.user.roles && props.user.roles.length > 0 ? props.user.roles[0].name : "";
      form.nik = props.user.nik ?? "";
      form.nokk = props.user.nokk ?? "";
      form.alamat = props.user.alamat ?? "";
      form.jenis_kelamin = props.user.jenis_kelamin ?? "";
      form.tempat_lahir = props.user.tempat_lahir ?? "";
      form.tanggal_lahir = props.user.tanggal_lahir ?? "";
      form.agama = props.user.agama ?? "";
      form.pekerjaan = props.user.pekerjaan ?? "";
    });
    const submit = () => {
      if (form.password && form.password !== retypePassword.value) {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Passwords do not match!"
        });
        return;
      }
      form.put(route("users.update", { uuid: props.user.uuid }), {
        onSuccess: () => {
          Swal.fire({
            icon: "success",
            title: "Success",
            text: "User updated successfully!"
          });
        },
        onError: (errors) => {
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Something went wrong!"
          });
        },
        preserveState: true
      });
    };
    const goBack = () => {
      router.get(route("users.index"));
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Edit User" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Edit User `);
          } else {
            return [
              createTextVNode(" Edit User ")
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="max-w-2xl mx-auto mt-8"${_scopeId}><div class="bg-white shadow-md rounded-lg p-6"${_scopeId}><form${_scopeId}><div class="grid grid-cols-1 sm:grid-cols-2 gap-4"${_scopeId}><div class="mb-4"${_scopeId}><label for="name" class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>Name</label><input type="text"${ssrRenderAttr("value", unref(form).name)} id="name" required placeholder="Enter user name" class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"${_scopeId}></div><div class="mb-4"${_scopeId}><label for="email" class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>Email</label><input type="email"${ssrRenderAttr("value", unref(form).email)} id="email" required placeholder="Enter user email" class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"${_scopeId}></div><div class="mb-4"${_scopeId}><label for="role" class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>Role</label><select id="role" required class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"${_scopeId}><!--[-->`);
            ssrRenderList(unref(roles), (role) => {
              _push2(`<option${ssrRenderAttr("value", role.name)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).role) ? ssrLooseContain(unref(form).role, role.name) : ssrLooseEqual(unref(form).role, role.name)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(role.name)}</option>`);
            });
            _push2(`<!--]--></select></div><div class="mb-4"${_scopeId}><label for="nik" class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>NIK</label><input type="text"${ssrRenderAttr("value", unref(form).nik)} id="nik" placeholder="Enter NIK" class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"${_scopeId}></div><div class="mb-4"${_scopeId}><label for="nokk" class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>No KK</label><input type="text"${ssrRenderAttr("value", unref(form).nokk)} id="nokk" placeholder="Enter No KK" class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"${_scopeId}></div><div class="mb-4"${_scopeId}><label for="jenis_kelamin" class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>Jenis Kelamin</label><select id="jenis_kelamin" class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"${_scopeId}><option value="L"${ssrIncludeBooleanAttr(Array.isArray(unref(form).jenis_kelamin) ? ssrLooseContain(unref(form).jenis_kelamin, "L") : ssrLooseEqual(unref(form).jenis_kelamin, "L")) ? " selected" : ""}${_scopeId}>Laki-laki</option><option value="P"${ssrIncludeBooleanAttr(Array.isArray(unref(form).jenis_kelamin) ? ssrLooseContain(unref(form).jenis_kelamin, "P") : ssrLooseEqual(unref(form).jenis_kelamin, "P")) ? " selected" : ""}${_scopeId}>Perempuan</option></select></div><div class="mb-4"${_scopeId}><label for="tempat_lahir" class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>Tempat Lahir</label><input type="text"${ssrRenderAttr("value", unref(form).tempat_lahir)} id="tempat_lahir" placeholder="Enter Tempat Lahir" class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"${_scopeId}></div><div class="mb-4"${_scopeId}><label for="tanggal_lahir" class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>Tanggal Lahir</label><input type="date"${ssrRenderAttr("value", unref(form).tanggal_lahir)} id="tanggal_lahir" placeholder="Enter Tanggal Lahir" class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"${_scopeId}></div><div class="mb-4"${_scopeId}><label for="agama" class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>Agama</label><input type="text"${ssrRenderAttr("value", unref(form).agama)} id="agama" placeholder="Enter Agama" class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"${_scopeId}></div><div class="mb-4"${_scopeId}><label for="pekerjaan" class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>Pekerjaan</label><input type="text"${ssrRenderAttr("value", unref(form).pekerjaan)} id="pekerjaan" placeholder="Enter Pekerjaan" class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"${_scopeId}></div><div class="mb-4"${_scopeId}><label for="password" class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>Password</label><input type="password"${ssrRenderAttr("value", unref(form).password)} id="password" placeholder="Enter new password" class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"${_scopeId}></div><div class="mb-4"${_scopeId}><label for="retypePassword" class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>Retype Password</label><input type="password"${ssrRenderAttr("value", retypePassword.value)} id="retypePassword" placeholder="Retype new password" class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"${_scopeId}></div></div><div class="mb-4"${_scopeId}><label for="alamat" class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>Alamat</label><textarea id="alamat" placeholder="Enter Alamat" class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"${_scopeId}>${ssrInterpolate(unref(form).alamat)}</textarea></div><div class="flex justify-end space-x-4"${_scopeId}><button type="button" class="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"${_scopeId}> Back </button><button type="submit" class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"${_scopeId}> Update </button></div></form></div></div>`);
          } else {
            return [
              createVNode("div", { class: "max-w-2xl mx-auto mt-8" }, [
                createVNode("div", { class: "bg-white shadow-md rounded-lg p-6" }, [
                  createVNode("form", {
                    onSubmit: withModifiers(submit, ["prevent"])
                  }, [
                    createVNode("div", { class: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, [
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
                          placeholder: "Enter user name",
                          class: "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).name]
                        ])
                      ]),
                      createVNode("div", { class: "mb-4" }, [
                        createVNode("label", {
                          for: "email",
                          class: "block text-gray-700 text-sm font-bold mb-2"
                        }, "Email"),
                        withDirectives(createVNode("input", {
                          type: "email",
                          "onUpdate:modelValue": ($event) => unref(form).email = $event,
                          id: "email",
                          required: "",
                          placeholder: "Enter user email",
                          class: "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).email]
                        ])
                      ]),
                      createVNode("div", { class: "mb-4" }, [
                        createVNode("label", {
                          for: "role",
                          class: "block text-gray-700 text-sm font-bold mb-2"
                        }, "Role"),
                        withDirectives(createVNode("select", {
                          "onUpdate:modelValue": ($event) => unref(form).role = $event,
                          id: "role",
                          required: "",
                          class: "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(unref(roles), (role) => {
                            return openBlock(), createBlock("option", {
                              key: role.id,
                              value: role.name
                            }, toDisplayString(role.name), 9, ["value"]);
                          }), 128))
                        ], 8, ["onUpdate:modelValue"]), [
                          [vModelSelect, unref(form).role]
                        ])
                      ]),
                      createVNode("div", { class: "mb-4" }, [
                        createVNode("label", {
                          for: "nik",
                          class: "block text-gray-700 text-sm font-bold mb-2"
                        }, "NIK"),
                        withDirectives(createVNode("input", {
                          type: "text",
                          "onUpdate:modelValue": ($event) => unref(form).nik = $event,
                          id: "nik",
                          placeholder: "Enter NIK",
                          class: "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).nik]
                        ])
                      ]),
                      createVNode("div", { class: "mb-4" }, [
                        createVNode("label", {
                          for: "nokk",
                          class: "block text-gray-700 text-sm font-bold mb-2"
                        }, "No KK"),
                        withDirectives(createVNode("input", {
                          type: "text",
                          "onUpdate:modelValue": ($event) => unref(form).nokk = $event,
                          id: "nokk",
                          placeholder: "Enter No KK",
                          class: "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).nokk]
                        ])
                      ]),
                      createVNode("div", { class: "mb-4" }, [
                        createVNode("label", {
                          for: "jenis_kelamin",
                          class: "block text-gray-700 text-sm font-bold mb-2"
                        }, "Jenis Kelamin"),
                        withDirectives(createVNode("select", {
                          "onUpdate:modelValue": ($event) => unref(form).jenis_kelamin = $event,
                          id: "jenis_kelamin",
                          class: "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        }, [
                          createVNode("option", { value: "L" }, "Laki-laki"),
                          createVNode("option", { value: "P" }, "Perempuan")
                        ], 8, ["onUpdate:modelValue"]), [
                          [vModelSelect, unref(form).jenis_kelamin]
                        ])
                      ]),
                      createVNode("div", { class: "mb-4" }, [
                        createVNode("label", {
                          for: "tempat_lahir",
                          class: "block text-gray-700 text-sm font-bold mb-2"
                        }, "Tempat Lahir"),
                        withDirectives(createVNode("input", {
                          type: "text",
                          "onUpdate:modelValue": ($event) => unref(form).tempat_lahir = $event,
                          id: "tempat_lahir",
                          placeholder: "Enter Tempat Lahir",
                          class: "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).tempat_lahir]
                        ])
                      ]),
                      createVNode("div", { class: "mb-4" }, [
                        createVNode("label", {
                          for: "tanggal_lahir",
                          class: "block text-gray-700 text-sm font-bold mb-2"
                        }, "Tanggal Lahir"),
                        withDirectives(createVNode("input", {
                          type: "date",
                          "onUpdate:modelValue": ($event) => unref(form).tanggal_lahir = $event,
                          id: "tanggal_lahir",
                          placeholder: "Enter Tanggal Lahir",
                          class: "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).tanggal_lahir]
                        ])
                      ]),
                      createVNode("div", { class: "mb-4" }, [
                        createVNode("label", {
                          for: "agama",
                          class: "block text-gray-700 text-sm font-bold mb-2"
                        }, "Agama"),
                        withDirectives(createVNode("input", {
                          type: "text",
                          "onUpdate:modelValue": ($event) => unref(form).agama = $event,
                          id: "agama",
                          placeholder: "Enter Agama",
                          class: "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).agama]
                        ])
                      ]),
                      createVNode("div", { class: "mb-4" }, [
                        createVNode("label", {
                          for: "pekerjaan",
                          class: "block text-gray-700 text-sm font-bold mb-2"
                        }, "Pekerjaan"),
                        withDirectives(createVNode("input", {
                          type: "text",
                          "onUpdate:modelValue": ($event) => unref(form).pekerjaan = $event,
                          id: "pekerjaan",
                          placeholder: "Enter Pekerjaan",
                          class: "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).pekerjaan]
                        ])
                      ]),
                      createVNode("div", { class: "mb-4" }, [
                        createVNode("label", {
                          for: "password",
                          class: "block text-gray-700 text-sm font-bold mb-2"
                        }, "Password"),
                        withDirectives(createVNode("input", {
                          type: "password",
                          "onUpdate:modelValue": ($event) => unref(form).password = $event,
                          id: "password",
                          placeholder: "Enter new password",
                          class: "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, unref(form).password]
                        ])
                      ]),
                      createVNode("div", { class: "mb-4" }, [
                        createVNode("label", {
                          for: "retypePassword",
                          class: "block text-gray-700 text-sm font-bold mb-2"
                        }, "Retype Password"),
                        withDirectives(createVNode("input", {
                          type: "password",
                          "onUpdate:modelValue": ($event) => retypePassword.value = $event,
                          id: "retypePassword",
                          placeholder: "Retype new password",
                          class: "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, retypePassword.value]
                        ])
                      ])
                    ]),
                    createVNode("div", { class: "mb-4" }, [
                      createVNode("label", {
                        for: "alamat",
                        class: "block text-gray-700 text-sm font-bold mb-2"
                      }, "Alamat"),
                      withDirectives(createVNode("textarea", {
                        "onUpdate:modelValue": ($event) => unref(form).alamat = $event,
                        id: "alamat",
                        placeholder: "Enter Alamat",
                        class: "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [vModelText, unref(form).alamat]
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Users/Edit.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
