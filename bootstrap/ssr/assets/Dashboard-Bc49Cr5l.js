import { defineComponent, mergeProps, useSSRContext, resolveComponent, withCtx, unref, openBlock, createBlock, createVNode, createTextVNode, toDisplayString, createCommentVNode, Fragment, renderList } from "vue";
import { ssrRenderAttrs, ssrRenderSlot, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass } from "vue/server-renderer";
import { _ as _sfc_main$2 } from "./BaseButton-C6rEbm-i.js";
import { router } from "@inertiajs/vue3";
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "BaseCard",
  __ssrInlineRender: true,
  props: {
    additionalClass: {},
    padding: { type: Boolean }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["card-base", __props.additionalClass]
      }, _attrs))}>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/ui/BaseCard.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Dashboard",
  __ssrInlineRender: true,
  props: {
    total_pengajuan: {},
    menunggu_diproses: {},
    sedang_diproses: {},
    selesai: {},
    recent_activity: {}
  },
  setup(__props) {
    const avatarColors = [
      "bg-blue-100 text-blue-600",
      "bg-green-100 text-green-600",
      "bg-purple-100 text-purple-600",
      "bg-indigo-100 text-indigo-600",
      "bg-pink-100 text-pink-600",
      "bg-teal-100 text-teal-600"
    ];
    const avatarColorFor = (id) => avatarColors[id % avatarColors.length];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Head = resolveComponent("Head");
      const _component_AuthenticatedLayout = resolveComponent("AuthenticatedLayout");
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_component_Head, { title: "Dashboard | SipekanTobekGodang" }, null, _parent));
      _push(ssrRenderComponent(_component_AuthenticatedLayout, {
        header: "Dashboard",
        description: "Selamat datang kembali ke sistem manajemen surat & dokumen"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"${_scopeId}><div class="card-base p-6 relative overflow-hidden"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><div${_scopeId}><p class="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1"${_scopeId}> Total Pengajuan </p><p class="text-3xl font-bold text-neutral-900 mt-1"${_scopeId}>${ssrInterpolate(__props.total_pengajuan)}</p></div><div class="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600"${_scopeId}><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"${_scopeId}></path></svg></div></div></div><div class="card-base p-6 relative overflow-hidden"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><div${_scopeId}><p class="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1"${_scopeId}> Menunggu Admin </p><p class="text-3xl font-bold text-neutral-900 mt-1"${_scopeId}>${ssrInterpolate(__props.menunggu_diproses)}</p></div><div class="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center text-green-600"${_scopeId}><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6v6m0-3h6v-6m-6 0l-2 2m2-2l2-2"${_scopeId}></path></svg></div></div></div><div class="card-base p-6 relative overflow-hidden"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><div${_scopeId}><p class="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1"${_scopeId}> Sedang Diproses </p><p class="text-3xl font-bold text-neutral-900 mt-1"${_scopeId}>${ssrInterpolate(__props.sedang_diproses)}</p></div><div class="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center text-purple-600"${_scopeId}><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"${_scopeId}></path></svg></div></div></div><div class="card-base p-6 relative overflow-hidden"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><div${_scopeId}><p class="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1"${_scopeId}> Selesai </p><p class="text-3xl font-bold text-neutral-900 mt-1"${_scopeId}>${ssrInterpolate(__props.selesai)}</p></div><div class="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center text-amber-600"${_scopeId}><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"${_scopeId}></path></svg></div></div></div></div><div class="grid grid-cols-1 lg:grid-cols-3 gap-6"${_scopeId}><div class="lg:col-span-1"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$1, { class: "p-6" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<h3 class="text-lg font-semibold text-neutral-900 mb-4"${_scopeId2}>Tindakan Cepat</h3><div class="space-y-3"${_scopeId2}>`);
                  _push3(ssrRenderComponent(_sfc_main$2, {
                    variant: "primary",
                    size: "sm",
                    class: "w-full",
                    onClick: ($event) => unref(router).get(_ctx.route("admin.pengajuan.index"))
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId3}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"${_scopeId3}></path></svg> Tinjau Pengajuan `);
                      } else {
                        return [
                          (openBlock(), createBlock("svg", {
                            class: "w-4 h-4 mr-2",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24"
                          }, [
                            createVNode("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              "stroke-width": "2",
                              d: "M12 4v16m8-8H4"
                            })
                          ])),
                          createTextVNode(" Tinjau Pengajuan ")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_sfc_main$2, {
                    variant: "secondary",
                    size: "sm",
                    class: "w-full",
                    onClick: ($event) => unref(router).get(_ctx.route("jenis-forms.create"))
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId3}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v6a3 3 0 01-3 3H6a3 3 0 01-3-3v-6h5zM11 4a2 2 0 114 0v1a1 1 0 01-1 1H4a1 1 0 01-1-1V7a2 2 0 012-2zm2 11v2a2 2 0 002 2h6a2 2 0 002-2v-2z"${_scopeId3}></path></svg> Tambah Jenis Form `);
                      } else {
                        return [
                          (openBlock(), createBlock("svg", {
                            class: "w-4 h-4 mr-2",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24"
                          }, [
                            createVNode("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              "stroke-width": "2",
                              d: "M17 20h5v6a3 3 0 01-3 3H6a3 3 0 01-3-3v-6h5zM11 4a2 2 0 114 0v1a1 1 0 01-1 1H4a1 1 0 01-1-1V7a2 2 0 012-2zm2 11v2a2 2 0 002 2h6a2 2 0 002-2v-2z"
                            })
                          ])),
                          createTextVNode(" Tambah Jenis Form ")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_sfc_main$2, {
                    variant: "secondary",
                    size: "sm",
                    class: "w-full",
                    onClick: ($event) => unref(router).get(_ctx.route("persyaratan.create"))
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId3}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"${_scopeId3}></path></svg> Tambah Persyaratan `);
                      } else {
                        return [
                          (openBlock(), createBlock("svg", {
                            class: "w-4 h-4 mr-2",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24"
                          }, [
                            createVNode("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              "stroke-width": "2",
                              d: "M12 4v16m8-8H4"
                            })
                          ])),
                          createTextVNode(" Tambah Persyaratan ")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_sfc_main$2, {
                    variant: "secondary",
                    size: "sm",
                    class: "w-full",
                    onClick: ($event) => unref(router).get(_ctx.route("users.create"))
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId3}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 4z"${_scopeId3}></path></svg> Tambah Pengguna `);
                      } else {
                        return [
                          (openBlock(), createBlock("svg", {
                            class: "w-4 h-4 mr-2",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24"
                          }, [
                            createVNode("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              "stroke-width": "2",
                              d: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 4z"
                            })
                          ])),
                          createTextVNode(" Tambah Pengguna ")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(`</div>`);
                } else {
                  return [
                    createVNode("h3", { class: "text-lg font-semibold text-neutral-900 mb-4" }, "Tindakan Cepat"),
                    createVNode("div", { class: "space-y-3" }, [
                      createVNode(_sfc_main$2, {
                        variant: "primary",
                        size: "sm",
                        class: "w-full",
                        onClick: ($event) => unref(router).get(_ctx.route("admin.pengajuan.index"))
                      }, {
                        default: withCtx(() => [
                          (openBlock(), createBlock("svg", {
                            class: "w-4 h-4 mr-2",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24"
                          }, [
                            createVNode("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              "stroke-width": "2",
                              d: "M12 4v16m8-8H4"
                            })
                          ])),
                          createTextVNode(" Tinjau Pengajuan ")
                        ]),
                        _: 1
                      }, 8, ["onClick"]),
                      createVNode(_sfc_main$2, {
                        variant: "secondary",
                        size: "sm",
                        class: "w-full",
                        onClick: ($event) => unref(router).get(_ctx.route("jenis-forms.create"))
                      }, {
                        default: withCtx(() => [
                          (openBlock(), createBlock("svg", {
                            class: "w-4 h-4 mr-2",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24"
                          }, [
                            createVNode("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              "stroke-width": "2",
                              d: "M17 20h5v6a3 3 0 01-3 3H6a3 3 0 01-3-3v-6h5zM11 4a2 2 0 114 0v1a1 1 0 01-1 1H4a1 1 0 01-1-1V7a2 2 0 012-2zm2 11v2a2 2 0 002 2h6a2 2 0 002-2v-2z"
                            })
                          ])),
                          createTextVNode(" Tambah Jenis Form ")
                        ]),
                        _: 1
                      }, 8, ["onClick"]),
                      createVNode(_sfc_main$2, {
                        variant: "secondary",
                        size: "sm",
                        class: "w-full",
                        onClick: ($event) => unref(router).get(_ctx.route("persyaratan.create"))
                      }, {
                        default: withCtx(() => [
                          (openBlock(), createBlock("svg", {
                            class: "w-4 h-4 mr-2",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24"
                          }, [
                            createVNode("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              "stroke-width": "2",
                              d: "M12 4v16m8-8H4"
                            })
                          ])),
                          createTextVNode(" Tambah Persyaratan ")
                        ]),
                        _: 1
                      }, 8, ["onClick"]),
                      createVNode(_sfc_main$2, {
                        variant: "secondary",
                        size: "sm",
                        class: "w-full",
                        onClick: ($event) => unref(router).get(_ctx.route("users.create"))
                      }, {
                        default: withCtx(() => [
                          (openBlock(), createBlock("svg", {
                            class: "w-4 h-4 mr-2",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24"
                          }, [
                            createVNode("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              "stroke-width": "2",
                              d: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 4z"
                            })
                          ])),
                          createTextVNode(" Tambah Pengguna ")
                        ]),
                        _: 1
                      }, 8, ["onClick"])
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$1, { class: "p-6 mt-6" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<h3 class="text-lg font-semibold text-neutral-900 font-bold mb-4"${_scopeId2}>Statistik Cepat</h3><div class="space-y-6"${_scopeId2}><div class="flex items-center justify-between"${_scopeId2}><div class="flex items-center gap-3"${_scopeId2}><div class="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600"${_scopeId2}><svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId2}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6-6l-2 2m2-2l2-2"${_scopeId2}></path></svg></div><p class="text-sm text-neutral-600"${_scopeId2}>Menunggu Admin</p></div><p class="text-sm font-semibold text-neutral-900"${_scopeId2}>${ssrInterpolate(__props.menunggu_diproses)}</p></div><div class="flex items-center justify-between"${_scopeId2}><div class="flex items-center gap-3"${_scopeId2}><div class="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600"${_scopeId2}><svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId2}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"${_scopeId2}></path></svg></div><p class="text-sm text-neutral-600"${_scopeId2}>Sedang Diproses</p></div><p class="text-sm font-semibold text-neutral-900"${_scopeId2}>${ssrInterpolate(__props.sedang_diproses)}</p></div><div class="flex items-center justify-between"${_scopeId2}><div class="flex items-center gap-3"${_scopeId2}><div class="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center text-amber-600"${_scopeId2}><svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId2}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v12m6-4h4m0 0H4m0 0v4a2 2 0 002 2h12a2 2 0 002-2v-4z"${_scopeId2}></path></svg></div><p class="text-sm text-neutral-600"${_scopeId2}>Total Pengajuan</p></div><p class="text-sm font-semibold text-neutral-900"${_scopeId2}>${ssrInterpolate(__props.total_pengajuan)}</p></div><div class="flex items-center justify-between"${_scopeId2}><div class="flex items-center gap-3"${_scopeId2}><div class="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600"${_scopeId2}><svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId2}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7m0 0v1c0 2.21-3.582 4-8 4s-8-1.79-8-4z"${_scopeId2}></path></svg></div><p class="text-sm text-neutral-600"${_scopeId2}>Pengajuan Selesai</p></div><p class="text-sm font-semibold text-neutral-900"${_scopeId2}>${ssrInterpolate(__props.selesai)}</p></div></div>`);
                } else {
                  return [
                    createVNode("h3", { class: "text-lg font-semibold text-neutral-900 font-bold mb-4" }, "Statistik Cepat"),
                    createVNode("div", { class: "space-y-6" }, [
                      createVNode("div", { class: "flex items-center justify-between" }, [
                        createVNode("div", { class: "flex items-center gap-3" }, [
                          createVNode("div", { class: "w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600" }, [
                            (openBlock(), createBlock("svg", {
                              class: "w-3 h-3",
                              fill: "none",
                              stroke: "currentColor",
                              viewBox: "0 0 24 24"
                            }, [
                              createVNode("path", {
                                "stroke-linecap": "round",
                                "stroke-linejoin": "round",
                                "stroke-width": "2",
                                d: "M12 6v6m0 0v6m0-6h6m-6-6l-2 2m2-2l2-2"
                              })
                            ]))
                          ]),
                          createVNode("p", { class: "text-sm text-neutral-600" }, "Menunggu Admin")
                        ]),
                        createVNode("p", { class: "text-sm font-semibold text-neutral-900" }, toDisplayString(__props.menunggu_diproses), 1)
                      ]),
                      createVNode("div", { class: "flex items-center justify-between" }, [
                        createVNode("div", { class: "flex items-center gap-3" }, [
                          createVNode("div", { class: "w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600" }, [
                            (openBlock(), createBlock("svg", {
                              class: "w-3 h-3",
                              fill: "none",
                              stroke: "currentColor",
                              viewBox: "0 0 24 24"
                            }, [
                              createVNode("path", {
                                "stroke-linecap": "round",
                                "stroke-linejoin": "round",
                                "stroke-width": "2",
                                d: "M12 4v16m8-8H4"
                              })
                            ]))
                          ]),
                          createVNode("p", { class: "text-sm text-neutral-600" }, "Sedang Diproses")
                        ]),
                        createVNode("p", { class: "text-sm font-semibold text-neutral-900" }, toDisplayString(__props.sedang_diproses), 1)
                      ]),
                      createVNode("div", { class: "flex items-center justify-between" }, [
                        createVNode("div", { class: "flex items-center gap-3" }, [
                          createVNode("div", { class: "w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center text-amber-600" }, [
                            (openBlock(), createBlock("svg", {
                              class: "w-3 h-3",
                              fill: "none",
                              stroke: "currentColor",
                              viewBox: "0 0 24 24"
                            }, [
                              createVNode("path", {
                                "stroke-linecap": "round",
                                "stroke-linejoin": "round",
                                "stroke-width": "2",
                                d: "M12 4v12m6-4h4m0 0H4m0 0v4a2 2 0 002 2h12a2 2 0 002-2v-4z"
                              })
                            ]))
                          ]),
                          createVNode("p", { class: "text-sm text-neutral-600" }, "Total Pengajuan")
                        ]),
                        createVNode("p", { class: "text-sm font-semibold text-neutral-900" }, toDisplayString(__props.total_pengajuan), 1)
                      ]),
                      createVNode("div", { class: "flex items-center justify-between" }, [
                        createVNode("div", { class: "flex items-center gap-3" }, [
                          createVNode("div", { class: "w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600" }, [
                            (openBlock(), createBlock("svg", {
                              class: "w-3 h-3",
                              fill: "none",
                              stroke: "currentColor",
                              viewBox: "0 0 24 24"
                            }, [
                              createVNode("path", {
                                "stroke-linecap": "round",
                                "stroke-linejoin": "round",
                                "stroke-width": "2",
                                d: "M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7m0 0v1c0 2.21-3.582 4-8 4s-8-1.79-8-4z"
                              })
                            ]))
                          ]),
                          createVNode("p", { class: "text-sm text-neutral-600" }, "Pengajuan Selesai")
                        ]),
                        createVNode("p", { class: "text-sm font-semibold text-neutral-900" }, toDisplayString(__props.selesai), 1)
                      ])
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div class="lg:col-span-2"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$1, { class: "p-6" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex items-center justify-between mb-6"${_scopeId2}><span class="text-sm text-neutral-600"${_scopeId2}>Aktivitas Terkini</span><span class="text-sm font-medium text-neutral-900 font-bold"${_scopeId2}>${ssrInterpolate(__props.recent_activity.length)} Item</span>`);
                  _push3(ssrRenderComponent(_sfc_main$2, {
                    size: "sm",
                    onClick: ($event) => unref(router).get(_ctx.route("jenis-surats.index"))
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(` Lihat Semua → `);
                      } else {
                        return [
                          createTextVNode(" Lihat Semua → ")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(`</div><div class="overflow-x-auto"${_scopeId2}><table class="min-w-full divide-y divide-neutral-200"${_scopeId2}><thead class="bg-neutral-50"${_scopeId2}><tr class="text-left text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId2}><th class="px-6 py-3"${_scopeId2}>Pengguna</th><th class="px-6 py-3"${_scopeId2}>Aksi</th><th class="px-6 py-3"${_scopeId2}>Jenis Surat</th><th class="px-6 py-3 text-right"${_scopeId2}>Waktu</th></tr></thead><tbody class="bg-white divide-y divide-neutral-200"${_scopeId2}>`);
                  if (__props.recent_activity.length === 0) {
                    _push3(`<tr class="flex flex-col items-center justify-center py-12"${_scopeId2}><td colspan="4" class="text-center text-neutral-500"${_scopeId2}><div class="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-400 mb-3"${_scopeId2}><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId2}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"${_scopeId2}></path></svg></div><p class="text-sm text-neutral-500"${_scopeId2}>Tidak ada aktivitas terbaru</p></td></tr>`);
                  } else {
                    _push3(`<!---->`);
                  }
                  _push3(`<!--[-->`);
                  ssrRenderList(__props.recent_activity, (activity) => {
                    _push3(`<tr class="hover:bg-neutral-50 transition-colors"${_scopeId2}><td class="px-6 py-4 whitespace-nowrap flex items-center gap-3 text-sm text-neutral-900"${_scopeId2}><div class="${ssrRenderClass([avatarColorFor(activity.id), "w-8 h-8 rounded-full flex items-center justify-center shrink-0"])}"${_scopeId2}><span class="text-xs font-medium"${_scopeId2}>${ssrInterpolate(activity.user_name.charAt(0))}</span></div> ${ssrInterpolate(activity.user_name)}</td><td class="px-6 py-4 text-sm text-neutral-900"${_scopeId2}>${ssrInterpolate(activity.action)}</td><td class="px-6 py-4 text-sm text-neutral-900"${_scopeId2}>${ssrInterpolate(activity.jenis_surat)}</td><td class="px-6 py-4 text-sm text-neutral-500 text-right"${_scopeId2}>${ssrInterpolate(activity.updated_at)}</td></tr>`);
                  });
                  _push3(`<!--]--></tbody></table></div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex items-center justify-between mb-6" }, [
                      createVNode("span", { class: "text-sm text-neutral-600" }, "Aktivitas Terkini"),
                      createVNode("span", { class: "text-sm font-medium text-neutral-900 font-bold" }, toDisplayString(__props.recent_activity.length) + " Item", 1),
                      createVNode(_sfc_main$2, {
                        size: "sm",
                        onClick: ($event) => unref(router).get(_ctx.route("jenis-surats.index"))
                      }, {
                        default: withCtx(() => [
                          createTextVNode(" Lihat Semua → ")
                        ]),
                        _: 1
                      }, 8, ["onClick"])
                    ]),
                    createVNode("div", { class: "overflow-x-auto" }, [
                      createVNode("table", { class: "min-w-full divide-y divide-neutral-200" }, [
                        createVNode("thead", { class: "bg-neutral-50" }, [
                          createVNode("tr", { class: "text-left text-xs font-semibold uppercase tracking-wider text-neutral-500" }, [
                            createVNode("th", { class: "px-6 py-3" }, "Pengguna"),
                            createVNode("th", { class: "px-6 py-3" }, "Aksi"),
                            createVNode("th", { class: "px-6 py-3" }, "Jenis Surat"),
                            createVNode("th", { class: "px-6 py-3 text-right" }, "Waktu")
                          ])
                        ]),
                        createVNode("tbody", { class: "bg-white divide-y divide-neutral-200" }, [
                          __props.recent_activity.length === 0 ? (openBlock(), createBlock("tr", {
                            key: 0,
                            class: "flex flex-col items-center justify-center py-12"
                          }, [
                            createVNode("td", {
                              colspan: "4",
                              class: "text-center text-neutral-500"
                            }, [
                              createVNode("div", { class: "w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-400 mb-3" }, [
                                (openBlock(), createBlock("svg", {
                                  class: "w-6 h-6",
                                  fill: "none",
                                  stroke: "currentColor",
                                  viewBox: "0 0 24 24"
                                }, [
                                  createVNode("path", {
                                    "stroke-linecap": "round",
                                    "stroke-linejoin": "round",
                                    "stroke-width": "2",
                                    d: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                                  })
                                ]))
                              ]),
                              createVNode("p", { class: "text-sm text-neutral-500" }, "Tidak ada aktivitas terbaru")
                            ])
                          ])) : createCommentVNode("", true),
                          (openBlock(true), createBlock(Fragment, null, renderList(__props.recent_activity, (activity) => {
                            return openBlock(), createBlock("tr", {
                              key: activity.id,
                              class: "hover:bg-neutral-50 transition-colors"
                            }, [
                              createVNode("td", { class: "px-6 py-4 whitespace-nowrap flex items-center gap-3 text-sm text-neutral-900" }, [
                                createVNode("div", {
                                  class: ["w-8 h-8 rounded-full flex items-center justify-center shrink-0", avatarColorFor(activity.id)]
                                }, [
                                  createVNode("span", { class: "text-xs font-medium" }, toDisplayString(activity.user_name.charAt(0)), 1)
                                ], 2),
                                createTextVNode(" " + toDisplayString(activity.user_name), 1)
                              ]),
                              createVNode("td", { class: "px-6 py-4 text-sm text-neutral-900" }, toDisplayString(activity.action), 1),
                              createVNode("td", { class: "px-6 py-4 text-sm text-neutral-900" }, toDisplayString(activity.jenis_surat), 1),
                              createVNode("td", { class: "px-6 py-4 text-sm text-neutral-500 text-right" }, toDisplayString(activity.updated_at), 1)
                            ]);
                          }), 128))
                        ])
                      ])
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div></div>`);
          } else {
            return [
              createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8" }, [
                createVNode("div", { class: "card-base p-6 relative overflow-hidden" }, [
                  createVNode("div", { class: "flex items-center justify-between" }, [
                    createVNode("div", null, [
                      createVNode("p", { class: "text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1" }, " Total Pengajuan "),
                      createVNode("p", { class: "text-3xl font-bold text-neutral-900 mt-1" }, toDisplayString(__props.total_pengajuan), 1)
                    ]),
                    createVNode("div", { class: "w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600" }, [
                      (openBlock(), createBlock("svg", {
                        class: "w-5 h-5",
                        fill: "none",
                        stroke: "currentColor",
                        viewBox: "0 0 24 24"
                      }, [
                        createVNode("path", {
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          "stroke-width": "2",
                          d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        })
                      ]))
                    ])
                  ])
                ]),
                createVNode("div", { class: "card-base p-6 relative overflow-hidden" }, [
                  createVNode("div", { class: "flex items-center justify-between" }, [
                    createVNode("div", null, [
                      createVNode("p", { class: "text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1" }, " Menunggu Admin "),
                      createVNode("p", { class: "text-3xl font-bold text-neutral-900 mt-1" }, toDisplayString(__props.menunggu_diproses), 1)
                    ]),
                    createVNode("div", { class: "w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center text-green-600" }, [
                      (openBlock(), createBlock("svg", {
                        class: "w-5 h-5",
                        fill: "none",
                        stroke: "currentColor",
                        viewBox: "0 0 24 24"
                      }, [
                        createVNode("path", {
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          "stroke-width": "2",
                          d: "M12 6v6m0 0v6m0-6v6m0-3h6v-6m-6 0l-2 2m2-2l2-2"
                        })
                      ]))
                    ])
                  ])
                ]),
                createVNode("div", { class: "card-base p-6 relative overflow-hidden" }, [
                  createVNode("div", { class: "flex items-center justify-between" }, [
                    createVNode("div", null, [
                      createVNode("p", { class: "text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1" }, " Sedang Diproses "),
                      createVNode("p", { class: "text-3xl font-bold text-neutral-900 mt-1" }, toDisplayString(__props.sedang_diproses), 1)
                    ]),
                    createVNode("div", { class: "w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center text-purple-600" }, [
                      (openBlock(), createBlock("svg", {
                        class: "w-5 h-5",
                        fill: "none",
                        stroke: "currentColor",
                        viewBox: "0 0 24 24"
                      }, [
                        createVNode("path", {
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          "stroke-width": "2",
                          d: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        })
                      ]))
                    ])
                  ])
                ]),
                createVNode("div", { class: "card-base p-6 relative overflow-hidden" }, [
                  createVNode("div", { class: "flex items-center justify-between" }, [
                    createVNode("div", null, [
                      createVNode("p", { class: "text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1" }, " Selesai "),
                      createVNode("p", { class: "text-3xl font-bold text-neutral-900 mt-1" }, toDisplayString(__props.selesai), 1)
                    ]),
                    createVNode("div", { class: "w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center text-amber-600" }, [
                      (openBlock(), createBlock("svg", {
                        class: "w-5 h-5",
                        fill: "none",
                        stroke: "currentColor",
                        viewBox: "0 0 24 24"
                      }, [
                        createVNode("path", {
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          "stroke-width": "2",
                          d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        })
                      ]))
                    ])
                  ])
                ])
              ]),
              createVNode("div", { class: "grid grid-cols-1 lg:grid-cols-3 gap-6" }, [
                createVNode("div", { class: "lg:col-span-1" }, [
                  createVNode(_sfc_main$1, { class: "p-6" }, {
                    default: withCtx(() => [
                      createVNode("h3", { class: "text-lg font-semibold text-neutral-900 mb-4" }, "Tindakan Cepat"),
                      createVNode("div", { class: "space-y-3" }, [
                        createVNode(_sfc_main$2, {
                          variant: "primary",
                          size: "sm",
                          class: "w-full",
                          onClick: ($event) => unref(router).get(_ctx.route("admin.pengajuan.index"))
                        }, {
                          default: withCtx(() => [
                            (openBlock(), createBlock("svg", {
                              class: "w-4 h-4 mr-2",
                              fill: "none",
                              stroke: "currentColor",
                              viewBox: "0 0 24 24"
                            }, [
                              createVNode("path", {
                                "stroke-linecap": "round",
                                "stroke-linejoin": "round",
                                "stroke-width": "2",
                                d: "M12 4v16m8-8H4"
                              })
                            ])),
                            createTextVNode(" Tinjau Pengajuan ")
                          ]),
                          _: 1
                        }, 8, ["onClick"]),
                        createVNode(_sfc_main$2, {
                          variant: "secondary",
                          size: "sm",
                          class: "w-full",
                          onClick: ($event) => unref(router).get(_ctx.route("jenis-forms.create"))
                        }, {
                          default: withCtx(() => [
                            (openBlock(), createBlock("svg", {
                              class: "w-4 h-4 mr-2",
                              fill: "none",
                              stroke: "currentColor",
                              viewBox: "0 0 24 24"
                            }, [
                              createVNode("path", {
                                "stroke-linecap": "round",
                                "stroke-linejoin": "round",
                                "stroke-width": "2",
                                d: "M17 20h5v6a3 3 0 01-3 3H6a3 3 0 01-3-3v-6h5zM11 4a2 2 0 114 0v1a1 1 0 01-1 1H4a1 1 0 01-1-1V7a2 2 0 012-2zm2 11v2a2 2 0 002 2h6a2 2 0 002-2v-2z"
                              })
                            ])),
                            createTextVNode(" Tambah Jenis Form ")
                          ]),
                          _: 1
                        }, 8, ["onClick"]),
                        createVNode(_sfc_main$2, {
                          variant: "secondary",
                          size: "sm",
                          class: "w-full",
                          onClick: ($event) => unref(router).get(_ctx.route("persyaratan.create"))
                        }, {
                          default: withCtx(() => [
                            (openBlock(), createBlock("svg", {
                              class: "w-4 h-4 mr-2",
                              fill: "none",
                              stroke: "currentColor",
                              viewBox: "0 0 24 24"
                            }, [
                              createVNode("path", {
                                "stroke-linecap": "round",
                                "stroke-linejoin": "round",
                                "stroke-width": "2",
                                d: "M12 4v16m8-8H4"
                              })
                            ])),
                            createTextVNode(" Tambah Persyaratan ")
                          ]),
                          _: 1
                        }, 8, ["onClick"]),
                        createVNode(_sfc_main$2, {
                          variant: "secondary",
                          size: "sm",
                          class: "w-full",
                          onClick: ($event) => unref(router).get(_ctx.route("users.create"))
                        }, {
                          default: withCtx(() => [
                            (openBlock(), createBlock("svg", {
                              class: "w-4 h-4 mr-2",
                              fill: "none",
                              stroke: "currentColor",
                              viewBox: "0 0 24 24"
                            }, [
                              createVNode("path", {
                                "stroke-linecap": "round",
                                "stroke-linejoin": "round",
                                "stroke-width": "2",
                                d: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 4z"
                              })
                            ])),
                            createTextVNode(" Tambah Pengguna ")
                          ]),
                          _: 1
                        }, 8, ["onClick"])
                      ])
                    ]),
                    _: 1
                  }),
                  createVNode(_sfc_main$1, { class: "p-6 mt-6" }, {
                    default: withCtx(() => [
                      createVNode("h3", { class: "text-lg font-semibold text-neutral-900 font-bold mb-4" }, "Statistik Cepat"),
                      createVNode("div", { class: "space-y-6" }, [
                        createVNode("div", { class: "flex items-center justify-between" }, [
                          createVNode("div", { class: "flex items-center gap-3" }, [
                            createVNode("div", { class: "w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600" }, [
                              (openBlock(), createBlock("svg", {
                                class: "w-3 h-3",
                                fill: "none",
                                stroke: "currentColor",
                                viewBox: "0 0 24 24"
                              }, [
                                createVNode("path", {
                                  "stroke-linecap": "round",
                                  "stroke-linejoin": "round",
                                  "stroke-width": "2",
                                  d: "M12 6v6m0 0v6m0-6h6m-6-6l-2 2m2-2l2-2"
                                })
                              ]))
                            ]),
                            createVNode("p", { class: "text-sm text-neutral-600" }, "Menunggu Admin")
                          ]),
                          createVNode("p", { class: "text-sm font-semibold text-neutral-900" }, toDisplayString(__props.menunggu_diproses), 1)
                        ]),
                        createVNode("div", { class: "flex items-center justify-between" }, [
                          createVNode("div", { class: "flex items-center gap-3" }, [
                            createVNode("div", { class: "w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600" }, [
                              (openBlock(), createBlock("svg", {
                                class: "w-3 h-3",
                                fill: "none",
                                stroke: "currentColor",
                                viewBox: "0 0 24 24"
                              }, [
                                createVNode("path", {
                                  "stroke-linecap": "round",
                                  "stroke-linejoin": "round",
                                  "stroke-width": "2",
                                  d: "M12 4v16m8-8H4"
                                })
                              ]))
                            ]),
                            createVNode("p", { class: "text-sm text-neutral-600" }, "Sedang Diproses")
                          ]),
                          createVNode("p", { class: "text-sm font-semibold text-neutral-900" }, toDisplayString(__props.sedang_diproses), 1)
                        ]),
                        createVNode("div", { class: "flex items-center justify-between" }, [
                          createVNode("div", { class: "flex items-center gap-3" }, [
                            createVNode("div", { class: "w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center text-amber-600" }, [
                              (openBlock(), createBlock("svg", {
                                class: "w-3 h-3",
                                fill: "none",
                                stroke: "currentColor",
                                viewBox: "0 0 24 24"
                              }, [
                                createVNode("path", {
                                  "stroke-linecap": "round",
                                  "stroke-linejoin": "round",
                                  "stroke-width": "2",
                                  d: "M12 4v12m6-4h4m0 0H4m0 0v4a2 2 0 002 2h12a2 2 0 002-2v-4z"
                                })
                              ]))
                            ]),
                            createVNode("p", { class: "text-sm text-neutral-600" }, "Total Pengajuan")
                          ]),
                          createVNode("p", { class: "text-sm font-semibold text-neutral-900" }, toDisplayString(__props.total_pengajuan), 1)
                        ]),
                        createVNode("div", { class: "flex items-center justify-between" }, [
                          createVNode("div", { class: "flex items-center gap-3" }, [
                            createVNode("div", { class: "w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600" }, [
                              (openBlock(), createBlock("svg", {
                                class: "w-3 h-3",
                                fill: "none",
                                stroke: "currentColor",
                                viewBox: "0 0 24 24"
                              }, [
                                createVNode("path", {
                                  "stroke-linecap": "round",
                                  "stroke-linejoin": "round",
                                  "stroke-width": "2",
                                  d: "M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7m0 0v1c0 2.21-3.582 4-8 4s-8-1.79-8-4z"
                                })
                              ]))
                            ]),
                            createVNode("p", { class: "text-sm text-neutral-600" }, "Pengajuan Selesai")
                          ]),
                          createVNode("p", { class: "text-sm font-semibold text-neutral-900" }, toDisplayString(__props.selesai), 1)
                        ])
                      ])
                    ]),
                    _: 1
                  }),
                  createVNode("div", { class: "lg:col-span-2" }, [
                    createVNode(_sfc_main$1, { class: "p-6" }, {
                      default: withCtx(() => [
                        createVNode("div", { class: "flex items-center justify-between mb-6" }, [
                          createVNode("span", { class: "text-sm text-neutral-600" }, "Aktivitas Terkini"),
                          createVNode("span", { class: "text-sm font-medium text-neutral-900 font-bold" }, toDisplayString(__props.recent_activity.length) + " Item", 1),
                          createVNode(_sfc_main$2, {
                            size: "sm",
                            onClick: ($event) => unref(router).get(_ctx.route("jenis-surats.index"))
                          }, {
                            default: withCtx(() => [
                              createTextVNode(" Lihat Semua → ")
                            ]),
                            _: 1
                          }, 8, ["onClick"])
                        ]),
                        createVNode("div", { class: "overflow-x-auto" }, [
                          createVNode("table", { class: "min-w-full divide-y divide-neutral-200" }, [
                            createVNode("thead", { class: "bg-neutral-50" }, [
                              createVNode("tr", { class: "text-left text-xs font-semibold uppercase tracking-wider text-neutral-500" }, [
                                createVNode("th", { class: "px-6 py-3" }, "Pengguna"),
                                createVNode("th", { class: "px-6 py-3" }, "Aksi"),
                                createVNode("th", { class: "px-6 py-3" }, "Jenis Surat"),
                                createVNode("th", { class: "px-6 py-3 text-right" }, "Waktu")
                              ])
                            ]),
                            createVNode("tbody", { class: "bg-white divide-y divide-neutral-200" }, [
                              __props.recent_activity.length === 0 ? (openBlock(), createBlock("tr", {
                                key: 0,
                                class: "flex flex-col items-center justify-center py-12"
                              }, [
                                createVNode("td", {
                                  colspan: "4",
                                  class: "text-center text-neutral-500"
                                }, [
                                  createVNode("div", { class: "w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-400 mb-3" }, [
                                    (openBlock(), createBlock("svg", {
                                      class: "w-6 h-6",
                                      fill: "none",
                                      stroke: "currentColor",
                                      viewBox: "0 0 24 24"
                                    }, [
                                      createVNode("path", {
                                        "stroke-linecap": "round",
                                        "stroke-linejoin": "round",
                                        "stroke-width": "2",
                                        d: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                                      })
                                    ]))
                                  ]),
                                  createVNode("p", { class: "text-sm text-neutral-500" }, "Tidak ada aktivitas terbaru")
                                ])
                              ])) : createCommentVNode("", true),
                              (openBlock(true), createBlock(Fragment, null, renderList(__props.recent_activity, (activity) => {
                                return openBlock(), createBlock("tr", {
                                  key: activity.id,
                                  class: "hover:bg-neutral-50 transition-colors"
                                }, [
                                  createVNode("td", { class: "px-6 py-4 whitespace-nowrap flex items-center gap-3 text-sm text-neutral-900" }, [
                                    createVNode("div", {
                                      class: ["w-8 h-8 rounded-full flex items-center justify-center shrink-0", avatarColorFor(activity.id)]
                                    }, [
                                      createVNode("span", { class: "text-xs font-medium" }, toDisplayString(activity.user_name.charAt(0)), 1)
                                    ], 2),
                                    createTextVNode(" " + toDisplayString(activity.user_name), 1)
                                  ]),
                                  createVNode("td", { class: "px-6 py-4 text-sm text-neutral-900" }, toDisplayString(activity.action), 1),
                                  createVNode("td", { class: "px-6 py-4 text-sm text-neutral-900" }, toDisplayString(activity.jenis_surat), 1),
                                  createVNode("td", { class: "px-6 py-4 text-sm text-neutral-500 text-right" }, toDisplayString(activity.updated_at), 1)
                                ]);
                              }), 128))
                            ])
                          ])
                        ])
                      ]),
                      _: 1
                    })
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Dashboard.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
