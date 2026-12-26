import { defineComponent, computed, ref, watch, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, Fragment, renderList, withModifiers, withDirectives, vModelText, createCommentVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderAttr, ssrRenderClass, ssrInterpolate } from "vue/server-renderer";
import { usePage, Head, Link, router } from "@inertiajs/vue3";
import { _ as _sfc_main$1 } from "./PortalLayout-CmYKpv4R.js";
import { _ as _sfc_main$3 } from "./Pagination-CP8cZJfo.js";
import { _ as _sfc_main$2 } from "./BaseButton-Be2AQ8dW.js";
import { _ as _sfc_main$4 } from "./BaseModal-CpelXE2x.js";
import { f as formatSubmissionDate, s as statusPresentation } from "./presentation-BQSfbNcE.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Riwayat",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const rawSource = computed(() => {
      return page.props.pengajuans;
    });
    const paginator = computed(() => {
      const source = rawSource.value;
      if (Array.isArray(source)) {
        return {
          data: source,
          links: [],
          current_page: 1,
          last_page: 1,
          total: source.length
        };
      }
      return source ?? {
        data: [],
        links: [],
        current_page: 1,
        last_page: 1,
        total: 0
      };
    });
    const filters = computed(() => {
      return page.props.filters ?? {};
    });
    const selectedStatus = ref(filters.value.status || "all");
    const searchQuery = ref(filters.value.q ?? "");
    const draftToDelete = ref(null);
    const isDeletingDraft = ref(false);
    watch(
      () => filters.value,
      (nextFilters) => {
        selectedStatus.value = nextFilters.status || "all";
        searchQuery.value = nextFilters.q ?? "";
      },
      { deep: true }
    );
    const statusTabs = [
      { value: "all", label: "Semua" },
      { value: "draft", label: "Draf" },
      { value: "submitted", label: "Dikirim" },
      { value: "processing", label: "Diproses" },
      { value: "revision", label: "Perlu Revisi" },
      { value: "approved", label: "Disetujui" },
      { value: "rejected", label: "Ditolak" }
    ];
    const isServerPaginated = computed(() => {
      return Boolean(rawSource.value && !Array.isArray(rawSource.value));
    });
    const hasActiveFilter = computed(() => {
      var _a;
      return selectedStatus.value !== "all" || Boolean(searchQuery.value.trim()) || Boolean(filters.value.status && filters.value.status !== "all") || Boolean((_a = filters.value.q) == null ? void 0 : _a.trim());
    });
    const hasAppliedSearch = computed(() => {
      var _a;
      return isServerPaginated.value ? Boolean((_a = filters.value.q) == null ? void 0 : _a.trim()) : Boolean(searchQuery.value.trim());
    });
    const displayedApplications = computed(() => {
      if (isServerPaginated.value) {
        return paginator.value.data;
      }
      let items = paginator.value.data;
      if (selectedStatus.value !== "all") {
        items = items.filter((application) => application.status === selectedStatus.value);
      }
      const query = searchQuery.value.trim().toLowerCase();
      if (query) {
        items = items.filter((application) => {
          var _a;
          return (((_a = application.jenis_surat) == null ? void 0 : _a.name) ?? "").toLowerCase().includes(query) || (application.nomor_surat ?? "").toLowerCase().includes(query);
        });
      }
      return items;
    });
    const applyFilters = () => {
      router.get(
        route("pengajuan.riwayat"),
        {
          status: selectedStatus.value !== "all" ? selectedStatus.value : void 0,
          q: searchQuery.value.trim() || void 0
        },
        {
          preserveState: true,
          preserveScroll: true,
          replace: true
        }
      );
    };
    const selectStatusTab = (statusValue) => {
      selectedStatus.value = statusValue;
      if (isServerPaginated.value) {
        applyFilters();
      }
    };
    const submitSearch = () => {
      if (isServerPaginated.value) {
        applyFilters();
      }
    };
    const resetFilters = () => {
      selectedStatus.value = "all";
      searchQuery.value = "";
      if (isServerPaginated.value) {
        applyFilters();
      }
    };
    const getNoteBoxClasses = (status) => {
      if (status === "rejected") return "border-red-100 bg-red-50 text-red-700";
      if (status === "revision") return "border-orange-200 bg-orange-50 text-orange-800";
      return "border-neutral-200 bg-neutral-50 text-neutral-700";
    };
    const getNoteLabel = (status) => {
      if (status === "rejected") return "Alasan penolakan:";
      if (status === "revision") return "Catatan revisi:";
      return "Catatan admin:";
    };
    const confirmDeleteDraft = () => {
      if (!draftToDelete.value || isDeletingDraft.value) {
        return;
      }
      const targetId = draftToDelete.value.id;
      isDeletingDraft.value = true;
      router.delete(route("pengajuan.destroy", targetId), {
        preserveScroll: true,
        onSuccess: () => {
          draftToDelete.value = null;
        },
        onFinish: () => {
          isDeletingDraft.value = false;
        }
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Riwayat Pengajuan" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="mx-auto max-w-5xl"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("home"),
              class: "mb-5 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-neutral-600 hover:text-primary-700"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` ← Beranda `);
                } else {
                  return [
                    createTextVNode(" ← Beranda ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div class="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"${_scopeId}><div${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600"${_scopeId}>Layanan Surat</p><h1 class="mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"${_scopeId}> Riwayat pengajuan </h1><p class="mt-2 text-sm leading-6 text-neutral-600"${_scopeId}> Lanjutkan draf, perbaiki revisi, dan pantau proses pengajuan surat Anda. </p></div>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: `${_ctx.route("home")}#pelayanan`,
              class: "btn-primary w-full shrink-0 sm:w-auto"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Ajukan surat `);
                } else {
                  return [
                    createTextVNode(" Ajukan surat ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div><div class="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"${_scopeId}><div class="flex flex-wrap gap-2" role="tablist" aria-label="Filter status pengajuan"${_scopeId}><!--[-->`);
            ssrRenderList(statusTabs, (tab) => {
              _push2(`<button type="button" role="tab"${ssrRenderAttr("aria-selected", selectedStatus.value === tab.value)} class="${ssrRenderClass([
                "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors",
                selectedStatus.value === tab.value ? "border-primary-600 bg-primary-600 text-white" : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"
              ])}"${_scopeId}>${ssrInterpolate(tab.label)}</button>`);
            });
            _push2(`<!--]--></div><form class="flex w-full gap-2 lg:w-auto"${_scopeId}><input${ssrRenderAttr("value", searchQuery.value)} type="search" class="input-base flex-1 py-2 text-sm lg:w-64" placeholder="Cari jenis surat atau nomor..." aria-label="Cari riwayat pengajuan"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              type: "submit",
              size: "sm",
              variant: "secondary"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Cari`);
                } else {
                  return [
                    createTextVNode("Cari")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            if (hasActiveFilter.value) {
              _push2(ssrRenderComponent(_sfc_main$2, {
                type: "button",
                size: "sm",
                variant: "ghost",
                onClick: resetFilters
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
            _push2(`</form></div><div class="mt-6 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm"${_scopeId}>`);
            if (displayedApplications.value.length > 0) {
              _push2(`<div class="border-b border-neutral-200 px-5 py-4 text-sm font-semibold text-neutral-700"${_scopeId}>${ssrInterpolate(isServerPaginated.value ? paginator.value.total : displayedApplications.value.length)} pengajuan </div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<!--[-->`);
            ssrRenderList(displayedApplications.value, (application) => {
              var _a, _b, _c, _d;
              _push2(`<div class="flex min-w-0 flex-col gap-4 border-b border-neutral-100 p-5 last:border-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-6"${_scopeId}><div class="min-w-0 flex-1"${_scopeId}><p class="break-words font-semibold text-neutral-900"${_scopeId}>${ssrInterpolate(((_a = application.jenis_surat) == null ? void 0 : _a.name) || "Jenis surat belum tersedia")}</p><div class="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-500"${_scopeId}>`);
              if (application.nomor_surat) {
                _push2(`<span class="rounded bg-neutral-100 px-2 py-0.5 font-mono text-xs font-medium text-neutral-700"${_scopeId}>${ssrInterpolate(application.nomor_surat)}</span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<span${_scopeId}>Dibuat ${ssrInterpolate(unref(formatSubmissionDate)(application.created_at))}</span></div>`);
              if (application.catatan_admin) {
                _push2(`<p class="${ssrRenderClass([getNoteBoxClasses(application.status), "mt-2 line-clamp-2 rounded-lg border px-3 py-2 text-xs"])}"${_scopeId}><span class="font-semibold"${_scopeId}>${ssrInterpolate(getNoteLabel(application.status))}</span> ${ssrInterpolate(application.catatan_admin)}</p>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div><div class="flex shrink-0 flex-wrap items-center justify-between gap-3 sm:justify-end"${_scopeId}><span class="${ssrRenderClass([
                ((_b = unref(statusPresentation)[application.status]) == null ? void 0 : _b.classes) || "bg-neutral-100 text-neutral-700",
                "rounded-full px-3 py-1.5 text-xs font-semibold"
              ])}"${_scopeId}>${ssrInterpolate(((_c = unref(statusPresentation)[application.status]) == null ? void 0 : _c.label) || "Status belum tersedia")}</span><div class="flex items-center gap-2"${_scopeId}>`);
              if (application.status === "draft") {
                _push2(`<button type="button" class="rounded-lg px-2 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 hover:text-red-700"${_scopeId}> Hapus draf </button>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("pengajuan.show", application.id),
                "aria-label": `Lihat detail ${((_d = application.jenis_surat) == null ? void 0 : _d.name) || "pengajuan"}`,
                class: "rounded-lg px-2 py-2 text-sm font-semibold text-primary-700 hover:bg-primary-50"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(application.status === "draft" ? "Lanjutkan draf" : application.status === "revision" ? "Perbaiki" : "Lihat detail")} → `);
                  } else {
                    return [
                      createTextVNode(toDisplayString(application.status === "draft" ? "Lanjutkan draf" : application.status === "revision" ? "Perbaiki" : "Lihat detail") + " → ", 1)
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(`</div></div></div>`);
            });
            _push2(`<!--]-->`);
            if (displayedApplications.value.length === 0 && selectedStatus.value === "all" && !hasAppliedSearch.value) {
              _push2(`<div class="px-5 py-12 text-center sm:py-16"${_scopeId}><div class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-600"${_scopeId}><svg aria-hidden="true" class="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 3h7l5 5v13H5V3h2zm7 0v5h5M8 12h8M8 16h5"${_scopeId}></path></svg></div><h2 class="mt-5 text-lg font-semibold text-neutral-900"${_scopeId}>Belum ada pengajuan surat</h2><p class="mx-auto mt-2 max-w-sm text-sm leading-6 text-neutral-600"${_scopeId}> Pilih layanan yang dibutuhkan untuk mulai membuat pengajuan. </p>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: `${_ctx.route("home")}#pelayanan`,
                class: "btn-primary mt-6 w-full sm:w-auto"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` Pilih layanan surat `);
                  } else {
                    return [
                      createTextVNode(" Pilih layanan surat ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div>`);
            } else if (displayedApplications.value.length === 0) {
              _push2(`<div class="px-5 py-12 text-center"${_scopeId}><p class="text-sm text-neutral-500"${_scopeId}> Tidak ada pengajuan yang sesuai filter atau pencarian. </p></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (paginator.value.last_page > 1) {
              _push2(`<div class="flex flex-col items-center justify-between gap-3 border-t border-neutral-100 bg-neutral-50 px-5 py-4 sm:flex-row"${_scopeId}><p class="text-sm text-neutral-500"${_scopeId}> Halaman ${ssrInterpolate(paginator.value.current_page)} dari ${ssrInterpolate(paginator.value.last_page)}</p>`);
              _push2(ssrRenderComponent(_sfc_main$3, {
                links: paginator.value.links
              }, null, _parent2, _scopeId));
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div>`);
            _push2(ssrRenderComponent(_sfc_main$4, {
              show: Boolean(draftToDelete.value),
              "max-width": "md",
              onClose: ($event) => draftToDelete.value = null
            }, {
              header: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<h2 class="text-lg font-semibold text-neutral-900"${_scopeId2}>Hapus draf pengajuan?</h2>`);
                } else {
                  return [
                    createVNode("h2", { class: "text-lg font-semibold text-neutral-900" }, "Hapus draf pengajuan?")
                  ];
                }
              }),
              footer: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$2, {
                    type: "button",
                    variant: "secondary",
                    onClick: ($event) => draftToDelete.value = null
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(` Batal `);
                      } else {
                        return [
                          createTextVNode(" Batal ")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_sfc_main$2, {
                    type: "button",
                    variant: "danger",
                    "is-loading": isDeletingDraft.value,
                    onClick: confirmDeleteDraft
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(` Ya, Hapus Draf `);
                      } else {
                        return [
                          createTextVNode(" Ya, Hapus Draf ")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_sfc_main$2, {
                      type: "button",
                      variant: "secondary",
                      onClick: ($event) => draftToDelete.value = null
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Batal ")
                      ]),
                      _: 1
                    }, 8, ["onClick"]),
                    createVNode(_sfc_main$2, {
                      type: "button",
                      variant: "danger",
                      "is-loading": isDeletingDraft.value,
                      onClick: confirmDeleteDraft
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Ya, Hapus Draf ")
                      ]),
                      _: 1
                    }, 8, ["is-loading"])
                  ];
                }
              }),
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                var _a, _b, _c, _d;
                if (_push3) {
                  _push3(`<p class="text-sm leading-6 text-neutral-600"${_scopeId2}> Draf <strong${_scopeId2}>${ssrInterpolate(((_b = (_a = draftToDelete.value) == null ? void 0 : _a.jenis_surat) == null ? void 0 : _b.name) || "pengajuan")}</strong> akan dihapus permanen. </p>`);
                } else {
                  return [
                    createVNode("p", { class: "text-sm leading-6 text-neutral-600" }, [
                      createTextVNode(" Draf "),
                      createVNode("strong", null, toDisplayString(((_d = (_c = draftToDelete.value) == null ? void 0 : _c.jenis_surat) == null ? void 0 : _d.name) || "pengajuan"), 1),
                      createTextVNode(" akan dihapus permanen. ")
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode("div", { class: "mx-auto max-w-5xl" }, [
                createVNode(unref(Link), {
                  href: _ctx.route("home"),
                  class: "mb-5 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-neutral-600 hover:text-primary-700"
                }, {
                  default: withCtx(() => [
                    createTextVNode(" ← Beranda ")
                  ]),
                  _: 1
                }, 8, ["href"]),
                createVNode("div", { class: "flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between" }, [
                  createVNode("div", null, [
                    createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-600" }, "Layanan Surat"),
                    createVNode("h1", { class: "mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl" }, " Riwayat pengajuan "),
                    createVNode("p", { class: "mt-2 text-sm leading-6 text-neutral-600" }, " Lanjutkan draf, perbaiki revisi, dan pantau proses pengajuan surat Anda. ")
                  ]),
                  createVNode(unref(Link), {
                    href: `${_ctx.route("home")}#pelayanan`,
                    class: "btn-primary w-full shrink-0 sm:w-auto"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" Ajukan surat ")
                    ]),
                    _: 1
                  }, 8, ["href"])
                ]),
                createVNode("div", { class: "mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between" }, [
                  createVNode("div", {
                    class: "flex flex-wrap gap-2",
                    role: "tablist",
                    "aria-label": "Filter status pengajuan"
                  }, [
                    (openBlock(), createBlock(Fragment, null, renderList(statusTabs, (tab) => {
                      return createVNode("button", {
                        key: tab.value,
                        type: "button",
                        role: "tab",
                        "aria-selected": selectedStatus.value === tab.value,
                        class: [
                          "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors",
                          selectedStatus.value === tab.value ? "border-primary-600 bg-primary-600 text-white" : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"
                        ],
                        onClick: ($event) => selectStatusTab(tab.value)
                      }, toDisplayString(tab.label), 11, ["aria-selected", "onClick"]);
                    }), 64))
                  ]),
                  createVNode("form", {
                    class: "flex w-full gap-2 lg:w-auto",
                    onSubmit: withModifiers(submitSearch, ["prevent"])
                  }, [
                    withDirectives(createVNode("input", {
                      "onUpdate:modelValue": ($event) => searchQuery.value = $event,
                      type: "search",
                      class: "input-base flex-1 py-2 text-sm lg:w-64",
                      placeholder: "Cari jenis surat atau nomor...",
                      "aria-label": "Cari riwayat pengajuan"
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vModelText, searchQuery.value]
                    ]),
                    createVNode(_sfc_main$2, {
                      type: "submit",
                      size: "sm",
                      variant: "secondary"
                    }, {
                      default: withCtx(() => [
                        createTextVNode("Cari")
                      ]),
                      _: 1
                    }),
                    hasActiveFilter.value ? (openBlock(), createBlock(_sfc_main$2, {
                      key: 0,
                      type: "button",
                      size: "sm",
                      variant: "ghost",
                      onClick: resetFilters
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Reset ")
                      ]),
                      _: 1
                    })) : createCommentVNode("", true)
                  ], 32)
                ]),
                createVNode("div", { class: "mt-6 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm" }, [
                  displayedApplications.value.length > 0 ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "border-b border-neutral-200 px-5 py-4 text-sm font-semibold text-neutral-700"
                  }, toDisplayString(isServerPaginated.value ? paginator.value.total : displayedApplications.value.length) + " pengajuan ", 1)) : createCommentVNode("", true),
                  (openBlock(true), createBlock(Fragment, null, renderList(displayedApplications.value, (application) => {
                    var _a, _b, _c, _d;
                    return openBlock(), createBlock("div", {
                      key: application.id,
                      class: "flex min-w-0 flex-col gap-4 border-b border-neutral-100 p-5 last:border-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-6"
                    }, [
                      createVNode("div", { class: "min-w-0 flex-1" }, [
                        createVNode("p", { class: "break-words font-semibold text-neutral-900" }, toDisplayString(((_a = application.jenis_surat) == null ? void 0 : _a.name) || "Jenis surat belum tersedia"), 1),
                        createVNode("div", { class: "mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-500" }, [
                          application.nomor_surat ? (openBlock(), createBlock("span", {
                            key: 0,
                            class: "rounded bg-neutral-100 px-2 py-0.5 font-mono text-xs font-medium text-neutral-700"
                          }, toDisplayString(application.nomor_surat), 1)) : createCommentVNode("", true),
                          createVNode("span", null, "Dibuat " + toDisplayString(unref(formatSubmissionDate)(application.created_at)), 1)
                        ]),
                        application.catatan_admin ? (openBlock(), createBlock("p", {
                          key: 0,
                          class: ["mt-2 line-clamp-2 rounded-lg border px-3 py-2 text-xs", getNoteBoxClasses(application.status)]
                        }, [
                          createVNode("span", { class: "font-semibold" }, toDisplayString(getNoteLabel(application.status)), 1),
                          createTextVNode(" " + toDisplayString(application.catatan_admin), 1)
                        ], 2)) : createCommentVNode("", true)
                      ]),
                      createVNode("div", { class: "flex shrink-0 flex-wrap items-center justify-between gap-3 sm:justify-end" }, [
                        createVNode("span", {
                          class: [
                            "rounded-full px-3 py-1.5 text-xs font-semibold",
                            ((_b = unref(statusPresentation)[application.status]) == null ? void 0 : _b.classes) || "bg-neutral-100 text-neutral-700"
                          ]
                        }, toDisplayString(((_c = unref(statusPresentation)[application.status]) == null ? void 0 : _c.label) || "Status belum tersedia"), 3),
                        createVNode("div", { class: "flex items-center gap-2" }, [
                          application.status === "draft" ? (openBlock(), createBlock("button", {
                            key: 0,
                            type: "button",
                            class: "rounded-lg px-2 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 hover:text-red-700",
                            onClick: ($event) => draftToDelete.value = application
                          }, " Hapus draf ", 8, ["onClick"])) : createCommentVNode("", true),
                          createVNode(unref(Link), {
                            href: _ctx.route("pengajuan.show", application.id),
                            "aria-label": `Lihat detail ${((_d = application.jenis_surat) == null ? void 0 : _d.name) || "pengajuan"}`,
                            class: "rounded-lg px-2 py-2 text-sm font-semibold text-primary-700 hover:bg-primary-50"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(application.status === "draft" ? "Lanjutkan draf" : application.status === "revision" ? "Perbaiki" : "Lihat detail") + " → ", 1)
                            ]),
                            _: 2
                          }, 1032, ["href", "aria-label"])
                        ])
                      ])
                    ]);
                  }), 128)),
                  displayedApplications.value.length === 0 && selectedStatus.value === "all" && !hasAppliedSearch.value ? (openBlock(), createBlock("div", {
                    key: 1,
                    class: "px-5 py-12 text-center sm:py-16"
                  }, [
                    createVNode("div", { class: "mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-600" }, [
                      (openBlock(), createBlock("svg", {
                        "aria-hidden": "true",
                        class: "h-7 w-7",
                        fill: "none",
                        stroke: "currentColor",
                        viewBox: "0 0 24 24"
                      }, [
                        createVNode("path", {
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          "stroke-width": "1.5",
                          d: "M7 3h7l5 5v13H5V3h2zm7 0v5h5M8 12h8M8 16h5"
                        })
                      ]))
                    ]),
                    createVNode("h2", { class: "mt-5 text-lg font-semibold text-neutral-900" }, "Belum ada pengajuan surat"),
                    createVNode("p", { class: "mx-auto mt-2 max-w-sm text-sm leading-6 text-neutral-600" }, " Pilih layanan yang dibutuhkan untuk mulai membuat pengajuan. "),
                    createVNode(unref(Link), {
                      href: `${_ctx.route("home")}#pelayanan`,
                      class: "btn-primary mt-6 w-full sm:w-auto"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Pilih layanan surat ")
                      ]),
                      _: 1
                    }, 8, ["href"])
                  ])) : displayedApplications.value.length === 0 ? (openBlock(), createBlock("div", {
                    key: 2,
                    class: "px-5 py-12 text-center"
                  }, [
                    createVNode("p", { class: "text-sm text-neutral-500" }, " Tidak ada pengajuan yang sesuai filter atau pencarian. ")
                  ])) : createCommentVNode("", true),
                  paginator.value.last_page > 1 ? (openBlock(), createBlock("div", {
                    key: 3,
                    class: "flex flex-col items-center justify-between gap-3 border-t border-neutral-100 bg-neutral-50 px-5 py-4 sm:flex-row"
                  }, [
                    createVNode("p", { class: "text-sm text-neutral-500" }, " Halaman " + toDisplayString(paginator.value.current_page) + " dari " + toDisplayString(paginator.value.last_page), 1),
                    createVNode(_sfc_main$3, {
                      links: paginator.value.links
                    }, null, 8, ["links"])
                  ])) : createCommentVNode("", true)
                ])
              ]),
              createVNode(_sfc_main$4, {
                show: Boolean(draftToDelete.value),
                "max-width": "md",
                onClose: ($event) => draftToDelete.value = null
              }, {
                header: withCtx(() => [
                  createVNode("h2", { class: "text-lg font-semibold text-neutral-900" }, "Hapus draf pengajuan?")
                ]),
                footer: withCtx(() => [
                  createVNode(_sfc_main$2, {
                    type: "button",
                    variant: "secondary",
                    onClick: ($event) => draftToDelete.value = null
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" Batal ")
                    ]),
                    _: 1
                  }, 8, ["onClick"]),
                  createVNode(_sfc_main$2, {
                    type: "button",
                    variant: "danger",
                    "is-loading": isDeletingDraft.value,
                    onClick: confirmDeleteDraft
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" Ya, Hapus Draf ")
                    ]),
                    _: 1
                  }, 8, ["is-loading"])
                ]),
                default: withCtx(() => {
                  var _a, _b;
                  return [
                    createVNode("p", { class: "text-sm leading-6 text-neutral-600" }, [
                      createTextVNode(" Draf "),
                      createVNode("strong", null, toDisplayString(((_b = (_a = draftToDelete.value) == null ? void 0 : _a.jenis_surat) == null ? void 0 : _b.name) || "pengajuan"), 1),
                      createTextVNode(" akan dihapus permanen. ")
                    ])
                  ];
                }),
                _: 1
              }, 8, ["show", "onClose"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Pengajuan/Riwayat.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
