import { defineComponent, computed, ref, watch, unref, withCtx, createTextVNode, openBlock, createBlock, createVNode, withModifiers, toDisplayString, createCommentVNode, withDirectives, vModelText, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrIncludeBooleanAttr } from "vue/server-renderer";
import { _ as _sfc_main$3 } from "./Pagination-CP8cZJfo.js";
import { _ as _sfc_main$2 } from "./BaseButton-Be2AQ8dW.js";
import { _ as _sfc_main$4 } from "./BaseModal-CpelXE2x.js";
import { t as toast } from "./useToast-CnMoWclk.js";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-BTS35VOl.js";
import { usePage, useForm, Head, Link, router } from "@inertiajs/vue3";
import "sweetalert2";
import "./presentation-BQSfbNcE.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Index",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const usersPaginator = computed(() => page.props.users);
    const users = computed(() => {
      var _a;
      return ((_a = usersPaginator.value) == null ? void 0 : _a.data) ?? [];
    });
    const currentUserId = computed(() => {
      var _a, _b;
      return ((_b = (_a = page.props.auth) == null ? void 0 : _a.user) == null ? void 0 : _b.id) ?? null;
    });
    const activeFilterQuery = computed(() => {
      var _a;
      return ((_a = page.props.filters) == null ? void 0 : _a.q) ?? "";
    });
    const searchQuery = ref(activeFilterQuery.value);
    const hasActiveFilter = computed(() => Boolean(activeFilterQuery.value || searchQuery.value.trim()));
    const exportExcelUrl = computed(
      () => route("users.export", activeFilterQuery.value ? { q: activeFilterQuery.value } : {})
    );
    const isImportModalOpen = ref(false);
    const importFileInputRef = ref(null);
    const localImportFileError = ref(null);
    const dismissedImportSummary = ref(false);
    const importForm = useForm({
      file: null
    });
    const visibleImportSummary = computed(() => {
      var _a;
      if (dismissedImportSummary.value) return null;
      return ((_a = page.props.flash) == null ? void 0 : _a.import_summary) ?? null;
    });
    const importFileError = computed(() => localImportFileError.value || importForm.errors.file || null);
    watch(
      () => {
        var _a;
        return (_a = page.props.flash) == null ? void 0 : _a.import_summary;
      },
      (nextSummary) => {
        if (nextSummary) {
          dismissedImportSummary.value = false;
        }
      }
    );
    const openImportModal = () => {
      localImportFileError.value = null;
      importForm.clearErrors();
      isImportModalOpen.value = true;
    };
    const closeImportModal = () => {
      if (importForm.processing) return;
      isImportModalOpen.value = false;
      localImportFileError.value = null;
      importForm.reset();
      importForm.clearErrors();
      if (importFileInputRef.value) {
        importFileInputRef.value.value = "";
      }
    };
    const dismissImportSummary = () => {
      dismissedImportSummary.value = true;
    };
    const handleImportFileChange = (event) => {
      var _a;
      const input = event.target;
      const selectedFile = ((_a = input.files) == null ? void 0 : _a[0]) ?? null;
      localImportFileError.value = null;
      importForm.clearErrors("file");
      if (!selectedFile) {
        importForm.file = null;
        return;
      }
      if (!selectedFile.name.toLowerCase().endsWith(".xlsx")) {
        localImportFileError.value = "Format berkas harus Excel (.xlsx).";
        importForm.file = null;
        input.value = "";
        return;
      }
      if (selectedFile.size > 5 * 1024 * 1024) {
        localImportFileError.value = "Ukuran berkas Excel maksimal 5 MB.";
        importForm.file = null;
        input.value = "";
        return;
      }
      importForm.file = selectedFile;
    };
    const submitImport = () => {
      if (!importForm.file || importForm.processing) return;
      importForm.post(route("users.import"), {
        forceFormData: true,
        preserveScroll: true,
        onSuccess: () => {
          isImportModalOpen.value = false;
          importForm.reset();
          if (importFileInputRef.value) {
            importFileInputRef.value.value = "";
          }
        }
      });
    };
    watch(activeFilterQuery, (nextQuery) => {
      searchQuery.value = nextQuery;
    });
    const getRowNumber = (index) => {
      var _a, _b;
      const currentPage = ((_a = usersPaginator.value) == null ? void 0 : _a.current_page) ?? 1;
      const perPage = ((_b = usersPaginator.value) == null ? void 0 : _b.per_page) ?? 10;
      return (currentPage - 1) * perPage + index + 1;
    };
    const getUserInitial = (user) => {
      return (user.name || "U").trim().charAt(0).toUpperCase();
    };
    const getUserAvatarColor = (user) => {
      const palette = [
        "bg-blue-100 text-blue-700",
        "bg-emerald-100 text-emerald-700",
        "bg-purple-100 text-purple-700",
        "bg-indigo-100 text-indigo-700",
        "bg-pink-100 text-pink-700",
        "bg-teal-100 text-teal-700"
      ];
      const seed = typeof user.id === "number" ? user.id : user.name.length;
      return palette[Math.abs(seed) % palette.length];
    };
    const maskNik = (nik) => {
      if (!nik) return "—";
      if (nik.length <= 3) return nik;
      return `${nik.substring(0, 3)}****`;
    };
    const getPrimaryRoleName = (user) => {
      return user.roles && user.roles.length > 0 ? user.roles[0].name : "Tanpa Peran";
    };
    const getRoleBadgeClass = (user) => {
      const roleName = getPrimaryRoleName(user).toLowerCase();
      if (roleName === "admin") return "badge-primary";
      if (roleName === "warga") return "badge-success";
      return "badge-neutral";
    };
    const isCurrentUser = (user) => {
      return currentUserId.value !== null && user.id === currentUserId.value;
    };
    const hasSubmissions = (user) => {
      return (user.pengajuans_count ?? 0) > 0;
    };
    const isDeleteDisabled = (user) => {
      return isCurrentUser(user) || hasSubmissions(user);
    };
    const getDeleteTooltip = (user) => {
      if (isCurrentUser(user)) return "Tidak dapat menghapus akun sendiri";
      if (hasSubmissions(user)) return "Pengguna masih memiliki riwayat pengajuan surat";
      return "Hapus Pengguna";
    };
    const getFirstErrorMessage = (errors, fallback) => {
      const value = errors.user ?? Object.values(errors)[0];
      if (Array.isArray(value)) return value[0] || fallback;
      return value || fallback;
    };
    const searchUsers = () => {
      const query = searchQuery.value.trim();
      router.get(route("users.index"), query ? { q: query } : {}, {
        preserveState: true,
        replace: true
      });
    };
    const resetSearch = () => {
      searchQuery.value = "";
      router.get(route("users.index"), {}, {
        preserveState: true,
        replace: true
      });
    };
    const deleteUser = async (user) => {
      if (isDeleteDisabled(user)) {
        toast.warning(getDeleteTooltip(user));
        return;
      }
      const result = await toast.confirm({
        title: "Hapus Pengguna?",
        text: `Pengguna "${user.name}" akan dihapus permanen.`,
        confirmButtonText: "Ya, Hapus",
        cancelButtonText: "Batal",
        icon: "warning"
      });
      if (!result.isConfirmed) return;
      router.delete(route("users.destroy", user.uuid), {
        preserveScroll: true,
        onError: (errors) => {
          toast.error(getFirstErrorMessage(errors, "Gagal menghapus pengguna. Silakan coba lagi."));
        }
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Manajemen Pengguna" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h1 class="section-title"${_scopeId}>Manajemen Pengguna</h1>`);
          } else {
            return [
              createVNode("h1", { class: "section-title" }, "Manajemen Pengguna")
            ];
          }
        }),
        description: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="section-subtitle"${_scopeId}>Kelola data akun pengguna dan hak akses sistem.</p>`);
          } else {
            return [
              createVNode("p", { class: "section-subtitle" }, "Kelola data akun pengguna dan hak akses sistem.")
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="space-y-6"${_scopeId}><div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"${_scopeId}><form class="relative flex w-full items-center gap-2 sm:max-w-md"${_scopeId}><div class="relative flex-1"${_scopeId}><input${ssrRenderAttr("value", searchQuery.value)} type="search" placeholder="Cari nama, email, atau NIK..." aria-label="Cari pengguna" class="input-base pl-10 pr-4 py-2.5"${_scopeId}><div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-400"${_scopeId}><svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35m1.35-5.65a7 7 0 11-14 0 7 7 0 0114 0z"${_scopeId}></path></svg></div></div>`);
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
            _push2(`</form><div class="flex flex-wrap items-center gap-2"${_scopeId}><a${ssrRenderAttr("href", exportExcelUrl.value)} class="btn-outline whitespace-nowrap py-2.5 px-4"${_scopeId}><svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V4"${_scopeId}></path></svg> Export Excel </a><button type="button" class="btn-secondary whitespace-nowrap py-2.5 px-4"${_scopeId}><svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M17 8l-5-5m0 0L7 8m5-5v12"${_scopeId}></path></svg> Import Warga </button>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("users.create"),
              class: "btn-primary whitespace-nowrap py-2.5 px-5"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId2}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"${_scopeId2}></path></svg> Tambah Pengguna `);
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
                    createTextVNode(" Tambah Pengguna ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div>`);
            if (visibleImportSummary.value) {
              _push2(`<div role="status" class="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm"${_scopeId}><div class="flex items-start justify-between gap-3"${_scopeId}><div class="space-y-1"${_scopeId}><h2 class="text-sm font-semibold text-neutral-900"${_scopeId}>Ringkasan Import Data Warga</h2><div class="flex flex-wrap items-center gap-3 text-xs font-medium"${_scopeId}><span class="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700"${_scopeId}>${ssrInterpolate(visibleImportSummary.value.created)} dibuat </span><span class="rounded-full bg-amber-50 px-2.5 py-1 text-amber-700"${_scopeId}>${ssrInterpolate(visibleImportSummary.value.skipped)} dilewati </span><span class="rounded-full bg-red-50 px-2.5 py-1 text-red-700"${_scopeId}>${ssrInterpolate(visibleImportSummary.value.failed)} gagal </span></div></div><button type="button" class="rounded-lg p-1 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700" aria-label="Tutup ringkasan import"${_scopeId}><svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"${_scopeId}></path></svg></button></div>`);
              if (visibleImportSummary.value.errors.length > 0) {
                _push2(`<ul class="mt-3 max-h-48 space-y-1 overflow-y-auto rounded-lg border border-neutral-100 bg-neutral-50 p-3 text-xs text-neutral-700"${_scopeId}><!--[-->`);
                ssrRenderList(visibleImportSummary.value.errors, (item, errorIndex) => {
                  _push2(`<li${_scopeId}><span class="font-semibold text-neutral-900"${_scopeId}>Baris ${ssrInterpolate(item.row)}:</span> ${ssrInterpolate(item.message)}</li>`);
                });
                _push2(`<!--]--></ul>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="space-y-3 md:hidden"${_scopeId}>`);
            if (users.value.length === 0) {
              _push2(`<div class="card-base px-5 py-10 text-center text-sm text-neutral-500"${_scopeId}> Tidak ada pengguna yang ditemukan. Coba ubah kata kunci pencarian Anda. </div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<!--[-->`);
            ssrRenderList(users.value, (user, index) => {
              _push2(`<article class="card-base space-y-3 p-4"${_scopeId}><div class="flex items-start justify-between gap-3"${_scopeId}><div class="flex min-w-0 items-center gap-3"${_scopeId}><div class="${ssrRenderClass([getUserAvatarColor(user), "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold"])}"${_scopeId}>${ssrInterpolate(getUserInitial(user))}</div><div class="min-w-0"${_scopeId}><p class="truncate text-sm font-semibold text-neutral-900"${_scopeId}>${ssrInterpolate(user.name)}</p><p class="truncate text-xs text-neutral-500"${_scopeId}>${ssrInterpolate(user.email || "-")}</p></div></div><span class="${ssrRenderClass(["shrink-0", getRoleBadgeClass(user)])}"${_scopeId}>${ssrInterpolate(getPrimaryRoleName(user))}</span></div><div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-600"${_scopeId}><span${_scopeId}>#${ssrInterpolate(getRowNumber(index))}</span><span${_scopeId}>NIK: ${ssrInterpolate(maskNik(user.nik))}</span>`);
              if (typeof user.pengajuans_count === "number") {
                _push2(`<span${_scopeId}>${ssrInterpolate(user.pengajuans_count)} pengajuan </span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div><div class="flex items-center justify-end gap-2 border-t border-neutral-100 pt-3"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("users.show", user.uuid),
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
                href: _ctx.route("users.edit", user.uuid),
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
              _push2(`<button type="button"${ssrIncludeBooleanAttr(isDeleteDisabled(user)) ? " disabled" : ""}${ssrRenderAttr("title", getDeleteTooltip(user))} class="${ssrRenderClass([
                isDeleteDisabled(user) ? "cursor-not-allowed border-neutral-200 text-neutral-300" : "border-red-200 text-red-600 hover:bg-red-50",
                "btn-sm rounded-lg border px-3 py-2 text-xs font-semibold transition-colors"
              ])}"${_scopeId}> Hapus </button></div></article>`);
            });
            _push2(`<!--]--></div><div class="card-base"${_scopeId}><div class="hidden overflow-x-auto md:block"${_scopeId}><table class="w-full text-left"${_scopeId}><thead${_scopeId}><tr class="border-b border-neutral-100 bg-neutral-50"${_scopeId}><th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}>No</th><th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}>Nama</th><th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}>Email</th><th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}>Peran</th><th class="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}>NIK</th><th class="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-neutral-500"${_scopeId}>Aksi</th></tr></thead><tbody class="divide-y divide-neutral-100"${_scopeId}>`);
            if (users.value.length === 0) {
              _push2(`<tr${_scopeId}><td colspan="6" class="px-6 py-12 text-center text-sm text-neutral-500"${_scopeId}> Tidak ada pengguna yang ditemukan. Coba ubah kata kunci pencarian Anda. </td></tr>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<!--[-->`);
            ssrRenderList(users.value, (user, index) => {
              _push2(`<tr class="group transition-colors hover:bg-neutral-50"${_scopeId}><td class="whitespace-nowrap px-6 py-4 text-sm text-neutral-500"${_scopeId}>${ssrInterpolate(getRowNumber(index))}</td><td class="px-6 py-4"${_scopeId}><div class="flex items-center gap-3"${_scopeId}><div class="${ssrRenderClass([getUserAvatarColor(user), "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold"])}"${_scopeId}>${ssrInterpolate(getUserInitial(user))}</div><span class="text-sm font-medium text-neutral-900 transition-colors group-hover:text-primary-600"${_scopeId}>${ssrInterpolate(user.name)}</span></div></td><td class="whitespace-nowrap px-6 py-4 text-sm text-neutral-700"${_scopeId}>${ssrInterpolate(user.email || "-")}</td><td class="whitespace-nowrap px-6 py-4"${_scopeId}><span class="${ssrRenderClass(getRoleBadgeClass(user))}"${_scopeId}>${ssrInterpolate(getPrimaryRoleName(user))}</span></td><td class="whitespace-nowrap px-6 py-4 text-sm text-neutral-700"${_scopeId}>${ssrInterpolate(maskNik(user.nik))}</td><td class="whitespace-nowrap px-6 py-4 text-right"${_scopeId}><div class="flex items-center justify-end gap-1.5"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("users.show", user.uuid),
                class: "inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-600 transition-colors hover:bg-primary-50 hover:text-primary-600",
                title: "Lihat Detail",
                "aria-label": "Lihat detail pengguna"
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
                href: _ctx.route("users.edit", user.uuid),
                class: "inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-600 transition-colors hover:bg-primary-50 hover:text-primary-600",
                title: "Ubah Pengguna",
                "aria-label": "Ubah pengguna"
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
              _push2(`<button type="button"${ssrIncludeBooleanAttr(isDeleteDisabled(user)) ? " disabled" : ""}${ssrRenderAttr("title", getDeleteTooltip(user))}${ssrRenderAttr("aria-label", getDeleteTooltip(user))} class="${ssrRenderClass([isDeleteDisabled(user) ? "cursor-not-allowed text-neutral-300" : "text-red-600 hover:bg-red-50 hover:text-red-700", "inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors"])}"${_scopeId}><svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"${_scopeId}></path></svg></button></div></td></tr>`);
            });
            _push2(`<!--]--></tbody></table></div>`);
            if (usersPaginator.value.links && usersPaginator.value.links.length > 3) {
              _push2(`<div class="flex flex-col items-center justify-between gap-3 border-t border-neutral-100 bg-neutral-50 px-6 py-4 sm:flex-row"${_scopeId}><p class="text-sm text-neutral-500"${_scopeId}> Menampilkan ${ssrInterpolate(usersPaginator.value.from ?? 0)}–${ssrInterpolate(usersPaginator.value.to ?? 0)} dari ${ssrInterpolate(usersPaginator.value.total ?? users.value.length)} pengguna </p>`);
              _push2(ssrRenderComponent(_sfc_main$3, {
                links: usersPaginator.value.links
              }, null, _parent2, _scopeId));
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div>`);
            _push2(ssrRenderComponent(_sfc_main$4, {
              show: isImportModalOpen.value,
              "max-width": "lg",
              onClose: closeImportModal
            }, {
              header: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div${_scopeId2}><h2 class="text-lg font-semibold text-neutral-900"${_scopeId2}>Import Data Warga (Excel)</h2><p class="mt-1 text-xs text-neutral-500"${_scopeId2}> Unggah berkas <strong${_scopeId2}>.xlsx</strong> untuk membuat akun warga secara massal. </p></div>`);
                } else {
                  return [
                    createVNode("div", null, [
                      createVNode("h2", { class: "text-lg font-semibold text-neutral-900" }, "Import Data Warga (Excel)"),
                      createVNode("p", { class: "mt-1 text-xs text-neutral-500" }, [
                        createTextVNode(" Unggah berkas "),
                        createVNode("strong", null, ".xlsx"),
                        createTextVNode(" untuk membuat akun warga secara massal. ")
                      ])
                    ])
                  ];
                }
              }),
              footer: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$2, {
                    type: "button",
                    variant: "ghost",
                    size: "sm",
                    disabled: unref(importForm).processing,
                    onClick: closeImportModal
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
                    type: "submit",
                    form: "import-warga-form",
                    variant: "primary",
                    size: "sm",
                    "is-loading": unref(importForm).processing,
                    disabled: unref(importForm).processing || !unref(importForm).file
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`${ssrInterpolate(unref(importForm).processing ? "Mengimpor..." : "Mulai Import")}`);
                      } else {
                        return [
                          createTextVNode(toDisplayString(unref(importForm).processing ? "Mengimpor..." : "Mulai Import"), 1)
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_sfc_main$2, {
                      type: "button",
                      variant: "ghost",
                      size: "sm",
                      disabled: unref(importForm).processing,
                      onClick: closeImportModal
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Batal ")
                      ]),
                      _: 1
                    }, 8, ["disabled"]),
                    createVNode(_sfc_main$2, {
                      type: "submit",
                      form: "import-warga-form",
                      variant: "primary",
                      size: "sm",
                      "is-loading": unref(importForm).processing,
                      disabled: unref(importForm).processing || !unref(importForm).file
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(importForm).processing ? "Mengimpor..." : "Mulai Import"), 1)
                      ]),
                      _: 1
                    }, 8, ["is-loading", "disabled"])
                  ];
                }
              }),
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<form id="import-warga-form" class="space-y-4"${_scopeId2}><div class="rounded-lg border border-primary-100 bg-primary-50/70 p-3.5 text-xs leading-5 text-primary-900"${_scopeId2}><ul class="list-disc space-y-1 pl-4"${_scopeId2}><li${_scopeId2}>Password default setiap akun baru adalah <strong${_scopeId2}>NIK (16 digit)</strong>.</li><li${_scopeId2}>Semua akun baru otomatis berperan <strong${_scopeId2}>warga</strong>.</li><li${_scopeId2}>NIK atau email yang sudah terdaftar akan <strong${_scopeId2}>dilewati</strong> (tidak menimpa akun lama).</li><li${_scopeId2}>Format wajib <strong${_scopeId2}>.xlsx</strong>, ukuran maksimal <strong${_scopeId2}>5 MB</strong>, hingga <strong${_scopeId2}>100 baris</strong> per unggahan.</li><li${_scopeId2}>Pastikan kolom <strong${_scopeId2}>nik</strong> dan <strong${_scopeId2}>nokk</strong> disimpan sebagai <strong${_scopeId2}>teks</strong> di Excel.</li></ul><a${ssrRenderAttr("href", _ctx.route("users.import.template"))} class="mt-3 inline-flex items-center font-semibold text-primary-700 underline underline-offset-2 hover:text-primary-800"${_scopeId2}> Unduh Template Excel (.xlsx) </a></div><div${_scopeId2}><label for="import-warga-file" class="mb-1.5 block text-sm font-medium text-neutral-700"${_scopeId2}> Pilih Berkas Excel (.xlsx) </label><input id="import-warga-file" type="file" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" class="block w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-700 file:mr-3 file:rounded-md file:border-0 file:bg-primary-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-primary-700 hover:file:bg-primary-100"${_scopeId2}>`);
                  if (importFileError.value) {
                    _push3(`<p role="alert" class="mt-1.5 text-xs text-red-600"${_scopeId2}>${ssrInterpolate(importFileError.value)}</p>`);
                  } else {
                    _push3(`<!---->`);
                  }
                  _push3(`</div></form>`);
                } else {
                  return [
                    createVNode("form", {
                      id: "import-warga-form",
                      class: "space-y-4",
                      onSubmit: withModifiers(submitImport, ["prevent"])
                    }, [
                      createVNode("div", { class: "rounded-lg border border-primary-100 bg-primary-50/70 p-3.5 text-xs leading-5 text-primary-900" }, [
                        createVNode("ul", { class: "list-disc space-y-1 pl-4" }, [
                          createVNode("li", null, [
                            createTextVNode("Password default setiap akun baru adalah "),
                            createVNode("strong", null, "NIK (16 digit)"),
                            createTextVNode(".")
                          ]),
                          createVNode("li", null, [
                            createTextVNode("Semua akun baru otomatis berperan "),
                            createVNode("strong", null, "warga"),
                            createTextVNode(".")
                          ]),
                          createVNode("li", null, [
                            createTextVNode("NIK atau email yang sudah terdaftar akan "),
                            createVNode("strong", null, "dilewati"),
                            createTextVNode(" (tidak menimpa akun lama).")
                          ]),
                          createVNode("li", null, [
                            createTextVNode("Format wajib "),
                            createVNode("strong", null, ".xlsx"),
                            createTextVNode(", ukuran maksimal "),
                            createVNode("strong", null, "5 MB"),
                            createTextVNode(", hingga "),
                            createVNode("strong", null, "100 baris"),
                            createTextVNode(" per unggahan.")
                          ]),
                          createVNode("li", null, [
                            createTextVNode("Pastikan kolom "),
                            createVNode("strong", null, "nik"),
                            createTextVNode(" dan "),
                            createVNode("strong", null, "nokk"),
                            createTextVNode(" disimpan sebagai "),
                            createVNode("strong", null, "teks"),
                            createTextVNode(" di Excel.")
                          ])
                        ]),
                        createVNode("a", {
                          href: _ctx.route("users.import.template"),
                          class: "mt-3 inline-flex items-center font-semibold text-primary-700 underline underline-offset-2 hover:text-primary-800"
                        }, " Unduh Template Excel (.xlsx) ", 8, ["href"])
                      ]),
                      createVNode("div", null, [
                        createVNode("label", {
                          for: "import-warga-file",
                          class: "mb-1.5 block text-sm font-medium text-neutral-700"
                        }, " Pilih Berkas Excel (.xlsx) "),
                        createVNode("input", {
                          id: "import-warga-file",
                          ref_key: "importFileInputRef",
                          ref: importFileInputRef,
                          type: "file",
                          accept: ".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                          class: "block w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-700 file:mr-3 file:rounded-md file:border-0 file:bg-primary-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-primary-700 hover:file:bg-primary-100",
                          onChange: handleImportFileChange
                        }, null, 544),
                        importFileError.value ? (openBlock(), createBlock("p", {
                          key: 0,
                          role: "alert",
                          class: "mt-1.5 text-xs text-red-600"
                        }, toDisplayString(importFileError.value), 1)) : createCommentVNode("", true)
                      ])
                    ], 32)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode("div", { class: "space-y-6" }, [
                createVNode("div", { class: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between" }, [
                  createVNode("form", {
                    onSubmit: withModifiers(searchUsers, ["prevent"]),
                    class: "relative flex w-full items-center gap-2 sm:max-w-md"
                  }, [
                    createVNode("div", { class: "relative flex-1" }, [
                      withDirectives(createVNode("input", {
                        "onUpdate:modelValue": ($event) => searchQuery.value = $event,
                        type: "search",
                        placeholder: "Cari nama, email, atau NIK...",
                        "aria-label": "Cari pengguna",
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
                  createVNode("div", { class: "flex flex-wrap items-center gap-2" }, [
                    createVNode("a", {
                      href: exportExcelUrl.value,
                      class: "btn-outline whitespace-nowrap py-2.5 px-4"
                    }, [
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
                          d: "M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V4"
                        })
                      ])),
                      createTextVNode(" Export Excel ")
                    ], 8, ["href"]),
                    createVNode("button", {
                      type: "button",
                      class: "btn-secondary whitespace-nowrap py-2.5 px-4",
                      onClick: openImportModal
                    }, [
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
                          d: "M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M17 8l-5-5m0 0L7 8m5-5v12"
                        })
                      ])),
                      createTextVNode(" Import Warga ")
                    ]),
                    createVNode(unref(Link), {
                      href: _ctx.route("users.create"),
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
                        createTextVNode(" Tambah Pengguna ")
                      ]),
                      _: 1
                    }, 8, ["href"])
                  ])
                ]),
                visibleImportSummary.value ? (openBlock(), createBlock("div", {
                  key: 0,
                  role: "status",
                  class: "rounded-xl border border-neutral-200 bg-white p-4 shadow-sm"
                }, [
                  createVNode("div", { class: "flex items-start justify-between gap-3" }, [
                    createVNode("div", { class: "space-y-1" }, [
                      createVNode("h2", { class: "text-sm font-semibold text-neutral-900" }, "Ringkasan Import Data Warga"),
                      createVNode("div", { class: "flex flex-wrap items-center gap-3 text-xs font-medium" }, [
                        createVNode("span", { class: "rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700" }, toDisplayString(visibleImportSummary.value.created) + " dibuat ", 1),
                        createVNode("span", { class: "rounded-full bg-amber-50 px-2.5 py-1 text-amber-700" }, toDisplayString(visibleImportSummary.value.skipped) + " dilewati ", 1),
                        createVNode("span", { class: "rounded-full bg-red-50 px-2.5 py-1 text-red-700" }, toDisplayString(visibleImportSummary.value.failed) + " gagal ", 1)
                      ])
                    ]),
                    createVNode("button", {
                      type: "button",
                      class: "rounded-lg p-1 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700",
                      "aria-label": "Tutup ringkasan import",
                      onClick: dismissImportSummary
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
                          d: "M6 18L18 6M6 6l12 12"
                        })
                      ]))
                    ])
                  ]),
                  visibleImportSummary.value.errors.length > 0 ? (openBlock(), createBlock("ul", {
                    key: 0,
                    class: "mt-3 max-h-48 space-y-1 overflow-y-auto rounded-lg border border-neutral-100 bg-neutral-50 p-3 text-xs text-neutral-700"
                  }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(visibleImportSummary.value.errors, (item, errorIndex) => {
                      return openBlock(), createBlock("li", {
                        key: `import-error-${item.row}-${errorIndex}`
                      }, [
                        createVNode("span", { class: "font-semibold text-neutral-900" }, "Baris " + toDisplayString(item.row) + ":", 1),
                        createTextVNode(" " + toDisplayString(item.message), 1)
                      ]);
                    }), 128))
                  ])) : createCommentVNode("", true)
                ])) : createCommentVNode("", true),
                createVNode("div", { class: "space-y-3 md:hidden" }, [
                  users.value.length === 0 ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "card-base px-5 py-10 text-center text-sm text-neutral-500"
                  }, " Tidak ada pengguna yang ditemukan. Coba ubah kata kunci pencarian Anda. ")) : createCommentVNode("", true),
                  (openBlock(true), createBlock(Fragment, null, renderList(users.value, (user, index) => {
                    return openBlock(), createBlock("article", {
                      key: `mobile-${user.uuid}`,
                      class: "card-base space-y-3 p-4"
                    }, [
                      createVNode("div", { class: "flex items-start justify-between gap-3" }, [
                        createVNode("div", { class: "flex min-w-0 items-center gap-3" }, [
                          createVNode("div", {
                            class: ["flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold", getUserAvatarColor(user)]
                          }, toDisplayString(getUserInitial(user)), 3),
                          createVNode("div", { class: "min-w-0" }, [
                            createVNode("p", { class: "truncate text-sm font-semibold text-neutral-900" }, toDisplayString(user.name), 1),
                            createVNode("p", { class: "truncate text-xs text-neutral-500" }, toDisplayString(user.email || "-"), 1)
                          ])
                        ]),
                        createVNode("span", {
                          class: ["shrink-0", getRoleBadgeClass(user)]
                        }, toDisplayString(getPrimaryRoleName(user)), 3)
                      ]),
                      createVNode("div", { class: "flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-600" }, [
                        createVNode("span", null, "#" + toDisplayString(getRowNumber(index)), 1),
                        createVNode("span", null, "NIK: " + toDisplayString(maskNik(user.nik)), 1),
                        typeof user.pengajuans_count === "number" ? (openBlock(), createBlock("span", { key: 0 }, toDisplayString(user.pengajuans_count) + " pengajuan ", 1)) : createCommentVNode("", true)
                      ]),
                      createVNode("div", { class: "flex items-center justify-end gap-2 border-t border-neutral-100 pt-3" }, [
                        createVNode(unref(Link), {
                          href: _ctx.route("users.show", user.uuid),
                          class: "btn-secondary btn-sm"
                        }, {
                          default: withCtx(() => [
                            createTextVNode("Detail")
                          ]),
                          _: 1
                        }, 8, ["href"]),
                        createVNode(unref(Link), {
                          href: _ctx.route("users.edit", user.uuid),
                          class: "btn-outline btn-sm"
                        }, {
                          default: withCtx(() => [
                            createTextVNode("Ubah")
                          ]),
                          _: 1
                        }, 8, ["href"]),
                        createVNode("button", {
                          type: "button",
                          disabled: isDeleteDisabled(user),
                          title: getDeleteTooltip(user),
                          class: [
                            "btn-sm rounded-lg border px-3 py-2 text-xs font-semibold transition-colors",
                            isDeleteDisabled(user) ? "cursor-not-allowed border-neutral-200 text-neutral-300" : "border-red-200 text-red-600 hover:bg-red-50"
                          ],
                          onClick: ($event) => deleteUser(user)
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
                          createVNode("th", { class: "px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500" }, "Nama"),
                          createVNode("th", { class: "px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500" }, "Email"),
                          createVNode("th", { class: "px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500" }, "Peran"),
                          createVNode("th", { class: "px-6 py-4 text-xs font-semibold uppercase tracking-wider text-neutral-500" }, "NIK"),
                          createVNode("th", { class: "px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-neutral-500" }, "Aksi")
                        ])
                      ]),
                      createVNode("tbody", { class: "divide-y divide-neutral-100" }, [
                        users.value.length === 0 ? (openBlock(), createBlock("tr", { key: 0 }, [
                          createVNode("td", {
                            colspan: "6",
                            class: "px-6 py-12 text-center text-sm text-neutral-500"
                          }, " Tidak ada pengguna yang ditemukan. Coba ubah kata kunci pencarian Anda. ")
                        ])) : createCommentVNode("", true),
                        (openBlock(true), createBlock(Fragment, null, renderList(users.value, (user, index) => {
                          return openBlock(), createBlock("tr", {
                            key: user.uuid,
                            class: "group transition-colors hover:bg-neutral-50"
                          }, [
                            createVNode("td", { class: "whitespace-nowrap px-6 py-4 text-sm text-neutral-500" }, toDisplayString(getRowNumber(index)), 1),
                            createVNode("td", { class: "px-6 py-4" }, [
                              createVNode("div", { class: "flex items-center gap-3" }, [
                                createVNode("div", {
                                  class: ["flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold", getUserAvatarColor(user)]
                                }, toDisplayString(getUserInitial(user)), 3),
                                createVNode("span", { class: "text-sm font-medium text-neutral-900 transition-colors group-hover:text-primary-600" }, toDisplayString(user.name), 1)
                              ])
                            ]),
                            createVNode("td", { class: "whitespace-nowrap px-6 py-4 text-sm text-neutral-700" }, toDisplayString(user.email || "-"), 1),
                            createVNode("td", { class: "whitespace-nowrap px-6 py-4" }, [
                              createVNode("span", {
                                class: getRoleBadgeClass(user)
                              }, toDisplayString(getPrimaryRoleName(user)), 3)
                            ]),
                            createVNode("td", { class: "whitespace-nowrap px-6 py-4 text-sm text-neutral-700" }, toDisplayString(maskNik(user.nik)), 1),
                            createVNode("td", { class: "whitespace-nowrap px-6 py-4 text-right" }, [
                              createVNode("div", { class: "flex items-center justify-end gap-1.5" }, [
                                createVNode(unref(Link), {
                                  href: _ctx.route("users.show", user.uuid),
                                  class: "inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-600 transition-colors hover:bg-primary-50 hover:text-primary-600",
                                  title: "Lihat Detail",
                                  "aria-label": "Lihat detail pengguna"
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
                                  href: _ctx.route("users.edit", user.uuid),
                                  class: "inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-600 transition-colors hover:bg-primary-50 hover:text-primary-600",
                                  title: "Ubah Pengguna",
                                  "aria-label": "Ubah pengguna"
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
                                  disabled: isDeleteDisabled(user),
                                  title: getDeleteTooltip(user),
                                  "aria-label": getDeleteTooltip(user),
                                  class: ["inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors", isDeleteDisabled(user) ? "cursor-not-allowed text-neutral-300" : "text-red-600 hover:bg-red-50 hover:text-red-700"],
                                  onClick: ($event) => deleteUser(user)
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
                  usersPaginator.value.links && usersPaginator.value.links.length > 3 ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "flex flex-col items-center justify-between gap-3 border-t border-neutral-100 bg-neutral-50 px-6 py-4 sm:flex-row"
                  }, [
                    createVNode("p", { class: "text-sm text-neutral-500" }, " Menampilkan " + toDisplayString(usersPaginator.value.from ?? 0) + "–" + toDisplayString(usersPaginator.value.to ?? 0) + " dari " + toDisplayString(usersPaginator.value.total ?? users.value.length) + " pengguna ", 1),
                    createVNode(_sfc_main$3, {
                      links: usersPaginator.value.links
                    }, null, 8, ["links"])
                  ])) : createCommentVNode("", true)
                ])
              ]),
              createVNode(_sfc_main$4, {
                show: isImportModalOpen.value,
                "max-width": "lg",
                onClose: closeImportModal
              }, {
                header: withCtx(() => [
                  createVNode("div", null, [
                    createVNode("h2", { class: "text-lg font-semibold text-neutral-900" }, "Import Data Warga (Excel)"),
                    createVNode("p", { class: "mt-1 text-xs text-neutral-500" }, [
                      createTextVNode(" Unggah berkas "),
                      createVNode("strong", null, ".xlsx"),
                      createTextVNode(" untuk membuat akun warga secara massal. ")
                    ])
                  ])
                ]),
                footer: withCtx(() => [
                  createVNode(_sfc_main$2, {
                    type: "button",
                    variant: "ghost",
                    size: "sm",
                    disabled: unref(importForm).processing,
                    onClick: closeImportModal
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" Batal ")
                    ]),
                    _: 1
                  }, 8, ["disabled"]),
                  createVNode(_sfc_main$2, {
                    type: "submit",
                    form: "import-warga-form",
                    variant: "primary",
                    size: "sm",
                    "is-loading": unref(importForm).processing,
                    disabled: unref(importForm).processing || !unref(importForm).file
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(importForm).processing ? "Mengimpor..." : "Mulai Import"), 1)
                    ]),
                    _: 1
                  }, 8, ["is-loading", "disabled"])
                ]),
                default: withCtx(() => [
                  createVNode("form", {
                    id: "import-warga-form",
                    class: "space-y-4",
                    onSubmit: withModifiers(submitImport, ["prevent"])
                  }, [
                    createVNode("div", { class: "rounded-lg border border-primary-100 bg-primary-50/70 p-3.5 text-xs leading-5 text-primary-900" }, [
                      createVNode("ul", { class: "list-disc space-y-1 pl-4" }, [
                        createVNode("li", null, [
                          createTextVNode("Password default setiap akun baru adalah "),
                          createVNode("strong", null, "NIK (16 digit)"),
                          createTextVNode(".")
                        ]),
                        createVNode("li", null, [
                          createTextVNode("Semua akun baru otomatis berperan "),
                          createVNode("strong", null, "warga"),
                          createTextVNode(".")
                        ]),
                        createVNode("li", null, [
                          createTextVNode("NIK atau email yang sudah terdaftar akan "),
                          createVNode("strong", null, "dilewati"),
                          createTextVNode(" (tidak menimpa akun lama).")
                        ]),
                        createVNode("li", null, [
                          createTextVNode("Format wajib "),
                          createVNode("strong", null, ".xlsx"),
                          createTextVNode(", ukuran maksimal "),
                          createVNode("strong", null, "5 MB"),
                          createTextVNode(", hingga "),
                          createVNode("strong", null, "100 baris"),
                          createTextVNode(" per unggahan.")
                        ]),
                        createVNode("li", null, [
                          createTextVNode("Pastikan kolom "),
                          createVNode("strong", null, "nik"),
                          createTextVNode(" dan "),
                          createVNode("strong", null, "nokk"),
                          createTextVNode(" disimpan sebagai "),
                          createVNode("strong", null, "teks"),
                          createTextVNode(" di Excel.")
                        ])
                      ]),
                      createVNode("a", {
                        href: _ctx.route("users.import.template"),
                        class: "mt-3 inline-flex items-center font-semibold text-primary-700 underline underline-offset-2 hover:text-primary-800"
                      }, " Unduh Template Excel (.xlsx) ", 8, ["href"])
                    ]),
                    createVNode("div", null, [
                      createVNode("label", {
                        for: "import-warga-file",
                        class: "mb-1.5 block text-sm font-medium text-neutral-700"
                      }, " Pilih Berkas Excel (.xlsx) "),
                      createVNode("input", {
                        id: "import-warga-file",
                        ref_key: "importFileInputRef",
                        ref: importFileInputRef,
                        type: "file",
                        accept: ".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                        class: "block w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-700 file:mr-3 file:rounded-md file:border-0 file:bg-primary-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-primary-700 hover:file:bg-primary-100",
                        onChange: handleImportFileChange
                      }, null, 544),
                      importFileError.value ? (openBlock(), createBlock("p", {
                        key: 0,
                        role: "alert",
                        class: "mt-1.5 text-xs text-red-600"
                      }, toDisplayString(importFileError.value), 1)) : createCommentVNode("", true)
                    ])
                  ], 32)
                ]),
                _: 1
              }, 8, ["show"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Users/Index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
