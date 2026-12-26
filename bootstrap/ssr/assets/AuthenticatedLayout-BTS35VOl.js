import { defineComponent, ref, computed, onMounted, onUnmounted, mergeProps, unref, withCtx, createTextVNode, openBlock, createBlock, createVNode, useSSRContext, renderSlot, createCommentVNode, watch, toDisplayString, useSlots, reactive } from "vue";
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderList, ssrRenderClass, ssrRenderComponent, ssrRenderSlot } from "vue/server-renderer";
import { usePage, Link } from "@inertiajs/vue3";
import { a as statusLabels } from "./presentation-BQSfbNcE.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
function getNotificationUrl(notification) {
  var _a;
  const applicationId = (_a = notification.data) == null ? void 0 : _a.pengajuan_id;
  if (applicationId) {
    return route("pengajuan.show", applicationId);
  }
  return null;
}
function getNotificationIconClass(type) {
  switch (type) {
    case "pengajuan_status_changed":
      return "bg-primary-100 text-primary-600";
    case "pengajuan_submitted":
    case "pengajuan_submitted_admin":
      return "bg-emerald-100 text-emerald-600";
    case "pengajuan_data_corrected":
      return "bg-amber-100 text-amber-700";
    case "pengajuan_result_uploaded":
      return "bg-sky-100 text-sky-700";
    default:
      return "bg-neutral-100 text-neutral-600";
  }
}
function getNotificationTitle(notification) {
  var _a, _b;
  if (notification.title) {
    return notification.title;
  }
  const letterTypeName = String(((_a = notification.data) == null ? void 0 : _a.jenis_surat) ?? "surat");
  switch (notification.type) {
    case "pengajuan_status_changed": {
      const rawStatus = String(((_b = notification.data) == null ? void 0 : _b.new_status) ?? "");
      const statusLabel = statusLabels[rawStatus] ?? rawStatus;
      return `Pengajuan ${letterTypeName} ${statusLabel}`.trim();
    }
    case "pengajuan_submitted":
      return `Pengajuan ${letterTypeName} berhasil dikirim`;
    case "pengajuan_submitted_admin":
      return `Pengajuan baru: ${letterTypeName}`;
    case "pengajuan_data_corrected":
      return `Data pengajuan ${letterTypeName} dikoreksi`;
    case "pengajuan_result_uploaded":
      return `Surat jadi ${letterTypeName} tersedia`;
    default:
      return "Notifikasi baru";
  }
}
function getNotificationMessage(notification) {
  var _a, _b, _c, _d, _e, _f;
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
    if (oldStatusLabel && newStatusLabel) {
      return `Status berubah dari ${oldStatusLabel} ke ${newStatusLabel}`;
    }
  }
  if (notification.type === "pengajuan_submitted_admin") {
    const applicantName = ((_d = notification.data) == null ? void 0 : _d.pemohon) ?? ((_e = notification.data) == null ? void 0 : _e.user_name);
    if (applicantName) {
      return `Pengajuan dari ${String(applicantName)} menunggu peninjauan admin.`;
    }
    return "Ada pengajuan surat baru yang menunggu peninjauan admin.";
  }
  if (notification.type === "pengajuan_data_corrected") {
    return "Admin telah memperbarui data biodata pada pengajuan surat Anda.";
  }
  if (notification.type === "pengajuan_result_uploaded") {
    return "Dokumen surat jadi (PDF) sudah diunggah dan siap diunduh.";
  }
  if (typeof ((_f = notification.data) == null ? void 0 : _f.message) === "string" && notification.data.message) {
    return notification.data.message;
  }
  return "Anda memiliki notifikasi baru.";
}
function formatRelativeDate(dateString) {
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
}
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "Header",
  __ssrInlineRender: true,
  emits: ["toggle-navigation"],
  setup(__props, { emit: __emit }) {
    const page = usePage();
    const headerActionsRef = ref(null);
    const isUserMenuOpen = ref(false);
    const isNotificationMenuOpen = ref(false);
    const isMarkingAll = ref(false);
    const currentUser = computed(() => {
      var _a;
      return ((_a = page.props.auth) == null ? void 0 : _a.user) ?? null;
    });
    const userName = computed(() => {
      var _a;
      return ((_a = currentUser.value) == null ? void 0 : _a.name) ?? "Pengguna";
    });
    const userEmail = computed(() => {
      var _a, _b;
      return ((_b = (_a = currentUser.value) == null ? void 0 : _a.email) == null ? void 0 : _b.trim()) || "Akun Warga";
    });
    const userInitial = computed(() => {
      const trimmedName = userName.value.trim();
      return trimmedName ? trimmedName.charAt(0).toUpperCase() : "P";
    });
    const unreadCount = computed(() => {
      var _a;
      return ((_a = currentUser.value) == null ? void 0 : _a.unread_notifications_count) ?? 0;
    });
    const notifications = computed(() => {
      var _a;
      return ((_a = currentUser.value) == null ? void 0 : _a.notifications) ?? [];
    });
    const handleClickOutside = (event) => {
      if (headerActionsRef.value && !headerActionsRef.value.contains(event.target)) {
        isUserMenuOpen.value = false;
        isNotificationMenuOpen.value = false;
      }
    };
    const handleKeydown = (event) => {
      if (event.key === "Escape") {
        isUserMenuOpen.value = false;
        isNotificationMenuOpen.value = false;
      }
    };
    onMounted(() => {
      document.addEventListener("click", handleClickOutside);
      document.addEventListener("keydown", handleKeydown);
    });
    onUnmounted(() => {
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("keydown", handleKeydown);
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<header${ssrRenderAttrs(mergeProps({ class: "print:hidden fixed left-0 right-0 top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur-md lg:left-64" }, _attrs))} data-v-9860b453><div class="mx-auto flex h-16 items-center justify-between px-3 sm:px-6 lg:px-8" data-v-9860b453><div class="flex items-center gap-2" data-v-9860b453><button type="button" class="rounded-lg p-2 text-neutral-600 hover:bg-neutral-100 lg:hidden" aria-label="Buka navigasi" data-v-9860b453><svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" data-v-9860b453><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" data-v-9860b453></path></svg></button><div class="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-white p-1 shadow-sm lg:hidden" data-v-9860b453><img src="/tobekgodang.png" alt="Logo Tobek Godang" class="h-full w-full object-contain" data-v-9860b453></div></div><div class="flex items-center gap-3" data-v-9860b453>`);
      if (currentUser.value) {
        _push(`<div class="relative" data-v-9860b453><button type="button" class="relative flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 transition-colors hover:bg-neutral-200 hover:text-neutral-900 focus:outline-none focus:ring-2 focus:ring-primary-500" aria-label="Notifikasi"${ssrRenderAttr("aria-expanded", isNotificationMenuOpen.value)} data-v-9860b453><svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" data-v-9860b453><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" data-v-9860b453></path></svg>`);
        if (unreadCount.value > 0) {
          _push(`<span class="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1 text-xs font-medium text-white" data-v-9860b453>${ssrInterpolate(unreadCount.value > 9 ? "9+" : unreadCount.value)}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</button>`);
        if (isNotificationMenuOpen.value) {
          _push(`<div class="fixed inset-x-3 top-16 z-50 rounded-lg border border-neutral-200 bg-white shadow-lg animate-[fade-in_0.2s_ease-out] sm:absolute sm:inset-x-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-80" data-v-9860b453><div class="flex items-center justify-between border-b border-neutral-100 px-4 py-3" data-v-9860b453><h3 class="text-sm font-semibold text-neutral-900" data-v-9860b453>Notifikasi</h3>`);
          if (unreadCount.value > 0) {
            _push(`<button type="button"${ssrIncludeBooleanAttr(isMarkingAll.value) ? " disabled" : ""} class="text-xs font-medium text-primary-600 hover:text-primary-700 disabled:opacity-50" data-v-9860b453> Tandai semua dibaca </button>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div><div class="max-h-96 overflow-y-auto" data-v-9860b453>`);
          if (notifications.value.length === 0) {
            _push(`<div class="px-4 py-8 text-center text-sm text-neutral-500" data-v-9860b453> Tidak ada notifikasi </div>`);
          } else {
            _push(`<div class="divide-y divide-neutral-100" data-v-9860b453><!--[-->`);
            ssrRenderList(notifications.value, (notification) => {
              _push(`<button type="button" class="block w-full px-4 py-3 text-left transition-colors hover:bg-neutral-50" data-v-9860b453><div class="flex items-start gap-3" data-v-9860b453><div class="${ssrRenderClass([
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                unref(getNotificationIconClass)(notification.type)
              ])}" data-v-9860b453>`);
              if (notification.type === "pengajuan_status_changed") {
                _push(`<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" data-v-9860b453><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" data-v-9860b453></path></svg>`);
              } else if (notification.type === "pengajuan_submitted" || notification.type === "pengajuan_submitted_admin") {
                _push(`<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" data-v-9860b453><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" data-v-9860b453></path></svg>`);
              } else if (notification.type === "pengajuan_data_corrected") {
                _push(`<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" data-v-9860b453><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.414l8.586-8.586z" data-v-9860b453></path></svg>`);
              } else if (notification.type === "pengajuan_result_uploaded") {
                _push(`<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" data-v-9860b453><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" data-v-9860b453></path></svg>`);
              } else {
                _push(`<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" data-v-9860b453><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" data-v-9860b453></path></svg>`);
              }
              _push(`</div><div class="min-w-0 flex-1" data-v-9860b453><p class="${ssrRenderClass([{ "font-semibold": !notification.read_at }, "text-sm text-neutral-900"])}" data-v-9860b453>${ssrInterpolate(unref(getNotificationTitle)(notification))}</p><p class="mt-0.5 truncate text-xs text-neutral-500" data-v-9860b453>${ssrInterpolate(unref(getNotificationMessage)(notification))}</p><p class="mt-1 text-xs text-neutral-400" data-v-9860b453>${ssrInterpolate(unref(formatRelativeDate)(notification.created_at))}</p></div>`);
              if (!notification.read_at) {
                _push(`<div class="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary-500" aria-label="Belum dibaca" data-v-9860b453></div>`);
              } else {
                _push(`<!---->`);
              }
              _push(`</div></button>`);
            });
            _push(`<!--]--></div>`);
          }
          _push(`</div><div class="border-t border-neutral-100 px-4 py-3" data-v-9860b453>`);
          _push(ssrRenderComponent(unref(Link), {
            href: _ctx.route("notifications.index"),
            class: "block text-center text-sm font-medium text-primary-600 hover:text-primary-700",
            onClick: ($event) => isNotificationMenuOpen.value = false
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
      _push(`<div class="relative" data-v-9860b453><button type="button" class="flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-500" aria-label="Menu pengguna"${ssrRenderAttr("aria-expanded", isUserMenuOpen.value)} data-v-9860b453>${ssrInterpolate(userInitial.value)}</button>`);
      if (isUserMenuOpen.value) {
        _push(`<div class="absolute right-0 z-50 mt-2 w-52 max-w-[calc(100vw-1.5rem)] rounded-lg border border-neutral-200 bg-white shadow-lg animate-[fade-in_0.2s_ease-out]" data-v-9860b453><div class="border-b border-neutral-100 px-4 py-2.5" data-v-9860b453><p class="truncate text-sm font-medium text-neutral-900" data-v-9860b453>${ssrInterpolate(userName.value)}</p><p class="truncate text-xs text-neutral-500" data-v-9860b453>${ssrInterpolate(userEmail.value)}</p></div><div class="py-1" data-v-9860b453>`);
        _push(ssrRenderComponent(unref(Link), {
          href: _ctx.route("profile.edit"),
          class: "flex w-full items-center gap-3 px-4 py-2 text-sm text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-primary-600 focus:bg-neutral-50 focus:text-primary-600 focus:outline-none",
          onClick: ($event) => isUserMenuOpen.value = false
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" data-v-9860b453${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" data-v-9860b453${_scopeId}></path></svg> Profil `);
            } else {
              return [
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
                    d: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  })
                ])),
                createTextVNode(" Profil ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(unref(Link), {
          href: _ctx.route("logout"),
          method: "post",
          as: "button",
          class: "flex w-full items-center gap-3 px-4 py-2 text-sm text-red-600 transition-colors hover:bg-red-50 hover:text-red-700 focus:bg-red-50 focus:text-red-700 focus:outline-none",
          onClick: ($event) => isUserMenuOpen.value = false
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" data-v-9860b453${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" data-v-9860b453${_scopeId}></path></svg> Keluar `);
            } else {
              return [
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
const Header = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-9860b453"]]);
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "NavLink",
  __ssrInlineRender: true,
  props: {
    href: {},
    active: { type: Boolean, default: false },
    icon: {},
    size: { default: "md" }
  },
  emits: ["click"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const linkClasses = computed(() => [
      "flex items-center gap-3 rounded-lg font-medium transition-colors",
      props.size === "sm" ? "px-3 py-2 text-sm" : "px-3 py-2.5 text-sm",
      props.active ? "bg-primary-50 text-primary-700" : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
    ]);
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(Link), mergeProps({
        href: __props.href,
        class: linkClasses.value,
        "aria-current": __props.active ? "page" : void 0,
        onClick: ($event) => emit("click", $event)
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            ssrRenderSlot(_ctx.$slots, "icon", {}, () => {
              if (__props.icon === "dashboard") {
                _push2(`<svg class="h-5 w-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"${_scopeId}></path></svg>`);
              } else if (__props.icon === "users") {
                _push2(`<svg class="h-5 w-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 4z"${_scopeId}></path></svg>`);
              } else if (__props.icon === "roles") {
                _push2(`<svg class="h-5 w-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"${_scopeId}></path></svg>`);
              } else if (__props.icon === "jenis-forms") {
                _push2(`<svg class="h-5 w-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"${_scopeId}></path></svg>`);
              } else if (__props.icon === "persyaratan") {
                _push2(`<svg class="h-5 w-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"${_scopeId}></path></svg>`);
              } else if (__props.icon === "jenis-surats") {
                _push2(`<svg class="h-5 w-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"${_scopeId}></path></svg>`);
              } else if (__props.icon === "pengajuan") {
                _push2(`<svg class="h-5 w-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"${_scopeId}></path></svg>`);
              } else if (__props.icon === "notifications") {
                _push2(`<svg class="h-5 w-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"${_scopeId}></path></svg>`);
              } else if (__props.icon === "profile") {
                _push2(`<svg class="h-5 w-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"${_scopeId}></path></svg>`);
              } else {
                _push2(`<!---->`);
              }
            }, _push2, _parent2, _scopeId);
            _push2(`<span class="truncate"${_scopeId}>`);
            ssrRenderSlot(_ctx.$slots, "default", {}, null, _push2, _parent2, _scopeId);
            _push2(`</span>`);
          } else {
            return [
              renderSlot(_ctx.$slots, "icon", {}, () => [
                __props.icon === "dashboard" ? (openBlock(), createBlock("svg", {
                  key: 0,
                  class: "h-5 w-5 shrink-0",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24",
                  "aria-hidden": "true"
                }, [
                  createVNode("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "1.8",
                    d: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  })
                ])) : __props.icon === "users" ? (openBlock(), createBlock("svg", {
                  key: 1,
                  class: "h-5 w-5 shrink-0",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24",
                  "aria-hidden": "true"
                }, [
                  createVNode("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "1.8",
                    d: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 4z"
                  })
                ])) : __props.icon === "roles" ? (openBlock(), createBlock("svg", {
                  key: 2,
                  class: "h-5 w-5 shrink-0",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24",
                  "aria-hidden": "true"
                }, [
                  createVNode("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "1.8",
                    d: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  })
                ])) : __props.icon === "jenis-forms" ? (openBlock(), createBlock("svg", {
                  key: 3,
                  class: "h-5 w-5 shrink-0",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24",
                  "aria-hidden": "true"
                }, [
                  createVNode("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "1.8",
                    d: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                  })
                ])) : __props.icon === "persyaratan" ? (openBlock(), createBlock("svg", {
                  key: 4,
                  class: "h-5 w-5 shrink-0",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24",
                  "aria-hidden": "true"
                }, [
                  createVNode("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "1.8",
                    d: "M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                  })
                ])) : __props.icon === "jenis-surats" ? (openBlock(), createBlock("svg", {
                  key: 5,
                  class: "h-5 w-5 shrink-0",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24",
                  "aria-hidden": "true"
                }, [
                  createVNode("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "1.8",
                    d: "M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                  })
                ])) : __props.icon === "pengajuan" ? (openBlock(), createBlock("svg", {
                  key: 6,
                  class: "h-5 w-5 shrink-0",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24",
                  "aria-hidden": "true"
                }, [
                  createVNode("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "1.8",
                    d: "M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                  })
                ])) : __props.icon === "notifications" ? (openBlock(), createBlock("svg", {
                  key: 7,
                  class: "h-5 w-5 shrink-0",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24",
                  "aria-hidden": "true"
                }, [
                  createVNode("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "1.8",
                    d: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                  })
                ])) : __props.icon === "profile" ? (openBlock(), createBlock("svg", {
                  key: 8,
                  class: "h-5 w-5 shrink-0",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24",
                  "aria-hidden": "true"
                }, [
                  createVNode("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "1.8",
                    d: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  })
                ])) : createCommentVNode("", true)
              ]),
              createVNode("span", { class: "truncate" }, [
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
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const page = usePage();
    const isAdmin = computed(() => {
      var _a, _b, _c;
      return ((_c = (_b = (_a = page.props.auth) == null ? void 0 : _a.user) == null ? void 0 : _b.roles) == null ? void 0 : _c.includes("admin")) ?? false;
    });
    const unreadCount = computed(() => {
      var _a, _b;
      return ((_b = (_a = page.props.auth) == null ? void 0 : _a.user) == null ? void 0 : _b.unread_notifications_count) ?? 0;
    });
    const currentPath = computed(() => page.url.split("?")[0].split("#")[0] || "/");
    const isDesktop = ref(false);
    let desktopMediaQuery = null;
    let previousBodyOverflow = "";
    let hasLockedBody = false;
    const lockBodyScroll = () => {
      if (typeof document === "undefined" || hasLockedBody) {
        return;
      }
      previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      hasLockedBody = true;
    };
    const unlockBodyScroll = () => {
      if (typeof document === "undefined" || !hasLockedBody) {
        return;
      }
      document.body.style.overflow = previousBodyOverflow;
      hasLockedBody = false;
    };
    const handleViewportChange = (event) => {
      isDesktop.value = event.matches;
      if (event.matches) {
        unlockBodyScroll();
      } else if (props.mobileOpen) {
        lockBodyScroll();
      }
    };
    const handleKeydown = (event) => {
      if (event.key === "Escape" && props.mobileOpen) {
        emit("close");
      }
    };
    watch(
      () => props.mobileOpen,
      (isOpen) => {
        if (isOpen && !isDesktop.value) {
          lockBodyScroll();
        } else {
          unlockBodyScroll();
        }
      },
      { immediate: true }
    );
    onMounted(() => {
      if (typeof window !== "undefined") {
        desktopMediaQuery = window.matchMedia("(min-width: 1024px)");
        isDesktop.value = desktopMediaQuery.matches;
        if (isDesktop.value) {
          unlockBodyScroll();
        }
        desktopMediaQuery.addEventListener("change", handleViewportChange);
      }
      document.addEventListener("keydown", handleKeydown);
    });
    onUnmounted(() => {
      desktopMediaQuery == null ? void 0 : desktopMediaQuery.removeEventListener("change", handleViewportChange);
      desktopMediaQuery = null;
      document.removeEventListener("keydown", handleKeydown);
      unlockBodyScroll();
    });
    const handleNavClick = () => {
      emit("close");
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "print:hidden" }, _attrs))}>`);
      if (__props.mobileOpen) {
        _push(`<button type="button" aria-label="Tutup menu" class="fixed inset-0 z-40 bg-neutral-950/30 lg:hidden"></button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<aside${ssrIncludeBooleanAttr(!__props.mobileOpen && !isDesktop.value ? true : void 0) ? " inert" : ""}${ssrRenderAttr("aria-hidden", !__props.mobileOpen && !isDesktop.value ? "true" : void 0)} class="${ssrRenderClass([
        __props.mobileOpen ? "translate-x-0" : "-translate-x-full",
        "fixed inset-y-0 left-0 z-50 w-64 overflow-y-auto border-r border-neutral-200 bg-white shadow-xl transition-transform duration-200 lg:translate-x-0 lg:shadow-sm"
      ])}"><div class="flex h-16 items-center justify-between border-b border-neutral-100 px-5">`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("home"),
        class: "flex items-center gap-3",
        onClick: handleNavClick
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 bg-white p-1 shadow-sm"${_scopeId}><img src="/tobekgodang.png" alt="Logo Kelurahan Tobek Godang" class="h-full w-full object-contain"${_scopeId}></div><span class="text-sm font-bold text-neutral-900"${_scopeId}>Tobek Godang</span>`);
          } else {
            return [
              createVNode("div", { class: "flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 bg-white p-1 shadow-sm" }, [
                createVNode("img", {
                  src: "/tobekgodang.png",
                  alt: "Logo Kelurahan Tobek Godang",
                  class: "h-full w-full object-contain"
                })
              ]),
              createVNode("span", { class: "text-sm font-bold text-neutral-900" }, "Tobek Godang")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<button type="button" class="rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 lg:hidden" aria-label="Tutup menu"><svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button></div><nav class="mt-6 space-y-1 px-3" aria-label="Navigasi samping">`);
      if (isAdmin.value) {
        _push(`<!--[-->`);
        _push(ssrRenderComponent(_sfc_main$2, {
          href: _ctx.route("dashboard"),
          active: currentPath.value === "/dashboard",
          icon: "dashboard",
          onClick: handleNavClick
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
          href: _ctx.route("users.index"),
          active: currentPath.value.startsWith("/users"),
          icon: "users",
          onClick: handleNavClick
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Pengguna `);
            } else {
              return [
                createTextVNode(" Pengguna ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_sfc_main$2, {
          href: _ctx.route("roles.index"),
          active: currentPath.value.startsWith("/roles"),
          icon: "roles",
          onClick: handleNavClick
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Peran `);
            } else {
              return [
                createTextVNode(" Peran ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_sfc_main$2, {
          href: _ctx.route("notifications.index"),
          active: currentPath.value.startsWith("/notifications"),
          icon: "notifications",
          onClick: handleNavClick
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Notifikasi `);
              if (unreadCount.value > 0) {
                _push2(`<span class="ml-1.5 inline-flex rounded-full bg-red-100 px-1.5 py-0.5 text-[11px] font-semibold text-red-700"${_scopeId}>${ssrInterpolate(unreadCount.value > 9 ? "9+" : unreadCount.value)}</span>`);
              } else {
                _push2(`<!---->`);
              }
            } else {
              return [
                createTextVNode(" Notifikasi "),
                unreadCount.value > 0 ? (openBlock(), createBlock("span", {
                  key: 0,
                  class: "ml-1.5 inline-flex rounded-full bg-red-100 px-1.5 py-0.5 text-[11px] font-semibold text-red-700"
                }, toDisplayString(unreadCount.value > 9 ? "9+" : unreadCount.value), 1)) : createCommentVNode("", true)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<div class="mt-4 border-t border-neutral-100 pt-4"><div class="mb-2 flex items-center px-3"><span class="rounded bg-surface-100 px-2 py-1 text-xs font-semibold uppercase text-neutral-600"> Layanan Surat </span></div>`);
        _push(ssrRenderComponent(_sfc_main$2, {
          href: _ctx.route("jenis-forms.index"),
          active: currentPath.value.startsWith("/jenis-forms"),
          icon: "jenis-forms",
          size: "sm",
          onClick: handleNavClick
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
          href: _ctx.route("persyaratan.index"),
          active: currentPath.value.startsWith("/persyaratan"),
          icon: "persyaratan",
          size: "sm",
          onClick: handleNavClick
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
          href: _ctx.route("jenis-surats.index"),
          active: currentPath.value.startsWith("/jenis-surats"),
          icon: "jenis-surats",
          size: "sm",
          onClick: handleNavClick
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
          href: _ctx.route("admin.pengajuan.index"),
          active: currentPath.value.startsWith("/admin/pengajuan"),
          icon: "pengajuan",
          size: "sm",
          onClick: handleNavClick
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
          href: _ctx.route("home"),
          active: currentPath.value === "/",
          icon: "dashboard",
          onClick: handleNavClick
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Beranda Portal `);
            } else {
              return [
                createTextVNode(" Beranda Portal ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_sfc_main$2, {
          href: _ctx.route("pengajuan.riwayat"),
          active: currentPath.value.startsWith("/pengajuan/riwayat"),
          icon: "pengajuan",
          onClick: handleNavClick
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
          href: _ctx.route("notifications.index"),
          active: currentPath.value.startsWith("/notifications"),
          icon: "notifications",
          onClick: handleNavClick
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Notifikasi `);
              if (unreadCount.value > 0) {
                _push2(`<span class="ml-1.5 inline-flex rounded-full bg-red-100 px-1.5 py-0.5 text-[11px] font-semibold text-red-700"${_scopeId}>${ssrInterpolate(unreadCount.value > 9 ? "9+" : unreadCount.value)}</span>`);
              } else {
                _push2(`<!---->`);
              }
            } else {
              return [
                createTextVNode(" Notifikasi "),
                unreadCount.value > 0 ? (openBlock(), createBlock("span", {
                  key: 0,
                  class: "ml-1.5 inline-flex rounded-full bg-red-100 px-1.5 py-0.5 text-[11px] font-semibold text-red-700"
                }, toDisplayString(unreadCount.value > 9 ? "9+" : unreadCount.value), 1)) : createCommentVNode("", true)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_sfc_main$2, {
          href: _ctx.route("profile.edit"),
          active: currentPath.value.startsWith("/profile"),
          icon: "profile",
          onClick: handleNavClick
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
  props: {
    header: {},
    description: {}
  },
  setup(__props) {
    const props = __props;
    const slots = useSlots();
    const page = usePage();
    const isMobileMenuOpen = ref(false);
    const dismissedFlash = reactive({
      success: false,
      info: false,
      error: false
    });
    const flash = computed(() => {
      return page.props.flash ?? {};
    });
    watch(
      () => page.props.flash,
      () => {
        dismissedFlash.success = false;
        dismissedFlash.info = false;
        dismissedFlash.error = false;
      }
    );
    const visibleSuccess = computed(() => dismissedFlash.success ? null : flash.value.success);
    const visibleInfo = computed(() => dismissedFlash.info ? null : flash.value.info);
    const visibleError = computed(() => dismissedFlash.error ? null : flash.value.error);
    const hasHeaderContent = computed(() => {
      return Boolean(slots.header || props.header || slots.description || props.description);
    });
    computed(() => page.url.split("?")[0]);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-surface-50" }, _attrs))}>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        "mobile-open": isMobileMenuOpen.value,
        onClose: ($event) => isMobileMenuOpen.value = false
      }, null, _parent));
      _push(`<div class="flex min-h-screen flex-col lg:pl-64">`);
      _push(ssrRenderComponent(Header, {
        onToggleNavigation: ($event) => isMobileMenuOpen.value = !isMobileMenuOpen.value
      }, null, _parent));
      _push(`<main class="flex-1 bg-surface-50 pt-16"><div class="mx-auto max-w-7xl px-3 py-5 sm:px-6 sm:py-8 lg:px-8">`);
      if (visibleSuccess.value) {
        _push(`<div role="status" class="print:hidden mb-5 flex items-start justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"><span>${ssrInterpolate(visibleSuccess.value)}</span><button type="button" class="shrink-0 rounded p-0.5 text-emerald-700 hover:bg-emerald-100" aria-label="Tutup pesan sukses"><svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button></div>`);
      } else {
        _push(`<!---->`);
      }
      if (visibleInfo.value) {
        _push(`<div role="status" class="print:hidden mb-5 flex items-start justify-between gap-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-900"><span>${ssrInterpolate(visibleInfo.value)}</span><button type="button" class="shrink-0 rounded p-0.5 text-sky-700 hover:bg-sky-100" aria-label="Tutup pesan informasi"><svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button></div>`);
      } else {
        _push(`<!---->`);
      }
      if (visibleError.value) {
        _push(`<div role="alert" class="print:hidden mb-5 flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"><span>${ssrInterpolate(visibleError.value)}</span><button type="button" class="shrink-0 rounded p-0.5 text-red-700 hover:bg-red-100" aria-label="Tutup pesan kesalahan"><svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button></div>`);
      } else {
        _push(`<!---->`);
      }
      if (hasHeaderContent.value) {
        _push(`<div class="page-header"><div>`);
        ssrRenderSlot(_ctx.$slots, "header", {}, () => {
          if (__props.header) {
            _push(`<h1 class="section-title">${ssrInterpolate(__props.header)}</h1>`);
          } else {
            _push(`<!---->`);
          }
        }, _push, _parent);
        ssrRenderSlot(_ctx.$slots, "description", {}, () => {
          if (__props.description) {
            _push(`<p class="section-subtitle">${ssrInterpolate(__props.description)}</p>`);
          } else {
            _push(`<!---->`);
          }
        }, _push, _parent);
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div></div></main></div></div>`);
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
  _sfc_main as _,
  getNotificationTitle as a,
  getNotificationMessage as b,
  getNotificationUrl as c,
  formatRelativeDate as f,
  getNotificationIconClass as g
};
