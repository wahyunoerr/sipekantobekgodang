import { defineComponent, computed, unref, withCtx, createTextVNode, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderClass } from "vue/server-renderer";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-BTS35VOl.js";
import { usePage, Head, Link } from "@inertiajs/vue3";
import "./presentation-BQSfbNcE.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Show",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const user = computed(() => page.props.user);
    const primaryRoleName = computed(() => {
      var _a;
      return ((_a = user.value) == null ? void 0 : _a.roles) && user.value.roles.length > 0 ? user.value.roles[0].name : "Tanpa Peran";
    });
    const roleBadgeClass = computed(() => {
      const roleName = primaryRoleName.value.toLowerCase();
      if (roleName === "admin") return "badge-primary";
      if (roleName === "warga") return "badge-success";
      return "badge-neutral";
    });
    const maskIdentifier = (value) => {
      if (!value) return "Belum diisi";
      if (value.length <= 3) return value;
      return `${value.substring(0, 3)}****`;
    };
    const formatGender = (gender) => {
      if (gender === "L") return "Laki-laki";
      if (gender === "P") return "Perempuan";
      return "Belum diisi";
    };
    const formatDate = (dateString) => {
      if (!dateString) return "Belum diisi";
      const normalizedDate = /^\d{4}-\d{2}-\d{2}$/.test(dateString) ? `${dateString}T12:00:00` : dateString;
      const parsedDate = new Date(normalizedDate);
      if (Number.isNaN(parsedDate.getTime())) return "Belum diisi";
      return parsedDate.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric"
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Detail Pengguna" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h1 class="section-title"${_scopeId}>Detail Pengguna</h1>`);
          } else {
            return [
              createVNode("h1", { class: "section-title" }, "Detail Pengguna")
            ];
          }
        }),
        description: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="section-subtitle"${_scopeId}>Informasi lengkap akun dan data identitas pengguna.</p>`);
          } else {
            return [
              createVNode("p", { class: "section-subtitle" }, "Informasi lengkap akun dan data identitas pengguna.")
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="mx-auto max-w-3xl"${_scopeId}><div class="card-base p-6 sm:p-8"${_scopeId}><div class="mb-6 flex flex-col gap-4 border-b border-neutral-100 pb-6 sm:flex-row sm:items-center sm:justify-between"${_scopeId}><div${_scopeId}><h2 class="text-xl font-bold text-neutral-900"${_scopeId}>${ssrInterpolate(user.value.name)}</h2><p class="mt-1 text-sm text-neutral-600"${_scopeId}>${ssrInterpolate(user.value.email || "-")}</p></div><span class="${ssrRenderClass(roleBadgeClass.value)}"${_scopeId}>${ssrInterpolate(primaryRoleName.value)}</span></div><dl class="grid grid-cols-1 gap-6 sm:grid-cols-2"${_scopeId}><div${_scopeId}><dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}>NIK</dt><dd class="mt-1 text-sm font-medium text-neutral-900"${_scopeId}>${ssrInterpolate(maskIdentifier(user.value.nik))}</dd></div><div${_scopeId}><dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}>Nomor KK</dt><dd class="mt-1 text-sm font-medium text-neutral-900"${_scopeId}>${ssrInterpolate(maskIdentifier(user.value.nokk))}</dd></div><div${_scopeId}><dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}>Jenis Kelamin</dt><dd class="mt-1 text-sm font-medium text-neutral-900"${_scopeId}>${ssrInterpolate(formatGender(user.value.jenis_kelamin))}</dd></div><div${_scopeId}><dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}>Tempat Lahir</dt><dd class="mt-1 text-sm font-medium text-neutral-900"${_scopeId}>${ssrInterpolate(user.value.tempat_lahir || "Belum diisi")}</dd></div><div${_scopeId}><dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}>Tanggal Lahir</dt><dd class="mt-1 text-sm font-medium text-neutral-900"${_scopeId}>${ssrInterpolate(formatDate(user.value.tanggal_lahir))}</dd></div><div${_scopeId}><dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}>Agama</dt><dd class="mt-1 text-sm font-medium text-neutral-900"${_scopeId}>${ssrInterpolate(user.value.agama || "Belum diisi")}</dd></div><div${_scopeId}><dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}>Pekerjaan</dt><dd class="mt-1 text-sm font-medium text-neutral-900"${_scopeId}>${ssrInterpolate(user.value.pekerjaan || "Belum diisi")}</dd></div>`);
            if (typeof user.value.pengajuans_count === "number") {
              _push2(`<div${_scopeId}><dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}>Riwayat Pengajuan</dt><dd class="mt-1 text-sm font-medium text-neutral-900"${_scopeId}>${ssrInterpolate(user.value.pengajuans_count)} pengajuan</dd></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="sm:col-span-2"${_scopeId}><dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}>Alamat</dt><dd class="mt-1 text-sm font-medium text-neutral-900"${_scopeId}>${ssrInterpolate(user.value.alamat || "Belum diisi")}</dd></div></dl><div class="mt-8 flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:flex-row sm:justify-end"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("users.index"),
              class: "btn-secondary text-center"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Kembali `);
                } else {
                  return [
                    createTextVNode(" Kembali ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("users.edit", user.value.uuid),
              class: "btn-primary text-center"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Ubah Pengguna `);
                } else {
                  return [
                    createTextVNode(" Ubah Pengguna ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div></div>`);
          } else {
            return [
              createVNode("div", { class: "mx-auto max-w-3xl" }, [
                createVNode("div", { class: "card-base p-6 sm:p-8" }, [
                  createVNode("div", { class: "mb-6 flex flex-col gap-4 border-b border-neutral-100 pb-6 sm:flex-row sm:items-center sm:justify-between" }, [
                    createVNode("div", null, [
                      createVNode("h2", { class: "text-xl font-bold text-neutral-900" }, toDisplayString(user.value.name), 1),
                      createVNode("p", { class: "mt-1 text-sm text-neutral-600" }, toDisplayString(user.value.email || "-"), 1)
                    ]),
                    createVNode("span", { class: roleBadgeClass.value }, toDisplayString(primaryRoleName.value), 3)
                  ]),
                  createVNode("dl", { class: "grid grid-cols-1 gap-6 sm:grid-cols-2" }, [
                    createVNode("div", null, [
                      createVNode("dt", { class: "text-xs font-semibold uppercase tracking-wider text-neutral-500" }, "NIK"),
                      createVNode("dd", { class: "mt-1 text-sm font-medium text-neutral-900" }, toDisplayString(maskIdentifier(user.value.nik)), 1)
                    ]),
                    createVNode("div", null, [
                      createVNode("dt", { class: "text-xs font-semibold uppercase tracking-wider text-neutral-500" }, "Nomor KK"),
                      createVNode("dd", { class: "mt-1 text-sm font-medium text-neutral-900" }, toDisplayString(maskIdentifier(user.value.nokk)), 1)
                    ]),
                    createVNode("div", null, [
                      createVNode("dt", { class: "text-xs font-semibold uppercase tracking-wider text-neutral-500" }, "Jenis Kelamin"),
                      createVNode("dd", { class: "mt-1 text-sm font-medium text-neutral-900" }, toDisplayString(formatGender(user.value.jenis_kelamin)), 1)
                    ]),
                    createVNode("div", null, [
                      createVNode("dt", { class: "text-xs font-semibold uppercase tracking-wider text-neutral-500" }, "Tempat Lahir"),
                      createVNode("dd", { class: "mt-1 text-sm font-medium text-neutral-900" }, toDisplayString(user.value.tempat_lahir || "Belum diisi"), 1)
                    ]),
                    createVNode("div", null, [
                      createVNode("dt", { class: "text-xs font-semibold uppercase tracking-wider text-neutral-500" }, "Tanggal Lahir"),
                      createVNode("dd", { class: "mt-1 text-sm font-medium text-neutral-900" }, toDisplayString(formatDate(user.value.tanggal_lahir)), 1)
                    ]),
                    createVNode("div", null, [
                      createVNode("dt", { class: "text-xs font-semibold uppercase tracking-wider text-neutral-500" }, "Agama"),
                      createVNode("dd", { class: "mt-1 text-sm font-medium text-neutral-900" }, toDisplayString(user.value.agama || "Belum diisi"), 1)
                    ]),
                    createVNode("div", null, [
                      createVNode("dt", { class: "text-xs font-semibold uppercase tracking-wider text-neutral-500" }, "Pekerjaan"),
                      createVNode("dd", { class: "mt-1 text-sm font-medium text-neutral-900" }, toDisplayString(user.value.pekerjaan || "Belum diisi"), 1)
                    ]),
                    typeof user.value.pengajuans_count === "number" ? (openBlock(), createBlock("div", { key: 0 }, [
                      createVNode("dt", { class: "text-xs font-semibold uppercase tracking-wider text-neutral-500" }, "Riwayat Pengajuan"),
                      createVNode("dd", { class: "mt-1 text-sm font-medium text-neutral-900" }, toDisplayString(user.value.pengajuans_count) + " pengajuan", 1)
                    ])) : createCommentVNode("", true),
                    createVNode("div", { class: "sm:col-span-2" }, [
                      createVNode("dt", { class: "text-xs font-semibold uppercase tracking-wider text-neutral-500" }, "Alamat"),
                      createVNode("dd", { class: "mt-1 text-sm font-medium text-neutral-900" }, toDisplayString(user.value.alamat || "Belum diisi"), 1)
                    ])
                  ]),
                  createVNode("div", { class: "mt-8 flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:flex-row sm:justify-end" }, [
                    createVNode(unref(Link), {
                      href: _ctx.route("users.index"),
                      class: "btn-secondary text-center"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Kembali ")
                      ]),
                      _: 1
                    }, 8, ["href"]),
                    createVNode(unref(Link), {
                      href: _ctx.route("users.edit", user.value.uuid),
                      class: "btn-primary text-center"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Ubah Pengguna ")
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
      }, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Users/Show.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
