import { defineComponent, ref, computed, onMounted, mergeProps, createVNode, resolveDynamicComponent, unref, withCtx, createTextVNode, openBlock, createBlock, useSSRContext, renderSlot } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrRenderClass, ssrRenderVNode, ssrRenderComponent, ssrRenderSlot, ssrRenderSlotInner } from "vue/server-renderer";
import { usePage, Link } from "@inertiajs/vue3";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "Header",
  __ssrInlineRender: true,
  emits: ["toggle-navigation"],
  setup(__props) {
    const page = usePage();
    const userMenuOpen = ref(false);
    const notificationMenuOpen = ref(false);
    const user = computed(() => {
      var _a;
      return ((_a = page.props.auth) == null ? void 0 : _a.user) ?? null;
    });
    const userName = computed(() => {
      var _a;
      return ((_a = user.value) == null ? void 0 : _a.name) ?? "User";
    });
    const userEmail = computed(() => {
      var _a;
      return ((_a = user.value) == null ? void 0 : _a.email) ?? "user@example.com";
    });
    const userInitial = computed(() => {
      const name = userName.value;
      return name ? name.charAt(0).toUpperCase() : "U";
    });
    const unreadCount = computed(() => {
      var _a;
      return ((_a = user.value) == null ? void 0 : _a.unread_notifications_count) ?? 0;
    });
    const notifications = computed(() => {
      var _a;
      return ((_a = user.value) == null ? void 0 : _a.notifications) ?? [];
    });
    const getNotificationUrl = (notification) => {
      const pengajuanId = notification.data.pengajuan_id;
      if (pengajuanId) {
        return route("pengajuan.show", pengajuanId);
      }
      return "#";
    };
    const getNotificationIcon = (type) => {
      switch (type) {
        case "pengajuan_status_changed":
          return {
            template: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>'
          };
        default:
          return {
            template: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>'
          };
      }
    };
    const getNotificationIconClass = (type) => {
      switch (type) {
        case "pengajuan_status_changed":
          return "bg-primary-100 text-primary-600";
        default:
          return "bg-neutral-100 text-neutral-600";
      }
    };
    const getNotificationTitle = (notification) => {
      switch (notification.type) {
        case "pengajuan_status_changed":
          const statusLabels = {
            processing: "Diproses",
            approved: "Disetujui",
            rejected: "Ditolak"
          };
          const status = statusLabels[notification.data.new_status] ?? notification.data.new_status;
          return `Pengajuan ${notification.data.jenis_surat} ${status}`;
        default:
          return "Notifikasi baru";
      }
    };
    const getNotificationMessage = (notification) => {
      switch (notification.type) {
        case "pengajuan_status_changed":
          return notification.data.catatan_admin ? `Catatan: ${notification.data.catatan_admin}` : `Status berubah dari ${notification.data.old_status} ke ${notification.data.new_status}`;
        default:
          return "Anda memiliki notifikasi baru";
      }
    };
    const formatDate = (dateString) => {
      const date = new Date(dateString);
      const now = /* @__PURE__ */ new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffMins = Math.floor(diffMs / 6e4);
      const diffHours = Math.floor(diffMs / 36e5);
      const diffDays = Math.floor(diffMs / 864e5);
      if (diffMins < 1) return "Baru saja";
      if (diffMins < 60) return `${diffMins} menit yang lalu`;
      if (diffHours < 24) return `${diffHours} jam yang lalu`;
      if (diffDays < 7) return `${diffDays} hari yang lalu`;
      return date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric"
      });
    };
    onMounted(() => {
      const handleClickOutside = (event) => {
        const target = event.target;
        if (!target.closest(".relative")) {
          userMenuOpen.value = false;
          notificationMenuOpen.value = false;
        }
      };
      document.addEventListener("click", handleClickOutside);
      return () => document.removeEventListener("click", handleClickOutside);
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<header${ssrRenderAttrs(mergeProps({ class: "fixed top-0 left-0 right-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur-md lg:left-64" }, _attrs))} data-v-e359a6dc><div class="mx-auto flex h-16 items-center justify-between px-3 sm:px-6 lg:px-8" data-v-e359a6dc><div class="flex items-center gap-2" data-v-e359a6dc><button type="button" class="rounded-lg p-2 text-neutral-600 hover:bg-neutral-100 lg:hidden" aria-label="Buka navigasi" data-v-e359a6dc><svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-e359a6dc><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" data-v-e359a6dc></path></svg></button><div class="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-white p-1 shadow-sm lg:hidden" data-v-e359a6dc><img src="/tobekgodang.png" alt="Logo TobekGodang" class="h-full w-full object-contain" data-v-e359a6dc></div></div><div class="flex items-center gap-4" data-v-e359a6dc>`);
      if (user.value) {
        _push(`<div class="relative" data-v-e359a6dc><button class="relative w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-600 hover:bg-neutral-200 hover:text-neutral-900 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500" aria-label="Notifikasi" data-v-e359a6dc><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-e359a6dc><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" data-v-e359a6dc></path></svg>`);
        if (unreadCount.value > 0) {
          _push(`<span class="absolute -top-1 -right-1 h-5 w-5 min-w-[18px] rounded-full bg-red-500 text-white text-xs font-medium flex items-center justify-center" data-v-e359a6dc>${ssrInterpolate(unreadCount.value > 9 ? "9+" : unreadCount.value)}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</button>`);
        if (notificationMenuOpen.value) {
          _push(`<div class="absolute right-0 mt-2 w-80 rounded-lg border border-neutral-200 bg-white shadow-lg z-50 animate-[fade-in_0.2s_ease-out]" data-v-e359a6dc><div class="px-4 py-3 border-b border-neutral-100 flex items-center justify-between" data-v-e359a6dc><h3 class="text-sm font-semibold text-neutral-900" data-v-e359a6dc>Notifikasi</h3>`);
          if (unreadCount.value > 0) {
            _push(`<button class="text-xs text-primary-600 hover:text-primary-700 font-medium" data-v-e359a6dc> Tandai semua dibaca </button>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div><div class="max-h-96 overflow-y-auto" data-v-e359a6dc>`);
          if (notifications.value.length === 0) {
            _push(`<div class="px-4 py-8 text-center text-neutral-500 text-sm" data-v-e359a6dc> Tidak ada notifikasi </div>`);
          } else {
            _push(`<div class="divide-y divide-neutral-100" data-v-e359a6dc><!--[-->`);
            ssrRenderList(notifications.value, (notification) => {
              _push(`<a${ssrRenderAttr("href", getNotificationUrl(notification))} class="block px-4 py-3 hover:bg-neutral-50 transition-colors" data-v-e359a6dc><div class="flex items-start gap-3" data-v-e359a6dc><div class="${ssrRenderClass(["w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0", getNotificationIconClass(notification.type)])}" data-v-e359a6dc>`);
              ssrRenderVNode(_push, createVNode(resolveDynamicComponent(getNotificationIcon(notification.type)), { class: "w-4 h-4" }, null), _parent);
              _push(`</div><div class="flex-1 min-w-0" data-v-e359a6dc><p class="${ssrRenderClass([{ "font-medium": !notification.read_at }, "text-sm text-neutral-900"])}" data-v-e359a6dc>${ssrInterpolate(getNotificationTitle(notification))}</p><p class="text-xs text-neutral-500 mt-0.5 truncate" data-v-e359a6dc>${ssrInterpolate(getNotificationMessage(notification))}</p><p class="text-xs text-neutral-400 mt-1" data-v-e359a6dc>${ssrInterpolate(formatDate(notification.created_at))}</p></div>`);
              if (!notification.read_at) {
                _push(`<div class="w-2 h-2 rounded-full bg-primary-500 flex-shrink-0 mt-2" data-v-e359a6dc></div>`);
              } else {
                _push(`<!---->`);
              }
              _push(`</div></a>`);
            });
            _push(`<!--]--></div>`);
          }
          _push(`</div><div class="px-4 py-3 border-t border-neutral-100" data-v-e359a6dc>`);
          _push(ssrRenderComponent(unref(Link), {
            href: _ctx.route("notifications.index"),
            class: "block text-center text-sm text-primary-600 hover:text-primary-700 font-medium"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` Lihat semua notifikasi `);
              } else {
                return [
                  createTextVNode(" Lihat semua notifikasi ")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="relative" data-v-e359a6dc><button class="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-medium text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" aria-label="User menu" data-v-e359a6dc>${ssrInterpolate(userInitial.value)}</button>`);
      if (userMenuOpen.value) {
        _push(`<div class="absolute right-0 mt-2 w-48 rounded-lg border border-neutral-200 bg-white shadow-lg z-50 animate-[fade-in_0.2s_ease-out]" data-v-e359a6dc><div class="px-4 py-2 border-b border-neutral-100" data-v-e359a6dc><p class="text-sm font-medium text-neutral-900" data-v-e359a6dc>${ssrInterpolate(userName.value)}</p><p class="text-xs text-neutral-500" data-v-e359a6dc>${ssrInterpolate(userEmail.value)}</p></div><div class="py-1" data-v-e359a6dc><button class="w-full flex items-center gap-3 px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 hover:text-primary-600 transition-colors focus:outline-none focus:bg-neutral-50 focus:text-primary-600" data-v-e359a6dc><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-e359a6dc><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" data-v-e359a6dc></path></svg> Profile </button>`);
        _push(ssrRenderComponent(unref(Link), {
          href: _ctx.route("logout"),
          method: "post",
          as: "button",
          onClick: ($event) => userMenuOpen.value = false,
          class: "w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors focus:outline-none focus:bg-red-50 focus:text-red-700"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-e359a6dc${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" data-v-e359a6dc${_scopeId}></path></svg> Keluar `);
            } else {
              return [
                (openBlock(), createBlock("svg", {
                  class: "w-4 h-4",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24"
                }, [
                  createVNode("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "2",
                    d: "M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  })
                ])),
                createTextVNode(" Keluar ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></div></header>`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Layouts/Header.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const Header = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-e359a6dc"]]);
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "NavLink",
  __ssrInlineRender: true,
  props: ["href", "active"],
  setup(__props) {
    const props = __props;
    const classes = computed(
      () => props.active ? "flex items-center mt-4 py-2 px-6 bg-indigo-600 bg-opacity-80 text-stone-50 rounded-lg" : "flex items-center mt-4 py-2 px-6 text-gray-900"
    );
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(Link), mergeProps({
        href: __props.href,
        class: classes.value
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            ssrRenderSlot(_ctx.$slots, "icon", {}, null, _push2, _parent2, _scopeId);
            _push2(`<span class="mx-3"${_scopeId}>`);
            ssrRenderSlot(_ctx.$slots, "default", {}, null, _push2, _parent2, _scopeId);
            _push2(`</span>`);
          } else {
            return [
              renderSlot(_ctx.$slots, "icon"),
              createVNode("span", { class: "mx-3" }, [
                renderSlot(_ctx.$slots, "default")
              ])
            ];
          }
        }),
        _: 3
      }, _parent));
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/ui/NavLink.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "Navigation",
  __ssrInlineRender: true,
  props: {
    mobileOpen: { type: Boolean }
  },
  emits: ["close"],
  setup(__props) {
    const page = usePage();
    const isAdmin = computed(() => {
      var _a, _b, _c;
      return ((_c = (_b = (_a = page.props.auth) == null ? void 0 : _a.user) == null ? void 0 : _b.roles) == null ? void 0 : _c.includes("admin")) ?? false;
    });
    const currentPath = typeof window !== "undefined" ? window.location.pathname : "";
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      if (__props.mobileOpen) {
        _push(`<button type="button" aria-label="Tutup menu" class="fixed inset-0 z-40 bg-neutral-950/30 lg:hidden"></button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<aside class="${ssrRenderClass([__props.mobileOpen ? "translate-x-0" : "-translate-x-full", "fixed inset-y-0 left-0 z-50 w-64 border-r border-neutral-200 bg-white shadow-xl transition-transform duration-200 lg:translate-x-0 lg:shadow-sm"])}"><div class="h-16 flex items-center justify-between px-5 border-b border-neutral-100"><div class="flex h-12 w-12 items-center justify-center rounded-xl border border-neutral-200 bg-white p-1 shadow-sm"><img src="/tobekgodang.png" alt="Logo TobekGodang" class="h-full w-full object-contain"></div><button type="button" class="rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 lg:hidden" aria-label="Tutup menu"><svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button></div><nav class="mt-6 px-3 space-y-1">`);
      if (isAdmin.value) {
        _push(`<!--[-->`);
        _push(ssrRenderComponent(_sfc_main$2, {
          href: "/dashboard",
          active: unref(currentPath) === "/dashboard",
          icon: "dashboard"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Dashboard `);
            } else {
              return [
                createTextVNode(" Dashboard ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_sfc_main$2, {
          href: "/users",
          active: unref(currentPath).startsWith("/users"),
          icon: "users"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Users `);
            } else {
              return [
                createTextVNode(" Users ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_sfc_main$2, {
          href: "/roles",
          active: unref(currentPath).startsWith("/roles"),
          icon: "roles"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Roles `);
            } else {
              return [
                createTextVNode(" Roles ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<div class="mt-4 border-t border-neutral-100 pt-4"><div class="mb-2 flex items-center px-3"><span class="rounded bg-surface-100 px-2 py-1 text-xs font-semibold uppercase text-neutral-600">Surat</span></div>`);
        _push(ssrRenderComponent(_sfc_main$2, {
          href: "/jenis-forms",
          active: unref(currentPath).startsWith("/jenis-forms"),
          icon: "jenis-forms",
          size: "sm"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Jenis Form `);
            } else {
              return [
                createTextVNode(" Jenis Form ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_sfc_main$2, {
          href: "/persyaratan",
          active: unref(currentPath).startsWith("/persyaratan"),
          icon: "persyaratan",
          size: "sm"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Persyaratan `);
            } else {
              return [
                createTextVNode(" Persyaratan ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_sfc_main$2, {
          href: "/jenis-surats",
          active: unref(currentPath).startsWith("/jenis-surats"),
          icon: "jenis-surats",
          size: "sm"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Jenis Surat `);
            } else {
              return [
                createTextVNode(" Jenis Surat ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_sfc_main$2, {
          href: "/admin/pengajuan",
          active: unref(currentPath).startsWith("/admin/pengajuan"),
          icon: "jenis-surats",
          size: "sm"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Pengajuan Masuk `);
            } else {
              return [
                createTextVNode(" Pengajuan Masuk ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div><!--]-->`);
      } else {
        _push(`<!--[-->`);
        _push(ssrRenderComponent(_sfc_main$2, {
          href: "/pengajuan/riwayat",
          active: unref(currentPath).startsWith("/pengajuan/riwayat"),
          icon: "dashboard"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Riwayat Pengajuan `);
            } else {
              return [
                createTextVNode(" Riwayat Pengajuan ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_sfc_main$2, {
          href: "/profile",
          active: unref(currentPath).startsWith("/profile"),
          icon: "users"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Profil Saya `);
            } else {
              return [
                createTextVNode(" Profil Saya ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<!--]-->`);
      }
      _push(`</nav></aside></div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Layouts/Navigation.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "AuthenticatedLayout",
  __ssrInlineRender: true,
  setup(__props) {
    const mobileOpen = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-surface-50" }, _attrs))}>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        "mobile-open": mobileOpen.value,
        onClose: ($event) => mobileOpen.value = false
      }, null, _parent));
      _push(`<div class="flex min-h-screen flex-col lg:pl-64">`);
      _push(ssrRenderComponent(Header, {
        onToggleNavigation: ($event) => mobileOpen.value = !mobileOpen.value
      }, null, _parent));
      _push(`<main class="flex-1 bg-surface-50 pt-16"><div class="mx-auto max-w-7xl px-3 py-5 sm:px-6 sm:py-8 lg:px-8"><div class="page-header"><div>`);
      ssrRenderSlot(_ctx.$slots, "header", {}, null, _push, _parent);
      ssrRenderSlot(_ctx.$slots, "description", {}, null, _push, _parent);
      _push(`</div></div>`);
      ssrRenderSlotInner(_ctx.$slots, "default", {}, null, _push, _parent, null, true);
      _push(`</div></main></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Layouts/AuthenticatedLayout.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as _
};
