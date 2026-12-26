import { defineComponent, computed, ref, watch, unref, withCtx, createTextVNode, openBlock, createBlock, createVNode, withModifiers, withDirectives, vModelText, createCommentVNode, Fragment, renderList, toDisplayString, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrRenderList, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderClass } from "vue/server-renderer";
import { _ as _sfc_main$3 } from "./Pagination-CP8cZJfo.js";
import { _ as _sfc_main$2 } from "./BaseButton-Be2AQ8dW.js";
import { t as toast } from "./useToast-CnMoWclk.js";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-BTS35VOl.js";
import { usePage, Head, Link, router } from "@inertiajs/vue3";
import "sweetalert2";
import "./presentation-BQSfbNcE.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Index",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const letterTypesPaginator = computed(() => page.props.jenisSurats);
    const letterTypes = computed(() => {
      var _a;
      return ((_a = letterTypesPaginator.value) == null ? void 0 : _a.data) ?? [];
    });
    const activeFilterQuery = computed(() => {
      var _a;
      return ((_a = page.props.filters) == null ? void 0 : _a.q) ?? "";
    });
    const searchQuery = ref(activeFilterQuery.value);
    const hasActiveFilter = computed(() => Boolean(activeFilterQuery.value || searchQuery.value.trim()));
    watch(activeFilterQuery, (nextQuery) => {
      searchQuery.value = nextQuery;
    });
    const getRowNumber = (index) => {
      var _a, _b;
      const currentPage = ((_a = letterTypesPaginator.value) == null ? void 0 : _a.current_page) ?? 1;
      const perPage = ((_b = letterTypesPaginator.value) == null ? void 0 : _b.per_page) ?? 10;
      return (currentPage - 1) * perPage + index + 1;
    };
    const isDeleteDisabled = (letterType) => {
      return (letterType.pengajuans_count ?? 0) > 0;
    };
    const getDeleteTooltip = (letterType) => {
      if (isDeleteDisabled(letterType)) return "Jenis surat sudah memiliki riwayat pengajuan";
      return "Hapus Jenis Surat";
    };
    const getFirstErrorMessage = (errors, fallback) => {
      const value = errors.jenis_surat ?? Object.values(errors)[0];
      if (Array.isArray(value)) return value[0] || fallback;
      return value || fallback;
    };
    const searchLetterTypes = () => {
      const query = searchQuery.value.trim();
      router.get(route("jenis-surats.index"), query ? { q: query } : {}, {
        preserveState: true,
        replace: true
      });
    };
    const resetSearch = () => {
      searchQuery.value = "";
      router.get(route("jenis-surats.index"), {}, {
        preserveState: true,
        replace: true
      });
    };
    const deleteLetterType = async (letterType) => {
      if (isDeleteDisabled(letterType)) {
        toast.warning(getDeleteTooltip(letterType));
        return;
      }
      const result = await toast.confirm({
        title: "Hapus Jenis Surat?",
        text: `Jenis surat "${letterType.name}" akan dihapus permanen.`,
        confirmButtonText: "Ya, Hapus",
        cancelButtonText: "Batal",
        icon: "warning"
      });
      if (!result.isConfirmed) return;
      router.delete(route("jenis-surats.destroy", letterType.id), {
        preserveScroll: true,
        onError: (errors) => {
          toast.error(getFirstErrorMessage(errors, "Gagal menghapus jenis surat. Silakan coba lagi."));
        }
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Jenis Surat" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h1 class="section-title"${_scopeId}>Jenis Surat</h1>`);
          } else {
            return [
              createVNode("h1", { class: "section-title" }, "Jenis Surat")
            ];
          }
        }),
        description: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="section-subtitle"${_scopeId}>Kelola jenis layanan surat, formulir terkait, dan daftar persyaratannya.</p>`);
          } else {
            return [
              createVNode("p", { class: "section-subtitle" }, "Kelola jenis layanan surat, formulir terkait, dan daftar persyaratannya.")
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="space-y-6"${_scopeId}><div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"${_scopeId}><form class="relative flex w-full items-center gap-2 sm:max-w-md"${_scopeId}><div class="relative flex-1"${_scopeId}><input${ssrRenderAttr("value", searchQuery.value)} type="search" placeholder="Cari jenis surat, form, atau persyaratan..." aria-label="Cari jenis surat" class="input-base pl-10 pr-4 py-2.5"${_scopeId}><div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-400"${_scopeId}><svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35m1.35-5.65a7 7 0 11-14 0 7 7 0 0114 0z"${_scopeId}></path></svg></div></div>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              type: "submit",
              variant: "secondary",
              size: "sm",
              "additional-class": "h-[42px] px-4 shrink-0"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Cari `);
                } else {
                  return [
                    createTextVNode(" Cari ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            if (hasActiveFilter.value) {
              _push2(ssrRenderComponent(_sfc_main$2, {
                type: "button",
                variant: "ghost",
                size: "sm",
                "additional-class": "h-[42px] px-3 shrink-0",
                onClick: resetSearch
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` Reset `);
                  } else {
                    return [
                      createTextVNode(" Reset ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`</form>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("jenis-surats.create"),
              class: "btn-primary whitespace-nowrap py-2.5 px-5"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId2}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"${_scopeId2}></path></svg> Tambah Jenis Surat `);
                } else {
                  return [
                    (openBlock(), createBlock("svg", {
                      class: "mr-2 h-4 w-4",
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
            }, _parent2, _scopeId));
            _push2(`</div><div class="space-y-3 md:hidden"${_scopeId}>`);
            if (letterTypes.value.length === 0) {
              _push2(`<div class="card-base px-5 py-10 text-center text-sm text-neutral-500"${_scopeId}> Tidak ada jenis surat yang ditemukan. Coba ubah kata kunci pencarian Anda. </div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<!--[-->`);
            ssrRenderList(letterTypes.value, (letterType, index) => {
              var _a;
              _push2(`<article class="card-base space-y-3 p-4"${_scopeId}><div class="flex items-start justify-between gap-2"${_scopeId}><div${_scopeId}><p class="text-sm font-semibold text-neutral-900"${_scopeId}>${ssrInterpolate(letterType.name)}</p><p class="mt-0.5 text-xs text-neutral-500"${_scopeId}> #${ssrInterpolate(getRowNumber(index))} · ${ssrInterpolate(((_a = letterType.form) == null ? void 0 : _a.name) || "-")}</p></div><span class="badge-neutral shrink-0"${_scopeId}>${ssrInterpolate(letterType.pengajuans_count ?? 0)} pengajuan</span></div>`);
              if (letterType.persyaratans && letterType.persyaratans.length > 0) {
                _push2(`<div class="flex flex-wrap gap-1.5"${_scopeId}><!--[-->`);
                ssrRenderList(letterType.persyaratans, (requirement) => {
                  _push2(`<span class="badge-primary"${_scopeId}>${ssrInterpolate(requirement.name)}</span>`);
                });
                _push2(`<!--]--></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<div class="flex items-center justify-end gap-2 border-t border-neutral-100 pt-3"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("jenis-surats.show", letterType.id),
                class: "btn-secondary btn-sm"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`Detail`);
                  } else {
                    return [
                      createTextVNode("Detail")
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("jenis-surats.edit", letterType.id),
                class: "btn-outline btn-sm"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`Ubah`);
                  } else {
                    return [
                      createTextVNode("Ubah")
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(`<button type="button"${ssrIncludeBooleanAttr(isDeleteDisabled(letterType)) ? " disabled" : ""}${ssrRenderAttr("title", getDeleteTooltip(letterType))} class="${ssrRenderClass([
                isDeleteDisabled(letterType) ? "cursor-not-allowed border-neutral-200 text-neutral-300" : "border-red-200 text-red-600 hover:bg-red-50",
                "btn-sm rounded-lg border px-3 py-2 text-xs font-semibold transition-colors"
              ])}"${_scopeId}> Hapus </button></div></article>`);
            });
            _push2(`<!--]--></div><div class="card-base"${_scopeId}><div class="hidden overflow-x-auto md:block"${_scopeId}><table class="w-full text-left"${_scopeId}><thead${_scopeId}><tr class="border-b border-neutral-100 bg-neutral-50"${_scopeId}><th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}>No</th><th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}>Nama Jenis Surat</th><th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}>Jenis Form</th><th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}>Persyaratan</th><th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}>Pengajuan</th><th class="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}>Aksi</th></tr></thead><tbody class="divide-y divide-neutral-100"${_scopeId}>`);
            if (letterTypes.value.length === 0) {
              _push2(`<tr${_scopeId}><td colspan="6" class="px-6 py-12 text-center text-sm text-neutral-500"${_scopeId}> Tidak ada jenis surat yang ditemukan. Coba ubah kata kunci pencarian Anda. </td></tr>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<!--[-->`);
            ssrRenderList(letterTypes.value, (letterType, index) => {
              var _a;
              _push2(`<tr class="transition-colors hover:bg-neutral-50"${_scopeId}><td class="whitespace-nowrap px-6 py-4 text-sm text-neutral-500"${_scopeId}>${ssrInterpolate(getRowNumber(index))}</td><td class="px-6 py-4 text-sm font-medium text-neutral-900"${_scopeId}>${ssrInterpolate(letterType.name)}</td><td class="whitespace-nowrap px-6 py-4 text-sm text-neutral-700"${_scopeId}>${ssrInterpolate(((_a = letterType.form) == null ? void 0 : _a.name) || "-")}</td><td class="px-6 py-4"${_scopeId}>`);
              if (letterType.persyaratans && letterType.persyaratans.length > 0) {
                _push2(`<div class="flex flex-wrap gap-1.5"${_scopeId}><!--[-->`);
                ssrRenderList(letterType.persyaratans, (requirement) => {
                  _push2(`<span class="badge-primary"${_scopeId}>${ssrInterpolate(requirement.name)}</span>`);
                });
                _push2(`<!--]--></div>`);
              } else {
                _push2(`<span class="text-sm text-neutral-400"${_scopeId}>-</span>`);
              }
              _push2(`</td><td class="whitespace-nowrap px-6 py-4"${_scopeId}><span class="badge-neutral"${_scopeId}>${ssrInterpolate(letterType.pengajuans_count ?? 0)} pengajuan</span></td><td class="whitespace-nowrap px-6 py-4 text-right"${_scopeId}><div class="flex items-center justify-end gap-1.5"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("jenis-surats.show", letterType.id),
                class: "inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-600 transition-colors hover:bg-primary-50 hover:text-primary-600",
                title: "Lihat Detail",
                "aria-label": "Lihat detail jenis surat"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId2}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"${_scopeId2}></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.483 7.769 7.164 5 12 5c4.837 0 8.518 2.769 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"${_scopeId2}></path></svg>`);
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
                          d: "M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        }),
                        createVNode("path", {
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          "stroke-width": "2",
                          d: "M2.458 12C3.483 7.769 7.164 5 12 5c4.837 0 8.518 2.769 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        })
                      ]))
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("jenis-surats.edit", letterType.id),
                class: "inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-600 transition-colors hover:bg-primary-50 hover:text-primary-600",
                title: "Ubah Jenis Surat",
                "aria-label": "Ubah jenis surat"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId2}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.414l8.586-8.586z"${_scopeId2}></path></svg>`);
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
                          d: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.414l8.586-8.586z"
                        })
                      ]))
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(`<button type="button"${ssrIncludeBooleanAttr(isDeleteDisabled(letterType)) ? " disabled" : ""}${ssrRenderAttr("title", getDeleteTooltip(letterType))}${ssrRenderAttr("aria-label", getDeleteTooltip(letterType))} class="${ssrRenderClass([isDeleteDisabled(letterType) ? "cursor-not-allowed text-neutral-300" : "text-red-600 hover:bg-red-50 hover:text-red-700", "inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors"])}"${_scopeId}><svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"${_scopeId}></path></svg></button></div></td></tr>`);
            });
            _push2(`<!--]--></tbody></table></div>`);
            if (letterTypesPaginator.value.links && letterTypesPaginator.value.links.length > 3) {
              _push2(`<div class="flex flex-col items-center justify-between gap-3 border-t border-neutral-100 bg-neutral-50 px-6 py-4 sm:flex-row"${_scopeId}><p class="text-sm text-neutral-500"${_scopeId}> Menampilkan ${ssrInterpolate(letterTypesPaginator.value.from ?? 0)}–${ssrInterpolate(letterTypesPaginator.value.to ?? 0)} dari ${ssrInterpolate(letterTypesPaginator.value.total ?? letterTypes.value.length)} jenis surat </p>`);
              _push2(ssrRenderComponent(_sfc_main$3, {
                links: letterTypesPaginator.value.links
              }, null, _parent2, _scopeId));
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "space-y-6" }, [
                createVNode("div", { class: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between" }, [
                  createVNode("form", {
                    onSubmit: withModifiers(searchLetterTypes, ["prevent"]),
                    class: "relative flex w-full items-center gap-2 sm:max-w-md"
                  }, [
                    createVNode("div", { class: "relative flex-1" }, [
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => searchQuery.value = $event,
                        type: "search",
                        placeholder: "Cari jenis surat, form, atau persyaratan...",
                        "aria-label": "Cari jenis surat",
                        class: "input-base pl-10 pr-4 py-2.5"
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [vModelText, searchQuery.value]
                      ]),
                      createVNode("div", { class: "pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-400" }, [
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
                            d: "M21 21l-4.35-4.35m1.35-5.65a7 7 0 11-14 0 7 7 0 0114 0z"
                          })
                        ]))
                      ])
                    ]),
                    createVNode(_sfc_main$2, {
                      type: "submit",
                      variant: "secondary",
                      size: "sm",
                      "additional-class": "h-[42px] px-4 shrink-0"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Cari ")
                      ]),
                      _: 1
                    }),
                    hasActiveFilter.value ? (openBlock(), createBlock(_sfc_main$2, {
                      key: 0,
                      type: "button",
                      variant: "ghost",
                      size: "sm",
                      "additional-class": "h-[42px] px-3 shrink-0",
                      onClick: resetSearch
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Reset ")
                      ]),
                      _: 1
                    })) : createCommentVNode("", true)
                  ], 32),
                  createVNode(unref(Link), {
                    href: _ctx.route("jenis-surats.create"),
                    class: "btn-primary whitespace-nowrap py-2.5 px-5"
                  }, {
                    default: withCtx(() => [
                      (openBlock(), createBlock("svg", {
                        class: "mr-2 h-4 w-4",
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
                  }, 8, ["href"])
                ]),
                createVNode("div", { class: "space-y-3 md:hidden" }, [
                  letterTypes.value.length === 0 ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "card-base px-5 py-10 text-center text-sm text-neutral-500"
                  }, " Tidak ada jenis surat yang ditemukan. Coba ubah kata kunci pencarian Anda. ")) : createCommentVNode("", true),
                  (openBlock(true), createBlock(Fragment, null, renderList(letterTypes.value, (letterType, index) => {
                    var _a;
                    return openBlock(), createBlock("article", {
                      key: `mobile-${letterType.id}`,
                      class: "card-base space-y-3 p-4"
                    }, [
                      createVNode("div", { class: "flex items-start justify-between gap-2" }, [
                        createVNode("div", null, [
                          createVNode("p", { class: "text-sm font-semibold text-neutral-900" }, toDisplayString(letterType.name), 1),
                          createVNode("p", { class: "mt-0.5 text-xs text-neutral-500" }, " #" + toDisplayString(getRowNumber(index)) + " · " + toDisplayString(((_a = letterType.form) == null ? void 0 : _a.name) || "-"), 1)
                        ]),
                        createVNode("span", { class: "badge-neutral shrink-0" }, toDisplayString(letterType.pengajuans_count ?? 0) + " pengajuan", 1)
                      ]),
                      letterType.persyaratans && letterType.persyaratans.length > 0 ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "flex flex-wrap gap-1.5"
                      }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(letterType.persyaratans, (requirement) => {
                          return openBlock(), createBlock("span", {
                            key: requirement.id,
                            class: "badge-primary"
                          }, toDisplayString(requirement.name), 1);
                        }), 128))
                      ])) : createCommentVNode("", true),
                      createVNode("div", { class: "flex items-center justify-end gap-2 border-t border-neutral-100 pt-3" }, [
                        createVNode(unref(Link), {
                          href: _ctx.route("jenis-surats.show", letterType.id),
                          class: "btn-secondary btn-sm"
                        }, {
                          default: withCtx(() => [
                            createTextVNode("Detail")
                          ]),
                          _: 1
                        }, 8, ["href"]),
                        createVNode(unref(Link), {
                          href: _ctx.route("jenis-surats.edit", letterType.id),
                          class: "btn-outline btn-sm"
                        }, {
                          default: withCtx(() => [
                            createTextVNode("Ubah")
                          ]),
                          _: 1
                        }, 8, ["href"]),
                        createVNode("button", {
                          type: "button",
                          disabled: isDeleteDisabled(letterType),
                          title: getDeleteTooltip(letterType),
                          class: [
                            "btn-sm rounded-lg border px-3 py-2 text-xs font-semibold transition-colors",
                            isDeleteDisabled(letterType) ? "cursor-not-allowed border-neutral-200 text-neutral-300" : "border-red-200 text-red-600 hover:bg-red-50"
                          ],
                          onClick: ($event) => deleteLetterType(letterType)
                        }, " Hapus ", 10, ["disabled", "title", "onClick"])
                      ])
                    ]);
                  }), 128))
                ]),
                createVNode("div", { class: "card-base" }, [
                  createVNode("div", { class: "hidden overflow-x-auto md:block" }, [
                    createVNode("table", { class: "w-full text-left" }, [
                      createVNode("thead", null, [
                        createVNode("tr", { class: "border-b border-neutral-100 bg-neutral-50" }, [
                          createVNode("th", { class: "px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500" }, "No"),
                          createVNode("th", { class: "px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500" }, "Nama Jenis Surat"),
                          createVNode("th", { class: "px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500" }, "Jenis Form"),
                          createVNode("th", { class: "px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500" }, "Persyaratan"),
                          createVNode("th", { class: "px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500" }, "Pengajuan"),
                          createVNode("th", { class: "px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-neutral-500" }, "Aksi")
                        ])
                      ]),
                      createVNode("tbody", { class: "divide-y divide-neutral-100" }, [
                        letterTypes.value.length === 0 ? (openBlock(), createBlock("tr", { key: 0 }, [
                          createVNode("td", {
                            colspan: "6",
                            class: "px-6 py-12 text-center text-sm text-neutral-500"
                          }, " Tidak ada jenis surat yang ditemukan. Coba ubah kata kunci pencarian Anda. ")
                        ])) : createCommentVNode("", true),
                        (openBlock(true), createBlock(Fragment, null, renderList(letterTypes.value, (letterType, index) => {
                          var _a;
                          return openBlock(), createBlock("tr", {
                            key: letterType.id,
                            class: "transition-colors hover:bg-neutral-50"
                          }, [
                            createVNode("td", { class: "whitespace-nowrap px-6 py-4 text-sm text-neutral-500" }, toDisplayString(getRowNumber(index)), 1),
                            createVNode("td", { class: "px-6 py-4 text-sm font-medium text-neutral-900" }, toDisplayString(letterType.name), 1),
                            createVNode("td", { class: "whitespace-nowrap px-6 py-4 text-sm text-neutral-700" }, toDisplayString(((_a = letterType.form) == null ? void 0 : _a.name) || "-"), 1),
                            createVNode("td", { class: "px-6 py-4" }, [
                              letterType.persyaratans && letterType.persyaratans.length > 0 ? (openBlock(), createBlock("div", {
                                key: 0,
                                class: "flex flex-wrap gap-1.5"
                              }, [
                                (openBlock(true), createBlock(Fragment, null, renderList(letterType.persyaratans, (requirement) => {
                                  return openBlock(), createBlock("span", {
                                    key: requirement.id,
                                    class: "badge-primary"
                                  }, toDisplayString(requirement.name), 1);
                                }), 128))
                              ])) : (openBlock(), createBlock("span", {
                                key: 1,
                                class: "text-sm text-neutral-400"
                              }, "-"))
                            ]),
                            createVNode("td", { class: "whitespace-nowrap px-6 py-4" }, [
                              createVNode("span", { class: "badge-neutral" }, toDisplayString(letterType.pengajuans_count ?? 0) + " pengajuan", 1)
                            ]),
                            createVNode("td", { class: "whitespace-nowrap px-6 py-4 text-right" }, [
                              createVNode("div", { class: "flex items-center justify-end gap-1.5" }, [
                                createVNode(unref(Link), {
                                  href: _ctx.route("jenis-surats.show", letterType.id),
                                  class: "inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-600 transition-colors hover:bg-primary-50 hover:text-primary-600",
                                  title: "Lihat Detail",
                                  "aria-label": "Lihat detail jenis surat"
                                }, {
                                  default: withCtx(() => [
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
                                        d: "M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                      }),
                                      createVNode("path", {
                                        "stroke-linecap": "round",
                                        "stroke-linejoin": "round",
                                        "stroke-width": "2",
                                        d: "M2.458 12C3.483 7.769 7.164 5 12 5c4.837 0 8.518 2.769 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                      })
                                    ]))
                                  ]),
                                  _: 1
                                }, 8, ["href"]),
                                createVNode(unref(Link), {
                                  href: _ctx.route("jenis-surats.edit", letterType.id),
                                  class: "inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-600 transition-colors hover:bg-primary-50 hover:text-primary-600",
                                  title: "Ubah Jenis Surat",
                                  "aria-label": "Ubah jenis surat"
                                }, {
                                  default: withCtx(() => [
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
                                        d: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.414l8.586-8.586z"
                                      })
                                    ]))
                                  ]),
                                  _: 1
                                }, 8, ["href"]),
                                createVNode("button", {
                                  type: "button",
                                  disabled: isDeleteDisabled(letterType),
                                  title: getDeleteTooltip(letterType),
                                  "aria-label": getDeleteTooltip(letterType),
                                  class: ["inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors", isDeleteDisabled(letterType) ? "cursor-not-allowed text-neutral-300" : "text-red-600 hover:bg-red-50 hover:text-red-700"],
                                  onClick: ($event) => deleteLetterType(letterType)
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
                                      d: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                    })
                                  ]))
                                ], 10, ["disabled", "title", "aria-label", "onClick"])
                              ])
                            ])
                          ]);
                        }), 128))
                      ])
                    ])
                  ]),
                  letterTypesPaginator.value.links && letterTypesPaginator.value.links.length > 3 ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "flex flex-col items-center justify-between gap-3 border-t border-neutral-100 bg-neutral-50 px-6 py-4 sm:flex-row"
                  }, [
                    createVNode("p", { class: "text-sm text-neutral-500" }, " Menampilkan " + toDisplayString(letterTypesPaginator.value.from ?? 0) + "–" + toDisplayString(letterTypesPaginator.value.to ?? 0) + " dari " + toDisplayString(letterTypesPaginator.value.total ?? letterTypes.value.length) + " jenis surat ", 1),
                    createVNode(_sfc_main$3, {
                      links: letterTypesPaginator.value.links
                    }, null, 8, ["links"])
                  ])) : createCommentVNode("", true)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/JenisSurat/Index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
