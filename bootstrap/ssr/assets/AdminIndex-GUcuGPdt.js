import { defineComponent, computed, ref, watch, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, Fragment, renderList, createCommentVNode, withModifiers, withDirectives, vModelText, vModelSelect, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderAttr, ssrRenderClass, ssrInterpolate, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from "vue/server-renderer";
import { usePage, Head, Link, router } from "@inertiajs/vue3";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-D7fyScAX.js";
import { _ as _sfc_main$3 } from "./Pagination-CP8cZJfo.js";
import { _ as _sfc_main$2 } from "./BaseButton-Be2AQ8dW.js";
import { s as statusPresentation, f as formatSubmissionDate } from "./presentation-X9HpHulb.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "AdminIndex",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const applications = computed(() => {
      return page.props.pengajuans ?? {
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
    const statusCounts = computed(() => {
      return page.props.statusCounts ?? {};
    });
    const selectedStatus = ref(filters.value.status || "active");
    const searchQuery = ref(filters.value.q ?? "");
    watch(
      () => filters.value,
      (nextFilters) => {
        selectedStatus.value = nextFilters.status || "active";
        searchQuery.value = nextFilters.q ?? "";
      },
      { deep: true }
    );
    const statusMap = ref({});
    const notesMap = ref({});
    const rowErrors = ref({});
    const savingId = ref(null);
    watch(
      () => applications.value.data,
      (items) => {
        const nextStatusMap = {};
        const nextNotesMap = {};
        for (const item of items) {
          nextStatusMap[item.id] = item.status === "submitted" ? "processing" : "approved";
          nextNotesMap[item.id] = item.catatan_admin ?? "";
        }
        statusMap.value = nextStatusMap;
        notesMap.value = nextNotesMap;
      },
      { immediate: true }
    );
    const statusTabs = computed(() => [
      { value: "active", label: "Antrean Aktif", count: statusCounts.value.active },
      { value: "all", label: "Semua", count: statusCounts.value.all },
      { value: "submitted", label: "Dikirim", count: statusCounts.value.submitted },
      { value: "processing", label: "Diproses", count: statusCounts.value.processing },
      { value: "approved", label: "Disetujui", count: statusCounts.value.approved },
      { value: "rejected", label: "Ditolak", count: statusCounts.value.rejected }
    ]);
    const isActionable = (application) => {
      return application.status === "submitted" || application.status === "processing";
    };
    const getStatusOptions = (application) => {
      if (application.status === "submitted") {
        return [{ value: "processing", label: "Mulai diproses" }];
      }
      return [
        { value: "approved", label: "Setujui" },
        { value: "rejected", label: "Tolak" }
      ];
    };
    const applyFilters = () => {
      router.get(
        route("admin.pengajuan.index"),
        {
          status: selectedStatus.value !== "active" ? selectedStatus.value : void 0,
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
      applyFilters();
    };
    const submitSearch = () => {
      applyFilters();
    };
    const clearSearch = () => {
      searchQuery.value = "";
      applyFilters();
    };
    const updateApplicationStatus = (application) => {
      if (savingId.value !== null || !isActionable(application)) {
        return;
      }
      const nextStatus = statusMap.value[application.id];
      const nextNote = (notesMap.value[application.id] ?? "").trim();
      if (nextStatus === "rejected" && !nextNote) {
        rowErrors.value[application.id] = "Alasan penolakan wajib diisi.";
        return;
      }
      rowErrors.value[application.id] = "";
      savingId.value = application.id;
      router.patch(
        route("admin.pengajuan.status", application.id),
        {
          status: nextStatus,
          catatan_admin: nextNote || null
        },
        {
          preserveScroll: true,
          onError: (responseErrors) => {
            rowErrors.value[application.id] = Object.values(responseErrors)[0] ?? "Gagal memperbarui status pengajuan.";
          },
          onFinish: () => {
            savingId.value = null;
          }
        }
      );
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Antrean Pengajuan" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h1 class="section-title"${_scopeId}>Antrean Pengajuan Surat</h1>`);
          } else {
            return [
              createVNode("h1", { class: "section-title" }, "Antrean Pengajuan Surat")
            ];
          }
        }),
        description: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="section-subtitle"${_scopeId}> Tinjau, koreksi data pemohon, dan perbarui status pengajuan surat warga </p>`);
          } else {
            return [
              createVNode("p", { class: "section-subtitle" }, " Tinjau, koreksi data pemohon, dan perbarui status pengajuan surat warga ")
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="space-y-5"${_scopeId}><div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"${_scopeId}><div class="flex flex-wrap gap-2" role="tablist" aria-label="Filter status antrean"${_scopeId}><!--[-->`);
            ssrRenderList(statusTabs.value, (tab) => {
              _push2(`<button type="button" role="tab"${ssrRenderAttr("aria-selected", selectedStatus.value === tab.value)} class="${ssrRenderClass([
                "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors",
                selectedStatus.value === tab.value ? "border-primary-600 bg-primary-600 text-white" : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"
              ])}"${_scopeId}><span${_scopeId}>${ssrInterpolate(tab.label)}</span>`);
              if (typeof tab.count === "number") {
                _push2(`<span class="${ssrRenderClass([
                  "rounded-full px-2 py-0.5 text-xs",
                  selectedStatus.value === tab.value ? "bg-white/20 text-white" : "bg-neutral-100 text-neutral-600"
                ])}"${_scopeId}>${ssrInterpolate(tab.count)}</span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</button>`);
            });
            _push2(`<!--]--></div><form class="flex w-full gap-2 lg:w-auto"${_scopeId}><div class="relative flex-1 lg:w-72"${_scopeId}><input${ssrRenderAttr("value", searchQuery.value)} type="search" class="input-base py-2 pr-8 text-sm" placeholder="Cari nama, nomor surat, jenis..." aria-label="Cari pengajuan"${_scopeId}></div>`);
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
            if (searchQuery.value) {
              _push2(ssrRenderComponent(_sfc_main$2, {
                type: "button",
                size: "sm",
                variant: "ghost",
                onClick: clearSearch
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
            _push2(`</form></div><div class="space-y-3 sm:hidden"${_scopeId}><!--[-->`);
            ssrRenderList(applications.value.data, (application) => {
              var _a, _b, _c, _d;
              _push2(`<article class="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm"${_scopeId}><div class="flex items-start justify-between gap-2"${_scopeId}><div class="min-w-0"${_scopeId}><p class="font-bold text-neutral-900"${_scopeId}>${ssrInterpolate((_a = application.user) == null ? void 0 : _a.name)}</p><p class="mt-0.5 text-sm text-neutral-600"${_scopeId}>${ssrInterpolate((_b = application.jenis_surat) == null ? void 0 : _b.name)}</p></div><span class="${ssrRenderClass([
                ((_c = unref(statusPresentation)[application.status]) == null ? void 0 : _c.classes) || "bg-neutral-100 text-neutral-700",
                "shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold"
              ])}"${_scopeId}>${ssrInterpolate(((_d = unref(statusPresentation)[application.status]) == null ? void 0 : _d.label) || application.status)}</span></div><div class="mt-2 flex flex-wrap items-center gap-2 text-xs text-neutral-500"${_scopeId}>`);
              if (application.nomor_surat) {
                _push2(`<span class="rounded bg-neutral-100 px-2 py-0.5 font-mono text-neutral-700"${_scopeId}>${ssrInterpolate(application.nomor_surat)}</span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<span${_scopeId}> Dikirim ${ssrInterpolate(unref(formatSubmissionDate)(application.submitted_at || application.created_at, true))}</span></div>`);
              if (!isActionable(application) && application.catatan_admin) {
                _push2(`<p class="mt-3 rounded-lg bg-neutral-50 px-3 py-2 text-xs text-neutral-700"${_scopeId}><span class="font-semibold"${_scopeId}>Catatan:</span> ${ssrInterpolate(application.catatan_admin)}</p>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("pengajuan.show", application.id),
                class: "mt-3 inline-flex text-sm font-semibold text-primary-600 hover:text-primary-700"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(isActionable(application) ? "Tinjau dan koreksi →" : "Lihat detail →")}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(isActionable(application) ? "Tinjau dan koreksi →" : "Lihat detail →"), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              if (isActionable(application)) {
                _push2(`<!--[--><select aria-label="Pilih tindak lanjut status pengajuan" class="input-base mt-4 py-2 text-sm"${ssrIncludeBooleanAttr(savingId.value === application.id) ? " disabled" : ""}${_scopeId}><!--[-->`);
                ssrRenderList(getStatusOptions(application), (option) => {
                  _push2(`<option${ssrRenderAttr("value", option.value)}${ssrIncludeBooleanAttr(Array.isArray(statusMap.value[application.id]) ? ssrLooseContain(statusMap.value[application.id], option.value) : ssrLooseEqual(statusMap.value[application.id], option.value)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(option.label)}</option>`);
                });
                _push2(`<!--]--></select>`);
                if (statusMap.value[application.id] === "rejected") {
                  _push2(`<textarea class="input-base mt-3 text-sm" rows="3"${ssrIncludeBooleanAttr(savingId.value === application.id) ? " disabled" : ""} placeholder="Alasan penolakan (wajib diisi)"${_scopeId}>${ssrInterpolate(notesMap.value[application.id])}</textarea>`);
                } else {
                  _push2(`<!---->`);
                }
                if (rowErrors.value[application.id]) {
                  _push2(`<p role="alert" class="mt-2 text-sm text-red-600"${_scopeId}>${ssrInterpolate(rowErrors.value[application.id])}</p>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(ssrRenderComponent(_sfc_main$2, {
                  type: "button",
                  size: "sm",
                  "additional-class": "mt-3 w-full",
                  "is-loading": savingId.value === application.id,
                  disabled: savingId.value !== null,
                  onClick: ($event) => updateApplicationStatus(application)
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(savingId.value === application.id ? "Menyimpan..." : "Simpan status")}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(savingId.value === application.id ? "Menyimpan..." : "Simpan status"), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`<!--]-->`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</article>`);
            });
            _push2(`<!--]-->`);
            if (applications.value.data.length === 0) {
              _push2(`<div class="rounded-xl border border-dashed border-neutral-300 bg-white py-12 text-center text-sm text-neutral-500"${_scopeId}> Tidak ada pengajuan yang sesuai filter. </div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="hidden overflow-x-auto rounded-xl border border-neutral-200 bg-white shadow-sm sm:block"${_scopeId}><table class="min-w-full divide-y divide-neutral-200"${_scopeId}><thead class="bg-neutral-50 text-left text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}><tr${_scopeId}><th class="px-5 py-3"${_scopeId}>Pemohon &amp; Nomor Surat</th><th class="px-5 py-3"${_scopeId}>Jenis Surat</th><th class="px-5 py-3"${_scopeId}>Status &amp; Tindak Lanjut</th><th class="px-5 py-3 text-right"${_scopeId}>Aksi</th></tr></thead><tbody class="divide-y divide-neutral-100"${_scopeId}><!--[-->`);
            ssrRenderList(applications.value.data, (application) => {
              var _a, _b, _c, _d;
              _push2(`<tr class="hover:bg-neutral-50/70"${_scopeId}><td class="px-5 py-4 align-top"${_scopeId}><p class="font-semibold text-neutral-900"${_scopeId}>${ssrInterpolate((_a = application.user) == null ? void 0 : _a.name)}</p>`);
              if (application.nomor_surat) {
                _push2(`<p class="mt-1 inline-block rounded bg-neutral-100 px-2 py-0.5 font-mono text-xs text-neutral-700"${_scopeId}>${ssrInterpolate(application.nomor_surat)}</p>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<p class="mt-1 text-xs text-neutral-500"${_scopeId}> Dikirim ${ssrInterpolate(unref(formatSubmissionDate)(application.submitted_at || application.created_at, true))}</p></td><td class="px-5 py-4 align-top text-sm text-neutral-800"${_scopeId}>${ssrInterpolate((_b = application.jenis_surat) == null ? void 0 : _b.name)}</td><td class="px-5 py-4 align-top"${_scopeId}><span class="${ssrRenderClass([
                ((_c = unref(statusPresentation)[application.status]) == null ? void 0 : _c.classes) || "bg-neutral-100 text-neutral-700",
                "inline-flex rounded-full px-2.5 py-1 text-xs font-semibold"
              ])}"${_scopeId}>${ssrInterpolate(((_d = unref(statusPresentation)[application.status]) == null ? void 0 : _d.label) || application.status)}</span>`);
              if (isActionable(application)) {
                _push2(`<!--[--><select aria-label="Pilih tindak lanjut status pengajuan" class="input-base mt-2.5 max-w-[220px] py-2 text-sm"${ssrIncludeBooleanAttr(savingId.value === application.id) ? " disabled" : ""}${_scopeId}><!--[-->`);
                ssrRenderList(getStatusOptions(application), (option) => {
                  _push2(`<option${ssrRenderAttr("value", option.value)}${ssrIncludeBooleanAttr(Array.isArray(statusMap.value[application.id]) ? ssrLooseContain(statusMap.value[application.id], option.value) : ssrLooseEqual(statusMap.value[application.id], option.value)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(option.label)}</option>`);
                });
                _push2(`<!--]--></select>`);
                if (statusMap.value[application.id] === "rejected") {
                  _push2(`<textarea class="input-base mt-2 max-w-xs text-sm" rows="2"${ssrIncludeBooleanAttr(savingId.value === application.id) ? " disabled" : ""} placeholder="Alasan penolakan (wajib diisi)"${_scopeId}>${ssrInterpolate(notesMap.value[application.id])}</textarea>`);
                } else {
                  _push2(`<!---->`);
                }
                if (rowErrors.value[application.id]) {
                  _push2(`<p role="alert" class="mt-2 text-xs text-red-600"${_scopeId}>${ssrInterpolate(rowErrors.value[application.id])}</p>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`<!--]-->`);
              } else if (application.catatan_admin) {
                _push2(`<p class="mt-2 max-w-xs text-xs text-neutral-600"${_scopeId}><span class="font-semibold"${_scopeId}>Catatan:</span> ${ssrInterpolate(application.catatan_admin)}</p>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</td><td class="px-5 py-4 text-right align-top"${_scopeId}><div class="flex items-center justify-end gap-3"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("pengajuan.show", application.id),
                class: "text-sm font-semibold text-primary-600 hover:text-primary-700"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` Tinjau `);
                  } else {
                    return [
                      createTextVNode(" Tinjau ")
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              if (isActionable(application)) {
                _push2(ssrRenderComponent(_sfc_main$2, {
                  type: "button",
                  size: "sm",
                  "is-loading": savingId.value === application.id,
                  disabled: savingId.value !== null,
                  onClick: ($event) => updateApplicationStatus(application)
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(savingId.value === application.id ? "Menyimpan..." : "Simpan")}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(savingId.value === application.id ? "Menyimpan..." : "Simpan"), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div></td></tr>`);
            });
            _push2(`<!--]-->`);
            if (applications.value.data.length === 0) {
              _push2(`<tr${_scopeId}><td colspan="4" class="px-5 py-12 text-center text-sm text-neutral-500"${_scopeId}> Tidak ada pengajuan yang sesuai filter. </td></tr>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</tbody></table></div>`);
            if (applications.value.last_page > 1) {
              _push2(`<div class="flex justify-center pt-2"${_scopeId}>`);
              _push2(ssrRenderComponent(_sfc_main$3, {
                links: applications.value.links
              }, null, _parent2, _scopeId));
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "space-y-5" }, [
                createVNode("div", { class: "flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between" }, [
                  createVNode("div", {
                    class: "flex flex-wrap gap-2",
                    role: "tablist",
                    "aria-label": "Filter status antrean"
                  }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(statusTabs.value, (tab) => {
                      return openBlock(), createBlock("button", {
                        key: tab.value,
                        type: "button",
                        role: "tab",
                        "aria-selected": selectedStatus.value === tab.value,
                        class: [
                          "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors",
                          selectedStatus.value === tab.value ? "border-primary-600 bg-primary-600 text-white" : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"
                        ],
                        onClick: ($event) => selectStatusTab(tab.value)
                      }, [
                        createVNode("span", null, toDisplayString(tab.label), 1),
                        typeof tab.count === "number" ? (openBlock(), createBlock("span", {
                          key: 0,
                          class: [
                            "rounded-full px-2 py-0.5 text-xs",
                            selectedStatus.value === tab.value ? "bg-white/20 text-white" : "bg-neutral-100 text-neutral-600"
                          ]
                        }, toDisplayString(tab.count), 3)) : createCommentVNode("", true)
                      ], 10, ["aria-selected", "onClick"]);
                    }), 128))
                  ]),
                  createVNode("form", {
                    class: "flex w-full gap-2 lg:w-auto",
                    onSubmit: withModifiers(submitSearch, ["prevent"])
                  }, [
                    createVNode("div", { class: "relative flex-1 lg:w-72" }, [
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => searchQuery.value = $event,
                        type: "search",
                        class: "input-base py-2 pr-8 text-sm",
                        placeholder: "Cari nama, nomor surat, jenis...",
                        "aria-label": "Cari pengajuan"
                      }, null, 8, ["onUpdate:modelValue"]), [
                        [vModelText, searchQuery.value]
                      ])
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
                    searchQuery.value ? (openBlock(), createBlock(_sfc_main$2, {
                      key: 0,
                      type: "button",
                      size: "sm",
                      variant: "ghost",
                      onClick: clearSearch
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Reset ")
                      ]),
                      _: 1
                    })) : createCommentVNode("", true)
                  ], 32)
                ]),
                createVNode("div", { class: "space-y-3 sm:hidden" }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(applications.value.data, (application) => {
                    var _a, _b, _c, _d;
                    return openBlock(), createBlock("article", {
                      key: application.id,
                      class: "rounded-xl border border-neutral-200 bg-white p-4 shadow-sm"
                    }, [
                      createVNode("div", { class: "flex items-start justify-between gap-2" }, [
                        createVNode("div", { class: "min-w-0" }, [
                          createVNode("p", { class: "font-bold text-neutral-900" }, toDisplayString((_a = application.user) == null ? void 0 : _a.name), 1),
                          createVNode("p", { class: "mt-0.5 text-sm text-neutral-600" }, toDisplayString((_b = application.jenis_surat) == null ? void 0 : _b.name), 1)
                        ]),
                        createVNode("span", {
                          class: [
                            "shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold",
                            ((_c = unref(statusPresentation)[application.status]) == null ? void 0 : _c.classes) || "bg-neutral-100 text-neutral-700"
                          ]
                        }, toDisplayString(((_d = unref(statusPresentation)[application.status]) == null ? void 0 : _d.label) || application.status), 3)
                      ]),
                      createVNode("div", { class: "mt-2 flex flex-wrap items-center gap-2 text-xs text-neutral-500" }, [
                        application.nomor_surat ? (openBlock(), createBlock("span", {
                          key: 0,
                          class: "rounded bg-neutral-100 px-2 py-0.5 font-mono text-neutral-700"
                        }, toDisplayString(application.nomor_surat), 1)) : createCommentVNode("", true),
                        createVNode("span", null, " Dikirim " + toDisplayString(unref(formatSubmissionDate)(application.submitted_at || application.created_at, true)), 1)
                      ]),
                      !isActionable(application) && application.catatan_admin ? (openBlock(), createBlock("p", {
                        key: 0,
                        class: "mt-3 rounded-lg bg-neutral-50 px-3 py-2 text-xs text-neutral-700"
                      }, [
                        createVNode("span", { class: "font-semibold" }, "Catatan:"),
                        createTextVNode(" " + toDisplayString(application.catatan_admin), 1)
                      ])) : createCommentVNode("", true),
                      createVNode(unref(Link), {
                        href: _ctx.route("pengajuan.show", application.id),
                        class: "mt-3 inline-flex text-sm font-semibold text-primary-600 hover:text-primary-700"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(isActionable(application) ? "Tinjau dan koreksi →" : "Lihat detail →"), 1)
                        ]),
                        _: 2
                      }, 1032, ["href"]),
                      isActionable(application) ? (openBlock(), createBlock(Fragment, { key: 1 }, [
                        withDirectives(createVNode("select", {
                          "onUpdate:modelValue": ($event) => statusMap.value[application.id] = $event,
                          "aria-label": "Pilih tindak lanjut status pengajuan",
                          class: "input-base mt-4 py-2 text-sm",
                          disabled: savingId.value === application.id
                        }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(getStatusOptions(application), (option) => {
                            return openBlock(), createBlock("option", {
                              key: option.value,
                              value: option.value
                            }, toDisplayString(option.label), 9, ["value"]);
                          }), 128))
                        ], 8, ["onUpdate:modelValue", "disabled"]), [
                          [vModelSelect, statusMap.value[application.id]]
                        ]),
                        statusMap.value[application.id] === "rejected" ? withDirectives((openBlock(), createBlock("textarea", {
                          key: 0,
                          "onUpdate:modelValue": ($event) => notesMap.value[application.id] = $event,
                          class: "input-base mt-3 text-sm",
                          rows: "3",
                          disabled: savingId.value === application.id,
                          placeholder: "Alasan penolakan (wajib diisi)"
                        }, null, 8, ["onUpdate:modelValue", "disabled"])), [
                          [vModelText, notesMap.value[application.id]]
                        ]) : createCommentVNode("", true),
                        rowErrors.value[application.id] ? (openBlock(), createBlock("p", {
                          key: 1,
                          role: "alert",
                          class: "mt-2 text-sm text-red-600"
                        }, toDisplayString(rowErrors.value[application.id]), 1)) : createCommentVNode("", true),
                        createVNode(_sfc_main$2, {
                          type: "button",
                          size: "sm",
                          "additional-class": "mt-3 w-full",
                          "is-loading": savingId.value === application.id,
                          disabled: savingId.value !== null,
                          onClick: ($event) => updateApplicationStatus(application)
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(savingId.value === application.id ? "Menyimpan..." : "Simpan status"), 1)
                          ]),
                          _: 2
                        }, 1032, ["is-loading", "disabled", "onClick"])
                      ], 64)) : createCommentVNode("", true)
                    ]);
                  }), 128)),
                  applications.value.data.length === 0 ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "rounded-xl border border-dashed border-neutral-300 bg-white py-12 text-center text-sm text-neutral-500"
                  }, " Tidak ada pengajuan yang sesuai filter. ")) : createCommentVNode("", true)
                ]),
                createVNode("div", { class: "hidden overflow-x-auto rounded-xl border border-neutral-200 bg-white shadow-sm sm:block" }, [
                  createVNode("table", { class: "min-w-full divide-y divide-neutral-200" }, [
                    createVNode("thead", { class: "bg-neutral-50 text-left text-xs font-semibold uppercase tracking-wider text-neutral-500" }, [
                      createVNode("tr", null, [
                        createVNode("th", { class: "px-5 py-3" }, "Pemohon & Nomor Surat"),
                        createVNode("th", { class: "px-5 py-3" }, "Jenis Surat"),
                        createVNode("th", { class: "px-5 py-3" }, "Status & Tindak Lanjut"),
                        createVNode("th", { class: "px-5 py-3 text-right" }, "Aksi")
                      ])
                    ]),
                    createVNode("tbody", { class: "divide-y divide-neutral-100" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(applications.value.data, (application) => {
                        var _a, _b, _c, _d;
                        return openBlock(), createBlock("tr", {
                          key: application.id,
                          class: "hover:bg-neutral-50/70"
                        }, [
                          createVNode("td", { class: "px-5 py-4 align-top" }, [
                            createVNode("p", { class: "font-semibold text-neutral-900" }, toDisplayString((_a = application.user) == null ? void 0 : _a.name), 1),
                            application.nomor_surat ? (openBlock(), createBlock("p", {
                              key: 0,
                              class: "mt-1 inline-block rounded bg-neutral-100 px-2 py-0.5 font-mono text-xs text-neutral-700"
                            }, toDisplayString(application.nomor_surat), 1)) : createCommentVNode("", true),
                            createVNode("p", { class: "mt-1 text-xs text-neutral-500" }, " Dikirim " + toDisplayString(unref(formatSubmissionDate)(application.submitted_at || application.created_at, true)), 1)
                          ]),
                          createVNode("td", { class: "px-5 py-4 align-top text-sm text-neutral-800" }, toDisplayString((_b = application.jenis_surat) == null ? void 0 : _b.name), 1),
                          createVNode("td", { class: "px-5 py-4 align-top" }, [
                            createVNode("span", {
                              class: [
                                "inline-flex rounded-full px-2.5 py-1 text-xs font-semibold",
                                ((_c = unref(statusPresentation)[application.status]) == null ? void 0 : _c.classes) || "bg-neutral-100 text-neutral-700"
                              ]
                            }, toDisplayString(((_d = unref(statusPresentation)[application.status]) == null ? void 0 : _d.label) || application.status), 3),
                            isActionable(application) ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                              withDirectives(createVNode("select", {
                                "onUpdate:modelValue": ($event) => statusMap.value[application.id] = $event,
                                "aria-label": "Pilih tindak lanjut status pengajuan",
                                class: "input-base mt-2.5 max-w-[220px] py-2 text-sm",
                                disabled: savingId.value === application.id
                              }, [
                                (openBlock(true), createBlock(Fragment, null, renderList(getStatusOptions(application), (option) => {
                                  return openBlock(), createBlock("option", {
                                    key: option.value,
                                    value: option.value
                                  }, toDisplayString(option.label), 9, ["value"]);
                                }), 128))
                              ], 8, ["onUpdate:modelValue", "disabled"]), [
                                [vModelSelect, statusMap.value[application.id]]
                              ]),
                              statusMap.value[application.id] === "rejected" ? withDirectives((openBlock(), createBlock("textarea", {
                                key: 0,
                                "onUpdate:modelValue": ($event) => notesMap.value[application.id] = $event,
                                class: "input-base mt-2 max-w-xs text-sm",
                                rows: "2",
                                disabled: savingId.value === application.id,
                                placeholder: "Alasan penolakan (wajib diisi)"
                              }, null, 8, ["onUpdate:modelValue", "disabled"])), [
                                [vModelText, notesMap.value[application.id]]
                              ]) : createCommentVNode("", true),
                              rowErrors.value[application.id] ? (openBlock(), createBlock("p", {
                                key: 1,
                                role: "alert",
                                class: "mt-2 text-xs text-red-600"
                              }, toDisplayString(rowErrors.value[application.id]), 1)) : createCommentVNode("", true)
                            ], 64)) : application.catatan_admin ? (openBlock(), createBlock("p", {
                              key: 1,
                              class: "mt-2 max-w-xs text-xs text-neutral-600"
                            }, [
                              createVNode("span", { class: "font-semibold" }, "Catatan:"),
                              createTextVNode(" " + toDisplayString(application.catatan_admin), 1)
                            ])) : createCommentVNode("", true)
                          ]),
                          createVNode("td", { class: "px-5 py-4 text-right align-top" }, [
                            createVNode("div", { class: "flex items-center justify-end gap-3" }, [
                              createVNode(unref(Link), {
                                href: _ctx.route("pengajuan.show", application.id),
                                class: "text-sm font-semibold text-primary-600 hover:text-primary-700"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(" Tinjau ")
                                ]),
                                _: 1
                              }, 8, ["href"]),
                              isActionable(application) ? (openBlock(), createBlock(_sfc_main$2, {
                                key: 0,
                                type: "button",
                                size: "sm",
                                "is-loading": savingId.value === application.id,
                                disabled: savingId.value !== null,
                                onClick: ($event) => updateApplicationStatus(application)
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(savingId.value === application.id ? "Menyimpan..." : "Simpan"), 1)
                                ]),
                                _: 2
                              }, 1032, ["is-loading", "disabled", "onClick"])) : createCommentVNode("", true)
                            ])
                          ])
                        ]);
                      }), 128)),
                      applications.value.data.length === 0 ? (openBlock(), createBlock("tr", { key: 0 }, [
                        createVNode("td", {
                          colspan: "4",
                          class: "px-5 py-12 text-center text-sm text-neutral-500"
                        }, " Tidak ada pengajuan yang sesuai filter. ")
                      ])) : createCommentVNode("", true)
                    ])
                  ])
                ]),
                applications.value.last_page > 1 ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "flex justify-center pt-2"
                }, [
                  createVNode(_sfc_main$3, {
                    links: applications.value.links
                  }, null, 8, ["links"])
                ])) : createCommentVNode("", true)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Pengajuan/AdminIndex.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
