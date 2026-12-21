import { defineComponent, ref, computed, resolveComponent, unref, withCtx, openBlock, createBlock, createVNode, createTextVNode, toDisplayString, createCommentVNode, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass } from "vue/server-renderer";
import { _ as _sfc_main$2 } from "./BaseButton-C6rEbm-i.js";
import { _ as _sfc_main$1 } from "./BaseInput-BBicd_KL.js";
import { usePage, Head, router } from "@inertiajs/vue3";
const pageTitle = "Manajemen Pengguna";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Index",
  __ssrInlineRender: true,
  setup(__props) {
    var _a;
    const page = usePage();
    const users = ref(((_a = page.props.users) == null ? void 0 : _a.data) || []);
    const q = ref("");
    const pagination = ref(page.props.users || {});
    const usersFiltered = computed(() => {
      if (!q.value) return users.value;
      const query = q.value.toLowerCase();
      return users.value.filter(
        (user) => {
          var _a2, _b, _c;
          return ((_a2 = user.name) == null ? void 0 : _a2.toLowerCase().includes(query)) || ((_b = user.email) == null ? void 0 : _b.toLowerCase().includes(query)) || ((_c = user.nik) == null ? void 0 : _c.includes(query));
        }
      );
    });
    const userInitial = (user) => {
      const name = user.name || "U";
      return name.charAt(0).toUpperCase();
    };
    const userAvatarColor = (user) => {
      const colors = [
        "bg-blue-100 text-blue-600",
        "bg-green-100 text-green-600",
        "bg-purple-100 text-purple-600",
        "bg-indigo-100 text-indigo-600",
        "bg-pink-100 text-pink-600",
        "bg-teal-100 text-teal-600"
      ];
      const index = (user.id || user.uuid || 0) % colors.length;
      return colors[index];
    };
    const maskNik = (nik) => {
      if (!nik) return "—";
      if (nik.length <= 3) return nik;
      return nik.substring(0, 3) + "****";
    };
    const roleBadgeClass = (user) => {
      var _a2;
      const roleName = (_a2 = user.roles && user.roles.length > 0 ? user.roles[0].name : "") == null ? void 0 : _a2.toLowerCase();
      if (roleName === "admin") return "badge-primary";
      if (roleName === "user" || roleName === "member") return "badge-neutral";
      return "badge-success";
    };
    const createUser = () => {
      router.get(route("users.create"));
    };
    const showUser = (uuid) => {
      router.get(route("users.show", { uuid }));
    };
    const editUser = (uuid) => {
      router.get(route("users.edit", { uuid }));
    };
    const confirmDelete = (user) => {
      if (window.confirm(`Yakin ingin menghapus pengguna ${user.name}?`)) {
        router.delete(route("users.destroy", { uuid: user.uuid }), {
          onSuccess: () => {
            const idx = users.value.findIndex((u) => u.uuid === user.uuid);
            if (idx > -1) users.value.splice(idx, 1);
          },
          onError: () => {
            alert("Gagal menghapus pengguna. Coba lagi.");
          }
        });
      }
    };
    const changePage = (pageNum) => {
      router.get(route("users.index"), { page: pageNum, q: q.value }, {
        preserveState: true,
        onSuccess: (page2) => {
          var _a2;
          users.value = ((_a2 = page2.props.users) == null ? void 0 : _a2.data) || [];
          pagination.value = page2.props.users || {};
        }
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_AuthenticatedLayout = resolveComponent("AuthenticatedLayout");
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Users" }, null, _parent));
      _push(ssrRenderComponent(_component_AuthenticatedLayout, {
        header: "Manajemen Pengguna",
        description: "Kelola data pengguna dan hak akses sistem"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8"${_scopeId}><div${_scopeId}><div class="flex items-center gap-2"${_scopeId}><div class="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600"${_scopeId}><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"${_scopeId}></path></svg></div><div${_scopeId}><h2 class="text-heading-lg text-neutral-900 font-bold"${_scopeId}>${ssrInterpolate(pageTitle)}</h2><p class="text-body-sm text-neutral-500"${_scopeId}>Kelola data pengguna dan hak akses sistem</p></div></div></div><div class="flex items-center gap-3"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$1, {
              modelValue: q.value,
              "onUpdate:modelValue": ($event) => q.value = $event,
              placeholder: "Cari pengguna...",
              label: "",
              class: ["w-full sm:w-80", { "border-neutral-300 focus:ring-primary-500": true }]
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$2, {
              variant: "primary",
              size: "md",
              onClick: createUser,
              class: "whitespace-nowrap"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId2}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"${_scopeId2}></path></svg> Tambah Pengguna `);
                } else {
                  return [
                    (openBlock(), createBlock("svg", {
                      class: "w-4 h-4 mr-2",
                      fill: "none",
                      stroke: "currentColor",
                      viewBox: "0 0 24 24"
                    }, [
                      createVNode("path", {
                        "stroke-linecap": "round",
                        "stroke-linejoin": "round",
                        "stroke-width": "2",
                        d: "M12 4v16m8-8H4"
                      })
                    ])),
                    createTextVNode(" Tambah Pengguna ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div><div class="card-base"${_scopeId}><div class="overflow-x-auto"${_scopeId}><table class="w-full text-left"${_scopeId}><thead${_scopeId}><tr class="border-b border-neutral-100 bg-neutral-50"${_scopeId}><th class="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider"${_scopeId}>No</th><th class="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider"${_scopeId}>Nama</th><th class="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider"${_scopeId}>Email</th><th class="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider"${_scopeId}>Role</th><th class="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider"${_scopeId}>NIK</th><th class="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider text-right"${_scopeId}>Aksi</th></tr></thead><tbody class="divide-y divide-neutral-100"${_scopeId}>`);
            if (usersFiltered.value.length === 0) {
              _push2(`<tr class="text-center py-12"${_scopeId}><td colspan="6" class="text-neutral-500 text-sm"${_scopeId}> Tidak ada pengguna yang ditemukan. Coba kata kunci pencarian lain. </td></tr>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<!--[-->`);
            ssrRenderList(usersFiltered.value, (user, index) => {
              _push2(`<tr class="hover:bg-neutral-50 transition-colors group"${_scopeId}><td class="px-6 py-4 text-sm text-neutral-500 whitespace-nowrap"${_scopeId}>${ssrInterpolate(index + 1)}</td><td class="px-6 py-4"${_scopeId}><div class="flex items-center gap-3"${_scopeId}><div class="${ssrRenderClass([userAvatarColor(user), "w-8 h-8 rounded-full flex items-center justify-center shrink-0"])}"${_scopeId}><span class="text-xs font-medium"${_scopeId}>${ssrInterpolate(userInitial(user))}</span></div><div${_scopeId}><p class="text-sm font-medium text-neutral-900 group-hover:text-primary-600 transition-colors"${_scopeId}>${ssrInterpolate(user.name)}</p>`);
              if (user.email) {
                _push2(`<p class="text-xs text-neutral-400"${_scopeId}>${ssrInterpolate(user.email)}</p>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div></div></td><td class="px-6 py-4 text-sm text-neutral-900 whitespace-nowrap"${_scopeId}>${ssrInterpolate(user.email)}</td><td class="px-6 py-4 whitespace-nowrap"${_scopeId}><span class="${ssrRenderClass([roleBadgeClass(user), "badge"])}"${_scopeId}>${ssrInterpolate(user.roles && user.roles.length > 0 ? user.roles[0].name : "No Role")}</span></td><td class="px-6 py-4 text-sm text-neutral-900 whitespace-nowrap"${_scopeId}>${ssrInterpolate(maskNik(user.nik))}</td><td class="px-6 py-4 text-right whitespace-nowrap"${_scopeId}><div class="flex items-center gap-2 justify-end"${_scopeId}>`);
              _push2(ssrRenderComponent(_sfc_main$2, {
                variant: "ghost",
                size: "sm",
                onClick: ($event) => showUser(user.uuid),
                class: "text-neutral-600 hover:text-primary-600 hover:bg-neutral-100",
                title: "Lihat Detail"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId2}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"${_scopeId2}></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.483 7.769 7.164 5 12 5c4.837 0 8.518 2.769 9.542 7m-1.956 0c0 .967-.087 1.891-.258 2.795-.258 1.365-.71 2.51-1.37 3.43-.58.82-1.283 1.52-2.07 2.07-.92.66-2.065 1.112-3.43 1.37-.904.171-1.828.258-2.795.258h-.014c-.967 0-1.891-.087-2.795-.258-.805-.25-1.49-.756-2.07-2.07-.66-.92-1.112-2.065-1.37-3.43-.17-.903-.258-1.828-.258-2.795z"${_scopeId2}></path></svg>`);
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
                          d: "M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        }),
                        createVNode("path", {
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          "stroke-width": "2",
                          d: "M2.458 12C3.483 7.769 7.164 5 12 5c4.837 0 8.518 2.769 9.542 7m-1.956 0c0 .967-.087 1.891-.258 2.795-.258 1.365-.71 2.51-1.37 3.43-.58.82-1.283 1.52-2.07 2.07-.92.66-2.065 1.112-3.43 1.37-.904.171-1.828.258-2.795.258h-.014c-.967 0-1.891-.087-2.795-.258-.805-.25-1.49-.756-2.07-2.07-.66-.92-1.112-2.065-1.37-3.43-.17-.903-.258-1.828-.258-2.795z"
                        })
                      ]))
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(ssrRenderComponent(_sfc_main$2, {
                variant: "ghost",
                size: "sm",
                onClick: ($event) => editUser(user.uuid),
                class: "text-neutral-600 hover:text-primary-600 hover:bg-neutral-100",
                title: "Ubah Data"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId2}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.414l8.586-8.586z"${_scopeId2}></path></svg>`);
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
                          d: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.414l8.586-8.586z"
                        })
                      ]))
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(ssrRenderComponent(_sfc_main$2, {
                variant: "danger",
                size: "sm",
                onClick: ($event) => confirmDelete(user),
                class: "text-red-500 hover:text-red-700 hover:bg-red-50",
                title: "Hapus"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId2}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"${_scopeId2}></path></svg>`);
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
                          d: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        })
                      ]))
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(`</div></td></tr>`);
            });
            _push2(`<!--]--></tbody></table></div>`);
            if (usersFiltered.value.length > 0) {
              _push2(`<div class="px-6 py-4 border-t border-neutral-100 bg-neutral-50 flex items-center justify-between"${_scopeId}><div class="text-sm text-neutral-500"${_scopeId}> Menampilkan ${ssrInterpolate(usersFiltered.value.length)} data </div><div class="flex items-center gap-2"${_scopeId}>`);
              if (pagination.value.current_page > 1) {
                _push2(`<button class="px-3 py-2 rounded-lg border border-neutral-300 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"${_scopeId}> Sebelumnya </button>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<span class="text-sm text-neutral-600"${_scopeId}> Halaman ${ssrInterpolate(pagination.value.current_page)} dari ${ssrInterpolate(pagination.value.last_page)}</span>`);
              if (pagination.value.current_page < pagination.value.last_page) {
                _push2(`<button class="px-3 py-2 rounded-lg border border-neutral-300 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"${_scopeId}> Selanjutnya </button>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8" }, [
                createVNode("div", null, [
                  createVNode("div", { class: "flex items-center gap-2" }, [
                    createVNode("div", { class: "w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600" }, [
                      (openBlock(), createBlock("svg", {
                        class: "w-5 h-5",
                        fill: "none",
                        stroke: "currentColor",
                        viewBox: "0 0 24 24"
                      }, [
                        createVNode("path", {
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          "stroke-width": "2",
                          d: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                        })
                      ]))
                    ]),
                    createVNode("div", null, [
                      createVNode("h2", { class: "text-heading-lg text-neutral-900 font-bold" }, toDisplayString(pageTitle)),
                      createVNode("p", { class: "text-body-sm text-neutral-500" }, "Kelola data pengguna dan hak akses sistem")
                    ])
                  ])
                ]),
                createVNode("div", { class: "flex items-center gap-3" }, [
                  createVNode(_sfc_main$1, {
                    modelValue: q.value,
                    "onUpdate:modelValue": ($event) => q.value = $event,
                    placeholder: "Cari pengguna...",
                    label: "",
                    class: ["w-full sm:w-80", { "border-neutral-300 focus:ring-primary-500": true }]
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode(_sfc_main$2, {
                    variant: "primary",
                    size: "md",
                    onClick: createUser,
                    class: "whitespace-nowrap"
                  }, {
                    default: withCtx(() => [
                      (openBlock(), createBlock("svg", {
                        class: "w-4 h-4 mr-2",
                        fill: "none",
                        stroke: "currentColor",
                        viewBox: "0 0 24 24"
                      }, [
                        createVNode("path", {
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          "stroke-width": "2",
                          d: "M12 4v16m8-8H4"
                        })
                      ])),
                      createTextVNode(" Tambah Pengguna ")
                    ]),
                    _: 1
                  })
                ])
              ]),
              createVNode("div", { class: "card-base" }, [
                createVNode("div", { class: "overflow-x-auto" }, [
                  createVNode("table", { class: "w-full text-left" }, [
                    createVNode("thead", null, [
                      createVNode("tr", { class: "border-b border-neutral-100 bg-neutral-50" }, [
                        createVNode("th", { class: "px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider" }, "No"),
                        createVNode("th", { class: "px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider" }, "Nama"),
                        createVNode("th", { class: "px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider" }, "Email"),
                        createVNode("th", { class: "px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider" }, "Role"),
                        createVNode("th", { class: "px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider" }, "NIK"),
                        createVNode("th", { class: "px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider text-right" }, "Aksi")
                      ])
                    ]),
                    createVNode("tbody", { class: "divide-y divide-neutral-100" }, [
                      usersFiltered.value.length === 0 ? (openBlock(), createBlock("tr", {
                        key: 0,
                        class: "text-center py-12"
                      }, [
                        createVNode("td", {
                          colspan: "6",
                          class: "text-neutral-500 text-sm"
                        }, " Tidak ada pengguna yang ditemukan. Coba kata kunci pencarian lain. ")
                      ])) : createCommentVNode("", true),
                      (openBlock(true), createBlock(Fragment, null, renderList(usersFiltered.value, (user, index) => {
                        return openBlock(), createBlock("tr", {
                          key: user.uuid,
                          class: "hover:bg-neutral-50 transition-colors group"
                        }, [
                          createVNode("td", { class: "px-6 py-4 text-sm text-neutral-500 whitespace-nowrap" }, toDisplayString(index + 1), 1),
                          createVNode("td", { class: "px-6 py-4" }, [
                            createVNode("div", { class: "flex items-center gap-3" }, [
                              createVNode("div", {
                                class: ["w-8 h-8 rounded-full flex items-center justify-center shrink-0", userAvatarColor(user)]
                              }, [
                                createVNode("span", { class: "text-xs font-medium" }, toDisplayString(userInitial(user)), 1)
                              ], 2),
                              createVNode("div", null, [
                                createVNode("p", { class: "text-sm font-medium text-neutral-900 group-hover:text-primary-600 transition-colors" }, toDisplayString(user.name), 1),
                                user.email ? (openBlock(), createBlock("p", {
                                  key: 0,
                                  class: "text-xs text-neutral-400"
                                }, toDisplayString(user.email), 1)) : createCommentVNode("", true)
                              ])
                            ])
                          ]),
                          createVNode("td", { class: "px-6 py-4 text-sm text-neutral-900 whitespace-nowrap" }, toDisplayString(user.email), 1),
                          createVNode("td", { class: "px-6 py-4 whitespace-nowrap" }, [
                            createVNode("span", {
                              class: ["badge", roleBadgeClass(user)]
                            }, toDisplayString(user.roles && user.roles.length > 0 ? user.roles[0].name : "No Role"), 3)
                          ]),
                          createVNode("td", { class: "px-6 py-4 text-sm text-neutral-900 whitespace-nowrap" }, toDisplayString(maskNik(user.nik)), 1),
                          createVNode("td", { class: "px-6 py-4 text-right whitespace-nowrap" }, [
                            createVNode("div", { class: "flex items-center gap-2 justify-end" }, [
                              createVNode(_sfc_main$2, {
                                variant: "ghost",
                                size: "sm",
                                onClick: ($event) => showUser(user.uuid),
                                class: "text-neutral-600 hover:text-primary-600 hover:bg-neutral-100",
                                title: "Lihat Detail"
                              }, {
                                default: withCtx(() => [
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
                                      d: "M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                    }),
                                    createVNode("path", {
                                      "stroke-linecap": "round",
                                      "stroke-linejoin": "round",
                                      "stroke-width": "2",
                                      d: "M2.458 12C3.483 7.769 7.164 5 12 5c4.837 0 8.518 2.769 9.542 7m-1.956 0c0 .967-.087 1.891-.258 2.795-.258 1.365-.71 2.51-1.37 3.43-.58.82-1.283 1.52-2.07 2.07-.92.66-2.065 1.112-3.43 1.37-.904.171-1.828.258-2.795.258h-.014c-.967 0-1.891-.087-2.795-.258-.805-.25-1.49-.756-2.07-2.07-.66-.92-1.112-2.065-1.37-3.43-.17-.903-.258-1.828-.258-2.795z"
                                    })
                                  ]))
                                ]),
                                _: 1
                              }, 8, ["onClick"]),
                              createVNode(_sfc_main$2, {
                                variant: "ghost",
                                size: "sm",
                                onClick: ($event) => editUser(user.uuid),
                                class: "text-neutral-600 hover:text-primary-600 hover:bg-neutral-100",
                                title: "Ubah Data"
                              }, {
                                default: withCtx(() => [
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
                                      d: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.414l8.586-8.586z"
                                    })
                                  ]))
                                ]),
                                _: 1
                              }, 8, ["onClick"]),
                              createVNode(_sfc_main$2, {
                                variant: "danger",
                                size: "sm",
                                onClick: ($event) => confirmDelete(user),
                                class: "text-red-500 hover:text-red-700 hover:bg-red-50",
                                title: "Hapus"
                              }, {
                                default: withCtx(() => [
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
                                      d: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                    })
                                  ]))
                                ]),
                                _: 1
                              }, 8, ["onClick"])
                            ])
                          ])
                        ]);
                      }), 128))
                    ])
                  ])
                ]),
                usersFiltered.value.length > 0 ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "px-6 py-4 border-t border-neutral-100 bg-neutral-50 flex items-center justify-between"
                }, [
                  createVNode("div", { class: "text-sm text-neutral-500" }, " Menampilkan " + toDisplayString(usersFiltered.value.length) + " data ", 1),
                  createVNode("div", { class: "flex items-center gap-2" }, [
                    pagination.value.current_page > 1 ? (openBlock(), createBlock("button", {
                      key: 0,
                      onClick: ($event) => changePage(pagination.value.current_page - 1),
                      class: "px-3 py-2 rounded-lg border border-neutral-300 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
                    }, " Sebelumnya ", 8, ["onClick"])) : createCommentVNode("", true),
                    createVNode("span", { class: "text-sm text-neutral-600" }, " Halaman " + toDisplayString(pagination.value.current_page) + " dari " + toDisplayString(pagination.value.last_page), 1),
                    pagination.value.current_page < pagination.value.last_page ? (openBlock(), createBlock("button", {
                      key: 1,
                      onClick: ($event) => changePage(pagination.value.current_page + 1),
                      class: "px-3 py-2 rounded-lg border border-neutral-300 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
                    }, " Selanjutnya ", 8, ["onClick"])) : createCommentVNode("", true)
                  ])
                ])) : createCommentVNode("", true)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Users/Index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
