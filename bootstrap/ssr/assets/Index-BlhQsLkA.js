import { defineComponent, ref, unref, withCtx, createVNode, withModifiers, withDirectives, vModelText, openBlock, createBlock, createCommentVNode, Fragment, renderList, toDisplayString, createTextVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderAttr, ssrRenderList, ssrInterpolate } from "vue/server-renderer";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-BnQM3YiI.js";
import { _ as _sfc_main$2 } from "./Pagination-CG8qd5b9.js";
import { usePage, Head, router } from "@inertiajs/vue3";
import Swal from "sweetalert2";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Index",
  __ssrInlineRender: true,
  setup(__props) {
    const { props } = usePage();
    const jenisSurats = ref(props.jenisSurats);
    const q = ref("");
    const searchJenisSurats = () => {
      router.get(route("jenis-surats.index"), { q: q.value }, {
        preserveState: true,
        onSuccess: (page) => {
          jenisSurats.value = page.props.jenisSurats;
        }
      });
    };
    const createJenisSurat = () => {
      router.get(route("jenis-surats.create"));
    };
    const editJenisSurat = (id) => {
      router.get(route("jenis-surats.edit", { jenis_surat: id }));
    };
    const deleteJenisSurat = (id) => {
      Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
      }).then((result) => {
        if (result.isConfirmed) {
          router.delete(route("jenis-surats.destroy", { jenis_surat: id }), {
            onSuccess: () => {
              Swal.fire(
                "Deleted!",
                "Jenis Surat has been deleted.",
                "success"
              );
              searchJenisSurats();
            }
          });
        }
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Jenis Surats" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Jenis Surats `);
          } else {
            return [
              createTextVNode(" Jenis Surats ")
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="max-w-7xl mx-auto sm:px-8 lg:px-2"${_scopeId}><div class="bg-white overflow-hidden shadow-sm sm:rounded-lg"${_scopeId}><div class="p-6 bg-white border-b border-gray-200"${_scopeId}><div class="flex flex-col sm:flex-row justify-between mb-4"${_scopeId}><form class="relative w-full sm:max-w-xs mb-4 sm:mb-0"${_scopeId}><input${ssrRenderAttr("value", q.value)} type="text" placeholder="Search jenis surats..." class="input input-bordered w-full pl-10 pr-4 py-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"${_scopeId}><div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"${_scopeId}><svg class="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35m1.35-5.65a7 7 0 11-14 0 7 7 0 0114 0z"${_scopeId}></path></svg></div></form><div class="flex justify-center sm:justify-end"${_scopeId}><button class="btn btn-primary bg-blue-500 p-2 rounded font-bold text-white"${_scopeId}> Create </button></div></div><div class="overflow-x-auto"${_scopeId}><table class="min-w-full divide-y divide-gray-200"${_scopeId}><thead class="bg-gray-50"${_scopeId}><tr${_scopeId}><th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"${_scopeId}> No </th><th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"${_scopeId}> Name </th><th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"${_scopeId}> Form Name </th><th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"${_scopeId}> Persyaratans </th><th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"${_scopeId}> Actions </th></tr></thead><tbody class="bg-white divide-y divide-gray-200"${_scopeId}>`);
            if (jenisSurats.value.data.length === 0) {
              _push2(`<tr${_scopeId}><td colspan="5" class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center"${_scopeId}> No jenis surats found. Please try a different search. </td></tr>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<!--[-->`);
            ssrRenderList(jenisSurats.value.data, (jenisSurat, index) => {
              _push2(`<tr${_scopeId}><td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900"${_scopeId}>${ssrInterpolate(index + 1 + (jenisSurats.value.current_page - 1) * jenisSurats.value.per_page)}</td><td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900"${_scopeId}>${ssrInterpolate(jenisSurat.name)}</td><td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900"${_scopeId}>${ssrInterpolate(jenisSurat.form.name)}</td><td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900"${_scopeId}><ol${_scopeId}><!--[-->`);
              ssrRenderList(jenisSurat.persyaratans, (persyaratan) => {
                _push2(`<li${_scopeId}>${ssrInterpolate(persyaratan.name)}</li>`);
              });
              _push2(`<!--]--></ol></td><td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500"${_scopeId}><button class="btn btn-secondary bg-indigo-500 p-2 rounded mr-2"${_scopeId}><svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-white" viewBox="0 0 576 512" fill="currentColor"${_scopeId}><path d="M402.6 83.2l90.2 90.2c3.8 3.8 3.8 10 0 13.8L274.4 405.6l-92.8 10.3c-12.4 1.4-22.9-9.1-21.5-21.5l10.3-92.8L388.8 83.2c3.8-3.8 10-3.8 13.8 0zm162-22.9l-48.8-48.8c-15.2-15.2-39.9-15.2-55.2 0l-35.4 35.4c-3.8 3.8-3.8 10 0 13.8l90.2 90.2c3.8 3.8 10 3.8 13.8 0l35.4-35.4c15.2-15.3 15.2-40 0-55.2zM384 346.2V448H64V128h229.8c3.2 0 6.2-1.3 8.5-3.5l40-40c7.6-7.6 2.2-20.5-8.5-20.5H48C21.5 64 0 85.5 0 112v352c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V306.2c0-10.7-12.9-16-20.5-8.5l-40 40c-2.2 2.3-3.5 5.3-3.5 8.5z"${_scopeId}></path></svg></button><button class="btn btn-danger bg-red-500 p-2 rounded"${_scopeId}><svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor"${_scopeId}><path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H3a1 1 0 100 2h1v10a2 2 0 002 2h8a2 2 0 002-2V6h1a1 1 0 100-2h-2V3a1 1 0 00-1-1H6zm3 4a1 1 0 112 0v8a1 1 0 11-2 0V6z" clip-rule="evenodd"${_scopeId}></path></svg></button></td></tr>`);
            });
            _push2(`<!--]--></tbody></table></div><div class="mt-4 flex justify-center"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              links: jenisSurats.value.links
            }, null, _parent2, _scopeId));
            _push2(`</div></div></div></div>`);
          } else {
            return [
              createVNode("div", { class: "max-w-7xl mx-auto sm:px-8 lg:px-2" }, [
                createVNode("div", { class: "bg-white overflow-hidden shadow-sm sm:rounded-lg" }, [
                  createVNode("div", { class: "p-6 bg-white border-b border-gray-200" }, [
                    createVNode("div", { class: "flex flex-col sm:flex-row justify-between mb-4" }, [
                      createVNode("form", {
                        onSubmit: withModifiers(searchJenisSurats, ["prevent"]),
                        class: "relative w-full sm:max-w-xs mb-4 sm:mb-0"
                      }, [
                        withDirectives(createVNode("input", {
                          "onUpdate:modelValue": ($event) => q.value = $event,
                          type: "text",
                          placeholder: "Search jenis surats...",
                          class: "input input-bordered w-full pl-10 pr-4 py-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelText, q.value]
                        ]),
                        createVNode("div", { class: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none" }, [
                          (openBlock(), createBlock("svg", {
                            class: "h-5 w-5 text-gray-400",
                            xmlns: "http://www.w3.org/2000/svg",
                            fill: "none",
                            viewBox: "0 0 24 24",
                            stroke: "currentColor"
                          }, [
                            createVNode("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              "stroke-width": "2",
                              d: "M21 21l-4.35-4.35m1.35-5.65a7 7 0 11-14 0 7 7 0 0114 0z"
                            })
                          ]))
                        ])
                      ], 32),
                      createVNode("div", { class: "flex justify-center sm:justify-end" }, [
                        createVNode("button", {
                          onClick: createJenisSurat,
                          class: "btn btn-primary bg-blue-500 p-2 rounded font-bold text-white"
                        }, " Create ")
                      ])
                    ]),
                    createVNode("div", { class: "overflow-x-auto" }, [
                      createVNode("table", { class: "min-w-full divide-y divide-gray-200" }, [
                        createVNode("thead", { class: "bg-gray-50" }, [
                          createVNode("tr", null, [
                            createVNode("th", {
                              scope: "col",
                              class: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                            }, " No "),
                            createVNode("th", {
                              scope: "col",
                              class: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                            }, " Name "),
                            createVNode("th", {
                              scope: "col",
                              class: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                            }, " Form Name "),
                            createVNode("th", {
                              scope: "col",
                              class: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                            }, " Persyaratans "),
                            createVNode("th", {
                              scope: "col",
                              class: "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                            }, " Actions ")
                          ])
                        ]),
                        createVNode("tbody", { class: "bg-white divide-y divide-gray-200" }, [
                          jenisSurats.value.data.length === 0 ? (openBlock(), createBlock("tr", { key: 0 }, [
                            createVNode("td", {
                              colspan: "5",
                              class: "px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center"
                            }, " No jenis surats found. Please try a different search. ")
                          ])) : createCommentVNode("", true),
                          (openBlock(true), createBlock(Fragment, null, renderList(jenisSurats.value.data, (jenisSurat, index) => {
                            return openBlock(), createBlock("tr", {
                              key: jenisSurat.id
                            }, [
                              createVNode("td", { class: "px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900" }, toDisplayString(index + 1 + (jenisSurats.value.current_page - 1) * jenisSurats.value.per_page), 1),
                              createVNode("td", { class: "px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900" }, toDisplayString(jenisSurat.name), 1),
                              createVNode("td", { class: "px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900" }, toDisplayString(jenisSurat.form.name), 1),
                              createVNode("td", { class: "px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900" }, [
                                createVNode("ol", null, [
                                  (openBlock(true), createBlock(Fragment, null, renderList(jenisSurat.persyaratans, (persyaratan) => {
                                    return openBlock(), createBlock("li", {
                                      key: persyaratan.id
                                    }, toDisplayString(persyaratan.name), 1);
                                  }), 128))
                                ])
                              ]),
                              createVNode("td", { class: "px-6 py-4 whitespace-nowrap text-sm text-gray-500" }, [
                                createVNode("button", {
                                  onClick: ($event) => editJenisSurat(jenisSurat.id),
                                  class: "btn btn-secondary bg-indigo-500 p-2 rounded mr-2"
                                }, [
                                  (openBlock(), createBlock("svg", {
                                    xmlns: "http://www.w3.org/2000/svg",
                                    class: "h-4 w-4 text-white",
                                    viewBox: "0 0 576 512",
                                    fill: "currentColor"
                                  }, [
                                    createVNode("path", { d: "M402.6 83.2l90.2 90.2c3.8 3.8 3.8 10 0 13.8L274.4 405.6l-92.8 10.3c-12.4 1.4-22.9-9.1-21.5-21.5l10.3-92.8L388.8 83.2c3.8-3.8 10-3.8 13.8 0zm162-22.9l-48.8-48.8c-15.2-15.2-39.9-15.2-55.2 0l-35.4 35.4c-3.8 3.8-3.8 10 0 13.8l90.2 90.2c3.8 3.8 10 3.8 13.8 0l35.4-35.4c15.2-15.3 15.2-40 0-55.2zM384 346.2V448H64V128h229.8c3.2 0 6.2-1.3 8.5-3.5l40-40c7.6-7.6 2.2-20.5-8.5-20.5H48C21.5 64 0 85.5 0 112v352c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V306.2c0-10.7-12.9-16-20.5-8.5l-40 40c-2.2 2.3-3.5 5.3-3.5 8.5z" })
                                  ]))
                                ], 8, ["onClick"]),
                                createVNode("button", {
                                  onClick: ($event) => deleteJenisSurat(jenisSurat.id),
                                  class: "btn btn-danger bg-red-500 p-2 rounded"
                                }, [
                                  (openBlock(), createBlock("svg", {
                                    xmlns: "http://www.w3.org/2000/svg",
                                    class: "h-4 w-4 text-white",
                                    viewBox: "0 0 20 20",
                                    fill: "currentColor"
                                  }, [
                                    createVNode("path", {
                                      "fill-rule": "evenodd",
                                      d: "M6 2a1 1 0 00-1 1v1H3a1 1 0 100 2h1v10a2 2 0 002 2h8a2 2 0 002-2V6h1a1 1 0 100-2h-2V3a1 1 0 00-1-1H6zm3 4a1 1 0 112 0v8a1 1 0 11-2 0V6z",
                                      "clip-rule": "evenodd"
                                    })
                                  ]))
                                ], 8, ["onClick"])
                              ])
                            ]);
                          }), 128))
                        ])
                      ])
                    ]),
                    createVNode("div", { class: "mt-4 flex justify-center" }, [
                      createVNode(_sfc_main$2, {
                        links: jenisSurats.value.links
                      }, null, 8, ["links"])
                    ])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/JenisSurat/Index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
