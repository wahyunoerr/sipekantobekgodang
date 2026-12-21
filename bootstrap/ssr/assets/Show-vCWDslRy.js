import { defineComponent, onMounted, unref, withCtx, createVNode, toDisplayString, createTextVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate } from "vue/server-renderer";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-BnQM3YiI.js";
import { usePage, Head, router } from "@inertiajs/vue3";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Show",
  __ssrInlineRender: true,
  setup(__props) {
    const { props } = usePage();
    const user = props.user;
    const fetchUserDetails = () => {
      router.get(route("users.show", user.uuid), {}, {
        preserveState: true,
        onSuccess: (page) => {
          router.reload({ preserveState: true });
        }
      });
    };
    onMounted(() => {
      fetchUserDetails();
    });
    const goBack = () => {
      router.get(route("users.index"));
    };
    const formatDate = (dateString) => {
      if (!dateString) return "Belum diisi";
      const options = { day: "numeric", month: "short", year: "numeric" };
      return new Date(dateString).toLocaleDateString("en-GB", options);
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "User Details" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` User Details `);
          } else {
            return [
              createTextVNode(" User Details ")
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b;
          if (_push2) {
            _push2(`<div class="max-w-2xl mx-auto mt-8"${_scopeId}><div class="bg-white shadow-md rounded-lg p-6"${_scopeId}><div class="grid grid-cols-1 sm:grid-cols-2 gap-4"${_scopeId}><div class="mb-4"${_scopeId}><label class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>Name</label><p class="text-gray-900"${_scopeId}>${ssrInterpolate(unref(user).name)}</p></div><div class="mb-4"${_scopeId}><label class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>Email</label><p class="text-gray-900"${_scopeId}>${ssrInterpolate(unref(user).email)}</p></div><div class="mb-4"${_scopeId}><label class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>Role</label><p class="text-gray-900"${_scopeId}>${ssrInterpolate(((_a = unref(user).roles[0]) == null ? void 0 : _a.name) || "No Role")}</p></div><div class="mb-4"${_scopeId}><label class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>NIK</label><p class="text-gray-900"${_scopeId}>${ssrInterpolate(unref(user).nik ? unref(user).nik.substring(0, 3) + "****" : "Belum diisi")}</p></div><div class="mb-4"${_scopeId}><label class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>No KK</label><p class="text-gray-900"${_scopeId}>${ssrInterpolate(unref(user).nokk ? unref(user).nokk.substring(0, 3) + "****" : "Belum diisi")}</p></div><div class="mb-4"${_scopeId}><label class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>Alamat</label><p class="text-gray-900"${_scopeId}>${ssrInterpolate(unref(user).alamat || "Belum diisi")}</p></div><div class="mb-4"${_scopeId}><label class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>Jenis Kelamin</label><p class="text-gray-900"${_scopeId}>${ssrInterpolate(unref(user).jenis_kelamin || "Belum diisi")}</p></div><div class="mb-4"${_scopeId}><label class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>Tempat Lahir</label><p class="text-gray-900"${_scopeId}>${ssrInterpolate(unref(user).tempat_lahir || "Belum diisi")}</p></div><div class="mb-4"${_scopeId}><label class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>Tanggal Lahir</label><p class="text-gray-900"${_scopeId}>${ssrInterpolate(formatDate(unref(user).tanggal_lahir))}</p></div><div class="mb-4"${_scopeId}><label class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>Agama</label><p class="text-gray-900"${_scopeId}>${ssrInterpolate(unref(user).agama || "Belum diisi")}</p></div><div class="mb-4"${_scopeId}><label class="block text-gray-700 text-sm font-bold mb-2"${_scopeId}>Pekerjaan</label><p class="text-gray-900"${_scopeId}>${ssrInterpolate(unref(user).pekerjaan || "Belum diisi")}</p></div></div><div class="flex justify-end space-x-4"${_scopeId}><button class="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"${_scopeId}> Back </button></div></div></div>`);
          } else {
            return [
              createVNode("div", { class: "max-w-2xl mx-auto mt-8" }, [
                createVNode("div", { class: "bg-white shadow-md rounded-lg p-6" }, [
                  createVNode("div", { class: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, [
                    createVNode("div", { class: "mb-4" }, [
                      createVNode("label", { class: "block text-gray-700 text-sm font-bold mb-2" }, "Name"),
                      createVNode("p", { class: "text-gray-900" }, toDisplayString(unref(user).name), 1)
                    ]),
                    createVNode("div", { class: "mb-4" }, [
                      createVNode("label", { class: "block text-gray-700 text-sm font-bold mb-2" }, "Email"),
                      createVNode("p", { class: "text-gray-900" }, toDisplayString(unref(user).email), 1)
                    ]),
                    createVNode("div", { class: "mb-4" }, [
                      createVNode("label", { class: "block text-gray-700 text-sm font-bold mb-2" }, "Role"),
                      createVNode("p", { class: "text-gray-900" }, toDisplayString(((_b = unref(user).roles[0]) == null ? void 0 : _b.name) || "No Role"), 1)
                    ]),
                    createVNode("div", { class: "mb-4" }, [
                      createVNode("label", { class: "block text-gray-700 text-sm font-bold mb-2" }, "NIK"),
                      createVNode("p", { class: "text-gray-900" }, toDisplayString(unref(user).nik ? unref(user).nik.substring(0, 3) + "****" : "Belum diisi"), 1)
                    ]),
                    createVNode("div", { class: "mb-4" }, [
                      createVNode("label", { class: "block text-gray-700 text-sm font-bold mb-2" }, "No KK"),
                      createVNode("p", { class: "text-gray-900" }, toDisplayString(unref(user).nokk ? unref(user).nokk.substring(0, 3) + "****" : "Belum diisi"), 1)
                    ]),
                    createVNode("div", { class: "mb-4" }, [
                      createVNode("label", { class: "block text-gray-700 text-sm font-bold mb-2" }, "Alamat"),
                      createVNode("p", { class: "text-gray-900" }, toDisplayString(unref(user).alamat || "Belum diisi"), 1)
                    ]),
                    createVNode("div", { class: "mb-4" }, [
                      createVNode("label", { class: "block text-gray-700 text-sm font-bold mb-2" }, "Jenis Kelamin"),
                      createVNode("p", { class: "text-gray-900" }, toDisplayString(unref(user).jenis_kelamin || "Belum diisi"), 1)
                    ]),
                    createVNode("div", { class: "mb-4" }, [
                      createVNode("label", { class: "block text-gray-700 text-sm font-bold mb-2" }, "Tempat Lahir"),
                      createVNode("p", { class: "text-gray-900" }, toDisplayString(unref(user).tempat_lahir || "Belum diisi"), 1)
                    ]),
                    createVNode("div", { class: "mb-4" }, [
                      createVNode("label", { class: "block text-gray-700 text-sm font-bold mb-2" }, "Tanggal Lahir"),
                      createVNode("p", { class: "text-gray-900" }, toDisplayString(formatDate(unref(user).tanggal_lahir)), 1)
                    ]),
                    createVNode("div", { class: "mb-4" }, [
                      createVNode("label", { class: "block text-gray-700 text-sm font-bold mb-2" }, "Agama"),
                      createVNode("p", { class: "text-gray-900" }, toDisplayString(unref(user).agama || "Belum diisi"), 1)
                    ]),
                    createVNode("div", { class: "mb-4" }, [
                      createVNode("label", { class: "block text-gray-700 text-sm font-bold mb-2" }, "Pekerjaan"),
                      createVNode("p", { class: "text-gray-900" }, toDisplayString(unref(user).pekerjaan || "Belum diisi"), 1)
                    ])
                  ]),
                  createVNode("div", { class: "flex justify-end space-x-4" }, [
                    createVNode("button", {
                      onClick: goBack,
                      class: "bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
                    }, " Back ")
                  ])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Users/Show.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
