import { defineComponent, mergeProps, useSSRContext, computed, unref, withCtx, openBlock, createBlock, createVNode, createTextVNode, toDisplayString, createCommentVNode, Fragment, renderList, withModifiers } from "vue";
import { ssrRenderAttrs, ssrRenderSlot, ssrRenderComponent, ssrInterpolate, ssrRenderStyle, ssrRenderList, ssrRenderClass } from "vue/server-renderer";
import { Head, router, Link } from "@inertiajs/vue3";
import { _ as _sfc_main$2 } from "./AuthenticatedLayout-CSjjudlm.js";
import { _ as _sfc_main$3 } from "./BaseButton-Be2AQ8dW.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "BaseCard",
  __ssrInlineRender: true,
  props: {
    additionalClass: {},
    padding: { type: Boolean, default: false }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["card-base", { "p-6": __props.padding }, __props.additionalClass]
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
    const props = __props;
    const totalApplications = computed(() => props.total_pengajuan ?? 0);
    const waitingAdmin = computed(() => props.menunggu_diproses ?? 0);
    const inProgress = computed(() => props.sedang_diproses ?? 0);
    const completed = computed(() => props.selesai ?? 0);
    const recentActivities = computed(() => props.recent_activity ?? []);
    const activeQueueCount = computed(() => waitingAdmin.value + inProgress.value);
    const completionRate = computed(() => {
      if (totalApplications.value === 0) {
        return 0;
      }
      return Math.round(completed.value / totalApplications.value * 100);
    });
    const avatarColors = [
      "bg-blue-100 text-blue-700",
      "bg-emerald-100 text-emerald-700",
      "bg-purple-100 text-purple-700",
      "bg-primary-100 text-primary-700",
      "bg-pink-100 text-pink-700",
      "bg-teal-100 text-teal-700"
    ];
    const getAvatarColor = (id) => avatarColors[id % avatarColors.length];
    const getActivityBadgeClass = (activity) => {
      const normalizedAction = activity.action.toLowerCase();
      const statusKey = activity.status ?? "";
      if (statusKey === "approved" || normalizedAction.includes("disetujui")) {
        return "bg-emerald-50 text-emerald-700";
      }
      if (statusKey === "rejected" || normalizedAction.includes("ditolak")) {
        return "bg-red-50 text-red-700";
      }
      if (statusKey === "processing" || normalizedAction.includes("diproses")) {
        return "bg-amber-50 text-amber-800";
      }
      if (statusKey === "submitted" || normalizedAction.includes("dikirim")) {
        return "bg-blue-50 text-blue-700";
      }
      return "bg-neutral-100 text-neutral-700";
    };
    const openApplication = (applicationId) => {
      router.visit(route("pengajuan.show", applicationId));
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Dashboard | SipekanTobekGodang" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$2, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h1 class="section-title"${_scopeId}>Dashboard</h1>`);
          } else {
            return [
              createVNode("h1", { class: "section-title" }, "Dashboard")
            ];
          }
        }),
        description: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="section-subtitle"${_scopeId}>Ringkasan layanan surat dan aktivitas pengajuan terkini</p>`);
          } else {
            return [
              createVNode("p", { class: "section-subtitle" }, "Ringkasan layanan surat dan aktivitas pengajuan terkini")
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"${_scopeId}><div class="card-base relative overflow-hidden p-6"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><div${_scopeId}><p class="mb-1 text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}> Total Pengajuan </p><p class="mt-1 text-3xl font-bold text-neutral-900"${_scopeId}>${ssrInterpolate(totalApplications.value)}</p></div><div class="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600"${_scopeId}><svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"${_scopeId}></path></svg></div></div></div><div class="card-base relative overflow-hidden p-6"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><div${_scopeId}><p class="mb-1 text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}> Menunggu Admin </p><p class="mt-1 text-3xl font-bold text-neutral-900"${_scopeId}>${ssrInterpolate(waitingAdmin.value)}</p></div><div class="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 text-amber-700"${_scopeId}><svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"${_scopeId}></path></svg></div></div></div><div class="card-base relative overflow-hidden p-6"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><div${_scopeId}><p class="mb-1 text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}> Sedang Diproses </p><p class="mt-1 text-3xl font-bold text-neutral-900"${_scopeId}>${ssrInterpolate(inProgress.value)}</p></div><div class="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 text-primary-700"${_scopeId}><svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"${_scopeId}></path></svg></div></div></div><div class="card-base relative overflow-hidden p-6"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><div${_scopeId}><p class="mb-1 text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}> Selesai </p><p class="mt-1 text-3xl font-bold text-neutral-900"${_scopeId}>${ssrInterpolate(completed.value)}</p></div><div class="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700"${_scopeId}><svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"${_scopeId}></path></svg></div></div></div></div><div class="grid grid-cols-1 gap-6 lg:grid-cols-3"${_scopeId}><div class="space-y-6 lg:col-span-1"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$1, { "additional-class": "p-6" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<h2 class="mb-4 text-lg font-semibold text-neutral-900"${_scopeId2}>Tindakan Cepat</h2><div class="space-y-3"${_scopeId2}>`);
                  _push3(ssrRenderComponent(_sfc_main$3, {
                    variant: "primary",
                    size: "sm",
                    "additional-class": "w-full justify-start",
                    onClick: ($event) => unref(router).get(_ctx.route("admin.pengajuan.index"))
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<svg class="mr-2 h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId3}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"${_scopeId3}></path></svg> Tinjau Pengajuan `);
                      } else {
                        return [
                          (openBlock(), createBlock("svg", {
                            class: "mr-2 h-4 w-4 shrink-0",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24",
                            "aria-hidden": "true"
                          }, [
                            createVNode("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              "stroke-width": "2",
                              d: "M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                            })
                          ])),
                          createTextVNode(" Tinjau Pengajuan ")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_sfc_main$3, {
                    variant: "secondary",
                    size: "sm",
                    "additional-class": "w-full justify-start",
                    onClick: ($event) => unref(router).get(_ctx.route("jenis-forms.create"))
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<svg class="mr-2 h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId3}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"${_scopeId3}></path></svg> Tambah Jenis Form `);
                      } else {
                        return [
                          (openBlock(), createBlock("svg", {
                            class: "mr-2 h-4 w-4 shrink-0",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24",
                            "aria-hidden": "true"
                          }, [
                            createVNode("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              "stroke-width": "2",
                              d: "M12 4v16m8-8H4"
                            })
                          ])),
                          createTextVNode(" Tambah Jenis Form ")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_sfc_main$3, {
                    variant: "secondary",
                    size: "sm",
                    "additional-class": "w-full justify-start",
                    onClick: ($event) => unref(router).get(_ctx.route("persyaratan.create"))
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<svg class="mr-2 h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId3}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"${_scopeId3}></path></svg> Tambah Persyaratan `);
                      } else {
                        return [
                          (openBlock(), createBlock("svg", {
                            class: "mr-2 h-4 w-4 shrink-0",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24",
                            "aria-hidden": "true"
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
                  _push3(ssrRenderComponent(_sfc_main$3, {
                    variant: "secondary",
                    size: "sm",
                    "additional-class": "w-full justify-start",
                    onClick: ($event) => unref(router).get(_ctx.route("users.create"))
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<svg class="mr-2 h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId3}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 4z"${_scopeId3}></path></svg> Tambah Pengguna `);
                      } else {
                        return [
                          (openBlock(), createBlock("svg", {
                            class: "mr-2 h-4 w-4 shrink-0",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24",
                            "aria-hidden": "true"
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
                    createVNode("h2", { class: "mb-4 text-lg font-semibold text-neutral-900" }, "Tindakan Cepat"),
                    createVNode("div", { class: "space-y-3" }, [
                      createVNode(_sfc_main$3, {
                        variant: "primary",
                        size: "sm",
                        "additional-class": "w-full justify-start",
                        onClick: ($event) => unref(router).get(_ctx.route("admin.pengajuan.index"))
                      }, {
                        default: withCtx(() => [
                          (openBlock(), createBlock("svg", {
                            class: "mr-2 h-4 w-4 shrink-0",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24",
                            "aria-hidden": "true"
                          }, [
                            createVNode("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              "stroke-width": "2",
                              d: "M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                            })
                          ])),
                          createTextVNode(" Tinjau Pengajuan ")
                        ]),
                        _: 1
                      }, 8, ["onClick"]),
                      createVNode(_sfc_main$3, {
                        variant: "secondary",
                        size: "sm",
                        "additional-class": "w-full justify-start",
                        onClick: ($event) => unref(router).get(_ctx.route("jenis-forms.create"))
                      }, {
                        default: withCtx(() => [
                          (openBlock(), createBlock("svg", {
                            class: "mr-2 h-4 w-4 shrink-0",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24",
                            "aria-hidden": "true"
                          }, [
                            createVNode("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              "stroke-width": "2",
                              d: "M12 4v16m8-8H4"
                            })
                          ])),
                          createTextVNode(" Tambah Jenis Form ")
                        ]),
                        _: 1
                      }, 8, ["onClick"]),
                      createVNode(_sfc_main$3, {
                        variant: "secondary",
                        size: "sm",
                        "additional-class": "w-full justify-start",
                        onClick: ($event) => unref(router).get(_ctx.route("persyaratan.create"))
                      }, {
                        default: withCtx(() => [
                          (openBlock(), createBlock("svg", {
                            class: "mr-2 h-4 w-4 shrink-0",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24",
                            "aria-hidden": "true"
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
                      createVNode(_sfc_main$3, {
                        variant: "secondary",
                        size: "sm",
                        "additional-class": "w-full justify-start",
                        onClick: ($event) => unref(router).get(_ctx.route("users.create"))
                      }, {
                        default: withCtx(() => [
                          (openBlock(), createBlock("svg", {
                            class: "mr-2 h-4 w-4 shrink-0",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24",
                            "aria-hidden": "true"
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
            _push2(ssrRenderComponent(_sfc_main$1, { "additional-class": "p-6" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<h2 class="mb-4 text-lg font-semibold text-neutral-900"${_scopeId2}>Ringkasan Penyelesaian</h2><div class="space-y-4"${_scopeId2}><div${_scopeId2}><div class="mb-2 flex items-center justify-between text-sm"${_scopeId2}><span class="text-neutral-600"${_scopeId2}>Rasio selesai</span><span class="font-bold text-neutral-900"${_scopeId2}>${ssrInterpolate(completionRate.value)}%</span></div><div class="h-2.5 overflow-hidden rounded-full bg-neutral-100"${_scopeId2}><div class="h-full rounded-full bg-emerald-500 transition-all duration-300" style="${ssrRenderStyle({ width: `${completionRate.value}%` })}"${_scopeId2}></div></div><p class="mt-2 text-xs text-neutral-500"${_scopeId2}>${ssrInterpolate(activeQueueCount.value)} pengajuan aktif menunggu tindak lanjut admin. </p></div><div class="border-t border-neutral-100 pt-4"${_scopeId2}><p class="mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId2}> Manajemen Master </p><div class="grid grid-cols-2 gap-2"${_scopeId2}>`);
                  _push3(ssrRenderComponent(unref(Link), {
                    href: _ctx.route("jenis-surats.index"),
                    class: "rounded-lg border border-neutral-200 px-3 py-2 text-center text-xs font-semibold text-neutral-700 transition hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(` Jenis Surat `);
                      } else {
                        return [
                          createTextVNode(" Jenis Surat ")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(unref(Link), {
                    href: _ctx.route("jenis-forms.index"),
                    class: "rounded-lg border border-neutral-200 px-3 py-2 text-center text-xs font-semibold text-neutral-700 transition hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(` Jenis Form `);
                      } else {
                        return [
                          createTextVNode(" Jenis Form ")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(unref(Link), {
                    href: _ctx.route("persyaratan.index"),
                    class: "rounded-lg border border-neutral-200 px-3 py-2 text-center text-xs font-semibold text-neutral-700 transition hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(` Persyaratan `);
                      } else {
                        return [
                          createTextVNode(" Persyaratan ")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(unref(Link), {
                    href: _ctx.route("roles.index"),
                    class: "rounded-lg border border-neutral-200 px-3 py-2 text-center text-xs font-semibold text-neutral-700 transition hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(` Peran `);
                      } else {
                        return [
                          createTextVNode(" Peran ")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(`</div></div></div>`);
                } else {
                  return [
                    createVNode("h2", { class: "mb-4 text-lg font-semibold text-neutral-900" }, "Ringkasan Penyelesaian"),
                    createVNode("div", { class: "space-y-4" }, [
                      createVNode("div", null, [
                        createVNode("div", { class: "mb-2 flex items-center justify-between text-sm" }, [
                          createVNode("span", { class: "text-neutral-600" }, "Rasio selesai"),
                          createVNode("span", { class: "font-bold text-neutral-900" }, toDisplayString(completionRate.value) + "%", 1)
                        ]),
                        createVNode("div", { class: "h-2.5 overflow-hidden rounded-full bg-neutral-100" }, [
                          createVNode("div", {
                            class: "h-full rounded-full bg-emerald-500 transition-all duration-300",
                            style: { width: `${completionRate.value}%` }
                          }, null, 4)
                        ]),
                        createVNode("p", { class: "mt-2 text-xs text-neutral-500" }, toDisplayString(activeQueueCount.value) + " pengajuan aktif menunggu tindak lanjut admin. ", 1)
                      ]),
                      createVNode("div", { class: "border-t border-neutral-100 pt-4" }, [
                        createVNode("p", { class: "mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-500" }, " Manajemen Master "),
                        createVNode("div", { class: "grid grid-cols-2 gap-2" }, [
                          createVNode(unref(Link), {
                            href: _ctx.route("jenis-surats.index"),
                            class: "rounded-lg border border-neutral-200 px-3 py-2 text-center text-xs font-semibold text-neutral-700 transition hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(" Jenis Surat ")
                            ]),
                            _: 1
                          }, 8, ["href"]),
                          createVNode(unref(Link), {
                            href: _ctx.route("jenis-forms.index"),
                            class: "rounded-lg border border-neutral-200 px-3 py-2 text-center text-xs font-semibold text-neutral-700 transition hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(" Jenis Form ")
                            ]),
                            _: 1
                          }, 8, ["href"]),
                          createVNode(unref(Link), {
                            href: _ctx.route("persyaratan.index"),
                            class: "rounded-lg border border-neutral-200 px-3 py-2 text-center text-xs font-semibold text-neutral-700 transition hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(" Persyaratan ")
                            ]),
                            _: 1
                          }, 8, ["href"]),
                          createVNode(unref(Link), {
                            href: _ctx.route("roles.index"),
                            class: "rounded-lg border border-neutral-200 px-3 py-2 text-center text-xs font-semibold text-neutral-700 transition hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(" Peran ")
                            ]),
                            _: 1
                          }, 8, ["href"])
                        ])
                      ])
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div><div class="lg:col-span-2"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$1, { "additional-class": "h-full" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 px-6 py-5"${_scopeId2}><div${_scopeId2}><h2 class="text-lg font-semibold text-neutral-900"${_scopeId2}>Aktivitas Terkini</h2><p class="mt-0.5 text-xs text-neutral-500"${_scopeId2}>${ssrInterpolate(recentActivities.value.length)} pembaruan terbaru</p></div>`);
                  _push3(ssrRenderComponent(unref(Link), {
                    href: _ctx.route("admin.pengajuan.index"),
                    class: "btn-primary btn-sm"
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
                  _push3(`</div><div class="overflow-x-auto"${_scopeId2}><table class="min-w-full divide-y divide-neutral-200"${_scopeId2}><thead class="bg-neutral-50"${_scopeId2}><tr class="text-left text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId2}><th class="px-6 py-3"${_scopeId2}>Pengguna</th><th class="px-6 py-3"${_scopeId2}>Status</th><th class="px-6 py-3"${_scopeId2}>Jenis Surat</th><th class="px-6 py-3 text-right"${_scopeId2}>Waktu</th></tr></thead><tbody class="divide-y divide-neutral-100 bg-white"${_scopeId2}>`);
                  if (recentActivities.value.length === 0) {
                    _push3(`<tr${_scopeId2}><td colspan="4" class="px-6 py-12 text-center text-neutral-500"${_scopeId2}><div class="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100 text-neutral-400"${_scopeId2}><svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId2}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"${_scopeId2}></path></svg></div><p class="text-sm text-neutral-500"${_scopeId2}>Belum ada aktivitas terbaru</p></td></tr>`);
                  } else {
                    _push3(`<!---->`);
                  }
                  _push3(`<!--[-->`);
                  ssrRenderList(recentActivities.value, (activity) => {
                    _push3(`<tr class="cursor-pointer transition-colors hover:bg-neutral-50"${_scopeId2}><td class="whitespace-nowrap px-6 py-4 text-sm text-neutral-900"${_scopeId2}>`);
                    _push3(ssrRenderComponent(unref(Link), {
                      href: _ctx.route("pengajuan.show", activity.id),
                      class: "flex items-center gap-3",
                      onClick: () => {
                      }
                    }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`<div class="${ssrRenderClass([getAvatarColor(activity.id), "flex h-8 w-8 shrink-0 items-center justify-center rounded-full"])}"${_scopeId3}><span class="text-xs font-semibold"${_scopeId3}>${ssrInterpolate(activity.user_name.charAt(0).toUpperCase())}</span></div><span class="font-medium text-neutral-900"${_scopeId3}>${ssrInterpolate(activity.user_name)}</span>`);
                        } else {
                          return [
                            createVNode("div", {
                              class: ["flex h-8 w-8 shrink-0 items-center justify-center rounded-full", getAvatarColor(activity.id)]
                            }, [
                              createVNode("span", { class: "text-xs font-semibold" }, toDisplayString(activity.user_name.charAt(0).toUpperCase()), 1)
                            ], 2),
                            createVNode("span", { class: "font-medium text-neutral-900" }, toDisplayString(activity.user_name), 1)
                          ];
                        }
                      }),
                      _: 2
                    }, _parent3, _scopeId2));
                    _push3(`</td><td class="whitespace-nowrap px-6 py-4 text-sm"${_scopeId2}><span class="${ssrRenderClass([getActivityBadgeClass(activity), "inline-flex rounded-full px-2.5 py-1 text-xs font-semibold"])}"${_scopeId2}>${ssrInterpolate(activity.action)}</span></td><td class="px-6 py-4 text-sm text-neutral-700"${_scopeId2}>${ssrInterpolate(activity.jenis_surat)}</td><td class="whitespace-nowrap px-6 py-4 text-right text-sm text-neutral-500"${_scopeId2}>${ssrInterpolate(activity.updated_at)}</td></tr>`);
                  });
                  _push3(`<!--]--></tbody></table></div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 px-6 py-5" }, [
                      createVNode("div", null, [
                        createVNode("h2", { class: "text-lg font-semibold text-neutral-900" }, "Aktivitas Terkini"),
                        createVNode("p", { class: "mt-0.5 text-xs text-neutral-500" }, toDisplayString(recentActivities.value.length) + " pembaruan terbaru", 1)
                      ]),
                      createVNode(unref(Link), {
                        href: _ctx.route("admin.pengajuan.index"),
                        class: "btn-primary btn-sm"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(" Lihat Semua → ")
                        ]),
                        _: 1
                      }, 8, ["href"])
                    ]),
                    createVNode("div", { class: "overflow-x-auto" }, [
                      createVNode("table", { class: "min-w-full divide-y divide-neutral-200" }, [
                        createVNode("thead", { class: "bg-neutral-50" }, [
                          createVNode("tr", { class: "text-left text-xs font-semibold uppercase tracking-wider text-neutral-500" }, [
                            createVNode("th", { class: "px-6 py-3" }, "Pengguna"),
                            createVNode("th", { class: "px-6 py-3" }, "Status"),
                            createVNode("th", { class: "px-6 py-3" }, "Jenis Surat"),
                            createVNode("th", { class: "px-6 py-3 text-right" }, "Waktu")
                          ])
                        ]),
                        createVNode("tbody", { class: "divide-y divide-neutral-100 bg-white" }, [
                          recentActivities.value.length === 0 ? (openBlock(), createBlock("tr", { key: 0 }, [
                            createVNode("td", {
                              colspan: "4",
                              class: "px-6 py-12 text-center text-neutral-500"
                            }, [
                              createVNode("div", { class: "mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100 text-neutral-400" }, [
                                (openBlock(), createBlock("svg", {
                                  class: "h-6 w-6",
                                  fill: "none",
                                  stroke: "currentColor",
                                  viewBox: "0 0 24 24",
                                  "aria-hidden": "true"
                                }, [
                                  createVNode("path", {
                                    "stroke-linecap": "round",
                                    "stroke-linejoin": "round",
                                    "stroke-width": "2",
                                    d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                  })
                                ]))
                              ]),
                              createVNode("p", { class: "text-sm text-neutral-500" }, "Belum ada aktivitas terbaru")
                            ])
                          ])) : createCommentVNode("", true),
                          (openBlock(true), createBlock(Fragment, null, renderList(recentActivities.value, (activity) => {
                            return openBlock(), createBlock("tr", {
                              key: activity.id,
                              class: "cursor-pointer transition-colors hover:bg-neutral-50",
                              onClick: ($event) => openApplication(activity.id)
                            }, [
                              createVNode("td", { class: "whitespace-nowrap px-6 py-4 text-sm text-neutral-900" }, [
                                createVNode(unref(Link), {
                                  href: _ctx.route("pengajuan.show", activity.id),
                                  class: "flex items-center gap-3",
                                  onClick: withModifiers(() => {
                                  }, ["stop"])
                                }, {
                                  default: withCtx(() => [
                                    createVNode("div", {
                                      class: ["flex h-8 w-8 shrink-0 items-center justify-center rounded-full", getAvatarColor(activity.id)]
                                    }, [
                                      createVNode("span", { class: "text-xs font-semibold" }, toDisplayString(activity.user_name.charAt(0).toUpperCase()), 1)
                                    ], 2),
                                    createVNode("span", { class: "font-medium text-neutral-900" }, toDisplayString(activity.user_name), 1)
                                  ]),
                                  _: 2
                                }, 1032, ["href", "onClick"])
                              ]),
                              createVNode("td", { class: "whitespace-nowrap px-6 py-4 text-sm" }, [
                                createVNode("span", {
                                  class: ["inline-flex rounded-full px-2.5 py-1 text-xs font-semibold", getActivityBadgeClass(activity)]
                                }, toDisplayString(activity.action), 3)
                              ]),
                              createVNode("td", { class: "px-6 py-4 text-sm text-neutral-700" }, toDisplayString(activity.jenis_surat), 1),
                              createVNode("td", { class: "whitespace-nowrap px-6 py-4 text-right text-sm text-neutral-500" }, toDisplayString(activity.updated_at), 1)
                            ], 8, ["onClick"]);
                          }), 128))
                        ])
                      ])
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4" }, [
                createVNode("div", { class: "card-base relative overflow-hidden p-6" }, [
                  createVNode("div", { class: "flex items-center justify-between" }, [
                    createVNode("div", null, [
                      createVNode("p", { class: "mb-1 text-xs font-semibold uppercase tracking-wider text-neutral-500" }, " Total Pengajuan "),
                      createVNode("p", { class: "mt-1 text-3xl font-bold text-neutral-900" }, toDisplayString(totalApplications.value), 1)
                    ]),
                    createVNode("div", { class: "flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600" }, [
                      (openBlock(), createBlock("svg", {
                        class: "h-5 w-5",
                        fill: "none",
                        stroke: "currentColor",
                        viewBox: "0 0 24 24",
                        "aria-hidden": "true"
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
                createVNode("div", { class: "card-base relative overflow-hidden p-6" }, [
                  createVNode("div", { class: "flex items-center justify-between" }, [
                    createVNode("div", null, [
                      createVNode("p", { class: "mb-1 text-xs font-semibold uppercase tracking-wider text-neutral-500" }, " Menunggu Admin "),
                      createVNode("p", { class: "mt-1 text-3xl font-bold text-neutral-900" }, toDisplayString(waitingAdmin.value), 1)
                    ]),
                    createVNode("div", { class: "flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 text-amber-700" }, [
                      (openBlock(), createBlock("svg", {
                        class: "h-5 w-5",
                        fill: "none",
                        stroke: "currentColor",
                        viewBox: "0 0 24 24",
                        "aria-hidden": "true"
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
                createVNode("div", { class: "card-base relative overflow-hidden p-6" }, [
                  createVNode("div", { class: "flex items-center justify-between" }, [
                    createVNode("div", null, [
                      createVNode("p", { class: "mb-1 text-xs font-semibold uppercase tracking-wider text-neutral-500" }, " Sedang Diproses "),
                      createVNode("p", { class: "mt-1 text-3xl font-bold text-neutral-900" }, toDisplayString(inProgress.value), 1)
                    ]),
                    createVNode("div", { class: "flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 text-primary-700" }, [
                      (openBlock(), createBlock("svg", {
                        class: "h-5 w-5",
                        fill: "none",
                        stroke: "currentColor",
                        viewBox: "0 0 24 24",
                        "aria-hidden": "true"
                      }, [
                        createVNode("path", {
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          "stroke-width": "2",
                          d: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                        })
                      ]))
                    ])
                  ])
                ]),
                createVNode("div", { class: "card-base relative overflow-hidden p-6" }, [
                  createVNode("div", { class: "flex items-center justify-between" }, [
                    createVNode("div", null, [
                      createVNode("p", { class: "mb-1 text-xs font-semibold uppercase tracking-wider text-neutral-500" }, " Selesai "),
                      createVNode("p", { class: "mt-1 text-3xl font-bold text-neutral-900" }, toDisplayString(completed.value), 1)
                    ]),
                    createVNode("div", { class: "flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700" }, [
                      (openBlock(), createBlock("svg", {
                        class: "h-5 w-5",
                        fill: "none",
                        stroke: "currentColor",
                        viewBox: "0 0 24 24",
                        "aria-hidden": "true"
                      }, [
                        createVNode("path", {
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          "stroke-width": "2",
                          d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        })
                      ]))
                    ])
                  ])
                ])
              ]),
              createVNode("div", { class: "grid grid-cols-1 gap-6 lg:grid-cols-3" }, [
                createVNode("div", { class: "space-y-6 lg:col-span-1" }, [
                  createVNode(_sfc_main$1, { "additional-class": "p-6" }, {
                    default: withCtx(() => [
                      createVNode("h2", { class: "mb-4 text-lg font-semibold text-neutral-900" }, "Tindakan Cepat"),
                      createVNode("div", { class: "space-y-3" }, [
                        createVNode(_sfc_main$3, {
                          variant: "primary",
                          size: "sm",
                          "additional-class": "w-full justify-start",
                          onClick: ($event) => unref(router).get(_ctx.route("admin.pengajuan.index"))
                        }, {
                          default: withCtx(() => [
                            (openBlock(), createBlock("svg", {
                              class: "mr-2 h-4 w-4 shrink-0",
                              fill: "none",
                              stroke: "currentColor",
                              viewBox: "0 0 24 24",
                              "aria-hidden": "true"
                            }, [
                              createVNode("path", {
                                "stroke-linecap": "round",
                                "stroke-linejoin": "round",
                                "stroke-width": "2",
                                d: "M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                              })
                            ])),
                            createTextVNode(" Tinjau Pengajuan ")
                          ]),
                          _: 1
                        }, 8, ["onClick"]),
                        createVNode(_sfc_main$3, {
                          variant: "secondary",
                          size: "sm",
                          "additional-class": "w-full justify-start",
                          onClick: ($event) => unref(router).get(_ctx.route("jenis-forms.create"))
                        }, {
                          default: withCtx(() => [
                            (openBlock(), createBlock("svg", {
                              class: "mr-2 h-4 w-4 shrink-0",
                              fill: "none",
                              stroke: "currentColor",
                              viewBox: "0 0 24 24",
                              "aria-hidden": "true"
                            }, [
                              createVNode("path", {
                                "stroke-linecap": "round",
                                "stroke-linejoin": "round",
                                "stroke-width": "2",
                                d: "M12 4v16m8-8H4"
                              })
                            ])),
                            createTextVNode(" Tambah Jenis Form ")
                          ]),
                          _: 1
                        }, 8, ["onClick"]),
                        createVNode(_sfc_main$3, {
                          variant: "secondary",
                          size: "sm",
                          "additional-class": "w-full justify-start",
                          onClick: ($event) => unref(router).get(_ctx.route("persyaratan.create"))
                        }, {
                          default: withCtx(() => [
                            (openBlock(), createBlock("svg", {
                              class: "mr-2 h-4 w-4 shrink-0",
                              fill: "none",
                              stroke: "currentColor",
                              viewBox: "0 0 24 24",
                              "aria-hidden": "true"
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
                        createVNode(_sfc_main$3, {
                          variant: "secondary",
                          size: "sm",
                          "additional-class": "w-full justify-start",
                          onClick: ($event) => unref(router).get(_ctx.route("users.create"))
                        }, {
                          default: withCtx(() => [
                            (openBlock(), createBlock("svg", {
                              class: "mr-2 h-4 w-4 shrink-0",
                              fill: "none",
                              stroke: "currentColor",
                              viewBox: "0 0 24 24",
                              "aria-hidden": "true"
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
                  createVNode(_sfc_main$1, { "additional-class": "p-6" }, {
                    default: withCtx(() => [
                      createVNode("h2", { class: "mb-4 text-lg font-semibold text-neutral-900" }, "Ringkasan Penyelesaian"),
                      createVNode("div", { class: "space-y-4" }, [
                        createVNode("div", null, [
                          createVNode("div", { class: "mb-2 flex items-center justify-between text-sm" }, [
                            createVNode("span", { class: "text-neutral-600" }, "Rasio selesai"),
                            createVNode("span", { class: "font-bold text-neutral-900" }, toDisplayString(completionRate.value) + "%", 1)
                          ]),
                          createVNode("div", { class: "h-2.5 overflow-hidden rounded-full bg-neutral-100" }, [
                            createVNode("div", {
                              class: "h-full rounded-full bg-emerald-500 transition-all duration-300",
                              style: { width: `${completionRate.value}%` }
                            }, null, 4)
                          ]),
                          createVNode("p", { class: "mt-2 text-xs text-neutral-500" }, toDisplayString(activeQueueCount.value) + " pengajuan aktif menunggu tindak lanjut admin. ", 1)
                        ]),
                        createVNode("div", { class: "border-t border-neutral-100 pt-4" }, [
                          createVNode("p", { class: "mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-500" }, " Manajemen Master "),
                          createVNode("div", { class: "grid grid-cols-2 gap-2" }, [
                            createVNode(unref(Link), {
                              href: _ctx.route("jenis-surats.index"),
                              class: "rounded-lg border border-neutral-200 px-3 py-2 text-center text-xs font-semibold text-neutral-700 transition hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(" Jenis Surat ")
                              ]),
                              _: 1
                            }, 8, ["href"]),
                            createVNode(unref(Link), {
                              href: _ctx.route("jenis-forms.index"),
                              class: "rounded-lg border border-neutral-200 px-3 py-2 text-center text-xs font-semibold text-neutral-700 transition hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(" Jenis Form ")
                              ]),
                              _: 1
                            }, 8, ["href"]),
                            createVNode(unref(Link), {
                              href: _ctx.route("persyaratan.index"),
                              class: "rounded-lg border border-neutral-200 px-3 py-2 text-center text-xs font-semibold text-neutral-700 transition hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(" Persyaratan ")
                              ]),
                              _: 1
                            }, 8, ["href"]),
                            createVNode(unref(Link), {
                              href: _ctx.route("roles.index"),
                              class: "rounded-lg border border-neutral-200 px-3 py-2 text-center text-xs font-semibold text-neutral-700 transition hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(" Peran ")
                              ]),
                              _: 1
                            }, 8, ["href"])
                          ])
                        ])
                      ])
                    ]),
                    _: 1
                  })
                ]),
                createVNode("div", { class: "lg:col-span-2" }, [
                  createVNode(_sfc_main$1, { "additional-class": "h-full" }, {
                    default: withCtx(() => [
                      createVNode("div", { class: "flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 px-6 py-5" }, [
                        createVNode("div", null, [
                          createVNode("h2", { class: "text-lg font-semibold text-neutral-900" }, "Aktivitas Terkini"),
                          createVNode("p", { class: "mt-0.5 text-xs text-neutral-500" }, toDisplayString(recentActivities.value.length) + " pembaruan terbaru", 1)
                        ]),
                        createVNode(unref(Link), {
                          href: _ctx.route("admin.pengajuan.index"),
                          class: "btn-primary btn-sm"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(" Lihat Semua → ")
                          ]),
                          _: 1
                        }, 8, ["href"])
                      ]),
                      createVNode("div", { class: "overflow-x-auto" }, [
                        createVNode("table", { class: "min-w-full divide-y divide-neutral-200" }, [
                          createVNode("thead", { class: "bg-neutral-50" }, [
                            createVNode("tr", { class: "text-left text-xs font-semibold uppercase tracking-wider text-neutral-500" }, [
                              createVNode("th", { class: "px-6 py-3" }, "Pengguna"),
                              createVNode("th", { class: "px-6 py-3" }, "Status"),
                              createVNode("th", { class: "px-6 py-3" }, "Jenis Surat"),
                              createVNode("th", { class: "px-6 py-3 text-right" }, "Waktu")
                            ])
                          ]),
                          createVNode("tbody", { class: "divide-y divide-neutral-100 bg-white" }, [
                            recentActivities.value.length === 0 ? (openBlock(), createBlock("tr", { key: 0 }, [
                              createVNode("td", {
                                colspan: "4",
                                class: "px-6 py-12 text-center text-neutral-500"
                              }, [
                                createVNode("div", { class: "mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100 text-neutral-400" }, [
                                  (openBlock(), createBlock("svg", {
                                    class: "h-6 w-6",
                                    fill: "none",
                                    stroke: "currentColor",
                                    viewBox: "0 0 24 24",
                                    "aria-hidden": "true"
                                  }, [
                                    createVNode("path", {
                                      "stroke-linecap": "round",
                                      "stroke-linejoin": "round",
                                      "stroke-width": "2",
                                      d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                    })
                                  ]))
                                ]),
                                createVNode("p", { class: "text-sm text-neutral-500" }, "Belum ada aktivitas terbaru")
                              ])
                            ])) : createCommentVNode("", true),
                            (openBlock(true), createBlock(Fragment, null, renderList(recentActivities.value, (activity) => {
                              return openBlock(), createBlock("tr", {
                                key: activity.id,
                                class: "cursor-pointer transition-colors hover:bg-neutral-50",
                                onClick: ($event) => openApplication(activity.id)
                              }, [
                                createVNode("td", { class: "whitespace-nowrap px-6 py-4 text-sm text-neutral-900" }, [
                                  createVNode(unref(Link), {
                                    href: _ctx.route("pengajuan.show", activity.id),
                                    class: "flex items-center gap-3",
                                    onClick: withModifiers(() => {
                                    }, ["stop"])
                                  }, {
                                    default: withCtx(() => [
                                      createVNode("div", {
                                        class: ["flex h-8 w-8 shrink-0 items-center justify-center rounded-full", getAvatarColor(activity.id)]
                                      }, [
                                        createVNode("span", { class: "text-xs font-semibold" }, toDisplayString(activity.user_name.charAt(0).toUpperCase()), 1)
                                      ], 2),
                                      createVNode("span", { class: "font-medium text-neutral-900" }, toDisplayString(activity.user_name), 1)
                                    ]),
                                    _: 2
                                  }, 1032, ["href", "onClick"])
                                ]),
                                createVNode("td", { class: "whitespace-nowrap px-6 py-4 text-sm" }, [
                                  createVNode("span", {
                                    class: ["inline-flex rounded-full px-2.5 py-1 text-xs font-semibold", getActivityBadgeClass(activity)]
                                  }, toDisplayString(activity.action), 3)
                                ]),
                                createVNode("td", { class: "px-6 py-4 text-sm text-neutral-700" }, toDisplayString(activity.jenis_surat), 1),
                                createVNode("td", { class: "whitespace-nowrap px-6 py-4 text-right text-sm text-neutral-500" }, toDisplayString(activity.updated_at), 1)
                              ], 8, ["onClick"]);
                            }), 128))
                          ])
                        ])
                      ])
                    ]),
                    _: 1
                  })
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Dashboard.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
