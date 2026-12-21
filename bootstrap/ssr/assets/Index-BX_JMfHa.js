import { defineComponent, computed, resolveComponent, mergeProps, createVNode, resolveDynamicComponent, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderList, ssrRenderClass, ssrRenderVNode, ssrInterpolate, ssrRenderComponent, ssrIncludeBooleanAttr } from "vue/server-renderer";
import { usePage } from "@inertiajs/vue3";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Index",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const notifications = computed(() => page.props.notifications);
    const unreadCount = computed(() => notifications.value.data.filter((n) => !n.read_at).length);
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
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Link = resolveComponent("Link");
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-neutral-50" }, _attrs))}><div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12"><div class="mb-8"><div class="flex items-center justify-between"><div><h1 class="text-2xl font-bold text-neutral-900">Notifikasi</h1><p class="text-neutral-500 mt-1">Kelola notifikasi pengajuan surat Anda</p></div>`);
      if (unreadCount.value > 0) {
        _push(`<button class="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"> Tandai semua dibaca </button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden">`);
      if (notifications.value.data.length === 0) {
        _push(`<div class="px-6 py-12 text-center"><svg class="mx-auto h-12 w-12 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg><h3 class="mt-2 text-lg font-medium text-neutral-900">Tidak ada notifikasi</h3><p class="mt-1 text-neutral-500">Anda belum memiliki notifikasi apapun.</p></div>`);
      } else {
        _push(`<div class="divide-y divide-neutral-100"><!--[-->`);
        ssrRenderList(notifications.value.data, (notification) => {
          _push(`<div class="${ssrRenderClass(["px-6 py-4 hover:bg-neutral-50 transition-colors", { "bg-primary-50/50": !notification.read_at }])}"><div class="flex items-start gap-4"><div class="${ssrRenderClass(["w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0", getNotificationIconClass(notification.type)])}">`);
          ssrRenderVNode(_push, createVNode(resolveDynamicComponent(getNotificationIcon(notification.type)), { class: "w-5 h-5" }, null), _parent);
          _push(`</div><div class="flex-1 min-w-0"><div class="flex items-start justify-between gap-4"><div><p class="${ssrRenderClass([{ "font-semibold": !notification.read_at }, "text-sm font-medium text-neutral-900"])}">${ssrInterpolate(getNotificationTitle(notification))}</p><p class="text-sm text-neutral-600 mt-1">${ssrInterpolate(getNotificationMessage(notification))}</p><p class="text-xs text-neutral-400 mt-2">${ssrInterpolate(formatDate(notification.created_at))}</p></div><div class="flex items-center gap-2 flex-shrink-0">`);
          if (getNotificationUrl(notification) !== "#") {
            _push(ssrRenderComponent(_component_Link, {
              href: getNotificationUrl(notification),
              class: "text-sm text-primary-600 hover:text-primary-700 font-medium"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(` Lihat detail `);
                } else {
                  return [
                    createTextVNode(" Lihat detail ")
                  ];
                }
              }),
              _: 2
            }, _parent));
          } else {
            _push(`<!---->`);
          }
          if (!notification.read_at) {
            _push(`<button class="text-sm text-neutral-500 hover:text-neutral-700 font-medium"> Tandai dibaca </button>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div></div></div>`);
          if (!notification.read_at) {
            _push(`<div class="w-2.5 h-2.5 rounded-full bg-primary-500 flex-shrink-0 mt-1.5"></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div></div>`);
        });
        _push(`<!--]--></div>`);
      }
      if (notifications.value.last_page > 1) {
        _push(`<div class="px-4 py-4 border-t border-neutral-100"><nav class="flex items-center justify-center gap-2" aria-label="Pagination"><button${ssrIncludeBooleanAttr(notifications.value.current_page <= 1) ? " disabled" : ""} class="px-3 py-2 text-sm font-medium text-neutral-700 bg-white border border-neutral-300 rounded-lg hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"> Sebelumnya </button><span class="px-3 py-2 text-sm text-neutral-500"> Halaman ${ssrInterpolate(notifications.value.current_page)} dari ${ssrInterpolate(notifications.value.last_page)}</span><button${ssrIncludeBooleanAttr(notifications.value.current_page >= notifications.value.last_page) ? " disabled" : ""} class="px-3 py-2 text-sm font-medium text-neutral-700 bg-white border border-neutral-300 rounded-lg hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"> Selanjutnya </button></nav></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></div>`);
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
