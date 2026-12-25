import { ref, onMounted, onUnmounted, watch, toValue, defineComponent, computed, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, createCommentVNode, Fragment, renderList, withDirectives, withModifiers, vModelSelect, vModelText, vShow, nextTick, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderClass, ssrRenderAttr, ssrRenderList, ssrRenderStyle, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from "vue/server-renderer";
import { usePage, useForm, router, Head, Link } from "@inertiajs/vue3";
import { _ as _sfc_main$1 } from "./PortalLayout-sWWr2JiU.js";
import { _ as _sfc_main$2 } from "./BaseButton-Be2AQ8dW.js";
import { _ as _sfc_main$5 } from "./UploadProgress-CQwzvMmR.js";
import { u as useToast } from "./useToast-CnMoWclk.js";
import _sfc_main$3 from "./ApplicantFields-BtBBWrlx.js";
import _sfc_main$4 from "./RequirementUploads-ClSPuuR2.js";
import { a as applicantData, s as statusPresentation, f as formatSubmissionDate, b as applicantFields, c as applicantValue, l as logActionColors, d as logActionLabels, g as formatLogData, e as errorInputId } from "./presentation-X9HpHulb.js";
import "./SiteFooter-BqtTxP-6.js";
import "sweetalert2";
import "./BaseInput-Bg1vzM58.js";
function useApplicationRealtime(applicationSource) {
  const latestUpdate = ref(null);
  const isConnected = ref(false);
  const error = ref(null);
  let activeChannelName = null;
  const handleConnected = () => {
    isConnected.value = true;
    error.value = null;
  };
  const handleDisconnected = () => {
    isConnected.value = false;
  };
  const getPusherConnection = () => {
    var _a, _b, _c;
    return (_c = (_b = (_a = window.Echo) == null ? void 0 : _a.connector) == null ? void 0 : _b.pusher) == null ? void 0 : _c.connection;
  };
  const disconnect = () => {
    var _a, _b;
    const connection = getPusherConnection();
    if (connection) {
      (_a = connection.unbind) == null ? void 0 : _a.call(connection, "connected", handleConnected);
      (_b = connection.unbind) == null ? void 0 : _b.call(connection, "disconnected", handleDisconnected);
    }
    if (activeChannelName && window.Echo) {
      window.Echo.leave(activeChannelName);
    }
    activeChannelName = null;
  };
  const connect = (overrideApplication) => {
    var _a, _b;
    const targetApplication = overrideApplication ?? toValue(applicationSource);
    if (!(targetApplication == null ? void 0 : targetApplication.user_id) || !window.Echo) {
      return;
    }
    disconnect();
    activeChannelName = `pengajuan.${targetApplication.user_id}`;
    const applicationId = targetApplication.id;
    window.Echo.private(activeChannelName).listen(".pengajuan.status.changed", (event) => {
      if (event.pengajuan_id === applicationId) {
        latestUpdate.value = event;
        isConnected.value = true;
        error.value = null;
      }
    }).error((err) => {
      console.error("Reverb connection error:", err);
      error.value = "Koneksi real-time terputus";
      isConnected.value = false;
    });
    const connection = getPusherConnection();
    if (connection) {
      (_a = connection.bind) == null ? void 0 : _a.call(connection, "connected", handleConnected);
      (_b = connection.bind) == null ? void 0 : _b.call(connection, "disconnected", handleDisconnected);
    }
  };
  onMounted(() => {
    connect();
  });
  onUnmounted(() => {
    disconnect();
  });
  watch(
    () => {
      const current = toValue(applicationSource);
      return current ? `${current.id}:${current.user_id ?? ""}` : "";
    },
    (nextKey, previousKey) => {
      if (nextKey && nextKey !== previousKey) {
        connect();
      } else if (!nextKey && previousKey) {
        disconnect();
      }
    }
  );
  return {
    latestUpdate,
    isConnected,
    error,
    connect,
    disconnect
  };
}
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Detail",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const toast = useToast();
    const authUser = computed(() => {
      var _a;
      return ((_a = page.props.auth) == null ? void 0 : _a.user) ?? null;
    });
    const application = computed(() => page.props.pengajuan);
    const canEditRequestData = computed(() => Boolean(page.props.canEditRequestData));
    const canSubmit = computed(() => Boolean(page.props.canSubmit));
    const isAdmin = computed(() => {
      var _a, _b;
      return ((_b = (_a = authUser.value) == null ? void 0 : _a.roles) == null ? void 0 : _b.includes("admin")) ?? false;
    });
    const isOwner = computed(() => {
      var _a;
      return ((_a = authUser.value) == null ? void 0 : _a.id) === application.value.user_id;
    });
    const backLinkHref = computed(() => {
      if (isAdmin.value && (!isOwner.value || application.value.status !== "draft")) {
        return route("admin.pengajuan.index");
      }
      return route("pengajuan.riwayat");
    });
    const backLinkLabel = computed(() => {
      if (isAdmin.value && (!isOwner.value || application.value.status !== "draft")) {
        return "← Antrean pengajuan";
      }
      return "← Riwayat surat";
    });
    const activeOperation = ref(null);
    const activeTab = ref("detail");
    const form = useForm({
      data_pemohon: applicantData(application.value.data_pemohon),
      berkas: {}
    });
    watch(
      () => application.value.data_pemohon,
      (nextApplicantData) => {
        form.data_pemohon = applicantData(nextApplicantData);
      },
      { deep: true }
    );
    const canManageStatus = computed(() => {
      return isAdmin.value && ["submitted", "processing"].includes(application.value.status);
    });
    const statusOptions = computed(() => {
      if (application.value.status === "submitted") {
        return [{ value: "processing", label: "Mulai Diproses" }];
      }
      return [
        { value: "approved", label: "Setujui" },
        { value: "rejected", label: "Tolak" }
      ];
    });
    const selectedNextStatus = ref("");
    const adminNote = ref("");
    const statusError = ref("");
    const isUpdatingStatus = ref(false);
    watch(
      () => [application.value.id, application.value.status, application.value.catatan_admin],
      ([, currentStatus, currentNote]) => {
        selectedNextStatus.value = currentStatus === "submitted" ? "processing" : "approved";
        adminNote.value = currentNote ?? "";
        statusError.value = "";
      },
      { immediate: true }
    );
    const { latestUpdate, isConnected } = useApplicationRealtime(application);
    watch(latestUpdate, (updateEvent) => {
      var _a;
      if (!updateEvent) {
        return;
      }
      const nextLabel = updateEvent.new_status_label || ((_a = statusPresentation[updateEvent.new_status]) == null ? void 0 : _a.label) || updateEvent.new_status;
      toast.info(`Status pengajuan berubah menjadi ${nextLabel}.`, "Pembaruan Status");
      router.reload({ only: ["pengajuan", "canEditRequestData", "canSubmit"] });
    });
    const focusErrorField = async (errorKey) => {
      var _a;
      activeTab.value = "detail";
      await nextTick();
      (_a = document.getElementById(errorInputId(errorKey))) == null ? void 0 : _a.focus();
    };
    const saveChanges = () => {
      if (form.processing || !canEditRequestData.value && !canSubmit.value) {
        return;
      }
      activeOperation.value = "save";
      form.transform(
        (data) => canEditRequestData.value ? { data_pemohon: data.data_pemohon } : data
      );
      const requestOptions = {
        preserveScroll: true,
        onSuccess: () => form.reset("berkas"),
        onError: (errors) => focusErrorField(Object.keys(errors)[0] || ""),
        onFinish: () => {
          activeOperation.value = null;
        }
      };
      if (canEditRequestData.value) {
        form.patch(route("admin.pengajuan.data", application.value.id), requestOptions);
      } else {
        form.post(route("pengajuan.update", application.value.id), requestOptions);
      }
    };
    const submitToAdmin = () => {
      if (form.processing || !canSubmit.value || Object.keys(form.berkas).length > 0) {
        return;
      }
      activeOperation.value = "submit";
      form.transform((data) => ({ data_pemohon: data.data_pemohon }));
      form.post(route("pengajuan.submit", application.value.id), {
        preserveScroll: true,
        onError: (errors) => focusErrorField(Object.keys(errors)[0] || ""),
        onFinish: () => {
          activeOperation.value = null;
        }
      });
    };
    const updateApplicationStatus = () => {
      if (isUpdatingStatus.value || !canManageStatus.value) {
        return;
      }
      if (selectedNextStatus.value === "rejected" && !adminNote.value.trim()) {
        statusError.value = "Catatan alasan penolakan wajib diisi.";
        return;
      }
      statusError.value = "";
      isUpdatingStatus.value = true;
      router.patch(
        route("admin.pengajuan.status", application.value.id),
        {
          status: selectedNextStatus.value,
          catatan_admin: adminNote.value.trim() || null
        },
        {
          preserveScroll: true,
          onError: (errors) => {
            statusError.value = Object.values(errors)[0] ?? "Gagal memperbarui status pengajuan.";
          },
          onFinish: () => {
            isUpdatingStatus.value = false;
          }
        }
      );
    };
    const handleUpdateField = (key, value) => {
      form.data_pemohon[key] = value;
    };
    const handleSelectFile = (requirementId, file) => {
      form.berkas[requirementId] = file;
    };
    const handleRemoveFile = (requirementId) => {
      delete form.berkas[requirementId];
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Detail Pengajuan" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n;
          if (_push2) {
            _push2(`<div class="mx-auto max-w-5xl"${_scopeId}><div class="mb-5 flex flex-wrap items-center justify-between gap-3"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: backLinkHref.value,
              class: "inline-flex rounded-lg text-sm font-semibold text-neutral-600 hover:text-primary-700"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(backLinkLabel.value)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(backLinkLabel.value), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            if (unref(isConnected)) {
              _push2(`<span class="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700"${_scopeId}><span class="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true"${_scopeId}></span> Pembaruan langsung aktif </span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between"${_scopeId}><div class="min-w-0"${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600"${_scopeId}> Detail Pengajuan </p><h1 class="mt-2 break-words text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"${_scopeId}>${ssrInterpolate(((_a = application.value.jenis_surat) == null ? void 0 : _a.name) || "Pengajuan surat")}</h1></div><span class="${ssrRenderClass([
              ((_b = unref(statusPresentation)[application.value.status]) == null ? void 0 : _b.classes) || "bg-neutral-100 text-neutral-700",
              "shrink-0 rounded-full px-4 py-2 text-sm font-semibold"
            ])}"${_scopeId}>${ssrInterpolate(((_c = unref(statusPresentation)[application.value.status]) == null ? void 0 : _c.label) || "Status belum tersedia")}</span></div><div class="mt-6 border-b border-neutral-200"${_scopeId}><nav class="flex gap-1" aria-label="Tab navigasi detail pengajuan"${_scopeId}><button id="detail-tab" type="button" class="${ssrRenderClass([
              "rounded-t-lg border-b-2 px-4 py-3 text-sm font-semibold transition-colors",
              activeTab.value === "detail" ? "border-primary-600 text-primary-600" : "border-transparent text-neutral-500 hover:border-neutral-300 hover:text-neutral-700"
            ])}"${ssrRenderAttr("aria-selected", activeTab.value === "detail")} role="tab"${_scopeId}> Detail </button><button id="history-tab" type="button" class="${ssrRenderClass([
              "rounded-t-lg border-b-2 px-4 py-3 text-sm font-semibold transition-colors",
              activeTab.value === "history" ? "border-primary-600 text-primary-600" : "border-transparent text-neutral-500 hover:border-neutral-300 hover:text-neutral-700"
            ])}"${ssrRenderAttr("aria-selected", activeTab.value === "history")} role="tab"${_scopeId}> Riwayat Perubahan `);
            if ((_d = application.value.logs) == null ? void 0 : _d.length) {
              _push2(`<span class="ml-2 rounded-full bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-600"${_scopeId}>${ssrInterpolate(application.value.logs.length)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</button></nav></div>`);
            if (Object.keys(unref(form).errors).length) {
              _push2(`<div id="submission-errors" tabindex="-1" role="alert" class="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"${_scopeId}><p class="font-semibold"${_scopeId}>Periksa kembali pengajuan</p><ul class="mt-2 space-y-1"${_scopeId}><!--[-->`);
              ssrRenderList(unref(form).errors, (message, errorKey) => {
                _push2(`<li${_scopeId}><button type="button" class="rounded text-left underline underline-offset-2"${_scopeId}>${ssrInterpolate(message)}</button></li>`);
              });
              _push2(`<!--]--></ul></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div role="tabpanel" aria-labelledby="detail-tab" style="${ssrRenderStyle(activeTab.value === "detail" ? null : { display: "none" })}"${_scopeId}><dl class="mt-6 grid gap-4 rounded-xl border border-neutral-200 bg-white p-5 sm:grid-cols-2 sm:p-6"${_scopeId}><div${_scopeId}><dt class="text-xs font-semibold text-neutral-500"${_scopeId}>Tanggal dibuat</dt><dd class="mt-2 text-sm font-medium text-neutral-900"${_scopeId}>${ssrInterpolate(unref(formatSubmissionDate)(application.value.created_at, true))}</dd></div><div${_scopeId}><dt class="text-xs font-semibold text-neutral-500"${_scopeId}>Tanggal dikirim</dt><dd class="mt-2 text-sm font-medium text-neutral-900"${_scopeId}>${ssrInterpolate(application.value.submitted_at ? unref(formatSubmissionDate)(application.value.submitted_at, true) : "Belum dikirim")}</dd></div>`);
            if (application.value.nomor_surat) {
              _push2(`<div class="sm:col-span-2"${_scopeId}><dt class="text-xs font-semibold text-neutral-500"${_scopeId}>Nomor Surat</dt><dd class="mt-2 font-mono text-sm font-medium text-neutral-900"${_scopeId}>${ssrInterpolate(application.value.nomor_surat)}</dd></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</dl>`);
            if (application.value.catatan_admin) {
              _push2(`<div class="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4"${_scopeId}><p class="text-sm font-semibold text-amber-900"${_scopeId}>Catatan admin</p><p class="mt-1 whitespace-pre-wrap text-sm text-amber-800"${_scopeId}>${ssrInterpolate(application.value.catatan_admin)}</p></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (canManageStatus.value) {
              _push2(`<section class="mt-6 rounded-xl border border-primary-200 bg-primary-50/40 p-5 shadow-sm sm:p-6"${_scopeId}><h2 class="text-lg font-semibold text-neutral-950"${_scopeId}>Keputusan &amp; Proses Admin</h2><p class="mt-1 text-sm text-neutral-600"${_scopeId}> Perbarui status pengajuan ini. Alasan wajib diisi apabila pengajuan ditolak. </p><form class="mt-4 space-y-4"${_scopeId}><div class="grid gap-4 sm:grid-cols-2"${_scopeId}><div${_scopeId}><label for="admin-next-status" class="label-base"${_scopeId}>Tindakan status</label><select id="admin-next-status" class="input-base"${ssrIncludeBooleanAttr(isUpdatingStatus.value) ? " disabled" : ""}${_scopeId}><!--[-->`);
              ssrRenderList(statusOptions.value, (option) => {
                _push2(`<option${ssrRenderAttr("value", option.value)}${ssrIncludeBooleanAttr(Array.isArray(selectedNextStatus.value) ? ssrLooseContain(selectedNextStatus.value, option.value) : ssrLooseEqual(selectedNextStatus.value, option.value)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(option.label)}</option>`);
              });
              _push2(`<!--]--></select></div></div><div${_scopeId}><label for="admin-status-note" class="label-base"${_scopeId}> Catatan admin `);
              if (selectedNextStatus.value === "rejected") {
                _push2(`<span aria-hidden="true" class="text-red-500"${_scopeId}> * </span>`);
              } else {
                _push2(`<span class="font-normal text-neutral-500"${_scopeId}>(opsional)</span>`);
              }
              _push2(`</label><textarea id="admin-status-note" rows="3" class="input-base"${ssrIncludeBooleanAttr(isUpdatingStatus.value) ? " disabled" : ""}${ssrRenderAttr(
                "placeholder",
                selectedNextStatus.value === "rejected" ? "Jelaskan alasan penolakan agar warga dapat memperbaikinya" : "Tambahkan catatan untuk pemohon bila diperlukan"
              )}${_scopeId}>${ssrInterpolate(adminNote.value)}</textarea></div>`);
              if (statusError.value) {
                _push2(`<p role="alert" class="text-sm font-medium text-red-600"${_scopeId}>${ssrInterpolate(statusError.value)}</p>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<div class="flex justify-end"${_scopeId}>`);
              _push2(ssrRenderComponent(_sfc_main$2, {
                type: "submit",
                variant: selectedNextStatus.value === "rejected" ? "danger" : "primary",
                "is-loading": isUpdatingStatus.value,
                disabled: isUpdatingStatus.value
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(isUpdatingStatus.value ? "Memperbarui status..." : selectedNextStatus.value === "processing" ? "Mulai Diproses" : selectedNextStatus.value === "approved" ? "Setujui Pengajuan" : "Tolak Pengajuan")}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(isUpdatingStatus.value ? "Memperbarui status..." : selectedNextStatus.value === "processing" ? "Mulai Diproses" : selectedNextStatus.value === "approved" ? "Setujui Pengajuan" : "Tolak Pengajuan"), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div></form></section>`);
            } else {
              _push2(`<!---->`);
            }
            if (canEditRequestData.value || canSubmit.value) {
              _push2(`<section class="mt-6 rounded-xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-8"${_scopeId}><h2 class="text-xl font-semibold text-neutral-950"${_scopeId}>${ssrInterpolate(canEditRequestData.value ? "Periksa biodata pemohon" : "Lengkapi draf pengajuan")}</h2><p class="mt-2 text-sm leading-6 text-neutral-600"${_scopeId}>${ssrInterpolate(canEditRequestData.value ? "Koreksi data yang akan digunakan untuk membuat surat." : "Simpan perubahan biodata dan berkas sebelum mengirim pengajuan ke admin.")}</p><form novalidate${ssrRenderAttr("aria-busy", unref(form).processing)} class="mt-6"${_scopeId}>`);
              _push2(ssrRenderComponent(_sfc_main$3, {
                "model-value": unref(form).data_pemohon,
                errors: unref(form).errors,
                disabled: unref(form).processing,
                onUpdateField: handleUpdateField
              }, null, _parent2, _scopeId));
              if (canSubmit.value) {
                _push2(`<section class="mt-4 border-t border-neutral-200 pt-6"${_scopeId}><h3 class="text-base font-semibold text-neutral-900"${_scopeId}>Berkas persyaratan</h3>`);
                _push2(ssrRenderComponent(_sfc_main$4, {
                  "model-value": unref(form).berkas,
                  requirements: ((_e = application.value.jenis_surat) == null ? void 0 : _e.persyaratans) || [],
                  uploaded: application.value.berkas || [],
                  "pengajuan-id": application.value.id,
                  errors: unref(form).errors,
                  disabled: unref(form).processing,
                  class: "mt-4",
                  onSelectFile: handleSelectFile,
                  onRemoveFile: handleRemoveFile
                }, null, _parent2, _scopeId));
                _push2(`</section>`);
              } else {
                _push2(`<!---->`);
              }
              if (unref(form).progress) {
                _push2(ssrRenderComponent(_sfc_main$5, {
                  progress: unref(form).progress.percentage,
                  class: "mt-5"
                }, null, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              _push2(`<div class="mt-6 flex flex-col gap-3 border-t border-neutral-200 pt-6 sm:flex-row sm:items-center sm:justify-between"${_scopeId}>`);
              _push2(ssrRenderComponent(_sfc_main$2, {
                type: "submit",
                variant: "secondary",
                "additional-class": "w-full sm:w-auto",
                disabled: unref(form).processing,
                "is-loading": unref(form).processing && activeOperation.value === "save"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(unref(form).processing && activeOperation.value === "save" ? "Menyimpan perubahan..." : canEditRequestData.value ? "Simpan koreksi" : "Simpan perubahan")}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(unref(form).processing && activeOperation.value === "save" ? "Menyimpan perubahan..." : canEditRequestData.value ? "Simpan koreksi" : "Simpan perubahan"), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              if (unref(form).recentlySuccessful) {
                _push2(`<p role="status" class="text-sm text-emerald-800"${_scopeId}> Perubahan tersimpan. </p>`);
              } else {
                _push2(`<!---->`);
              }
              if (canSubmit.value) {
                _push2(ssrRenderComponent(_sfc_main$2, {
                  type: "button",
                  "additional-class": "w-full sm:w-auto",
                  disabled: unref(form).processing || Object.keys(unref(form).berkas).length > 0,
                  "is-loading": unref(form).processing && activeOperation.value === "submit",
                  onClick: submitToAdmin
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(unref(form).processing && activeOperation.value === "submit" ? "Mengirim pengajuan..." : "Kirim ke admin")}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(unref(form).processing && activeOperation.value === "submit" ? "Mengirim pengajuan..." : "Kirim ke admin"), 1)
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
              if (canSubmit.value && Object.keys(unref(form).berkas).length > 0) {
                _push2(`<p class="mt-3 text-sm leading-6 text-amber-800"${_scopeId}> Simpan berkas yang baru dipilih sebelum mengirim pengajuan. </p>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</form></section>`);
            } else {
              _push2(`<section class="mt-6 rounded-xl border border-neutral-200 bg-white p-5 sm:p-8"${_scopeId}><h2 class="text-xl font-semibold text-neutral-950"${_scopeId}>Biodata pemohon</h2><dl class="mt-5 grid gap-4 sm:grid-cols-2"${_scopeId}><!--[-->`);
              ssrRenderList(unref(applicantFields), (field) => {
                _push2(`<div class="${ssrRenderClass([{ "sm:col-span-2": field.fullWidth }, "min-w-0 rounded-lg bg-neutral-50 p-4"])}"${_scopeId}><dt class="text-xs font-semibold text-neutral-500"${_scopeId}>${ssrInterpolate(field.label)}</dt><dd class="mt-2 whitespace-pre-wrap break-words text-sm text-neutral-900"${_scopeId}>${ssrInterpolate(unref(applicantValue)(application.value.data_pemohon, field.key))}</dd></div>`);
              });
              _push2(`<!--]--></dl></section>`);
            }
            if (!canSubmit.value) {
              _push2(`<section class="mt-6 rounded-xl border border-neutral-200 bg-white p-5 sm:p-8"${_scopeId}><h2 class="text-xl font-semibold text-neutral-950"${_scopeId}>Berkas persyaratan</h2>`);
              if ((_f = application.value.berkas) == null ? void 0 : _f.length) {
                _push2(`<ul class="mt-4 divide-y divide-neutral-200 rounded-lg border border-neutral-200"${_scopeId}><!--[-->`);
                ssrRenderList(application.value.berkas, (file) => {
                  var _a2;
                  _push2(`<li class="flex min-w-0 flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"${_scopeId}><div class="min-w-0"${_scopeId}><p class="break-all font-medium text-neutral-900"${_scopeId}>${ssrInterpolate(file.nama_asli)}</p><p class="mt-1 text-sm text-neutral-500"${_scopeId}>${ssrInterpolate(((_a2 = file.persyaratan) == null ? void 0 : _a2.name) || file.mime_type)}</p></div><a${ssrRenderAttr("href", _ctx.route("pengajuan.berkas", [application.value.id, file.id]))} class="shrink-0 rounded-lg px-2 py-2 text-sm font-semibold text-primary-700 hover:bg-primary-50"${_scopeId}> Unduh berkas </a></li>`);
                });
                _push2(`<!--]--></ul>`);
              } else {
                _push2(`<p class="mt-3 text-sm text-neutral-500"${_scopeId}>Belum ada berkas yang diunggah.</p>`);
              }
              _push2(`</section>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div role="tabpanel" aria-labelledby="history-tab" class="mt-6" style="${ssrRenderStyle(activeTab.value === "history" ? null : { display: "none" })}"${_scopeId}><section class="rounded-xl border border-neutral-200 bg-white"${_scopeId}><div class="border-b border-neutral-200 px-5 py-4"${_scopeId}><h2 class="text-xl font-semibold text-neutral-950"${_scopeId}>Riwayat Perubahan</h2><p class="mt-1 text-sm text-neutral-600"${_scopeId}> Catatan aktivitas pada pengajuan ini, termasuk pembuatan, pengiriman, perubahan data, unggah berkas, dan keputusan admin. </p></div>`);
            if ((_g = application.value.logs) == null ? void 0 : _g.length) {
              _push2(`<div class="divide-y divide-neutral-200 p-5"${_scopeId}><!--[-->`);
              ssrRenderList(application.value.logs, (log) => {
                _push2(`<div class="py-4 first:pt-0 last:pb-0"${_scopeId}><div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"${_scopeId}><div class="flex items-center gap-3"${_scopeId}><span class="${ssrRenderClass([
                  unref(logActionColors)[log.action] || "border-neutral-200 bg-neutral-100 text-neutral-700",
                  "shrink-0 rounded-full border px-3 py-1 text-xs font-semibold"
                ])}"${_scopeId}>${ssrInterpolate(unref(logActionLabels)[log.action] || log.action)}</span><time class="whitespace-nowrap text-sm text-neutral-500"${_scopeId}>${ssrInterpolate(unref(formatSubmissionDate)(log.created_at, true))}</time></div>`);
                if (log.user) {
                  _push2(`<div class="flex items-center gap-2 text-sm text-neutral-500"${_scopeId}><span class="font-medium text-neutral-700"${_scopeId}>${ssrInterpolate(log.user.name)}</span></div>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div>`);
                if (log.old_data || log.new_data) {
                  _push2(`<div class="mt-3 text-sm"${_scopeId}>`);
                  if (log.old_data) {
                    _push2(`<div class="mb-2"${_scopeId}><p class="font-medium text-neutral-700"${_scopeId}>Sebelumnya:</p><pre class="mt-1 overflow-x-auto whitespace-pre-wrap rounded-lg bg-neutral-50 p-3 font-mono text-xs text-neutral-600"${_scopeId}>${ssrInterpolate(unref(formatLogData)(log.old_data))}</pre></div>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  if (log.new_data) {
                    _push2(`<div${_scopeId}><p class="font-medium text-neutral-700"${_scopeId}>Menjadi:</p><pre class="mt-1 overflow-x-auto whitespace-pre-wrap rounded-lg bg-neutral-50 p-3 font-mono text-xs text-neutral-600"${_scopeId}>${ssrInterpolate(unref(formatLogData)(log.new_data))}</pre></div>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  _push2(`</div>`);
                } else {
                  _push2(`<div class="mt-3 text-sm text-neutral-500"${_scopeId}>Tidak ada detail perubahan.</div>`);
                }
                _push2(`</div>`);
              });
              _push2(`<!--]--></div>`);
            } else {
              _push2(`<div class="px-5 py-12 text-center"${_scopeId}><p class="text-neutral-500"${_scopeId}>Belum ada riwayat perubahan untuk pengajuan ini.</p></div>`);
            }
            _push2(`</section></div></div>`);
          } else {
            return [
              createVNode("div", { class: "mx-auto max-w-5xl" }, [
                createVNode("div", { class: "mb-5 flex flex-wrap items-center justify-between gap-3" }, [
                  createVNode(unref(Link), {
                    href: backLinkHref.value,
                    class: "inline-flex rounded-lg text-sm font-semibold text-neutral-600 hover:text-primary-700"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(backLinkLabel.value), 1)
                    ]),
                    _: 1
                  }, 8, ["href"]),
                  unref(isConnected) ? (openBlock(), createBlock("span", {
                    key: 0,
                    class: "inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700"
                  }, [
                    createVNode("span", {
                      class: "h-1.5 w-1.5 rounded-full bg-emerald-500",
                      "aria-hidden": "true"
                    }),
                    createTextVNode(" Pembaruan langsung aktif ")
                  ])) : createCommentVNode("", true)
                ]),
                createVNode("div", { class: "flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between" }, [
                  createVNode("div", { class: "min-w-0" }, [
                    createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-600" }, " Detail Pengajuan "),
                    createVNode("h1", { class: "mt-2 break-words text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl" }, toDisplayString(((_h = application.value.jenis_surat) == null ? void 0 : _h.name) || "Pengajuan surat"), 1)
                  ]),
                  createVNode("span", {
                    class: [
                      "shrink-0 rounded-full px-4 py-2 text-sm font-semibold",
                      ((_i = unref(statusPresentation)[application.value.status]) == null ? void 0 : _i.classes) || "bg-neutral-100 text-neutral-700"
                    ]
                  }, toDisplayString(((_j = unref(statusPresentation)[application.value.status]) == null ? void 0 : _j.label) || "Status belum tersedia"), 3)
                ]),
                createVNode("div", { class: "mt-6 border-b border-neutral-200" }, [
                  createVNode("nav", {
                    class: "flex gap-1",
                    "aria-label": "Tab navigasi detail pengajuan"
                  }, [
                    createVNode("button", {
                      id: "detail-tab",
                      type: "button",
                      class: [
                        "rounded-t-lg border-b-2 px-4 py-3 text-sm font-semibold transition-colors",
                        activeTab.value === "detail" ? "border-primary-600 text-primary-600" : "border-transparent text-neutral-500 hover:border-neutral-300 hover:text-neutral-700"
                      ],
                      "aria-selected": activeTab.value === "detail",
                      role: "tab",
                      onClick: ($event) => activeTab.value = "detail"
                    }, " Detail ", 10, ["aria-selected", "onClick"]),
                    createVNode("button", {
                      id: "history-tab",
                      type: "button",
                      class: [
                        "rounded-t-lg border-b-2 px-4 py-3 text-sm font-semibold transition-colors",
                        activeTab.value === "history" ? "border-primary-600 text-primary-600" : "border-transparent text-neutral-500 hover:border-neutral-300 hover:text-neutral-700"
                      ],
                      "aria-selected": activeTab.value === "history",
                      role: "tab",
                      onClick: ($event) => activeTab.value = "history"
                    }, [
                      createTextVNode(" Riwayat Perubahan "),
                      ((_k = application.value.logs) == null ? void 0 : _k.length) ? (openBlock(), createBlock("span", {
                        key: 0,
                        class: "ml-2 rounded-full bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-600"
                      }, toDisplayString(application.value.logs.length), 1)) : createCommentVNode("", true)
                    ], 10, ["aria-selected", "onClick"])
                  ])
                ]),
                Object.keys(unref(form).errors).length ? (openBlock(), createBlock("div", {
                  key: 0,
                  id: "submission-errors",
                  tabindex: "-1",
                  role: "alert",
                  class: "mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                }, [
                  createVNode("p", { class: "font-semibold" }, "Periksa kembali pengajuan"),
                  createVNode("ul", { class: "mt-2 space-y-1" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(unref(form).errors, (message, errorKey) => {
                      return openBlock(), createBlock("li", { key: errorKey }, [
                        createVNode("button", {
                          type: "button",
                          class: "rounded text-left underline underline-offset-2",
                          onClick: ($event) => focusErrorField(String(errorKey))
                        }, toDisplayString(message), 9, ["onClick"])
                      ]);
                    }), 128))
                  ])
                ])) : createCommentVNode("", true),
                withDirectives(createVNode("div", {
                  role: "tabpanel",
                  "aria-labelledby": "detail-tab"
                }, [
                  createVNode("dl", { class: "mt-6 grid gap-4 rounded-xl border border-neutral-200 bg-white p-5 sm:grid-cols-2 sm:p-6" }, [
                    createVNode("div", null, [
                      createVNode("dt", { class: "text-xs font-semibold text-neutral-500" }, "Tanggal dibuat"),
                      createVNode("dd", { class: "mt-2 text-sm font-medium text-neutral-900" }, toDisplayString(unref(formatSubmissionDate)(application.value.created_at, true)), 1)
                    ]),
                    createVNode("div", null, [
                      createVNode("dt", { class: "text-xs font-semibold text-neutral-500" }, "Tanggal dikirim"),
                      createVNode("dd", { class: "mt-2 text-sm font-medium text-neutral-900" }, toDisplayString(application.value.submitted_at ? unref(formatSubmissionDate)(application.value.submitted_at, true) : "Belum dikirim"), 1)
                    ]),
                    application.value.nomor_surat ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "sm:col-span-2"
                    }, [
                      createVNode("dt", { class: "text-xs font-semibold text-neutral-500" }, "Nomor Surat"),
                      createVNode("dd", { class: "mt-2 font-mono text-sm font-medium text-neutral-900" }, toDisplayString(application.value.nomor_surat), 1)
                    ])) : createCommentVNode("", true)
                  ]),
                  application.value.catatan_admin ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4"
                  }, [
                    createVNode("p", { class: "text-sm font-semibold text-amber-900" }, "Catatan admin"),
                    createVNode("p", { class: "mt-1 whitespace-pre-wrap text-sm text-amber-800" }, toDisplayString(application.value.catatan_admin), 1)
                  ])) : createCommentVNode("", true),
                  canManageStatus.value ? (openBlock(), createBlock("section", {
                    key: 1,
                    class: "mt-6 rounded-xl border border-primary-200 bg-primary-50/40 p-5 shadow-sm sm:p-6"
                  }, [
                    createVNode("h2", { class: "text-lg font-semibold text-neutral-950" }, "Keputusan & Proses Admin"),
                    createVNode("p", { class: "mt-1 text-sm text-neutral-600" }, " Perbarui status pengajuan ini. Alasan wajib diisi apabila pengajuan ditolak. "),
                    createVNode("form", {
                      class: "mt-4 space-y-4",
                      onSubmit: withModifiers(updateApplicationStatus, ["prevent"])
                    }, [
                      createVNode("div", { class: "grid gap-4 sm:grid-cols-2" }, [
                        createVNode("div", null, [
                          createVNode("label", {
                            for: "admin-next-status",
                            class: "label-base"
                          }, "Tindakan status"),
                          withDirectives(createVNode("select", {
                            id: "admin-next-status",
                            "onUpdate:modelValue": ($event) => selectedNextStatus.value = $event,
                            class: "input-base",
                            disabled: isUpdatingStatus.value
                          }, [
                            (openBlock(true), createBlock(Fragment, null, renderList(statusOptions.value, (option) => {
                              return openBlock(), createBlock("option", {
                                key: option.value,
                                value: option.value
                              }, toDisplayString(option.label), 9, ["value"]);
                            }), 128))
                          ], 8, ["onUpdate:modelValue", "disabled"]), [
                            [vModelSelect, selectedNextStatus.value]
                          ])
                        ])
                      ]),
                      createVNode("div", null, [
                        createVNode("label", {
                          for: "admin-status-note",
                          class: "label-base"
                        }, [
                          createTextVNode(" Catatan admin "),
                          selectedNextStatus.value === "rejected" ? (openBlock(), createBlock("span", {
                            key: 0,
                            "aria-hidden": "true",
                            class: "text-red-500"
                          }, " * ")) : (openBlock(), createBlock("span", {
                            key: 1,
                            class: "font-normal text-neutral-500"
                          }, "(opsional)"))
                        ]),
                        withDirectives(createVNode("textarea", {
                          id: "admin-status-note",
                          "onUpdate:modelValue": ($event) => adminNote.value = $event,
                          rows: "3",
                          class: "input-base",
                          disabled: isUpdatingStatus.value,
                          placeholder: selectedNextStatus.value === "rejected" ? "Jelaskan alasan penolakan agar warga dapat memperbaikinya" : "Tambahkan catatan untuk pemohon bila diperlukan"
                        }, null, 8, ["onUpdate:modelValue", "disabled", "placeholder"]), [
                          [vModelText, adminNote.value]
                        ])
                      ]),
                      statusError.value ? (openBlock(), createBlock("p", {
                        key: 0,
                        role: "alert",
                        class: "text-sm font-medium text-red-600"
                      }, toDisplayString(statusError.value), 1)) : createCommentVNode("", true),
                      createVNode("div", { class: "flex justify-end" }, [
                        createVNode(_sfc_main$2, {
                          type: "submit",
                          variant: selectedNextStatus.value === "rejected" ? "danger" : "primary",
                          "is-loading": isUpdatingStatus.value,
                          disabled: isUpdatingStatus.value
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(isUpdatingStatus.value ? "Memperbarui status..." : selectedNextStatus.value === "processing" ? "Mulai Diproses" : selectedNextStatus.value === "approved" ? "Setujui Pengajuan" : "Tolak Pengajuan"), 1)
                          ]),
                          _: 1
                        }, 8, ["variant", "is-loading", "disabled"])
                      ])
                    ], 32)
                  ])) : createCommentVNode("", true),
                  canEditRequestData.value || canSubmit.value ? (openBlock(), createBlock("section", {
                    key: 2,
                    class: "mt-6 rounded-xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-8"
                  }, [
                    createVNode("h2", { class: "text-xl font-semibold text-neutral-950" }, toDisplayString(canEditRequestData.value ? "Periksa biodata pemohon" : "Lengkapi draf pengajuan"), 1),
                    createVNode("p", { class: "mt-2 text-sm leading-6 text-neutral-600" }, toDisplayString(canEditRequestData.value ? "Koreksi data yang akan digunakan untuk membuat surat." : "Simpan perubahan biodata dan berkas sebelum mengirim pengajuan ke admin."), 1),
                    createVNode("form", {
                      novalidate: "",
                      "aria-busy": unref(form).processing,
                      class: "mt-6",
                      onSubmit: withModifiers(saveChanges, ["prevent"])
                    }, [
                      createVNode(_sfc_main$3, {
                        "model-value": unref(form).data_pemohon,
                        errors: unref(form).errors,
                        disabled: unref(form).processing,
                        onUpdateField: handleUpdateField
                      }, null, 8, ["model-value", "errors", "disabled"]),
                      canSubmit.value ? (openBlock(), createBlock("section", {
                        key: 0,
                        class: "mt-4 border-t border-neutral-200 pt-6"
                      }, [
                        createVNode("h3", { class: "text-base font-semibold text-neutral-900" }, "Berkas persyaratan"),
                        createVNode(_sfc_main$4, {
                          "model-value": unref(form).berkas,
                          requirements: ((_l = application.value.jenis_surat) == null ? void 0 : _l.persyaratans) || [],
                          uploaded: application.value.berkas || [],
                          "pengajuan-id": application.value.id,
                          errors: unref(form).errors,
                          disabled: unref(form).processing,
                          class: "mt-4",
                          onSelectFile: handleSelectFile,
                          onRemoveFile: handleRemoveFile
                        }, null, 8, ["model-value", "requirements", "uploaded", "pengajuan-id", "errors", "disabled"])
                      ])) : createCommentVNode("", true),
                      unref(form).progress ? (openBlock(), createBlock(_sfc_main$5, {
                        key: 1,
                        progress: unref(form).progress.percentage,
                        class: "mt-5"
                      }, null, 8, ["progress"])) : createCommentVNode("", true),
                      createVNode("div", { class: "mt-6 flex flex-col gap-3 border-t border-neutral-200 pt-6 sm:flex-row sm:items-center sm:justify-between" }, [
                        createVNode(_sfc_main$2, {
                          type: "submit",
                          variant: "secondary",
                          "additional-class": "w-full sm:w-auto",
                          disabled: unref(form).processing,
                          "is-loading": unref(form).processing && activeOperation.value === "save"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(unref(form).processing && activeOperation.value === "save" ? "Menyimpan perubahan..." : canEditRequestData.value ? "Simpan koreksi" : "Simpan perubahan"), 1)
                          ]),
                          _: 1
                        }, 8, ["disabled", "is-loading"]),
                        unref(form).recentlySuccessful ? (openBlock(), createBlock("p", {
                          key: 0,
                          role: "status",
                          class: "text-sm text-emerald-800"
                        }, " Perubahan tersimpan. ")) : createCommentVNode("", true),
                        canSubmit.value ? (openBlock(), createBlock(_sfc_main$2, {
                          key: 1,
                          type: "button",
                          "additional-class": "w-full sm:w-auto",
                          disabled: unref(form).processing || Object.keys(unref(form).berkas).length > 0,
                          "is-loading": unref(form).processing && activeOperation.value === "submit",
                          onClick: submitToAdmin
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(unref(form).processing && activeOperation.value === "submit" ? "Mengirim pengajuan..." : "Kirim ke admin"), 1)
                          ]),
                          _: 1
                        }, 8, ["disabled", "is-loading"])) : createCommentVNode("", true)
                      ]),
                      canSubmit.value && Object.keys(unref(form).berkas).length > 0 ? (openBlock(), createBlock("p", {
                        key: 2,
                        class: "mt-3 text-sm leading-6 text-amber-800"
                      }, " Simpan berkas yang baru dipilih sebelum mengirim pengajuan. ")) : createCommentVNode("", true)
                    ], 40, ["aria-busy"])
                  ])) : (openBlock(), createBlock("section", {
                    key: 3,
                    class: "mt-6 rounded-xl border border-neutral-200 bg-white p-5 sm:p-8"
                  }, [
                    createVNode("h2", { class: "text-xl font-semibold text-neutral-950" }, "Biodata pemohon"),
                    createVNode("dl", { class: "mt-5 grid gap-4 sm:grid-cols-2" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(unref(applicantFields), (field) => {
                        return openBlock(), createBlock("div", {
                          key: field.key,
                          class: ["min-w-0 rounded-lg bg-neutral-50 p-4", { "sm:col-span-2": field.fullWidth }]
                        }, [
                          createVNode("dt", { class: "text-xs font-semibold text-neutral-500" }, toDisplayString(field.label), 1),
                          createVNode("dd", { class: "mt-2 whitespace-pre-wrap break-words text-sm text-neutral-900" }, toDisplayString(unref(applicantValue)(application.value.data_pemohon, field.key)), 1)
                        ], 2);
                      }), 128))
                    ])
                  ])),
                  !canSubmit.value ? (openBlock(), createBlock("section", {
                    key: 4,
                    class: "mt-6 rounded-xl border border-neutral-200 bg-white p-5 sm:p-8"
                  }, [
                    createVNode("h2", { class: "text-xl font-semibold text-neutral-950" }, "Berkas persyaratan"),
                    ((_m = application.value.berkas) == null ? void 0 : _m.length) ? (openBlock(), createBlock("ul", {
                      key: 0,
                      class: "mt-4 divide-y divide-neutral-200 rounded-lg border border-neutral-200"
                    }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(application.value.berkas, (file) => {
                        var _a2;
                        return openBlock(), createBlock("li", {
                          key: file.id,
                          class: "flex min-w-0 flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
                        }, [
                          createVNode("div", { class: "min-w-0" }, [
                            createVNode("p", { class: "break-all font-medium text-neutral-900" }, toDisplayString(file.nama_asli), 1),
                            createVNode("p", { class: "mt-1 text-sm text-neutral-500" }, toDisplayString(((_a2 = file.persyaratan) == null ? void 0 : _a2.name) || file.mime_type), 1)
                          ]),
                          createVNode("a", {
                            href: _ctx.route("pengajuan.berkas", [application.value.id, file.id]),
                            class: "shrink-0 rounded-lg px-2 py-2 text-sm font-semibold text-primary-700 hover:bg-primary-50"
                          }, " Unduh berkas ", 8, ["href"])
                        ]);
                      }), 128))
                    ])) : (openBlock(), createBlock("p", {
                      key: 1,
                      class: "mt-3 text-sm text-neutral-500"
                    }, "Belum ada berkas yang diunggah."))
                  ])) : createCommentVNode("", true)
                ], 512), [
                  [vShow, activeTab.value === "detail"]
                ]),
                withDirectives(createVNode("div", {
                  role: "tabpanel",
                  "aria-labelledby": "history-tab",
                  class: "mt-6"
                }, [
                  createVNode("section", { class: "rounded-xl border border-neutral-200 bg-white" }, [
                    createVNode("div", { class: "border-b border-neutral-200 px-5 py-4" }, [
                      createVNode("h2", { class: "text-xl font-semibold text-neutral-950" }, "Riwayat Perubahan"),
                      createVNode("p", { class: "mt-1 text-sm text-neutral-600" }, " Catatan aktivitas pada pengajuan ini, termasuk pembuatan, pengiriman, perubahan data, unggah berkas, dan keputusan admin. ")
                    ]),
                    ((_n = application.value.logs) == null ? void 0 : _n.length) ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "divide-y divide-neutral-200 p-5"
                    }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(application.value.logs, (log) => {
                        return openBlock(), createBlock("div", {
                          key: log.id,
                          class: "py-4 first:pt-0 last:pb-0"
                        }, [
                          createVNode("div", { class: "flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between" }, [
                            createVNode("div", { class: "flex items-center gap-3" }, [
                              createVNode("span", {
                                class: [
                                  "shrink-0 rounded-full border px-3 py-1 text-xs font-semibold",
                                  unref(logActionColors)[log.action] || "border-neutral-200 bg-neutral-100 text-neutral-700"
                                ]
                              }, toDisplayString(unref(logActionLabels)[log.action] || log.action), 3),
                              createVNode("time", { class: "whitespace-nowrap text-sm text-neutral-500" }, toDisplayString(unref(formatSubmissionDate)(log.created_at, true)), 1)
                            ]),
                            log.user ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "flex items-center gap-2 text-sm text-neutral-500"
                            }, [
                              createVNode("span", { class: "font-medium text-neutral-700" }, toDisplayString(log.user.name), 1)
                            ])) : createCommentVNode("", true)
                          ]),
                          log.old_data || log.new_data ? (openBlock(), createBlock("div", {
                            key: 0,
                            class: "mt-3 text-sm"
                          }, [
                            log.old_data ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "mb-2"
                            }, [
                              createVNode("p", { class: "font-medium text-neutral-700" }, "Sebelumnya:"),
                              createVNode("pre", { class: "mt-1 overflow-x-auto whitespace-pre-wrap rounded-lg bg-neutral-50 p-3 font-mono text-xs text-neutral-600" }, toDisplayString(unref(formatLogData)(log.old_data)), 1)
                            ])) : createCommentVNode("", true),
                            log.new_data ? (openBlock(), createBlock("div", { key: 1 }, [
                              createVNode("p", { class: "font-medium text-neutral-700" }, "Menjadi:"),
                              createVNode("pre", { class: "mt-1 overflow-x-auto whitespace-pre-wrap rounded-lg bg-neutral-50 p-3 font-mono text-xs text-neutral-600" }, toDisplayString(unref(formatLogData)(log.new_data)), 1)
                            ])) : createCommentVNode("", true)
                          ])) : (openBlock(), createBlock("div", {
                            key: 1,
                            class: "mt-3 text-sm text-neutral-500"
                          }, "Tidak ada detail perubahan."))
                        ]);
                      }), 128))
                    ])) : (openBlock(), createBlock("div", {
                      key: 1,
                      class: "px-5 py-12 text-center"
                    }, [
                      createVNode("p", { class: "text-neutral-500" }, "Belum ada riwayat perubahan untuk pengajuan ini.")
                    ]))
                  ])
                ], 512), [
                  [vShow, activeTab.value === "history"]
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Pengajuan/Detail.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
