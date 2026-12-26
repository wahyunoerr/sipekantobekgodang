import { defineComponent, computed, ref, watch, unref, withCtx, createTextVNode, toDisplayString, openBlock, createBlock, createVNode, createCommentVNode, Fragment, renderList, withModifiers, withDirectives, vModelText, vModelSelect, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderAttr, ssrRenderClass, ssrInterpolate, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from "vue/server-renderer";
import { usePage, Head, Link, router } from "@inertiajs/vue3";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-BTS35VOl.js";
import { _ as _sfc_main$3 } from "./Pagination-CP8cZJfo.js";
import { _ as _sfc_main$2 } from "./BaseButton-Be2AQ8dW.js";
import { _ as _sfc_main$4 } from "./BaseModal-CpelXE2x.js";
import { s as statusPresentation, f as formatSubmissionDate, a as statusLabels } from "./presentation-BQSfbNcE.js";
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
    const currentStatusFilter = computed(() => filters.value.status || "active");
    const hasActiveFilter = computed(() => {
      var _a;
      return selectedStatus.value !== "active" || Boolean(searchQuery.value.trim()) || Boolean(filters.value.status && filters.value.status !== "active") || Boolean((_a = filters.value.q) == null ? void 0 : _a.trim());
    });
    const exportCsvUrl = computed(() => {
      var _a;
      return route("admin.pengajuan.export", {
        status: currentStatusFilter.value,
        q: ((_a = filters.value.q) == null ? void 0 : _a.trim()) || void 0
      });
    });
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
    const pendingChange = ref(null);
    const dirtyRowIds = /* @__PURE__ */ new Set();
    const rowBaselineStatus = /* @__PURE__ */ new Map();
    const getStatusOptions = (status) => {
      if (status === "revision") {
        return [
          { value: "processing", label: "Lanjutkan Diproses" },
          { value: "rejected", label: "Ditolak" }
        ];
      }
      return [
        { value: "revision", label: "Perlu Revisi" },
        { value: "approved", label: "Disetujui" },
        { value: "rejected", label: "Ditolak" }
      ];
    };
    const getDefaultNextStatus = (status) => {
      return status === "revision" ? "processing" : "approved";
    };
    const markRowDirty = (applicationId) => {
      dirtyRowIds.add(applicationId);
    };
    watch(
      () => applications.value.data,
      (items) => {
        const nextStatusMap = {};
        const nextNotesMap = {};
        const activeIds = /* @__PURE__ */ new Set();
        for (const item of items) {
          activeIds.add(item.id);
          const previousStatus = rowBaselineStatus.get(item.id);
          const statusChanged = previousStatus !== void 0 && previousStatus !== item.status;
          if (dirtyRowIds.has(item.id) && !statusChanged && Object.prototype.hasOwnProperty.call(statusMap.value, item.id)) {
            nextStatusMap[item.id] = statusMap.value[item.id];
            nextNotesMap[item.id] = notesMap.value[item.id] ?? "";
          } else {
            dirtyRowIds.delete(item.id);
            nextStatusMap[item.id] = getDefaultNextStatus(item.status);
            nextNotesMap[item.id] = item.status === "submitted" ? "" : item.catatan_admin ?? "";
          }
          rowBaselineStatus.set(item.id, item.status);
        }
        for (const trackedId of Array.from(rowBaselineStatus.keys())) {
          if (!activeIds.has(trackedId)) {
            rowBaselineStatus.delete(trackedId);
            dirtyRowIds.delete(trackedId);
          }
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
      { value: "revision", label: "Perlu Revisi", count: statusCounts.value.revision },
      { value: "approved", label: "Disetujui", count: statusCounts.value.approved },
      { value: "rejected", label: "Ditolak", count: statusCounts.value.rejected }
    ]);
    const isActionable = (application) => {
      return ["submitted", "processing", "revision"].includes(application.status);
    };
    const hasInlineDecisionForm = (application) => {
      return application.status === "processing" || application.status === "revision";
    };
    const getApplicantName = (application) => {
      var _a, _b;
      return ((_a = application.user) == null ? void 0 : _a.name) || ((_b = application.data_pemohon) == null ? void 0 : _b.nama) || "Pemohon tidak tersedia";
    };
    const getApplicantNik = (application) => {
      var _a, _b;
      return ((_a = application.user) == null ? void 0 : _a.nik) || ((_b = application.data_pemohon) == null ? void 0 : _b.nik) || "-";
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
    const resetFilters = () => {
      selectedStatus.value = "active";
      searchQuery.value = "";
      applyFilters();
    };
    const requestStartProcessing = (application) => {
      if (savingId.value !== null) {
        return;
      }
      rowErrors.value[application.id] = "";
      pendingChange.value = {
        application,
        nextStatus: "processing",
        note: ""
      };
    };
    const requestStatusUpdate = (application) => {
      if (savingId.value !== null || !hasInlineDecisionForm(application)) {
        return;
      }
      const nextStatus = statusMap.value[application.id];
      const nextNote = (notesMap.value[application.id] ?? "").trim();
      if ((nextStatus === "rejected" || nextStatus === "revision") && !nextNote) {
        rowErrors.value[application.id] = nextStatus === "rejected" ? "Alasan penolakan wajib diisi." : "Catatan revisi wajib diisi.";
        return;
      }
      rowErrors.value[application.id] = "";
      pendingChange.value = {
        application,
        nextStatus,
        note: nextNote
      };
    };
    const confirmPendingStatusChange = () => {
      if (!pendingChange.value || savingId.value !== null) {
        return;
      }
      const { application, nextStatus, note } = pendingChange.value;
      pendingChange.value = null;
      savingId.value = application.id;
      router.patch(
        route("admin.pengajuan.status", application.id),
        {
          status: nextStatus,
          catatan_admin: note || null
        },
        {
          preserveScroll: true,
          onSuccess: () => {
            dirtyRowIds.delete(application.id);
            rowErrors.value[application.id] = "";
          },
          onError: (responseErrors) => {
            rowErrors.value[application.id] = Object.values(responseErrors).flat().join(" ") || "Gagal memperbarui status pengajuan.";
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
            _push2(`<div class="space-y-5"${_scopeId}><div class="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between"${_scopeId}><div class="flex flex-wrap gap-2" role="tablist" aria-label="Filter status antrean"${_scopeId}><!--[-->`);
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
            _push2(`<!--]--></div><div class="flex flex-col gap-2 sm:flex-row sm:items-center xl:w-auto"${_scopeId}><form class="flex w-full gap-2 xl:w-auto"${_scopeId}><div class="relative flex-1 xl:w-72"${_scopeId}><input${ssrRenderAttr("value", searchQuery.value)} type="search" class="input-base py-2 pr-8 text-sm" placeholder="Cari nama, NIK, nomor surat..." aria-label="Cari pengajuan"${_scopeId}></div>`);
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
            _push2(`</form><a${ssrRenderAttr("href", exportCsvUrl.value)} class="btn-outline btn-sm shrink-0 text-center"${_scopeId}> Ekspor CSV </a></div></div><div class="space-y-3 lg:hidden"${_scopeId}><!--[-->`);
            ssrRenderList(applications.value.data, (application) => {
              var _a, _b, _c;
              _push2(`<article class="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm"${_scopeId}><div class="flex items-start justify-between gap-2"${_scopeId}><div class="min-w-0"${_scopeId}><p class="font-bold text-neutral-900"${_scopeId}>${ssrInterpolate(getApplicantName(application))}</p><p class="mt-0.5 font-mono text-xs text-neutral-500"${_scopeId}>NIK: ${ssrInterpolate(getApplicantNik(application))}</p><p class="mt-1 text-sm text-neutral-600"${_scopeId}>${ssrInterpolate((_a = application.jenis_surat) == null ? void 0 : _a.name)}</p></div><span class="${ssrRenderClass([
                ((_b = unref(statusPresentation)[application.status]) == null ? void 0 : _b.classes) || "bg-neutral-100 text-neutral-700",
                "shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold"
              ])}"${_scopeId}>${ssrInterpolate(((_c = unref(statusPresentation)[application.status]) == null ? void 0 : _c.label) || application.status)}</span></div><div class="mt-2 flex flex-wrap items-center gap-2 text-xs text-neutral-500"${_scopeId}>`);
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
              if (application.status === "submitted") {
                _push2(`<!--[-->`);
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
                  onClick: ($event) => requestStartProcessing(application)
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(savingId.value === application.id ? "Memproses..." : "Mulai Diproses")}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(savingId.value === application.id ? "Memproses..." : "Mulai Diproses"), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`<!--]-->`);
              } else if (hasInlineDecisionForm(application)) {
                _push2(`<!--[--><select aria-label="Pilih tindak lanjut status pengajuan" class="input-base mt-4 py-2 text-sm"${ssrIncludeBooleanAttr(savingId.value === application.id) ? " disabled" : ""}${_scopeId}><!--[-->`);
                ssrRenderList(getStatusOptions(application.status), (option) => {
                  _push2(`<option${ssrRenderAttr("value", option.value)}${ssrIncludeBooleanAttr(Array.isArray(statusMap.value[application.id]) ? ssrLooseContain(statusMap.value[application.id], option.value) : ssrLooseEqual(statusMap.value[application.id], option.value)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(option.label)}</option>`);
                });
                _push2(`<!--]--></select><textarea${ssrRenderAttr("aria-label", `Catatan admin untuk ${getApplicantName(application)}`)} class="input-base mt-3 text-sm" rows="2"${ssrIncludeBooleanAttr(savingId.value === application.id) ? " disabled" : ""}${ssrRenderAttr(
                  "placeholder",
                  statusMap.value[application.id] === "approved" || statusMap.value[application.id] === "processing" ? "Catatan admin (opsional)" : "Catatan alasan wajib diisi"
                )}${_scopeId}>${ssrInterpolate(notesMap.value[application.id])}</textarea>`);
                if (rowErrors.value[application.id]) {
                  _push2(`<p role="alert" class="mt-2 text-sm text-red-600"${_scopeId}>${ssrInterpolate(rowErrors.value[application.id])}</p>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(ssrRenderComponent(_sfc_main$2, {
                  type: "button",
                  size: "sm",
                  variant: statusMap.value[application.id] === "rejected" ? "danger" : "primary",
                  "additional-class": "mt-3 w-full",
                  "is-loading": savingId.value === application.id,
                  disabled: savingId.value !== null,
                  onClick: ($event) => requestStatusUpdate(application)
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
            _push2(`</div><div class="hidden overflow-x-auto rounded-xl border border-neutral-200 bg-white shadow-sm lg:block"${_scopeId}><table class="min-w-full divide-y divide-neutral-200"${_scopeId}><thead class="bg-neutral-50 text-left text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}><tr${_scopeId}><th class="px-5 py-3"${_scopeId}>Pemohon &amp; Nomor Surat</th><th class="px-5 py-3"${_scopeId}>Jenis Surat</th><th class="px-5 py-3"${_scopeId}>Status &amp; Tindak Lanjut</th><th class="px-5 py-3 text-right"${_scopeId}>Aksi</th></tr></thead><tbody class="divide-y divide-neutral-100"${_scopeId}><!--[-->`);
            ssrRenderList(applications.value.data, (application) => {
              var _a, _b, _c;
              _push2(`<tr class="hover:bg-neutral-50/70"${_scopeId}><td class="px-5 py-4 align-top"${_scopeId}><p class="font-semibold text-neutral-900"${_scopeId}>${ssrInterpolate(getApplicantName(application))}</p><p class="mt-0.5 font-mono text-xs text-neutral-500"${_scopeId}> NIK: ${ssrInterpolate(getApplicantNik(application))}</p>`);
              if (application.nomor_surat) {
                _push2(`<p class="mt-1 inline-block rounded bg-neutral-100 px-2 py-0.5 font-mono text-xs text-neutral-700"${_scopeId}>${ssrInterpolate(application.nomor_surat)}</p>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<p class="mt-1 text-xs text-neutral-500"${_scopeId}> Dikirim ${ssrInterpolate(unref(formatSubmissionDate)(application.submitted_at || application.created_at, true))}</p></td><td class="px-5 py-4 align-top text-sm text-neutral-800"${_scopeId}>${ssrInterpolate((_a = application.jenis_surat) == null ? void 0 : _a.name)}</td><td class="px-5 py-4 align-top"${_scopeId}><span class="${ssrRenderClass([
                ((_b = unref(statusPresentation)[application.status]) == null ? void 0 : _b.classes) || "bg-neutral-100 text-neutral-700",
                "inline-flex rounded-full px-2.5 py-1 text-xs font-semibold"
              ])}"${_scopeId}>${ssrInterpolate(((_c = unref(statusPresentation)[application.status]) == null ? void 0 : _c.label) || application.status)}</span>`);
              if (application.status === "submitted" && rowErrors.value[application.id]) {
                _push2(`<p role="alert" class="mt-2 max-w-xs text-xs text-red-600"${_scopeId}>${ssrInterpolate(rowErrors.value[application.id])}</p>`);
              } else if (hasInlineDecisionForm(application)) {
                _push2(`<!--[--><select aria-label="Pilih tindak lanjut status pengajuan" class="input-base mt-2.5 max-w-[220px] py-2 text-sm"${ssrIncludeBooleanAttr(savingId.value === application.id) ? " disabled" : ""}${_scopeId}><!--[-->`);
                ssrRenderList(getStatusOptions(application.status), (option) => {
                  _push2(`<option${ssrRenderAttr("value", option.value)}${ssrIncludeBooleanAttr(Array.isArray(statusMap.value[application.id]) ? ssrLooseContain(statusMap.value[application.id], option.value) : ssrLooseEqual(statusMap.value[application.id], option.value)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(option.label)}</option>`);
                });
                _push2(`<!--]--></select><textarea${ssrRenderAttr("aria-label", `Catatan admin untuk ${getApplicantName(application)}`)} class="input-base mt-2 max-w-xs text-sm" rows="2"${ssrIncludeBooleanAttr(savingId.value === application.id) ? " disabled" : ""}${ssrRenderAttr(
                  "placeholder",
                  statusMap.value[application.id] === "approved" || statusMap.value[application.id] === "processing" ? "Catatan admin (opsional)" : "Catatan alasan wajib diisi"
                )}${_scopeId}>${ssrInterpolate(notesMap.value[application.id])}</textarea>`);
                if (rowErrors.value[application.id]) {
                  _push2(`<p role="alert" class="mt-2 text-xs text-red-600"${_scopeId}>${ssrInterpolate(rowErrors.value[application.id])}</p>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`<!--]-->`);
              } else if (!isActionable(application) && application.catatan_admin) {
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
                    _push3(`${ssrInterpolate(isActionable(application) ? "Tinjau" : "Lihat detail")}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(isActionable(application) ? "Tinjau" : "Lihat detail"), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              if (application.status === "submitted") {
                _push2(ssrRenderComponent(_sfc_main$2, {
                  type: "button",
                  size: "sm",
                  "is-loading": savingId.value === application.id,
                  disabled: savingId.value !== null,
                  onClick: ($event) => requestStartProcessing(application)
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(savingId.value === application.id ? "Memproses..." : "Mulai Diproses")}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(savingId.value === application.id ? "Memproses..." : "Mulai Diproses"), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
              } else if (hasInlineDecisionForm(application)) {
                _push2(ssrRenderComponent(_sfc_main$2, {
                  type: "button",
                  size: "sm",
                  variant: statusMap.value[application.id] === "rejected" ? "danger" : "primary",
                  "is-loading": savingId.value === application.id,
                  disabled: savingId.value !== null,
                  onClick: ($event) => requestStatusUpdate(application)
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
            _push2(ssrRenderComponent(_sfc_main$4, {
              show: Boolean(pendingChange.value),
              "max-width": "md",
              onClose: ($event) => pendingChange.value = null
            }, {
              header: withCtx((_2, _push3, _parent3, _scopeId2) => {
                var _a, _b, _c, _d;
                if (_push3) {
                  _push3(`<h2 class="text-lg font-semibold text-neutral-900"${_scopeId2}> Konfirmasi perubahan status: ${ssrInterpolate(unref(statusLabels)[((_a = pendingChange.value) == null ? void 0 : _a.nextStatus) || ""] || ((_b = pendingChange.value) == null ? void 0 : _b.nextStatus))}</h2>`);
                } else {
                  return [
                    createVNode("h2", { class: "text-lg font-semibold text-neutral-900" }, " Konfirmasi perubahan status: " + toDisplayString(unref(statusLabels)[((_c = pendingChange.value) == null ? void 0 : _c.nextStatus) || ""] || ((_d = pendingChange.value) == null ? void 0 : _d.nextStatus)), 1)
                  ];
                }
              }),
              footer: withCtx((_2, _push3, _parent3, _scopeId2) => {
                var _a, _b;
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$2, {
                    type: "button",
                    variant: "secondary",
                    onClick: ($event) => pendingChange.value = null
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
                    variant: ((_a = pendingChange.value) == null ? void 0 : _a.nextStatus) === "rejected" ? "danger" : "primary",
                    "is-loading": savingId.value !== null,
                    onClick: confirmPendingStatusChange
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(` Ya, Simpan `);
                      } else {
                        return [
                          createTextVNode(" Ya, Simpan ")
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
                      onClick: ($event) => pendingChange.value = null
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Batal ")
                      ]),
                      _: 1
                    }, 8, ["onClick"]),
                    createVNode(_sfc_main$2, {
                      type: "button",
                      variant: ((_b = pendingChange.value) == null ? void 0 : _b.nextStatus) === "rejected" ? "danger" : "primary",
                      "is-loading": savingId.value !== null,
                      onClick: confirmPendingStatusChange
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Ya, Simpan ")
                      ]),
                      _: 1
                    }, 8, ["variant", "is-loading"])
                  ];
                }
              }),
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                var _a, _b;
                if (_push3) {
                  if (pendingChange.value) {
                    _push3(`<div class="space-y-3 text-sm leading-6 text-neutral-600"${_scopeId2}><p${_scopeId2}> Pengajuan <strong${_scopeId2}>${ssrInterpolate((_a = pendingChange.value.application.jenis_surat) == null ? void 0 : _a.name)}</strong> atas nama <strong${_scopeId2}>${ssrInterpolate(getApplicantName(pendingChange.value.application))}</strong> akan diubah menjadi <strong${_scopeId2}>${ssrInterpolate(unref(statusLabels)[pendingChange.value.nextStatus] || pendingChange.value.nextStatus)}</strong>. </p>`);
                    if (pendingChange.value.nextStatus === "approved" || pendingChange.value.nextStatus === "rejected") {
                      _push3(`<p class="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900"${_scopeId2}> Keputusan ini bersifat final dan tidak dapat dikembalikan ke antrean proses. </p>`);
                    } else {
                      _push3(`<!---->`);
                    }
                    if (pendingChange.value.note) {
                      _push3(`<p class="rounded-lg bg-neutral-50 p-3 text-xs text-neutral-700"${_scopeId2}><strong${_scopeId2}>Catatan:</strong> ${ssrInterpolate(pendingChange.value.note)}</p>`);
                    } else {
                      _push3(`<!---->`);
                    }
                    _push3(`</div>`);
                  } else {
                    _push3(`<!---->`);
                  }
                } else {
                  return [
                    pendingChange.value ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "space-y-3 text-sm leading-6 text-neutral-600"
                    }, [
                      createVNode("p", null, [
                        createTextVNode(" Pengajuan "),
                        createVNode("strong", null, toDisplayString((_b = pendingChange.value.application.jenis_surat) == null ? void 0 : _b.name), 1),
                        createTextVNode(" atas nama "),
                        createVNode("strong", null, toDisplayString(getApplicantName(pendingChange.value.application)), 1),
                        createTextVNode(" akan diubah menjadi "),
                        createVNode("strong", null, toDisplayString(unref(statusLabels)[pendingChange.value.nextStatus] || pendingChange.value.nextStatus), 1),
                        createTextVNode(". ")
                      ]),
                      pendingChange.value.nextStatus === "approved" || pendingChange.value.nextStatus === "rejected" ? (openBlock(), createBlock("p", {
                        key: 0,
                        class: "rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900"
                      }, " Keputusan ini bersifat final dan tidak dapat dikembalikan ke antrean proses. ")) : createCommentVNode("", true),
                      pendingChange.value.note ? (openBlock(), createBlock("p", {
                        key: 1,
                        class: "rounded-lg bg-neutral-50 p-3 text-xs text-neutral-700"
                      }, [
                        createVNode("strong", null, "Catatan:"),
                        createTextVNode(" " + toDisplayString(pendingChange.value.note), 1)
                      ])) : createCommentVNode("", true)
                    ])) : createCommentVNode("", true)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode("div", { class: "space-y-5" }, [
                createVNode("div", { class: "flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between" }, [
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
                  createVNode("div", { class: "flex flex-col gap-2 sm:flex-row sm:items-center xl:w-auto" }, [
                    createVNode("form", {
                      class: "flex w-full gap-2 xl:w-auto",
                      onSubmit: withModifiers(submitSearch, ["prevent"])
                    }, [
                      createVNode("div", { class: "relative flex-1 xl:w-72" }, [
                        withDirectives(createVNode("input", {
                          "onUpdate:modelValue": ($event) => searchQuery.value = $event,
                          type: "search",
                          class: "input-base py-2 pr-8 text-sm",
                          placeholder: "Cari nama, NIK, nomor surat...",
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
                    ], 32),
                    createVNode("a", {
                      href: exportCsvUrl.value,
                      class: "btn-outline btn-sm shrink-0 text-center"
                    }, " Ekspor CSV ", 8, ["href"])
                  ])
                ]),
                createVNode("div", { class: "space-y-3 lg:hidden" }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(applications.value.data, (application) => {
                    var _a, _b, _c;
                    return openBlock(), createBlock("article", {
                      key: application.id,
                      class: "rounded-xl border border-neutral-200 bg-white p-4 shadow-sm"
                    }, [
                      createVNode("div", { class: "flex items-start justify-between gap-2" }, [
                        createVNode("div", { class: "min-w-0" }, [
                          createVNode("p", { class: "font-bold text-neutral-900" }, toDisplayString(getApplicantName(application)), 1),
                          createVNode("p", { class: "mt-0.5 font-mono text-xs text-neutral-500" }, "NIK: " + toDisplayString(getApplicantNik(application)), 1),
                          createVNode("p", { class: "mt-1 text-sm text-neutral-600" }, toDisplayString((_a = application.jenis_surat) == null ? void 0 : _a.name), 1)
                        ]),
                        createVNode("span", {
                          class: [
                            "shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold",
                            ((_b = unref(statusPresentation)[application.status]) == null ? void 0 : _b.classes) || "bg-neutral-100 text-neutral-700"
                          ]
                        }, toDisplayString(((_c = unref(statusPresentation)[application.status]) == null ? void 0 : _c.label) || application.status), 3)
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
                      application.status === "submitted" ? (openBlock(), createBlock(Fragment, { key: 1 }, [
                        rowErrors.value[application.id] ? (openBlock(), createBlock("p", {
                          key: 0,
                          role: "alert",
                          class: "mt-2 text-sm text-red-600"
                        }, toDisplayString(rowErrors.value[application.id]), 1)) : createCommentVNode("", true),
                        createVNode(_sfc_main$2, {
                          type: "button",
                          size: "sm",
                          "additional-class": "mt-3 w-full",
                          "is-loading": savingId.value === application.id,
                          disabled: savingId.value !== null,
                          onClick: ($event) => requestStartProcessing(application)
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(savingId.value === application.id ? "Memproses..." : "Mulai Diproses"), 1)
                          ]),
                          _: 2
                        }, 1032, ["is-loading", "disabled", "onClick"])
                      ], 64)) : hasInlineDecisionForm(application) ? (openBlock(), createBlock(Fragment, { key: 2 }, [
                        withDirectives(createVNode("select", {
                          "onUpdate:modelValue": ($event) => statusMap.value[application.id] = $event,
                          "aria-label": "Pilih tindak lanjut status pengajuan",
                          class: "input-base mt-4 py-2 text-sm",
                          disabled: savingId.value === application.id,
                          onChange: ($event) => markRowDirty(application.id)
                        }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(getStatusOptions(application.status), (option) => {
                            return openBlock(), createBlock("option", {
                              key: option.value,
                              value: option.value
                            }, toDisplayString(option.label), 9, ["value"]);
                          }), 128))
                        ], 40, ["onUpdate:modelValue", "disabled", "onChange"]), [
                          [vModelSelect, statusMap.value[application.id]]
                        ]),
                        withDirectives(createVNode("textarea", {
                          "onUpdate:modelValue": ($event) => notesMap.value[application.id] = $event,
                          "aria-label": `Catatan admin untuk ${getApplicantName(application)}`,
                          class: "input-base mt-3 text-sm",
                          rows: "2",
                          disabled: savingId.value === application.id,
                          placeholder: statusMap.value[application.id] === "approved" || statusMap.value[application.id] === "processing" ? "Catatan admin (opsional)" : "Catatan alasan wajib diisi",
                          onInput: ($event) => markRowDirty(application.id)
                        }, null, 40, ["onUpdate:modelValue", "aria-label", "disabled", "placeholder", "onInput"]), [
                          [vModelText, notesMap.value[application.id]]
                        ]),
                        rowErrors.value[application.id] ? (openBlock(), createBlock("p", {
                          key: 0,
                          role: "alert",
                          class: "mt-2 text-sm text-red-600"
                        }, toDisplayString(rowErrors.value[application.id]), 1)) : createCommentVNode("", true),
                        createVNode(_sfc_main$2, {
                          type: "button",
                          size: "sm",
                          variant: statusMap.value[application.id] === "rejected" ? "danger" : "primary",
                          "additional-class": "mt-3 w-full",
                          "is-loading": savingId.value === application.id,
                          disabled: savingId.value !== null,
                          onClick: ($event) => requestStatusUpdate(application)
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(savingId.value === application.id ? "Menyimpan..." : "Simpan status"), 1)
                          ]),
                          _: 2
                        }, 1032, ["variant", "is-loading", "disabled", "onClick"])
                      ], 64)) : createCommentVNode("", true)
                    ]);
                  }), 128)),
                  applications.value.data.length === 0 ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "rounded-xl border border-dashed border-neutral-300 bg-white py-12 text-center text-sm text-neutral-500"
                  }, " Tidak ada pengajuan yang sesuai filter. ")) : createCommentVNode("", true)
                ]),
                createVNode("div", { class: "hidden overflow-x-auto rounded-xl border border-neutral-200 bg-white shadow-sm lg:block" }, [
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
                        var _a, _b, _c;
                        return openBlock(), createBlock("tr", {
                          key: application.id,
                          class: "hover:bg-neutral-50/70"
                        }, [
                          createVNode("td", { class: "px-5 py-4 align-top" }, [
                            createVNode("p", { class: "font-semibold text-neutral-900" }, toDisplayString(getApplicantName(application)), 1),
                            createVNode("p", { class: "mt-0.5 font-mono text-xs text-neutral-500" }, " NIK: " + toDisplayString(getApplicantNik(application)), 1),
                            application.nomor_surat ? (openBlock(), createBlock("p", {
                              key: 0,
                              class: "mt-1 inline-block rounded bg-neutral-100 px-2 py-0.5 font-mono text-xs text-neutral-700"
                            }, toDisplayString(application.nomor_surat), 1)) : createCommentVNode("", true),
                            createVNode("p", { class: "mt-1 text-xs text-neutral-500" }, " Dikirim " + toDisplayString(unref(formatSubmissionDate)(application.submitted_at || application.created_at, true)), 1)
                          ]),
                          createVNode("td", { class: "px-5 py-4 align-top text-sm text-neutral-800" }, toDisplayString((_a = application.jenis_surat) == null ? void 0 : _a.name), 1),
                          createVNode("td", { class: "px-5 py-4 align-top" }, [
                            createVNode("span", {
                              class: [
                                "inline-flex rounded-full px-2.5 py-1 text-xs font-semibold",
                                ((_b = unref(statusPresentation)[application.status]) == null ? void 0 : _b.classes) || "bg-neutral-100 text-neutral-700"
                              ]
                            }, toDisplayString(((_c = unref(statusPresentation)[application.status]) == null ? void 0 : _c.label) || application.status), 3),
                            application.status === "submitted" && rowErrors.value[application.id] ? (openBlock(), createBlock("p", {
                              key: 0,
                              role: "alert",
                              class: "mt-2 max-w-xs text-xs text-red-600"
                            }, toDisplayString(rowErrors.value[application.id]), 1)) : hasInlineDecisionForm(application) ? (openBlock(), createBlock(Fragment, { key: 1 }, [
                              withDirectives(createVNode("select", {
                                "onUpdate:modelValue": ($event) => statusMap.value[application.id] = $event,
                                "aria-label": "Pilih tindak lanjut status pengajuan",
                                class: "input-base mt-2.5 max-w-[220px] py-2 text-sm",
                                disabled: savingId.value === application.id,
                                onChange: ($event) => markRowDirty(application.id)
                              }, [
                                (openBlock(true), createBlock(Fragment, null, renderList(getStatusOptions(application.status), (option) => {
                                  return openBlock(), createBlock("option", {
                                    key: option.value,
                                    value: option.value
                                  }, toDisplayString(option.label), 9, ["value"]);
                                }), 128))
                              ], 40, ["onUpdate:modelValue", "disabled", "onChange"]), [
                                [vModelSelect, statusMap.value[application.id]]
                              ]),
                              withDirectives(createVNode("textarea", {
                                "onUpdate:modelValue": ($event) => notesMap.value[application.id] = $event,
                                "aria-label": `Catatan admin untuk ${getApplicantName(application)}`,
                                class: "input-base mt-2 max-w-xs text-sm",
                                rows: "2",
                                disabled: savingId.value === application.id,
                                placeholder: statusMap.value[application.id] === "approved" || statusMap.value[application.id] === "processing" ? "Catatan admin (opsional)" : "Catatan alasan wajib diisi",
                                onInput: ($event) => markRowDirty(application.id)
                              }, null, 40, ["onUpdate:modelValue", "aria-label", "disabled", "placeholder", "onInput"]), [
                                [vModelText, notesMap.value[application.id]]
                              ]),
                              rowErrors.value[application.id] ? (openBlock(), createBlock("p", {
                                key: 0,
                                role: "alert",
                                class: "mt-2 text-xs text-red-600"
                              }, toDisplayString(rowErrors.value[application.id]), 1)) : createCommentVNode("", true)
                            ], 64)) : !isActionable(application) && application.catatan_admin ? (openBlock(), createBlock("p", {
                              key: 2,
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
                                  createTextVNode(toDisplayString(isActionable(application) ? "Tinjau" : "Lihat detail"), 1)
                                ]),
                                _: 2
                              }, 1032, ["href"]),
                              application.status === "submitted" ? (openBlock(), createBlock(_sfc_main$2, {
                                key: 0,
                                type: "button",
                                size: "sm",
                                "is-loading": savingId.value === application.id,
                                disabled: savingId.value !== null,
                                onClick: ($event) => requestStartProcessing(application)
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(savingId.value === application.id ? "Memproses..." : "Mulai Diproses"), 1)
                                ]),
                                _: 2
                              }, 1032, ["is-loading", "disabled", "onClick"])) : hasInlineDecisionForm(application) ? (openBlock(), createBlock(_sfc_main$2, {
                                key: 1,
                                type: "button",
                                size: "sm",
                                variant: statusMap.value[application.id] === "rejected" ? "danger" : "primary",
                                "is-loading": savingId.value === application.id,
                                disabled: savingId.value !== null,
                                onClick: ($event) => requestStatusUpdate(application)
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(savingId.value === application.id ? "Menyimpan..." : "Simpan"), 1)
                                ]),
                                _: 2
                              }, 1032, ["variant", "is-loading", "disabled", "onClick"])) : createCommentVNode("", true)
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
              ]),
              createVNode(_sfc_main$4, {
                show: Boolean(pendingChange.value),
                "max-width": "md",
                onClose: ($event) => pendingChange.value = null
              }, {
                header: withCtx(() => {
                  var _a, _b;
                  return [
                    createVNode("h2", { class: "text-lg font-semibold text-neutral-900" }, " Konfirmasi perubahan status: " + toDisplayString(unref(statusLabels)[((_a = pendingChange.value) == null ? void 0 : _a.nextStatus) || ""] || ((_b = pendingChange.value) == null ? void 0 : _b.nextStatus)), 1)
                  ];
                }),
                footer: withCtx(() => {
                  var _a;
                  return [
                    createVNode(_sfc_main$2, {
                      type: "button",
                      variant: "secondary",
                      onClick: ($event) => pendingChange.value = null
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Batal ")
                      ]),
                      _: 1
                    }, 8, ["onClick"]),
                    createVNode(_sfc_main$2, {
                      type: "button",
                      variant: ((_a = pendingChange.value) == null ? void 0 : _a.nextStatus) === "rejected" ? "danger" : "primary",
                      "is-loading": savingId.value !== null,
                      onClick: confirmPendingStatusChange
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Ya, Simpan ")
                      ]),
                      _: 1
                    }, 8, ["variant", "is-loading"])
                  ];
                }),
                default: withCtx(() => {
                  var _a;
                  return [
                    pendingChange.value ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "space-y-3 text-sm leading-6 text-neutral-600"
                    }, [
                      createVNode("p", null, [
                        createTextVNode(" Pengajuan "),
                        createVNode("strong", null, toDisplayString((_a = pendingChange.value.application.jenis_surat) == null ? void 0 : _a.name), 1),
                        createTextVNode(" atas nama "),
                        createVNode("strong", null, toDisplayString(getApplicantName(pendingChange.value.application)), 1),
                        createTextVNode(" akan diubah menjadi "),
                        createVNode("strong", null, toDisplayString(unref(statusLabels)[pendingChange.value.nextStatus] || pendingChange.value.nextStatus), 1),
                        createTextVNode(". ")
                      ]),
                      pendingChange.value.nextStatus === "approved" || pendingChange.value.nextStatus === "rejected" ? (openBlock(), createBlock("p", {
                        key: 0,
                        class: "rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900"
                      }, " Keputusan ini bersifat final dan tidak dapat dikembalikan ke antrean proses. ")) : createCommentVNode("", true),
                      pendingChange.value.note ? (openBlock(), createBlock("p", {
                        key: 1,
                        class: "rounded-lg bg-neutral-50 p-3 text-xs text-neutral-700"
                      }, [
                        createVNode("strong", null, "Catatan:"),
                        createTextVNode(" " + toDisplayString(pendingChange.value.note), 1)
                      ])) : createCommentVNode("", true)
                    ])) : createCommentVNode("", true)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Pengajuan/AdminIndex.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
