import { defineComponent, computed, unref, createVNode, resolveDynamicComponent, createSlots, withCtx, createTextVNode, openBlock, createBlock, toDisplayString, createCommentVNode, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderVNode, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrIncludeBooleanAttr } from "vue/server-renderer";
import { usePage, Head, Link, router } from "@inertiajs/vue3";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-CSjjudlm.js";
import { _ as _sfc_main$2 } from "./PortalLayout-sWWr2JiU.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./SiteFooter-BqtTxP-6.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Index",
  __ssrInlineRender: true,
  setup(__props) {
    const statusLabels = {
      draft: "Draf",
      submitted: "Dikirim",
      processing: "Diproses",
      approved: "Disetujui",
      rejected: "Ditolak"
    };
    const page = usePage();
    const authUser = computed(() => {
      var _a;
      return ((_a = page.props.auth) == null ? void 0 : _a.user) ?? null;
    });
    const isAdmin = computed(() => {
      var _a, _b;
      return ((_b = (_a = authUser.value) == null ? void 0 : _a.roles) == null ? void 0 : _b.includes("admin")) ?? false;
    });
    const layoutComponent = computed(() => isAdmin.value ? _sfc_main$1 : _sfc_main$2);
    const notifications = computed(() => page.props.notifications);
    const unreadCount = computed(() => {
      var _a;
      if (typeof ((_a = authUser.value) == null ? void 0 : _a.unread_notifications_count) === "number") {
        return authUser.value.unread_notifications_count;
      }
      return notifications.value.data.filter((item) => !item.read_at).length;
    });
    const markAsRead = (notification) => {
      if (notification.read_at) {
        return;
      }
      router.post(
        route("notifications.mark-read", notification.id),
        {},
        {
          preserveScroll: true
        }
      );
    };
    const markAllAsRead = () => {
      router.post(
        route("notifications.mark-all-read"),
        {},
        {
          preserveScroll: true
        }
      );
    };
    const goToPreviousPage = () => {
      if (notifications.value.current_page > 1) {
        router.get(
          route("notifications.index"),
          { page: notifications.value.current_page - 1 },
          { preserveScroll: true }
        );
      }
    };
    const goToNextPage = () => {
      if (notifications.value.current_page < notifications.value.last_page) {
        router.get(
          route("notifications.index"),
          { page: notifications.value.current_page + 1 },
          { preserveScroll: true }
        );
      }
    };
    const getNotificationUrl = (notification) => {
      var _a;
      const applicationId = (_a = notification.data) == null ? void 0 : _a.pengajuan_id;
      if (applicationId) {
        return route("pengajuan.show", applicationId);
      }
      return null;
    };
    const getNotificationIconClass = (type) => {
      switch (type) {
        case "pengajuan_status_changed":
          return "bg-primary-100 text-primary-600";
        case "pengajuan_submitted":
          return "bg-emerald-100 text-emerald-600";
        case "pengajuan_data_corrected":
          return "bg-amber-100 text-amber-700";
        default:
          return "bg-neutral-100 text-neutral-600";
      }
    };
    const getNotificationTitle = (notification) => {
      var _a, _b;
      if (notification.title) {
        return notification.title;
      }
      if (notification.type === "pengajuan_status_changed") {
        const rawStatus = String(((_a = notification.data) == null ? void 0 : _a.new_status) ?? "");
        const statusLabel = statusLabels[rawStatus] ?? rawStatus;
        const letterTypeName = String(((_b = notification.data) == null ? void 0 : _b.jenis_surat) ?? "surat");
        return `Pengajuan ${letterTypeName} ${statusLabel}`.trim();
      }
      return "Notifikasi baru";
    };
    const getNotificationMessage = (notification) => {
      var _a, _b, _c, _d;
      if (notification.message) {
        return notification.message;
      }
      if (notification.type === "pengajuan_status_changed") {
        const adminNote = (_a = notification.data) == null ? void 0 : _a.catatan_admin;
        if (adminNote) {
          return `Catatan: ${String(adminNote)}`;
        }
        const oldStatusRaw = String(((_b = notification.data) == null ? void 0 : _b.old_status) ?? "");
        const newStatusRaw = String(((_c = notification.data) == null ? void 0 : _c.new_status) ?? "");
        const oldStatusLabel = statusLabels[oldStatusRaw] ?? oldStatusRaw;
        const newStatusLabel = statusLabels[newStatusRaw] ?? newStatusRaw;
        return `Status berubah dari ${oldStatusLabel} ke ${newStatusLabel}`;
      }
      if (typeof ((_d = notification.data) == null ? void 0 : _d.message) === "string" && notification.data.message) {
        return notification.data.message;
      }
      return "Anda memiliki notifikasi baru";
    };
    const formatRelativeDate = (dateString) => {
      const date = new Date(dateString);
      if (Number.isNaN(date.getTime())) {
        return "";
      }
      const now = /* @__PURE__ */ new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffMinutes = Math.floor(diffMs / 6e4);
      const diffHours = Math.floor(diffMs / 36e5);
      const diffDays = Math.floor(diffMs / 864e5);
      if (diffMinutes < 1) return "Baru saja";
      if (diffMinutes < 60) return `${diffMinutes} menit yang lalu`;
      if (diffHours < 24) return `${diffHours} jam yang lalu`;
      if (diffDays < 7) return `${diffDays} hari yang lalu`;
      return date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric"
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Notifikasi" }, null, _parent));
      ssrRenderVNode(_push, createVNode(resolveDynamicComponent(layoutComponent.value), null, createSlots({
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="mx-auto max-w-4xl"${_scopeId}><div class="mb-6 flex flex-wrap items-center justify-between gap-4"${_scopeId}>`);
            if (!isAdmin.value) {
              _push2(`<div${_scopeId}><h1 class="text-2xl font-bold text-neutral-900"${_scopeId}>Notifikasi</h1><p class="mt-1 text-sm text-neutral-500"${_scopeId}>Kelola notifikasi pengajuan surat Anda</p></div>`);
            } else {
              _push2(`<p class="text-sm text-neutral-500"${_scopeId}>${ssrInterpolate(unreadCount.value > 0 ? `${unreadCount.value} notifikasi belum dibaca` : "Semua notifikasi telah dibaca")}</p>`);
            }
            if (unreadCount.value > 0) {
              _push2(`<button type="button" class="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"${_scopeId}> Tandai semua dibaca </button>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm"${_scopeId}>`);
            if (notifications.value.data.length === 0) {
              _push2(`<div class="px-6 py-12 text-center"${_scopeId}><svg class="mx-auto h-12 w-12 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"${_scopeId}></path></svg><h2 class="mt-2 text-lg font-medium text-neutral-900"${_scopeId}>Tidak ada notifikasi</h2><p class="mt-1 text-sm text-neutral-500"${_scopeId}>Anda belum memiliki notifikasi saat ini.</p></div>`);
            } else {
              _push2(`<div class="divide-y divide-neutral-100"${_scopeId}><!--[-->`);
              ssrRenderList(notifications.value.data, (notification) => {
                _push2(`<div class="${ssrRenderClass(["px-5 py-4 transition-colors hover:bg-neutral-50 sm:px-6", { "bg-primary-50/40": !notification.read_at }])}"${_scopeId}><div class="flex items-start gap-4"${_scopeId}><div class="${ssrRenderClass([
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                  getNotificationIconClass(notification.type)
                ])}"${_scopeId}>`);
                if (notification.type === "pengajuan_status_changed") {
                  _push2(`<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"${_scopeId}></path></svg>`);
                } else if (notification.type === "pengajuan_submitted") {
                  _push2(`<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"${_scopeId}></path></svg>`);
                } else {
                  _push2(`<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"${_scopeId}></path></svg>`);
                }
                _push2(`</div><div class="min-w-0 flex-1"${_scopeId}><div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-start"${_scopeId}><div class="min-w-0"${_scopeId}><p class="${ssrRenderClass([notification.read_at ? "font-medium" : "font-semibold", "text-sm text-neutral-900"])}"${_scopeId}>${ssrInterpolate(getNotificationTitle(notification))}</p><p class="mt-1 text-sm text-neutral-600"${_scopeId}>${ssrInterpolate(getNotificationMessage(notification))}</p><p class="mt-2 text-xs text-neutral-400"${_scopeId}>${ssrInterpolate(formatRelativeDate(notification.created_at))}</p></div><div class="flex shrink-0 flex-wrap items-center gap-3"${_scopeId}>`);
                if (getNotificationUrl(notification)) {
                  _push2(ssrRenderComponent(unref(Link), {
                    href: getNotificationUrl(notification),
                    class: "text-sm font-medium text-primary-600 hover:text-primary-700"
                  }, {
                    default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                      if (_push3) {
                        _push3(` Lihat detail `);
                      } else {
                        return [
                          createTextVNode(" Lihat detail ")
                        ];
                      }
                    }),
                    _: 2
                  }, _parent2, _scopeId));
                } else {
                  _push2(`<!---->`);
                }
                if (!notification.read_at) {
                  _push2(`<button type="button" class="text-sm font-medium text-neutral-600 hover:text-neutral-900"${_scopeId}> Tandai dibaca </button>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div></div></div>`);
                if (!notification.read_at) {
                  _push2(`<div class="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-primary-500" aria-label="Belum dibaca"${_scopeId}></div>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div></div>`);
              });
              _push2(`<!--]--></div>`);
            }
            if (notifications.value.last_page > 1) {
              _push2(`<div class="border-t border-neutral-100 px-4 py-4"${_scopeId}><nav class="flex items-center justify-center gap-3" aria-label="Navigasi halaman notifikasi"${_scopeId}><button type="button"${ssrIncludeBooleanAttr(notifications.value.current_page <= 1) ? " disabled" : ""} class="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-50"${_scopeId}> Sebelumnya </button><span class="px-2 text-sm text-neutral-600"${_scopeId}> Halaman ${ssrInterpolate(notifications.value.current_page)} dari ${ssrInterpolate(notifications.value.last_page)}</span><button type="button"${ssrIncludeBooleanAttr(notifications.value.current_page >= notifications.value.last_page) ? " disabled" : ""} class="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-50"${_scopeId}> Selanjutnya </button></nav></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "mx-auto max-w-4xl" }, [
                createVNode("div", { class: "mb-6 flex flex-wrap items-center justify-between gap-4" }, [
                  !isAdmin.value ? (openBlock(), createBlock("div", { key: 0 }, [
                    createVNode("h1", { class: "text-2xl font-bold text-neutral-900" }, "Notifikasi"),
                    createVNode("p", { class: "mt-1 text-sm text-neutral-500" }, "Kelola notifikasi pengajuan surat Anda")
                  ])) : (openBlock(), createBlock("p", {
                    key: 1,
                    class: "text-sm text-neutral-500"
                  }, toDisplayString(unreadCount.value > 0 ? `${unreadCount.value} notifikasi belum dibaca` : "Semua notifikasi telah dibaca"), 1)),
                  unreadCount.value > 0 ? (openBlock(), createBlock("button", {
                    key: 2,
                    type: "button",
                    class: "rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",
                    onClick: markAllAsRead
                  }, " Tandai semua dibaca ")) : createCommentVNode("", true)
                ]),
                createVNode("div", { class: "overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm" }, [
                  notifications.value.data.length === 0 ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "px-6 py-12 text-center"
                  }, [
                    (openBlock(), createBlock("svg", {
                      class: "mx-auto h-12 w-12 text-neutral-300",
                      fill: "none",
                      stroke: "currentColor",
                      viewBox: "0 0 24 24",
                      "aria-hidden": "true"
                    }, [
                      createVNode("path", {
                        "stroke-linecap": "round",
                        "stroke-linejoin": "round",
                        "stroke-width": "2",
                        d: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                      })
                    ])),
                    createVNode("h2", { class: "mt-2 text-lg font-medium text-neutral-900" }, "Tidak ada notifikasi"),
                    createVNode("p", { class: "mt-1 text-sm text-neutral-500" }, "Anda belum memiliki notifikasi saat ini.")
                  ])) : (openBlock(), createBlock("div", {
                    key: 1,
                    class: "divide-y divide-neutral-100"
                  }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(notifications.value.data, (notification) => {
                      return openBlock(), createBlock("div", {
                        key: notification.id,
                        class: ["px-5 py-4 transition-colors hover:bg-neutral-50 sm:px-6", { "bg-primary-50/40": !notification.read_at }]
                      }, [
                        createVNode("div", { class: "flex items-start gap-4" }, [
                          createVNode("div", {
                            class: [
                              "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                              getNotificationIconClass(notification.type)
                            ]
                          }, [
                            notification.type === "pengajuan_status_changed" ? (openBlock(), createBlock("svg", {
                              key: 0,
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
                            ])) : notification.type === "pengajuan_submitted" ? (openBlock(), createBlock("svg", {
                              key: 1,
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
                                d: "M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                              })
                            ])) : (openBlock(), createBlock("svg", {
                              key: 2,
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
                                d: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                              })
                            ]))
                          ], 2),
                          createVNode("div", { class: "min-w-0 flex-1" }, [
                            createVNode("div", { class: "flex flex-col justify-between gap-3 sm:flex-row sm:items-start" }, [
                              createVNode("div", { class: "min-w-0" }, [
                                createVNode("p", {
                                  class: ["text-sm text-neutral-900", notification.read_at ? "font-medium" : "font-semibold"]
                                }, toDisplayString(getNotificationTitle(notification)), 3),
                                createVNode("p", { class: "mt-1 text-sm text-neutral-600" }, toDisplayString(getNotificationMessage(notification)), 1),
                                createVNode("p", { class: "mt-2 text-xs text-neutral-400" }, toDisplayString(formatRelativeDate(notification.created_at)), 1)
                              ]),
                              createVNode("div", { class: "flex shrink-0 flex-wrap items-center gap-3" }, [
                                getNotificationUrl(notification) ? (openBlock(), createBlock(unref(Link), {
                                  key: 0,
                                  href: getNotificationUrl(notification),
                                  class: "text-sm font-medium text-primary-600 hover:text-primary-700"
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode(" Lihat detail ")
                                  ]),
                                  _: 1
                                }, 8, ["href"])) : createCommentVNode("", true),
                                !notification.read_at ? (openBlock(), createBlock("button", {
                                  key: 1,
                                  type: "button",
                                  class: "text-sm font-medium text-neutral-600 hover:text-neutral-900",
                                  onClick: ($event) => markAsRead(notification)
                                }, " Tandai dibaca ", 8, ["onClick"])) : createCommentVNode("", true)
                              ])
                            ])
                          ]),
                          !notification.read_at ? (openBlock(), createBlock("div", {
                            key: 0,
                            class: "mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-primary-500",
                            "aria-label": "Belum dibaca"
                          })) : createCommentVNode("", true)
                        ])
                      ], 2);
                    }), 128))
                  ])),
                  notifications.value.last_page > 1 ? (openBlock(), createBlock("div", {
                    key: 2,
                    class: "border-t border-neutral-100 px-4 py-4"
                  }, [
                    createVNode("nav", {
                      class: "flex items-center justify-center gap-3",
                      "aria-label": "Navigasi halaman notifikasi"
                    }, [
                      createVNode("button", {
                        type: "button",
                        disabled: notifications.value.current_page <= 1,
                        class: "rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-50",
                        onClick: goToPreviousPage
                      }, " Sebelumnya ", 8, ["disabled"]),
                      createVNode("span", { class: "px-2 text-sm text-neutral-600" }, " Halaman " + toDisplayString(notifications.value.current_page) + " dari " + toDisplayString(notifications.value.last_page), 1),
                      createVNode("button", {
                        type: "button",
                        disabled: notifications.value.current_page >= notifications.value.last_page,
                        class: "rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-50",
                        onClick: goToNextPage
                      }, " Selanjutnya ", 8, ["disabled"])
                    ])
                  ])) : createCommentVNode("", true)
                ])
              ])
            ];
          }
        }),
        _: 2
      }, [
        isAdmin.value ? {
          name: "header",
          fn: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<h1 class="section-title"${_scopeId}>Notifikasi</h1>`);
            } else {
              return [
                createVNode("h1", { class: "section-title" }, "Notifikasi")
              ];
            }
          }),
          key: "0"
        } : void 0,
        isAdmin.value ? {
          name: "description",
          fn: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<p class="section-subtitle"${_scopeId}>Kelola notifikasi pengajuan surat</p>`);
            } else {
              return [
                createVNode("p", { class: "section-subtitle" }, "Kelola notifikasi pengajuan surat")
              ];
            }
          }),
          key: "1"
        } : void 0
      ])), _parent);
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Notifications/Index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
