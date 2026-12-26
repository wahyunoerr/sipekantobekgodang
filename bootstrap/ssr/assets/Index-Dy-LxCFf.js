import { defineComponent, computed, ref, unref, createVNode, resolveDynamicComponent, createSlots, withCtx, openBlock, createBlock, toDisplayString, createCommentVNode, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderVNode, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderAttr, ssrRenderClass, ssrRenderList } from "vue/server-renderer";
import { usePage, Head, router } from "@inertiajs/vue3";
import { _ as _sfc_main$1, g as getNotificationIconClass, a as getNotificationTitle, b as getNotificationMessage, f as formatRelativeDate, c as getNotificationUrl } from "./AuthenticatedLayout-BTS35VOl.js";
import { _ as _sfc_main$2 } from "./PortalLayout-CmYKpv4R.js";
import { _ as _sfc_main$3 } from "./Pagination-CP8cZJfo.js";
import "./presentation-BQSfbNcE.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Index",
  __ssrInlineRender: true,
  setup(__props) {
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
    const paginationLinks = computed(() => {
      var _a;
      return ((_a = notifications.value) == null ? void 0 : _a.links) ?? [];
    });
    const pageUnreadCount = computed(() => notifications.value.data.filter((item) => !item.read_at).length);
    const unreadCount = computed(() => {
      var _a;
      if (typeof ((_a = authUser.value) == null ? void 0 : _a.unread_notifications_count) === "number") {
        return authUser.value.unread_notifications_count;
      }
      return pageUnreadCount.value;
    });
    const activeFilter = ref("all");
    const markingId = ref(null);
    const isMarkingAll = ref(false);
    const filteredNotifications = computed(() => {
      if (activeFilter.value === "unread") {
        return notifications.value.data.filter((item) => !item.read_at);
      }
      return notifications.value.data;
    });
    const markAsRead = (notification) => {
      if (notification.read_at || markingId.value !== null || isMarkingAll.value) {
        return;
      }
      markingId.value = notification.id;
      router.post(
        route("notifications.mark-read", notification.id),
        {},
        {
          preserveScroll: true,
          onFinish: () => {
            markingId.value = null;
          }
        }
      );
    };
    const openNotificationDetail = (notification) => {
      const targetUrl = getNotificationUrl(notification);
      if (!targetUrl || markingId.value !== null) {
        return;
      }
      if (!notification.read_at) {
        markingId.value = notification.id;
        router.post(
          route("notifications.mark-read", notification.id),
          { silent: true },
          {
            preserveScroll: true,
            onSuccess: () => {
              router.visit(targetUrl);
            },
            onError: () => {
              router.visit(targetUrl);
            },
            onFinish: () => {
              markingId.value = null;
            }
          }
        );
        return;
      }
      router.visit(targetUrl);
    };
    const markAllAsRead = () => {
      if (isMarkingAll.value || markingId.value !== null) {
        return;
      }
      isMarkingAll.value = true;
      router.post(
        route("notifications.mark-all-read"),
        {},
        {
          preserveScroll: true,
          onFinish: () => {
            isMarkingAll.value = false;
          }
        }
      );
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
              _push2(`<button type="button"${ssrIncludeBooleanAttr(isMarkingAll.value) ? " disabled" : ""} class="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"${_scopeId}>${ssrInterpolate(isMarkingAll.value ? "Memproses..." : "Tandai semua dibaca")}</button>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="mb-4 flex flex-wrap items-center justify-between gap-3"${_scopeId}><div class="inline-flex rounded-xl border border-neutral-200 bg-white p-1" role="tablist" aria-label="Filter notifikasi"${_scopeId}><button type="button" role="tab"${ssrRenderAttr("aria-selected", activeFilter.value === "all")} class="${ssrRenderClass([
              "rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-colors",
              activeFilter.value === "all" ? "bg-primary-600 text-white" : "text-neutral-600 hover:text-neutral-900"
            ])}"${_scopeId}> Semua (${ssrInterpolate(notifications.value.data.length)}) </button><button type="button" role="tab"${ssrRenderAttr("aria-selected", activeFilter.value === "unread")} class="${ssrRenderClass([
              "rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-colors",
              activeFilter.value === "unread" ? "bg-primary-600 text-white" : "text-neutral-600 hover:text-neutral-900"
            ])}"${_scopeId}> Belum dibaca (${ssrInterpolate(pageUnreadCount.value)}) </button></div>`);
            if (notifications.value.last_page > 1 && activeFilter.value === "unread") {
              _push2(`<p class="text-xs text-neutral-500"${_scopeId}> Menampilkan notifikasi belum dibaca pada halaman ini. </p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm"${_scopeId}>`);
            if (filteredNotifications.value.length === 0) {
              _push2(`<div class="px-6 py-12 text-center"${_scopeId}><svg class="mx-auto h-12 w-12 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"${_scopeId}></path></svg><h2 class="mt-2 text-lg font-medium text-neutral-900"${_scopeId}>${ssrInterpolate(activeFilter.value === "unread" ? "Tidak ada notifikasi belum dibaca" : "Tidak ada notifikasi")}</h2><p class="mt-1 text-sm text-neutral-500"${_scopeId}>${ssrInterpolate(activeFilter.value === "unread" ? "Semua notifikasi pada halaman ini sudah Anda baca." : "Anda belum memiliki notifikasi saat ini.")}</p></div>`);
            } else {
              _push2(`<div class="divide-y divide-neutral-100"${_scopeId}><!--[-->`);
              ssrRenderList(filteredNotifications.value, (notification) => {
                _push2(`<div class="${ssrRenderClass(["px-5 py-4 transition-colors hover:bg-neutral-50 sm:px-6", { "bg-primary-50/40": !notification.read_at }])}"${_scopeId}><div class="flex items-start gap-4"${_scopeId}><div class="${ssrRenderClass([
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                  unref(getNotificationIconClass)(notification.type)
                ])}"${_scopeId}>`);
                if (notification.type === "pengajuan_status_changed") {
                  _push2(`<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"${_scopeId}></path></svg>`);
                } else if (notification.type === "pengajuan_submitted" || notification.type === "pengajuan_submitted_admin") {
                  _push2(`<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"${_scopeId}></path></svg>`);
                } else if (notification.type === "pengajuan_data_corrected") {
                  _push2(`<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.414l8.586-8.586z"${_scopeId}></path></svg>`);
                } else if (notification.type === "pengajuan_result_uploaded") {
                  _push2(`<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"${_scopeId}></path></svg>`);
                } else {
                  _push2(`<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"${_scopeId}></path></svg>`);
                }
                _push2(`</div><div class="min-w-0 flex-1"${_scopeId}><div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-start"${_scopeId}><div class="min-w-0"${_scopeId}><p class="${ssrRenderClass([notification.read_at ? "font-medium" : "font-semibold", "text-sm text-neutral-900"])}"${_scopeId}>${ssrInterpolate(unref(getNotificationTitle)(notification))}</p><p class="mt-1 text-sm text-neutral-600"${_scopeId}>${ssrInterpolate(unref(getNotificationMessage)(notification))}</p><p class="mt-2 text-xs text-neutral-400"${_scopeId}>${ssrInterpolate(unref(formatRelativeDate)(notification.created_at))}</p></div><div class="flex shrink-0 flex-wrap items-center gap-3"${_scopeId}>`);
                if (unref(getNotificationUrl)(notification)) {
                  _push2(`<button type="button"${ssrIncludeBooleanAttr(markingId.value === notification.id) ? " disabled" : ""} class="text-sm font-medium text-primary-600 hover:text-primary-700 disabled:cursor-not-allowed disabled:opacity-60"${_scopeId}>${ssrInterpolate(markingId.value === notification.id ? "Membuka..." : "Lihat detail")}</button>`);
                } else {
                  _push2(`<!---->`);
                }
                if (!notification.read_at) {
                  _push2(`<button type="button"${ssrIncludeBooleanAttr(markingId.value === notification.id || isMarkingAll.value) ? " disabled" : ""} class="text-sm font-medium text-neutral-600 hover:text-neutral-900 disabled:cursor-not-allowed disabled:opacity-60"${_scopeId}>${ssrInterpolate(markingId.value === notification.id ? "Menyimpan..." : "Tandai dibaca")}</button>`);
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
            if (paginationLinks.value.length > 3) {
              _push2(`<div class="flex flex-col items-center justify-between gap-3 border-t border-neutral-100 bg-neutral-50 px-4 py-4 sm:flex-row sm:px-6"${_scopeId}><p class="text-sm text-neutral-500"${_scopeId}> Halaman ${ssrInterpolate(notifications.value.current_page)} dari ${ssrInterpolate(notifications.value.last_page)} (${ssrInterpolate(notifications.value.total)} notifikasi) </p>`);
              _push2(ssrRenderComponent(_sfc_main$3, { links: paginationLinks.value }, null, _parent2, _scopeId));
              _push2(`</div>`);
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
                    disabled: isMarkingAll.value,
                    class: "rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60",
                    onClick: markAllAsRead
                  }, toDisplayString(isMarkingAll.value ? "Memproses..." : "Tandai semua dibaca"), 9, ["disabled"])) : createCommentVNode("", true)
                ]),
                createVNode("div", { class: "mb-4 flex flex-wrap items-center justify-between gap-3" }, [
                  createVNode("div", {
                    class: "inline-flex rounded-xl border border-neutral-200 bg-white p-1",
                    role: "tablist",
                    "aria-label": "Filter notifikasi"
                  }, [
                    createVNode("button", {
                      type: "button",
                      role: "tab",
                      "aria-selected": activeFilter.value === "all",
                      class: [
                        "rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-colors",
                        activeFilter.value === "all" ? "bg-primary-600 text-white" : "text-neutral-600 hover:text-neutral-900"
                      ],
                      onClick: ($event) => activeFilter.value = "all"
                    }, " Semua (" + toDisplayString(notifications.value.data.length) + ") ", 11, ["aria-selected", "onClick"]),
                    createVNode("button", {
                      type: "button",
                      role: "tab",
                      "aria-selected": activeFilter.value === "unread",
                      class: [
                        "rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-colors",
                        activeFilter.value === "unread" ? "bg-primary-600 text-white" : "text-neutral-600 hover:text-neutral-900"
                      ],
                      onClick: ($event) => activeFilter.value = "unread"
                    }, " Belum dibaca (" + toDisplayString(pageUnreadCount.value) + ") ", 11, ["aria-selected", "onClick"])
                  ]),
                  notifications.value.last_page > 1 && activeFilter.value === "unread" ? (openBlock(), createBlock("p", {
                    key: 0,
                    class: "text-xs text-neutral-500"
                  }, " Menampilkan notifikasi belum dibaca pada halaman ini. ")) : createCommentVNode("", true)
                ]),
                createVNode("div", { class: "overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm" }, [
                  filteredNotifications.value.length === 0 ? (openBlock(), createBlock("div", {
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
                    createVNode("h2", { class: "mt-2 text-lg font-medium text-neutral-900" }, toDisplayString(activeFilter.value === "unread" ? "Tidak ada notifikasi belum dibaca" : "Tidak ada notifikasi"), 1),
                    createVNode("p", { class: "mt-1 text-sm text-neutral-500" }, toDisplayString(activeFilter.value === "unread" ? "Semua notifikasi pada halaman ini sudah Anda baca." : "Anda belum memiliki notifikasi saat ini."), 1)
                  ])) : (openBlock(), createBlock("div", {
                    key: 1,
                    class: "divide-y divide-neutral-100"
                  }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(filteredNotifications.value, (notification) => {
                      return openBlock(), createBlock("div", {
                        key: notification.id,
                        class: ["px-5 py-4 transition-colors hover:bg-neutral-50 sm:px-6", { "bg-primary-50/40": !notification.read_at }]
                      }, [
                        createVNode("div", { class: "flex items-start gap-4" }, [
                          createVNode("div", {
                            class: [
                              "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                              unref(getNotificationIconClass)(notification.type)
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
                            ])) : notification.type === "pengajuan_submitted" || notification.type === "pengajuan_submitted_admin" ? (openBlock(), createBlock("svg", {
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
                            ])) : notification.type === "pengajuan_data_corrected" ? (openBlock(), createBlock("svg", {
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
                                d: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.414l8.586-8.586z"
                              })
                            ])) : notification.type === "pengajuan_result_uploaded" ? (openBlock(), createBlock("svg", {
                              key: 3,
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
                                d: "M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                              })
                            ])) : (openBlock(), createBlock("svg", {
                              key: 4,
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
                                }, toDisplayString(unref(getNotificationTitle)(notification)), 3),
                                createVNode("p", { class: "mt-1 text-sm text-neutral-600" }, toDisplayString(unref(getNotificationMessage)(notification)), 1),
                                createVNode("p", { class: "mt-2 text-xs text-neutral-400" }, toDisplayString(unref(formatRelativeDate)(notification.created_at)), 1)
                              ]),
                              createVNode("div", { class: "flex shrink-0 flex-wrap items-center gap-3" }, [
                                unref(getNotificationUrl)(notification) ? (openBlock(), createBlock("button", {
                                  key: 0,
                                  type: "button",
                                  disabled: markingId.value === notification.id,
                                  class: "text-sm font-medium text-primary-600 hover:text-primary-700 disabled:cursor-not-allowed disabled:opacity-60",
                                  onClick: ($event) => openNotificationDetail(notification)
                                }, toDisplayString(markingId.value === notification.id ? "Membuka..." : "Lihat detail"), 9, ["disabled", "onClick"])) : createCommentVNode("", true),
                                !notification.read_at ? (openBlock(), createBlock("button", {
                                  key: 1,
                                  type: "button",
                                  disabled: markingId.value === notification.id || isMarkingAll.value,
                                  class: "text-sm font-medium text-neutral-600 hover:text-neutral-900 disabled:cursor-not-allowed disabled:opacity-60",
                                  onClick: ($event) => markAsRead(notification)
                                }, toDisplayString(markingId.value === notification.id ? "Menyimpan..." : "Tandai dibaca"), 9, ["disabled", "onClick"])) : createCommentVNode("", true)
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
                  paginationLinks.value.length > 3 ? (openBlock(), createBlock("div", {
                    key: 2,
                    class: "flex flex-col items-center justify-between gap-3 border-t border-neutral-100 bg-neutral-50 px-4 py-4 sm:flex-row sm:px-6"
                  }, [
                    createVNode("p", { class: "text-sm text-neutral-500" }, " Halaman " + toDisplayString(notifications.value.current_page) + " dari " + toDisplayString(notifications.value.last_page) + " (" + toDisplayString(notifications.value.total) + " notifikasi) ", 1),
                    createVNode(_sfc_main$3, { links: paginationLinks.value }, null, 8, ["links"])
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
