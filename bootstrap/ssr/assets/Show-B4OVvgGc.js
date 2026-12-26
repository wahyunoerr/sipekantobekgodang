import { defineComponent, computed, unref, withCtx, createTextVNode, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from "vue/server-renderer";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-BTS35VOl.js";
import { usePage, Head, Link } from "@inertiajs/vue3";
import "./presentation-BQSfbNcE.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Show",
  __ssrInlineRender: true,
  setup(__props) {
    const coreRoleNames = ["admin", "warga"];
    const page = usePage();
    const role = computed(() => page.props.role);
    const isCoreRole = computed(() => {
      var _a;
      return coreRoleNames.includes((((_a = role.value) == null ? void 0 : _a.name) ?? "").toLowerCase());
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Detail Peran" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h1 class="section-title"${_scopeId}>Detail Peran</h1>`);
          } else {
            return [
              createVNode("h1", { class: "section-title" }, "Detail Peran")
            ];
          }
        }),
        description: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="section-subtitle"${_scopeId}>Informasi peran pengguna yang terdaftar di sistem.</p>`);
          } else {
            return [
              createVNode("p", { class: "section-subtitle" }, "Informasi peran pengguna yang terdaftar di sistem.")
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="mx-auto max-w-2xl"${_scopeId}><div class="card-base p-6 sm:p-8"${_scopeId}><dl class="space-y-4"${_scopeId}><div${_scopeId}><dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}>Nama Peran</dt><dd class="mt-2 flex items-center gap-2"${_scopeId}><span class="text-2xl font-bold text-neutral-900"${_scopeId}>${ssrInterpolate(role.value.name)}</span>`);
            if (isCoreRole.value) {
              _push2(`<span class="badge-primary"${_scopeId}>Peran Inti</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</dd></div>`);
            if (typeof role.value.users_count === "number") {
              _push2(`<div${_scopeId}><dt class="text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}>Jumlah Pengguna</dt><dd class="mt-1"${_scopeId}><span class="badge-neutral"${_scopeId}>${ssrInterpolate(role.value.users_count)} pengguna</span></dd></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</dl><div class="mt-8 flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:flex-row sm:justify-end"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("roles.index"),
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
            if (!isCoreRole.value) {
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("roles.edit", role.value.id),
                class: "btn-primary text-center"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` Ubah Peran `);
                  } else {
                    return [
                      createTextVNode(" Ubah Peran ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div></div>`);
          } else {
            return [
              createVNode("div", { class: "mx-auto max-w-2xl" }, [
                createVNode("div", { class: "card-base p-6 sm:p-8" }, [
                  createVNode("dl", { class: "space-y-4" }, [
                    createVNode("div", null, [
                      createVNode("dt", { class: "text-xs font-semibold uppercase tracking-wider text-neutral-500" }, "Nama Peran"),
                      createVNode("dd", { class: "mt-2 flex items-center gap-2" }, [
                        createVNode("span", { class: "text-2xl font-bold text-neutral-900" }, toDisplayString(role.value.name), 1),
                        isCoreRole.value ? (openBlock(), createBlock("span", {
                          key: 0,
                          class: "badge-primary"
                        }, "Peran Inti")) : createCommentVNode("", true)
                      ])
                    ]),
                    typeof role.value.users_count === "number" ? (openBlock(), createBlock("div", { key: 0 }, [
                      createVNode("dt", { class: "text-xs font-semibold uppercase tracking-wider text-neutral-500" }, "Jumlah Pengguna"),
                      createVNode("dd", { class: "mt-1" }, [
                        createVNode("span", { class: "badge-neutral" }, toDisplayString(role.value.users_count) + " pengguna", 1)
                      ])
                    ])) : createCommentVNode("", true)
                  ]),
                  createVNode("div", { class: "mt-8 flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:flex-row sm:justify-end" }, [
                    createVNode(unref(Link), {
                      href: _ctx.route("roles.index"),
                      class: "btn-secondary text-center"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Kembali ")
                      ]),
                      _: 1
                    }, 8, ["href"]),
                    !isCoreRole.value ? (openBlock(), createBlock(unref(Link), {
                      key: 0,
                      href: _ctx.route("roles.edit", role.value.id),
                      class: "btn-primary text-center"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Ubah Peran ")
                      ]),
                      _: 1
                    }, 8, ["href"])) : createCommentVNode("", true)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Roles/Show.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
