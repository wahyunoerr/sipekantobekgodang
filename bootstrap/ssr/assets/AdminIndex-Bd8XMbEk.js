import { defineComponent, ref, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from "vue/server-renderer";
import { usePage, Head, Link } from "@inertiajs/vue3";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "AdminIndex",
  __ssrInlineRender: true,
  setup(__props) {
    const pengajuans = usePage().props.pengajuans;
    const status = ref({});
    const notes = ref({});
    const errors = ref({});
    for (const item of pengajuans.data) {
      status.value[item.id] = item.status === "submitted" ? "processing" : "approved";
      notes.value[item.id] = item.catatan_admin ?? "";
    }
    function statusOptions(item) {
      return item.status === "submitted" ? [{ value: "processing", label: "Mulai diproses" }] : [
        { value: "approved", label: "Setujui" },
        { value: "rejected", label: "Tolak" }
      ];
    }
    function paginationLabel(label) {
      return label.replace("&laquo;", "").replace("&raquo;", "").trim();
    }
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Antrean Pengajuan" }, null, _parent));
      _push(`<div class="min-h-screen bg-surface-50 p-3 sm:p-6 lg:p-10"><div class="mx-auto max-w-7xl"><h1 class="text-2xl font-bold text-neutral-950 sm:text-3xl">Antrean Pengajuan Surat</h1><div class="mt-5 space-y-3 sm:hidden"><!--[-->`);
      ssrRenderList(unref(pengajuans).data, (item) => {
        var _a2, _b2;
        _push(`<article class="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm"><p class="font-bold text-neutral-900">${ssrInterpolate((_a2 = item.user) == null ? void 0 : _a2.name)}</p><p class="mt-1 text-sm text-neutral-500">${ssrInterpolate((_b2 = item.jenis_surat) == null ? void 0 : _b2.name)}</p><p class="mt-2 text-xs font-semibold uppercase text-neutral-500">Status: ${ssrInterpolate(item.status)}</p>`);
        _push(ssrRenderComponent(unref(Link), {
          href: _ctx.route("pengajuan.show", item.id),
          class: "mt-3 inline-flex text-sm font-semibold text-primary-600"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Tinjau dan koreksi`);
            } else {
              return [
                createTextVNode("Tinjau dan koreksi")
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`<select class="input-base mt-4 py-2"><!--[-->`);
        ssrRenderList(statusOptions(item), (option) => {
          _push(`<option${ssrRenderAttr("value", option.value)}${ssrIncludeBooleanAttr(Array.isArray(status.value[item.id]) ? ssrLooseContain(status.value[item.id], option.value) : ssrLooseEqual(status.value[item.id], option.value)) ? " selected" : ""}>${ssrInterpolate(option.label)}</option>`);
        });
        _push(`<!--]--></select>`);
        if (status.value[item.id] === "rejected") {
          _push(`<textarea class="input-base mt-3" rows="3" placeholder="Alasan penolakan (wajib diisi)">${ssrInterpolate(notes.value[item.id])}</textarea>`);
        } else {
          _push(`<!---->`);
        }
        if (errors.value[item.id]) {
          _push(`<p class="mt-2 text-sm text-red-600">${ssrInterpolate(errors.value[item.id])}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<button type="button" class="btn-primary mt-3 w-full py-2.5">Simpan status</button></article>`);
      });
      _push(`<!--]-->`);
      if (!((_a = unref(pengajuans).data) == null ? void 0 : _a.length)) {
        _push(`<div class="rounded-xl border border-dashed border-neutral-300 bg-white py-12 text-center text-neutral-500">Belum ada pengajuan.</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="mt-8 hidden overflow-x-auto rounded-xl border border-neutral-200 bg-white shadow-sm sm:block"><table class="min-w-full divide-y divide-neutral-200"><thead class="bg-neutral-50 text-left text-xs uppercase text-neutral-500"><tr><th class="px-5 py-3">Pemohon</th><th class="px-5 py-3">Jenis Surat</th><th class="px-5 py-3">Status</th><th class="px-5 py-3 text-right">Aksi</th></tr></thead><tbody class="divide-y divide-neutral-100"><!--[-->`);
      ssrRenderList(unref(pengajuans).data, (item) => {
        var _a2, _b2;
        _push(`<tr><td class="px-5 py-4 font-medium">${ssrInterpolate((_a2 = item.user) == null ? void 0 : _a2.name)} `);
        if (item.catatan_admin) {
          _push(`<p class="mt-1 max-w-xs truncate text-xs font-normal text-neutral-500">${ssrInterpolate(item.catatan_admin)}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</td><td class="px-5 py-4">${ssrInterpolate((_b2 = item.jenis_surat) == null ? void 0 : _b2.name)}</td><td class="px-5 py-4"><p class="mb-2 text-xs font-semibold uppercase text-neutral-500">${ssrInterpolate(item.status)}</p><select class="input-base py-2"><!--[-->`);
        ssrRenderList(statusOptions(item), (option) => {
          _push(`<option${ssrRenderAttr("value", option.value)}${ssrIncludeBooleanAttr(Array.isArray(status.value[item.id]) ? ssrLooseContain(status.value[item.id], option.value) : ssrLooseEqual(status.value[item.id], option.value)) ? " selected" : ""}>${ssrInterpolate(option.label)}</option>`);
        });
        _push(`<!--]--></select>`);
        if (status.value[item.id] === "rejected") {
          _push(`<textarea class="input-base mt-2" rows="2" placeholder="Alasan penolakan (wajib diisi)">${ssrInterpolate(notes.value[item.id])}</textarea>`);
        } else {
          _push(`<!---->`);
        }
        if (errors.value[item.id]) {
          _push(`<p class="mt-2 text-sm text-red-600">${ssrInterpolate(errors.value[item.id])}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</td><td class="px-5 py-4 text-right"><div class="flex items-center justify-end gap-3">`);
        _push(ssrRenderComponent(unref(Link), {
          href: _ctx.route("pengajuan.show", item.id),
          class: "text-sm font-semibold text-primary-600"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Tinjau`);
            } else {
              return [
                createTextVNode("Tinjau")
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`<button type="button" class="btn-primary py-2">Simpan</button></div></td></tr>`);
      });
      _push(`<!--]-->`);
      if (!((_b = unref(pengajuans).data) == null ? void 0 : _b.length)) {
        _push(`<tr><td colspan="4" class="px-5 py-12 text-center text-neutral-500">Belum ada pengajuan.</td></tr>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</tbody></table></div>`);
      if (unref(pengajuans).last_page > 1) {
        _push(`<nav class="mt-5 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination"><!--[-->`);
        ssrRenderList(unref(pengajuans).links, (link) => {
          _push(`<!--[-->`);
          if (link.url) {
            _push(ssrRenderComponent(unref(Link), {
              href: link.url,
              "preserve-scroll": "",
              class: ["rounded-lg border px-3 py-2 text-sm", link.active ? "border-primary-600 bg-primary-600 text-white" : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"]
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(paginationLabel(link.label))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(paginationLabel(link.label)), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
          } else {
            _push(`<span class="rounded-lg border border-neutral-200 px-3 py-2 text-sm text-neutral-400">${ssrInterpolate(paginationLabel(link.label))}</span>`);
          }
          _push(`<!--]-->`);
        });
        _push(`<!--]--></nav>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Pengajuan/AdminIndex.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
