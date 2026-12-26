import { defineComponent, mergeProps, useSSRContext, computed, unref, withCtx, createVNode, toDisplayString, openBlock, createBlock, createTextVNode, createCommentVNode, Fragment, renderList } from "vue";
import { ssrRenderAttrs, ssrRenderSlot, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderClass, ssrRenderAttr, ssrRenderStyle } from "vue/server-renderer";
import { Head, Link } from "@inertiajs/vue3";
import { _ as _sfc_main$2 } from "./AuthenticatedLayout-BTS35VOl.js";
import { s as statusPresentation } from "./presentation-BQSfbNcE.js";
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
    perlu_revisi: {},
    disetujui: {},
    ditolak: {},
    selesai: {},
    recent_activity: {}
  },
  setup(__props) {
    const props = __props;
    const totalApplications = computed(() => props.total_pengajuan ?? 0);
    const submittedCount = computed(() => props.menunggu_diproses ?? 0);
    const processingCount = computed(() => props.sedang_diproses ?? 0);
    const revisionCount = computed(() => props.perlu_revisi ?? 0);
    const approvedCount = computed(() => props.disetujui ?? 0);
    const rejectedCount = computed(() => props.ditolak ?? 0);
    const completedCount = computed(() => {
      if (typeof props.disetujui === "number" || typeof props.ditolak === "number") {
        return approvedCount.value + rejectedCount.value;
      }
      return props.selesai ?? 0;
    });
    const recentActivities = computed(() => props.recent_activity ?? []);
    const activeQueueCount = computed(() => submittedCount.value + processingCount.value + revisionCount.value);
    const completionRate = computed(() => {
      if (totalApplications.value === 0) {
        return 0;
      }
      return Math.round(completedCount.value / totalApplications.value * 100);
    });
    const statCards = computed(() => [
      {
        label: "Total",
        value: totalApplications.value,
        href: route("admin.pengajuan.index", { status: "all" }),
        iconClass: "bg-neutral-100 text-neutral-700",
        iconPath: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
      },
      {
        label: "Dikirim",
        value: submittedCount.value,
        href: route("admin.pengajuan.index", { status: "submitted" }),
        iconClass: "bg-blue-100 text-blue-700",
        iconPath: "M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
      },
      {
        label: "Diproses",
        value: processingCount.value,
        href: route("admin.pengajuan.index", { status: "processing" }),
        iconClass: "bg-amber-100 text-amber-700",
        iconPath: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
      },
      {
        label: "Perlu Revisi",
        value: revisionCount.value,
        href: route("admin.pengajuan.index", { status: "revision" }),
        iconClass: "bg-orange-100 text-orange-700",
        iconPath: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.414l8.586-8.586z"
      },
      {
        label: "Disetujui",
        value: approvedCount.value,
        href: route("admin.pengajuan.index", { status: "approved" }),
        iconClass: "bg-emerald-100 text-emerald-700",
        iconPath: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
      },
      {
        label: "Ditolak",
        value: rejectedCount.value,
        href: route("admin.pengajuan.index", { status: "rejected" }),
        iconClass: "bg-red-100 text-red-700",
        iconPath: "M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
      }
    ]);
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
      if (activity.status && statusPresentation[activity.status]) {
        return statusPresentation[activity.status].classes;
      }
      const normalizedAction = activity.action.toLowerCase();
      if (normalizedAction.includes("disetujui")) return statusPresentation.approved.classes;
      if (normalizedAction.includes("ditolak")) return statusPresentation.rejected.classes;
      if (normalizedAction.includes("revisi")) return statusPresentation.revision.classes;
      if (normalizedAction.includes("diproses")) return statusPresentation.processing.classes;
      if (normalizedAction.includes("dikirim")) return statusPresentation.submitted.classes;
      return "bg-neutral-100 text-neutral-700";
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Dashboard" }, null, _parent));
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
            _push2(`<div class="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6"${_scopeId}><!--[-->`);
            ssrRenderList(statCards.value, (card) => {
              _push2(ssrRenderComponent(unref(Link), {
                key: card.label,
                href: card.href,
                class: "card-base group block p-5 transition hover:border-primary-300 hover:shadow-md"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<div class="flex items-start justify-between gap-2"${_scopeId2}><div${_scopeId2}><p class="text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId2}>${ssrInterpolate(card.label)}</p><p class="mt-2 text-3xl font-bold text-neutral-900 group-hover:text-primary-700"${_scopeId2}>${ssrInterpolate(card.value)}</p></div><span class="${ssrRenderClass(["flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", card.iconClass])}"${_scopeId2}><svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId2}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"${ssrRenderAttr("d", card.iconPath)}${_scopeId2}></path></svg></span></div>`);
                  } else {
                    return [
                      createVNode("div", { class: "flex items-start justify-between gap-2" }, [
                        createVNode("div", null, [
                          createVNode("p", { class: "text-xs font-semibold uppercase tracking-wider text-neutral-500" }, toDisplayString(card.label), 1),
                          createVNode("p", { class: "mt-2 text-3xl font-bold text-neutral-900 group-hover:text-primary-700" }, toDisplayString(card.value), 1)
                        ]),
                        createVNode("span", {
                          class: ["flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", card.iconClass]
                        }, [
                          (openBlock(), createBlock("svg", {
                            class: "h-4 w-4",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24",
                            "aria-hidden": "true"
                          }, [
                            createVNode("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              "stroke-width": "2",
                              d: card.iconPath
                            }, null, 8, ["d"])
                          ]))
                        ], 2)
                      ])
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            });
            _push2(`<!--]--></div><div class="grid grid-cols-1 gap-6 lg:grid-cols-3"${_scopeId}><div class="space-y-6 lg:col-span-1"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$1, { "additional-class": "p-6" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<h2 class="mb-4 text-lg font-semibold text-neutral-900"${_scopeId2}>Tindakan Cepat</h2><div class="space-y-3"${_scopeId2}>`);
                  _push3(ssrRenderComponent(unref(Link), {
                    href: _ctx.route("admin.pengajuan.index"),
                    class: "btn-primary btn-sm flex w-full items-center justify-start"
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
                  _push3(ssrRenderComponent(unref(Link), {
                    href: _ctx.route("jenis-surats.create"),
                    class: "btn-secondary btn-sm flex w-full items-center justify-start"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<svg class="mr-2 h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId3}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"${_scopeId3}></path></svg> Tambah Jenis Surat `);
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
                          createTextVNode(" Tambah Jenis Surat ")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(unref(Link), {
                    href: _ctx.route("jenis-forms.create"),
                    class: "btn-secondary btn-sm flex w-full items-center justify-start"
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
                  _push3(ssrRenderComponent(unref(Link), {
                    href: _ctx.route("persyaratan.create"),
                    class: "btn-secondary btn-sm flex w-full items-center justify-start"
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
                  _push3(ssrRenderComponent(unref(Link), {
                    href: _ctx.route("users.create"),
                    class: "btn-secondary btn-sm flex w-full items-center justify-start"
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
                      createVNode(unref(Link), {
                        href: _ctx.route("admin.pengajuan.index"),
                        class: "btn-primary btn-sm flex w-full items-center justify-start"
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
                      }, 8, ["href"]),
                      createVNode(unref(Link), {
                        href: _ctx.route("jenis-surats.create"),
                        class: "btn-secondary btn-sm flex w-full items-center justify-start"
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
                          createTextVNode(" Tambah Jenis Surat ")
                        ]),
                        _: 1
                      }, 8, ["href"]),
                      createVNode(unref(Link), {
                        href: _ctx.route("jenis-forms.create"),
                        class: "btn-secondary btn-sm flex w-full items-center justify-start"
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
                      }, 8, ["href"]),
                      createVNode(unref(Link), {
                        href: _ctx.route("persyaratan.create"),
                        class: "btn-secondary btn-sm flex w-full items-center justify-start"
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
                      }, 8, ["href"]),
                      createVNode(unref(Link), {
                        href: _ctx.route("users.create"),
                        class: "btn-secondary btn-sm flex w-full items-center justify-start"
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
                      }, 8, ["href"])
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
                  _push3(`</div><div class="overflow-x-auto"${_scopeId2}><table class="min-w-full divide-y divide-neutral-200"${_scopeId2}><thead class="bg-neutral-50"${_scopeId2}><tr class="text-left text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId2}><th class="px-6 py-3"${_scopeId2}>Pemohon</th><th class="px-6 py-3"${_scopeId2}>Status</th><th class="px-6 py-3"${_scopeId2}>Jenis Surat &amp; Nomor</th><th class="px-6 py-3 text-right"${_scopeId2}>Waktu</th></tr></thead><tbody class="divide-y divide-neutral-100 bg-white"${_scopeId2}>`);
                  if (recentActivities.value.length === 0) {
                    _push3(`<tr${_scopeId2}><td colspan="4" class="px-6 py-12 text-center text-neutral-500"${_scopeId2}><div class="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100 text-neutral-400"${_scopeId2}><svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId2}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"${_scopeId2}></path></svg></div><p class="text-sm text-neutral-500"${_scopeId2}>Belum ada aktivitas terbaru</p></td></tr>`);
                  } else {
                    _push3(`<!---->`);
                  }
                  _push3(`<!--[-->`);
                  ssrRenderList(recentActivities.value, (activity) => {
                    _push3(`<tr class="transition-colors hover:bg-neutral-50"${_scopeId2}><td class="whitespace-nowrap px-6 py-4 text-sm text-neutral-900"${_scopeId2}>`);
                    _push3(ssrRenderComponent(unref(Link), {
                      href: _ctx.route("pengajuan.show", activity.id),
                      class: "flex items-center gap-3 hover:text-primary-700"
                    }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`<div class="${ssrRenderClass([getAvatarColor(activity.id), "flex h-8 w-8 shrink-0 items-center justify-center rounded-full"])}"${_scopeId3}><span class="text-xs font-semibold"${_scopeId3}>${ssrInterpolate(activity.user_name.charAt(0).toUpperCase())}</span></div><span class="font-medium"${_scopeId3}>${ssrInterpolate(activity.user_name)}</span>`);
                        } else {
                          return [
                            createVNode("div", {
                              class: ["flex h-8 w-8 shrink-0 items-center justify-center rounded-full", getAvatarColor(activity.id)]
                            }, [
                              createVNode("span", { class: "text-xs font-semibold" }, toDisplayString(activity.user_name.charAt(0).toUpperCase()), 1)
                            ], 2),
                            createVNode("span", { class: "font-medium" }, toDisplayString(activity.user_name), 1)
                          ];
                        }
                      }),
                      _: 2
                    }, _parent3, _scopeId2));
                    _push3(`</td><td class="whitespace-nowrap px-6 py-4 text-sm"${_scopeId2}><span class="${ssrRenderClass([getActivityBadgeClass(activity), "inline-flex rounded-full px-2.5 py-1 text-xs font-semibold"])}"${_scopeId2}>${ssrInterpolate(activity.action)}</span></td><td class="px-6 py-4 text-sm text-neutral-700"${_scopeId2}>`);
                    _push3(ssrRenderComponent(unref(Link), {
                      href: _ctx.route("pengajuan.show", activity.id),
                      class: "block hover:text-primary-700"
                    }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`<span${_scopeId3}>${ssrInterpolate(activity.jenis_surat)}</span>`);
                          if (activity.nomor_surat) {
                            _push4(`<span class="mt-0.5 block font-mono text-xs text-neutral-500"${_scopeId3}>${ssrInterpolate(activity.nomor_surat)}</span>`);
                          } else {
                            _push4(`<!---->`);
                          }
                        } else {
                          return [
                            createVNode("span", null, toDisplayString(activity.jenis_surat), 1),
                            activity.nomor_surat ? (openBlock(), createBlock("span", {
                              key: 0,
                              class: "mt-0.5 block font-mono text-xs text-neutral-500"
                            }, toDisplayString(activity.nomor_surat), 1)) : createCommentVNode("", true)
                          ];
                        }
                      }),
                      _: 2
                    }, _parent3, _scopeId2));
                    _push3(`</td><td class="whitespace-nowrap px-6 py-4 text-right text-sm text-neutral-500"${_scopeId2}>${ssrInterpolate(activity.updated_at)}</td></tr>`);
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
                            createVNode("th", { class: "px-6 py-3" }, "Pemohon"),
                            createVNode("th", { class: "px-6 py-3" }, "Status"),
                            createVNode("th", { class: "px-6 py-3" }, "Jenis Surat & Nomor"),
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
                              class: "transition-colors hover:bg-neutral-50"
                            }, [
                              createVNode("td", { class: "whitespace-nowrap px-6 py-4 text-sm text-neutral-900" }, [
                                createVNode(unref(Link), {
                                  href: _ctx.route("pengajuan.show", activity.id),
                                  class: "flex items-center gap-3 hover:text-primary-700"
                                }, {
                                  default: withCtx(() => [
                                    createVNode("div", {
                                      class: ["flex h-8 w-8 shrink-0 items-center justify-center rounded-full", getAvatarColor(activity.id)]
                                    }, [
                                      createVNode("span", { class: "text-xs font-semibold" }, toDisplayString(activity.user_name.charAt(0).toUpperCase()), 1)
                                    ], 2),
                                    createVNode("span", { class: "font-medium" }, toDisplayString(activity.user_name), 1)
                                  ]),
                                  _: 2
                                }, 1032, ["href"])
                              ]),
                              createVNode("td", { class: "whitespace-nowrap px-6 py-4 text-sm" }, [
                                createVNode("span", {
                                  class: ["inline-flex rounded-full px-2.5 py-1 text-xs font-semibold", getActivityBadgeClass(activity)]
                                }, toDisplayString(activity.action), 3)
                              ]),
                              createVNode("td", { class: "px-6 py-4 text-sm text-neutral-700" }, [
                                createVNode(unref(Link), {
                                  href: _ctx.route("pengajuan.show", activity.id),
                                  class: "block hover:text-primary-700"
                                }, {
                                  default: withCtx(() => [
                                    createVNode("span", null, toDisplayString(activity.jenis_surat), 1),
                                    activity.nomor_surat ? (openBlock(), createBlock("span", {
                                      key: 0,
                                      class: "mt-0.5 block font-mono text-xs text-neutral-500"
                                    }, toDisplayString(activity.nomor_surat), 1)) : createCommentVNode("", true)
                                  ]),
                                  _: 2
                                }, 1032, ["href"])
                              ]),
                              createVNode("td", { class: "whitespace-nowrap px-6 py-4 text-right text-sm text-neutral-500" }, toDisplayString(activity.updated_at), 1)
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
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6" }, [
                (openBlock(true), createBlock(Fragment, null, renderList(statCards.value, (card) => {
                  return openBlock(), createBlock(unref(Link), {
                    key: card.label,
                    href: card.href,
                    class: "card-base group block p-5 transition hover:border-primary-300 hover:shadow-md"
                  }, {
                    default: withCtx(() => [
                      createVNode("div", { class: "flex items-start justify-between gap-2" }, [
                        createVNode("div", null, [
                          createVNode("p", { class: "text-xs font-semibold uppercase tracking-wider text-neutral-500" }, toDisplayString(card.label), 1),
                          createVNode("p", { class: "mt-2 text-3xl font-bold text-neutral-900 group-hover:text-primary-700" }, toDisplayString(card.value), 1)
                        ]),
                        createVNode("span", {
                          class: ["flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", card.iconClass]
                        }, [
                          (openBlock(), createBlock("svg", {
                            class: "h-4 w-4",
                            fill: "none",
                            stroke: "currentColor",
                            viewBox: "0 0 24 24",
                            "aria-hidden": "true"
                          }, [
                            createVNode("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              "stroke-width": "2",
                              d: card.iconPath
                            }, null, 8, ["d"])
                          ]))
                        ], 2)
                      ])
                    ]),
                    _: 2
                  }, 1032, ["href"]);
                }), 128))
              ]),
              createVNode("div", { class: "grid grid-cols-1 gap-6 lg:grid-cols-3" }, [
                createVNode("div", { class: "space-y-6 lg:col-span-1" }, [
                  createVNode(_sfc_main$1, { "additional-class": "p-6" }, {
                    default: withCtx(() => [
                      createVNode("h2", { class: "mb-4 text-lg font-semibold text-neutral-900" }, "Tindakan Cepat"),
                      createVNode("div", { class: "space-y-3" }, [
                        createVNode(unref(Link), {
                          href: _ctx.route("admin.pengajuan.index"),
                          class: "btn-primary btn-sm flex w-full items-center justify-start"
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
                        }, 8, ["href"]),
                        createVNode(unref(Link), {
                          href: _ctx.route("jenis-surats.create"),
                          class: "btn-secondary btn-sm flex w-full items-center justify-start"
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
                            createTextVNode(" Tambah Jenis Surat ")
                          ]),
                          _: 1
                        }, 8, ["href"]),
                        createVNode(unref(Link), {
                          href: _ctx.route("jenis-forms.create"),
                          class: "btn-secondary btn-sm flex w-full items-center justify-start"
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
                        }, 8, ["href"]),
                        createVNode(unref(Link), {
                          href: _ctx.route("persyaratan.create"),
                          class: "btn-secondary btn-sm flex w-full items-center justify-start"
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
                        }, 8, ["href"]),
                        createVNode(unref(Link), {
                          href: _ctx.route("users.create"),
                          class: "btn-secondary btn-sm flex w-full items-center justify-start"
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
                        }, 8, ["href"])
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
                              createVNode("th", { class: "px-6 py-3" }, "Pemohon"),
                              createVNode("th", { class: "px-6 py-3" }, "Status"),
                              createVNode("th", { class: "px-6 py-3" }, "Jenis Surat & Nomor"),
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
                                class: "transition-colors hover:bg-neutral-50"
                              }, [
                                createVNode("td", { class: "whitespace-nowrap px-6 py-4 text-sm text-neutral-900" }, [
                                  createVNode(unref(Link), {
                                    href: _ctx.route("pengajuan.show", activity.id),
                                    class: "flex items-center gap-3 hover:text-primary-700"
                                  }, {
                                    default: withCtx(() => [
                                      createVNode("div", {
                                        class: ["flex h-8 w-8 shrink-0 items-center justify-center rounded-full", getAvatarColor(activity.id)]
                                      }, [
                                        createVNode("span", { class: "text-xs font-semibold" }, toDisplayString(activity.user_name.charAt(0).toUpperCase()), 1)
                                      ], 2),
                                      createVNode("span", { class: "font-medium" }, toDisplayString(activity.user_name), 1)
                                    ]),
                                    _: 2
                                  }, 1032, ["href"])
                                ]),
                                createVNode("td", { class: "whitespace-nowrap px-6 py-4 text-sm" }, [
                                  createVNode("span", {
                                    class: ["inline-flex rounded-full px-2.5 py-1 text-xs font-semibold", getActivityBadgeClass(activity)]
                                  }, toDisplayString(activity.action), 3)
                                ]),
                                createVNode("td", { class: "px-6 py-4 text-sm text-neutral-700" }, [
                                  createVNode(unref(Link), {
                                    href: _ctx.route("pengajuan.show", activity.id),
                                    class: "block hover:text-primary-700"
                                  }, {
                                    default: withCtx(() => [
                                      createVNode("span", null, toDisplayString(activity.jenis_surat), 1),
                                      activity.nomor_surat ? (openBlock(), createBlock("span", {
                                        key: 0,
                                        class: "mt-0.5 block font-mono text-xs text-neutral-500"
                                      }, toDisplayString(activity.nomor_surat), 1)) : createCommentVNode("", true)
                                    ]),
                                    _: 2
                                  }, 1032, ["href"])
                                ]),
                                createVNode("td", { class: "whitespace-nowrap px-6 py-4 text-right text-sm text-neutral-500" }, toDisplayString(activity.updated_at), 1)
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
