import { ref, onMounted, onUnmounted, watch, toValue, defineComponent, computed, unref, createVNode, resolveDynamicComponent, createSlots, withCtx, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, withModifiers, renderList, withDirectives, vModelSelect, vModelText, vShow, nextTick, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderVNode, ssrInterpolate, ssrRenderClass, ssrRenderAttr, ssrIncludeBooleanAttr, ssrRenderList, ssrRenderStyle, ssrLooseContain, ssrLooseEqual } from "vue/server-renderer";
import { usePage, useForm, router, Head, Link } from "@inertiajs/vue3";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-DU0tHKEk.js";
import { _ as _sfc_main$2 } from "./PortalLayout-CIC1WI53.js";
import { _ as _sfc_main$3 } from "./BaseButton-Be2AQ8dW.js";
import { _ as _sfc_main$8 } from "./BaseModal-CpelXE2x.js";
import { _ as _sfc_main$4 } from "./UploadProgress-CQwzvMmR.js";
import { u as useToast } from "./useToast-CnMoWclk.js";
import _sfc_main$5 from "./ApplicantFields-BjVNJNDi.js";
import _sfc_main$6 from "./ExtraTemplateFields-DXqasbRt.js";
import _sfc_main$7 from "./RequirementUploads-shywxEoC.js";
import { g as formatLogData, b as applicantData, c as applicantFields, s as statusPresentation, f as formatSubmissionDate, d as applicantValue, l as logActionColors, h as logActionLabels, a as statusLabels, e as errorInputId } from "./presentation-DosPRCSJ.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "sweetalert2";
import "./BaseInput-ylKUwkyE.js";
function useApplicationRealtime(applicationSource) {
  const latestUpdate = ref(null);
  const isConnected = ref(false);
  const error = ref(null);
  let activeChannelName = null;
  let activeChannel = null;
  const handleConnected = () => {
    isConnected.value = true;
    error.value = null;
  };
  const handleDisconnected = () => {
    isConnected.value = false;
  };
  const getPusherConnection = () => {
    var _a, _b, _c;
    if (typeof window === "undefined") {
      return void 0;
    }
    return (_c = (_b = (_a = window.Echo) == null ? void 0 : _a.connector) == null ? void 0 : _b.pusher) == null ? void 0 : _c.connection;
  };
  const disconnect = () => {
    var _a, _b, _c;
    if (typeof window === "undefined") {
      return;
    }
    const connection = getPusherConnection();
    if (connection) {
      (_a = connection.unbind) == null ? void 0 : _a.call(connection, "connected", handleConnected);
      (_b = connection.unbind) == null ? void 0 : _b.call(connection, "disconnected", handleDisconnected);
    }
    if (activeChannelName && ((_c = window.Echo) == null ? void 0 : _c.leave)) {
      try {
        window.Echo.leave(activeChannelName);
      } catch (leaveError) {
        console.error("Failed to leave realtime channel:", leaveError);
      }
    }
    activeChannelName = null;
    activeChannel = null;
    isConnected.value = false;
  };
  const connect = (overrideApplication) => {
    var _a, _b, _c;
    if (typeof window === "undefined" || !((_a = window.Echo) == null ? void 0 : _a.private)) {
      isConnected.value = false;
      error.value = null;
      return;
    }
    const targetApplication = overrideApplication ?? toValue(applicationSource);
    if (!(targetApplication == null ? void 0 : targetApplication.user_id)) {
      return;
    }
    disconnect();
    activeChannelName = `pengajuan.${targetApplication.user_id}`;
    const applicationId = targetApplication.id;
    try {
      activeChannel = window.Echo.private(activeChannelName).listen(".pengajuan.status.changed", (event) => {
        if (event.pengajuan_id === applicationId) {
          latestUpdate.value = event;
          isConnected.value = true;
          error.value = null;
        }
      }).error(() => {
        error.value = "Koneksi real-time tidak aktif";
        isConnected.value = false;
      });
      const connection = getPusherConnection();
      if (connection) {
        isConnected.value = connection.state === "connected";
        if (isConnected.value) {
          error.value = null;
        }
        (_b = connection.bind) == null ? void 0 : _b.call(connection, "connected", handleConnected);
        (_c = connection.bind) == null ? void 0 : _c.call(connection, "disconnected", handleDisconnected);
      }
    } catch (connectError) {
      console.error("Failed to initialize realtime channel:", connectError);
      activeChannelName = null;
      activeChannel = null;
      isConnected.value = false;
      error.value = null;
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
const MAX_RESULT_PDF_BYTES = 5 * 1024 * 1024;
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
    const backendMissingRequirements = computed(() => {
      return page.props.missingRequirements ?? [];
    });
    const historicalFiles = computed(() => {
      return page.props.historicalFiles ?? [];
    });
    const historicalFileIds = computed(() => {
      return new Set(historicalFiles.value.map((file) => file.id));
    });
    const activeUploadedFiles = computed(() => {
      return (application.value.berkas ?? []).filter((file) => !historicalFileIds.value.has(file.id));
    });
    const formattedLogs = computed(() => {
      return (application.value.logs ?? []).map((log) => ({
        ...log,
        oldDataText: formatLogData(log.old_data),
        newDataText: formatLogData(log.new_data)
      }));
    });
    const isAdmin = computed(() => {
      var _a, _b;
      return ((_b = (_a = authUser.value) == null ? void 0 : _a.roles) == null ? void 0 : _b.includes("admin")) ?? false;
    });
    const isOwner = computed(() => {
      var _a;
      return ((_a = authUser.value) == null ? void 0 : _a.id) === application.value.user_id;
    });
    const layoutComponent = computed(() => isAdmin.value ? _sfc_main$1 : _sfc_main$2);
    const canDeleteDraft = computed(() => {
      if (typeof page.props.canDelete === "boolean") {
        return page.props.canDelete;
      }
      return isOwner.value && application.value.status === "draft";
    });
    const hasResultDocument = computed(() => {
      return Boolean(application.value.hasil_surat_nama || application.value.hasil_surat_uploaded_at);
    });
    const canUploadResult = computed(() => {
      if (typeof page.props.canUploadResult === "boolean") {
        return page.props.canUploadResult;
      }
      return isAdmin.value && application.value.status === "approved";
    });
    const isAdminDataCorrection = computed(() => {
      return canEditRequestData.value && isAdmin.value && ["submitted", "processing", "revision"].includes(application.value.status);
    });
    const canEditFormSection = computed(() => isAdminDataCorrection.value || canSubmit.value);
    const backLinkHref = computed(() => {
      if (isAdmin.value) {
        return route("admin.pengajuan.index");
      }
      return route("pengajuan.riwayat");
    });
    const backLinkLabel = computed(() => {
      if (isAdmin.value) {
        return "← Antrean pengajuan";
      }
      return "← Riwayat surat";
    });
    const activeOperation = ref(null);
    const activeTab = ref("detail");
    const showSubmitConfirm = ref(false);
    const showStatusConfirm = ref(false);
    const showDeleteDraftConfirm = ref(false);
    const isDeletingDraft = ref(false);
    const previewTarget = ref(null);
    const form = useForm({
      data_pemohon: applicantData(application.value.data_pemohon),
      berkas: {}
    });
    let syncedFormApplicationId = application.value.id;
    watch(
      () => [application.value.id, application.value.data_pemohon],
      ([nextApplicationId, nextApplicantData]) => {
        if (nextApplicationId !== syncedFormApplicationId) {
          syncedFormApplicationId = nextApplicationId;
          form.defaults({
            data_pemohon: applicantData(nextApplicantData),
            berkas: {}
          });
          form.reset();
          return;
        }
        if (form.isDirty) {
          return;
        }
        form.defaults({
          data_pemohon: applicantData(nextApplicantData),
          berkas: {}
        });
        form.data_pemohon = applicantData(nextApplicantData);
      },
      { deep: true }
    );
    const missingBiodataFields = computed(() => {
      return applicantFields.filter((field) => {
        var _a;
        return !field.optional && !((_a = form.data_pemohon[field.key]) == null ? void 0 : _a.trim());
      }).map((field) => field.label);
    });
    const missingRequirementNames = computed(() => {
      var _a;
      if (backendMissingRequirements.value.length > 0) {
        return backendMissingRequirements.value.map((requirement) => requirement.name);
      }
      const uploadedIds = new Set((application.value.berkas ?? []).map((file) => file.persyaratan_id));
      return (((_a = application.value.jenis_surat) == null ? void 0 : _a.persyaratans) ?? []).filter((requirement) => !uploadedIds.has(requirement.id)).map((requirement) => requirement.name);
    });
    const hasUnsavedSelectedFiles = computed(() => Object.keys(form.berkas).length > 0);
    const isChecklistComplete = computed(() => {
      return missingBiodataFields.value.length === 0 && missingRequirementNames.value.length === 0;
    });
    const canManageStatus = computed(() => {
      return isAdmin.value && ["submitted", "processing", "revision"].includes(application.value.status);
    });
    const getDefaultNextStatus = (status) => {
      if (status === "submitted" || status === "revision") {
        return "processing";
      }
      return "approved";
    };
    const statusOptions = computed(() => {
      if (application.value.status === "submitted") {
        return [{ value: "processing", label: "Mulai Diproses" }];
      }
      if (application.value.status === "revision") {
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
    });
    const selectedNextStatus = ref("");
    const adminNote = ref("");
    const statusErrors = ref([]);
    const isUpdatingStatus = ref(false);
    const hasUnsavedStatusDraft = ref(false);
    let previousStatusKey = "";
    watch(
      () => [application.value.id, application.value.status, application.value.catatan_admin],
      ([applicationId, currentStatus, currentNote]) => {
        const statusKey = `${applicationId}:${currentStatus}`;
        const statusChanged = statusKey !== previousStatusKey;
        previousStatusKey = statusKey;
        if (!statusChanged && hasUnsavedStatusDraft.value) {
          return;
        }
        selectedNextStatus.value = getDefaultNextStatus(currentStatus);
        adminNote.value = currentStatus === "submitted" ? "" : currentNote ?? "";
        statusErrors.value = [];
        hasUnsavedStatusDraft.value = false;
      },
      { immediate: true }
    );
    const noteIsRequired = computed(() => {
      return selectedNextStatus.value === "rejected" || selectedNextStatus.value === "revision";
    });
    const isPermanentDecision = computed(() => {
      return selectedNextStatus.value === "approved" || selectedNextStatus.value === "rejected";
    });
    const resultForm = useForm({
      hasil_surat: null
    });
    const resultInputRef = ref(null);
    const resultClientError = ref("");
    const { latestUpdate, isConnected } = useApplicationRealtime(application);
    watch(latestUpdate, (updateEvent) => {
      var _a;
      if (!updateEvent) {
        return;
      }
      const nextLabel = updateEvent.new_status_label || ((_a = statusPresentation[updateEvent.new_status]) == null ? void 0 : _a.label) || updateEvent.new_status;
      toast.info(`Status pengajuan berubah menjadi ${nextLabel}.`, "Pembaruan Status");
      router.reload({
        only: [
          "pengajuan",
          "canEditRequestData",
          "canSubmit",
          "canDelete",
          "canUploadResult",
          "missingRequirements",
          "historicalFiles"
        ]
      });
    });
    const focusErrorField = async (errorKey) => {
      var _a;
      activeTab.value = "detail";
      await nextTick();
      (_a = document.getElementById(errorInputId(errorKey))) == null ? void 0 : _a.focus();
    };
    const saveChanges = () => {
      if (form.processing || !canEditFormSection.value) {
        return;
      }
      activeOperation.value = "save";
      form.transform(
        (data) => isAdminDataCorrection.value ? { data_pemohon: data.data_pemohon } : data
      );
      const requestOptions = {
        preserveScroll: true,
        onSuccess: () => {
          form.defaults({
            data_pemohon: applicantData(application.value.data_pemohon),
            berkas: {}
          });
          form.reset();
        },
        onError: (errors) => focusErrorField(Object.keys(errors)[0] || ""),
        onFinish: () => {
          activeOperation.value = null;
        }
      };
      if (isAdminDataCorrection.value) {
        form.patch(route("admin.pengajuan.data", application.value.id), requestOptions);
      } else {
        form.post(route("pengajuan.update", application.value.id), requestOptions);
      }
    };
    const requestSubmitToAdmin = () => {
      if (form.processing || !canSubmit.value || hasUnsavedSelectedFiles.value) {
        return;
      }
      showSubmitConfirm.value = true;
    };
    const confirmSubmitToAdmin = () => {
      if (form.processing || !canSubmit.value || hasUnsavedSelectedFiles.value) {
        return;
      }
      showSubmitConfirm.value = false;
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
    const requestStatusUpdate = (overrideStatus) => {
      if (isUpdatingStatus.value || !canManageStatus.value) {
        return;
      }
      if (overrideStatus) {
        selectedNextStatus.value = overrideStatus;
      }
      if (application.value.status === "submitted") {
        adminNote.value = "";
      }
      const trimmedNote = adminNote.value.trim();
      if (noteIsRequired.value && !trimmedNote) {
        statusErrors.value = [
          selectedNextStatus.value === "rejected" ? "Catatan alasan penolakan wajib diisi." : "Catatan revisi wajib diisi agar warga mengetahui perbaikan yang diperlukan."
        ];
        return;
      }
      statusErrors.value = [];
      showStatusConfirm.value = true;
    };
    const confirmStatusUpdate = () => {
      if (isUpdatingStatus.value || !canManageStatus.value) {
        return;
      }
      showStatusConfirm.value = false;
      statusErrors.value = [];
      isUpdatingStatus.value = true;
      router.patch(
        route("admin.pengajuan.status", application.value.id),
        {
          status: selectedNextStatus.value,
          catatan_admin: application.value.status === "submitted" ? null : adminNote.value.trim() || null
        },
        {
          preserveScroll: true,
          onSuccess: () => {
            hasUnsavedStatusDraft.value = false;
          },
          onError: (errors) => {
            const collected = Object.values(errors).flat().filter((message) => Boolean(message));
            statusErrors.value = collected.length > 0 ? collected : ["Gagal memperbarui status pengajuan."];
          },
          onFinish: () => {
            isUpdatingStatus.value = false;
          }
        }
      );
    };
    const confirmDeleteDraft = () => {
      if (isDeletingDraft.value || !canDeleteDraft.value) {
        return;
      }
      showDeleteDraftConfirm.value = false;
      isDeletingDraft.value = true;
      router.delete(route("pengajuan.destroy", application.value.id), {
        onError: (errors) => {
          const firstError = Object.values(errors).flat().find((message) => Boolean(message));
          toast.error(firstError || "Gagal menghapus draf pengajuan.");
        },
        onFinish: () => {
          isDeletingDraft.value = false;
        }
      });
    };
    const handleSelectResultFile = (event) => {
      var _a, _b;
      const input = event.target;
      const file = (_a = input.files) == null ? void 0 : _a[0];
      if (!file) {
        resultForm.hasil_surat = null;
        resultClientError.value = "";
        return;
      }
      const extension = ((_b = file.name.split(".").pop()) == null ? void 0 : _b.toLowerCase()) ?? "";
      if (extension !== "pdf" || file.type && file.type !== "application/pdf") {
        resultClientError.value = "Surat jadi wajib berupa berkas PDF.";
        resultForm.hasil_surat = null;
        input.value = "";
        return;
      }
      if (file.size > MAX_RESULT_PDF_BYTES) {
        resultClientError.value = "Ukuran berkas PDF melebihi batas maksimal 5 MB.";
        resultForm.hasil_surat = null;
        input.value = "";
        return;
      }
      resultClientError.value = "";
      resultForm.hasil_surat = file;
    };
    const uploadResultPdf = () => {
      if (!canUploadResult.value || resultForm.processing || !resultForm.hasil_surat) {
        return;
      }
      resultForm.post(route("admin.pengajuan.hasil.store", application.value.id), {
        forceFormData: true,
        preserveScroll: true,
        onSuccess: () => {
          resultForm.reset("hasil_surat");
          resultClientError.value = "";
          if (resultInputRef.value) {
            resultInputRef.value.value = "";
          }
        }
      });
    };
    const resolveFileKind = (fileName, mimeType) => {
      var _a;
      const lowerMime = (mimeType ?? "").toLowerCase().trim();
      const extension = ((_a = fileName.split(".").pop()) == null ? void 0 : _a.toLowerCase()) ?? "";
      if (lowerMime) {
        if (lowerMime === "application/pdf" && extension === "pdf") {
          return "pdf";
        }
        if (lowerMime === "image/jpeg" && (extension === "jpg" || extension === "jpeg") || lowerMime === "image/png" && extension === "png") {
          return "image";
        }
        return "other";
      }
      if (extension === "pdf") {
        return "pdf";
      }
      if (extension === "jpg" || extension === "jpeg" || extension === "png") {
        return "image";
      }
      return "other";
    };
    const openAttachmentPreview = (file) => {
      var _a;
      const downloadUrl = route("pengajuan.berkas", [application.value.id, file.id]);
      const previewUrl = `${downloadUrl}${downloadUrl.includes("?") ? "&" : "?"}preview=1`;
      previewTarget.value = {
        title: ("persyaratan_name" in file ? file.persyaratan_name : (_a = file.persyaratan) == null ? void 0 : _a.name) || "Pratinjau Berkas",
        fileName: file.nama_asli,
        previewUrl,
        downloadUrl,
        kind: resolveFileKind(file.nama_asli, file.mime_type)
      };
    };
    const openResultPreview = () => {
      const downloadUrl = route("pengajuan.hasil.download", application.value.id);
      const previewUrl = `${downloadUrl}${downloadUrl.includes("?") ? "&" : "?"}preview=1`;
      previewTarget.value = {
        title: "Surat Jadi (PDF)",
        fileName: application.value.hasil_surat_nama || "surat-jadi.pdf",
        previewUrl,
        downloadUrl,
        kind: "pdf"
      };
    };
    const printReceipt = () => {
      if (typeof window !== "undefined") {
        window.print();
      }
    };
    const handleUpdateField = (key, value) => {
      form.data_pemohon[key] = value;
    };
    const handleUpdateExtraField = (key, value) => {
      form.data_pemohon[key] = value;
    };
    const templateSchema = computed(() => page.props.templateSchema ?? null);
    const generatedPdfUrl = computed(() => route("pengajuan.document.pdf", application.value.id));
    const generatedPdfDownloadUrl = computed(() => `${generatedPdfUrl.value}?download=1`);
    const generatedDocxUrl = computed(() => route("pengajuan.document.docx", application.value.id));
    const openGeneratedPdfPreview = () => {
      var _a, _b;
      previewTarget.value = {
        title: `Draf Resmi — ${((_a = application.value.jenis_surat) == null ? void 0 : _a.name) || "Surat Keterangan"}`,
        fileName: `${(((_b = application.value.jenis_surat) == null ? void 0 : _b.name) || "surat-keterangan").toLowerCase().replace(/\s+/g, "-")}.pdf`,
        previewUrl: generatedPdfUrl.value,
        downloadUrl: generatedPdfDownloadUrl.value,
        kind: "pdf"
      };
    };
    const handleSelectFile = (requirementId, file) => {
      form.berkas[requirementId] = file;
    };
    const handleRemoveFile = (requirementId) => {
      delete form.berkas[requirementId];
    };
    const adminNoteBannerClass = computed(() => {
      if (application.value.status === "rejected") {
        return "border-red-200 bg-red-50 text-red-800";
      }
      if (application.value.status === "revision") {
        return "border-orange-200 bg-orange-50 text-orange-900";
      }
      return "border-amber-200 bg-amber-50 text-amber-900";
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Detail Pengajuan" }, null, _parent));
      ssrRenderVNode(_push, createVNode(resolveDynamicComponent(layoutComponent.value), null, createSlots({
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x;
          if (_push2) {
            _push2(`<div class="mx-auto max-w-5xl"${_scopeId}><div class="print:hidden mb-5 flex flex-wrap items-center justify-between gap-3"${_scopeId}>`);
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
            _push2(`<div class="flex flex-wrap items-center gap-2"${_scopeId}>`);
            if (unref(isConnected)) {
              _push2(`<span class="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700"${_scopeId}><span class="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true"${_scopeId}></span> Pembaruan langsung aktif </span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(ssrRenderComponent(_sfc_main$3, {
              type: "button",
              variant: "outline",
              size: "sm",
              onClick: printReceipt
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Cetak Tanda Terima `);
                } else {
                  return [
                    createTextVNode(" Cetak Tanda Terima ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            if (application.value.status === "rejected" && ((_a = application.value.jenis_surat) == null ? void 0 : _a.id) && isOwner.value) {
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("pengajuan.create", application.value.jenis_surat.id),
                class: "btn-primary btn-sm"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` Ajukan Ulang `);
                  } else {
                    return [
                      createTextVNode(" Ajukan Ulang ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div><div class="print-receipt rounded-xl border border-neutral-200 bg-white p-5 sm:p-6"${_scopeId}><div class="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between"${_scopeId}><div class="min-w-0"${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600"${_scopeId}> Kelurahan Tobekgodang — Tanda Terima Pengajuan </p><h2 class="mt-2 break-words text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"${_scopeId}>${ssrInterpolate(((_b = application.value.jenis_surat) == null ? void 0 : _b.name) || "Pengajuan surat")}</h2>`);
            if (((_c = application.value.user) == null ? void 0 : _c.name) || ((_d = application.value.data_pemohon) == null ? void 0 : _d.nama)) {
              _push2(`<p class="mt-1 text-sm text-neutral-600"${_scopeId}> Pemohon: ${ssrInterpolate(((_e = application.value.data_pemohon) == null ? void 0 : _e.nama) || ((_f = application.value.user) == null ? void 0 : _f.name))}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><span class="${ssrRenderClass([
              ((_g = unref(statusPresentation)[application.value.status]) == null ? void 0 : _g.classes) || "bg-neutral-100 text-neutral-700",
              "shrink-0 rounded-full px-4 py-2 text-sm font-semibold"
            ])}"${_scopeId}>${ssrInterpolate(((_h = unref(statusPresentation)[application.value.status]) == null ? void 0 : _h.label) || "Status belum tersedia")}</span></div><dl class="mt-6 grid gap-4 border-t border-neutral-100 pt-5 sm:grid-cols-2 lg:grid-cols-3"${_scopeId}><div${_scopeId}><dt class="text-xs font-semibold text-neutral-500"${_scopeId}>Tanggal dibuat</dt><dd class="mt-1.5 text-sm font-medium text-neutral-900"${_scopeId}>${ssrInterpolate(unref(formatSubmissionDate)(application.value.created_at, true))}</dd></div><div${_scopeId}><dt class="text-xs font-semibold text-neutral-500"${_scopeId}>Tanggal dikirim</dt><dd class="mt-1.5 text-sm font-medium text-neutral-900"${_scopeId}>${ssrInterpolate(application.value.submitted_at ? unref(formatSubmissionDate)(application.value.submitted_at, true) : "Belum dikirim")}</dd></div>`);
            if (application.value.nomor_surat) {
              _push2(`<div${_scopeId}><dt class="text-xs font-semibold text-neutral-500"${_scopeId}>Nomor Surat</dt><dd class="mt-1.5 font-mono text-sm font-medium text-neutral-900"${_scopeId}>${ssrInterpolate(application.value.nomor_surat)}</dd></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</dl></div>`);
            if (application.value.catatan_admin) {
              _push2(`<div class="${ssrRenderClass([adminNoteBannerClass.value, "mt-5 rounded-lg border p-4"])}"${_scopeId}><p class="text-sm font-semibold"${_scopeId}>Catatan admin</p><p class="mt-1 whitespace-pre-wrap text-sm"${_scopeId}>${ssrInterpolate(application.value.catatan_admin)}</p></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<section class="${ssrRenderClass([application.value.status === "approved" ? "border-emerald-200 bg-gradient-to-br from-emerald-50/70 via-white to-white" : "border-primary-200 bg-gradient-to-br from-primary-50/60 via-white to-white", "mt-6 overflow-hidden rounded-xl border shadow-sm"])}"${_scopeId}><div class="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"${_scopeId}><div class="space-y-1.5"${_scopeId}><div class="flex flex-wrap items-center gap-2"${_scopeId}><h2 class="text-lg font-semibold text-neutral-950"${_scopeId}>Surat Resmi (PDF &amp; Word)</h2>`);
            if (application.value.status === "approved") {
              _push2(`<span class="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800"${_scopeId}> ✓ Siap Cetak Resmi </span>`);
            } else {
              _push2(`<span class="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800"${_scopeId}> Draf — Belum Disahkan </span>`);
            }
            _push2(`</div><p class="max-w-2xl text-xs leading-5 text-neutral-600"${_scopeId}>`);
            if (application.value.status === "approved") {
              _push2(`<!--[--> Nomor surat resmi dan blok tanda tangan elektronik sudah terpasang. Pilih <strong${_scopeId}>Word (.docx)</strong> bila admin perlu mengedit sebelum tanda tangan / Srikandi. <!--]-->`);
            } else {
              _push2(`<!--[--> Pratinjau &amp; unduhan saat ini memakai watermark <strong${_scopeId}>Draf — Belum Disahkan</strong>. Format otomatis mengikuti template resmi Kelurahan Tobekgodang. <!--]-->`);
            }
            _push2(`</p></div><div class="flex flex-wrap items-center gap-2"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$3, {
              type: "button",
              variant: "secondary",
              size: "sm",
              onClick: openGeneratedPdfPreview
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Pratinjau PDF `);
                } else {
                  return [
                    createTextVNode(" Pratinjau PDF ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<a${ssrRenderAttr("href", generatedPdfDownloadUrl.value)} class="btn-outline btn-sm whitespace-nowrap"${_scopeId}> Unduh PDF </a><a${ssrRenderAttr("href", generatedDocxUrl.value)} class="btn-primary btn-sm whitespace-nowrap"${_scopeId}> Unduh Word (.docx) </a></div></div></section>`);
            if (hasResultDocument.value || canUploadResult.value) {
              _push2(`<section class="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/40 p-5 shadow-sm sm:p-6"${_scopeId}><div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"${_scopeId}><div${_scopeId}><h2 class="text-lg font-semibold text-neutral-950"${_scopeId}>Surat Jadi (PDF)</h2><p class="mt-1 text-sm text-neutral-600"${_scopeId}> Dokumen resmi hasil pengajuan surat yang telah disetujui. </p></div>`);
              if (hasResultDocument.value) {
                _push2(`<div class="print:hidden flex shrink-0 flex-wrap gap-2"${_scopeId}>`);
                _push2(ssrRenderComponent(_sfc_main$3, {
                  type: "button",
                  size: "sm",
                  variant: "outline",
                  onClick: openResultPreview
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(` Pratinjau PDF `);
                    } else {
                      return [
                        createTextVNode(" Pratinjau PDF ")
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
                _push2(`<a${ssrRenderAttr("href", _ctx.route("pengajuan.hasil.download", application.value.id))} class="btn-primary btn-sm"${_scopeId}> Unduh Surat Jadi </a></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
              if (hasResultDocument.value) {
                _push2(`<div class="mt-4 rounded-lg border border-emerald-200 bg-white p-4 text-sm"${_scopeId}><p class="break-all font-semibold text-neutral-900"${_scopeId}>${ssrInterpolate(application.value.hasil_surat_nama || "Surat jadi (PDF)")}</p><p class="mt-1 text-xs text-neutral-500"${_scopeId}> Diunggah ${ssrInterpolate(unref(formatSubmissionDate)(application.value.hasil_surat_uploaded_at, true))} `);
                if ((_i = application.value.result_uploader) == null ? void 0 : _i.name) {
                  _push2(`<span${_scopeId}> oleh ${ssrInterpolate(application.value.result_uploader.name)}</span>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</p></div>`);
              } else {
                _push2(`<p class="mt-4 text-sm text-neutral-600"${_scopeId}> Belum ada dokumen surat jadi yang diunggah. </p>`);
              }
              if (canUploadResult.value) {
                _push2(`<form class="print:hidden mt-4 border-t border-emerald-200/80 pt-4"${_scopeId}><label for="result-pdf-input" class="label-base"${_scopeId}>${ssrInterpolate(hasResultDocument.value ? "Ganti Surat Jadi (PDF, maks. 5 MB)" : "Unggah Surat Jadi (PDF, maks. 5 MB)")}</label><div class="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center"${_scopeId}><input id="result-pdf-input" name="hasil_surat" type="file" accept=".pdf,application/pdf"${ssrIncludeBooleanAttr(unref(resultForm).processing) ? " disabled" : ""} class="block w-full min-w-0 text-sm text-neutral-700 file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-100 file:px-4 file:py-2.5 file:text-sm file:font-semibold file:text-emerald-800 hover:file:bg-emerald-200"${_scopeId}>`);
                _push2(ssrRenderComponent(_sfc_main$3, {
                  type: "submit",
                  size: "sm",
                  "additional-class": "shrink-0",
                  "is-loading": unref(resultForm).processing,
                  disabled: unref(resultForm).processing || !unref(resultForm).hasil_surat
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(unref(resultForm).processing ? "Mengunggah..." : hasResultDocument.value ? "Ganti PDF" : "Unggah PDF")}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(unref(resultForm).processing ? "Mengunggah..." : hasResultDocument.value ? "Ganti PDF" : "Unggah PDF"), 1)
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
                _push2(`</div>`);
                if (resultClientError.value || unref(resultForm).errors.hasil_surat) {
                  _push2(`<p role="alert" class="mt-2 text-sm text-red-600"${_scopeId}>${ssrInterpolate(resultClientError.value || unref(resultForm).errors.hasil_surat)}</p>`);
                } else {
                  _push2(`<!---->`);
                }
                if (unref(resultForm).progress) {
                  _push2(ssrRenderComponent(_sfc_main$4, {
                    progress: unref(resultForm).progress.percentage,
                    class: "mt-3"
                  }, null, _parent2, _scopeId));
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</form>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</section>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="print:hidden mt-6 border-b border-neutral-200"${_scopeId}><nav class="flex gap-1" role="tablist" aria-label="Tab navigasi detail pengajuan"${_scopeId}><button id="detail-tab" type="button" class="${ssrRenderClass([
              "rounded-t-lg border-b-2 px-4 py-3 text-sm font-semibold transition-colors",
              activeTab.value === "detail" ? "border-primary-600 text-primary-600" : "border-transparent text-neutral-500 hover:border-neutral-300 hover:text-neutral-700"
            ])}"${ssrRenderAttr("aria-selected", activeTab.value === "detail")} role="tab"${_scopeId}> Detail </button><button id="history-tab" type="button" class="${ssrRenderClass([
              "rounded-t-lg border-b-2 px-4 py-3 text-sm font-semibold transition-colors",
              activeTab.value === "history" ? "border-primary-600 text-primary-600" : "border-transparent text-neutral-500 hover:border-neutral-300 hover:text-neutral-700"
            ])}"${ssrRenderAttr("aria-selected", activeTab.value === "history")} role="tab"${_scopeId}> Riwayat Perubahan `);
            if ((_j = application.value.logs) == null ? void 0 : _j.length) {
              _push2(`<span class="ml-2 rounded-full bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-600"${_scopeId}>${ssrInterpolate(application.value.logs.length)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</button></nav></div>`);
            if (Object.keys(unref(form).errors).length) {
              _push2(`<div id="submission-errors" tabindex="-1" role="alert" class="print:hidden mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"${_scopeId}><p class="font-semibold"${_scopeId}>Periksa kembali pengajuan</p><ul class="mt-2 space-y-1"${_scopeId}><!--[-->`);
              ssrRenderList(unref(form).errors, (message, errorKey) => {
                _push2(`<li${_scopeId}><button type="button" class="rounded text-left underline underline-offset-2"${_scopeId}>${ssrInterpolate(message)}</button></li>`);
              });
              _push2(`<!--]--></ul></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div role="tabpanel" aria-labelledby="detail-tab" class="print-force-visible" style="${ssrRenderStyle(activeTab.value === "detail" ? null : { display: "none" })}"${_scopeId}>`);
            if (canManageStatus.value) {
              _push2(`<section class="print:hidden mt-6 rounded-xl border border-primary-200 bg-primary-50/40 p-5 shadow-sm sm:p-6"${_scopeId}><h2 class="text-lg font-semibold text-neutral-950"${_scopeId}>Keputusan &amp; Proses Admin</h2><p class="mt-1 text-sm text-neutral-600"${_scopeId}>${ssrInterpolate(application.value.status === "submitted" ? "Mulai memproses pengajuan ini untuk memeriksa berkas dan menentukan keputusan." : application.value.status === "revision" ? "Lanjutkan proses setelah warga memperbaiki pengajuan, atau tolak dengan catatan alasan wajib." : "Pilih tindak lanjut. Catatan wajib diisi untuk Perlu Revisi maupun Ditolak.")}</p>`);
              if (application.value.status === "submitted") {
                _push2(`<div class="mt-4 space-y-3"${_scopeId}>`);
                if (statusErrors.value.length > 0) {
                  _push2(`<div role="alert" class="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"${_scopeId}><p class="font-semibold"${_scopeId}>Status belum dapat diperbarui:</p><ul class="mt-1 list-disc space-y-0.5 pl-5"${_scopeId}><!--[-->`);
                  ssrRenderList(statusErrors.value, (errorMessage, index) => {
                    _push2(`<li${_scopeId}>${ssrInterpolate(errorMessage)}</li>`);
                  });
                  _push2(`<!--]--></ul></div>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end"${_scopeId}>`);
                _push2(ssrRenderComponent(_sfc_main$3, {
                  type: "button",
                  "is-loading": isUpdatingStatus.value,
                  disabled: isUpdatingStatus.value,
                  onClick: ($event) => requestStatusUpdate("processing")
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(isUpdatingStatus.value ? "Memperbarui status..." : "Mulai Diproses")}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(isUpdatingStatus.value ? "Memperbarui status..." : "Mulai Diproses"), 1)
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
                _push2(`</div></div>`);
              } else {
                _push2(`<form class="mt-4 space-y-4"${_scopeId}><div class="grid gap-4 sm:grid-cols-2"${_scopeId}><div${_scopeId}><label for="admin-next-status" class="label-base"${_scopeId}>Tindakan status</label><select id="admin-next-status" class="input-base"${ssrIncludeBooleanAttr(isUpdatingStatus.value) ? " disabled" : ""}${_scopeId}><!--[-->`);
                ssrRenderList(statusOptions.value, (option) => {
                  _push2(`<option${ssrRenderAttr("value", option.value)}${ssrIncludeBooleanAttr(Array.isArray(selectedNextStatus.value) ? ssrLooseContain(selectedNextStatus.value, option.value) : ssrLooseEqual(selectedNextStatus.value, option.value)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(option.label)}</option>`);
                });
                _push2(`<!--]--></select></div></div><div${_scopeId}><label for="admin-status-note" class="label-base"${_scopeId}> Catatan admin `);
                if (noteIsRequired.value) {
                  _push2(`<span aria-hidden="true" class="text-red-500"${_scopeId}>*</span>`);
                } else {
                  _push2(`<span class="font-normal text-neutral-500"${_scopeId}>(opsional)</span>`);
                }
                _push2(`</label><textarea id="admin-status-note" rows="3" class="input-base"${ssrIncludeBooleanAttr(isUpdatingStatus.value) ? " disabled" : ""}${ssrRenderAttr(
                  "placeholder",
                  selectedNextStatus.value === "rejected" ? "Jelaskan alasan penolakan" : selectedNextStatus.value === "revision" ? "Jelaskan biodata atau berkas yang perlu diperbaiki warga" : "Tambahkan catatan untuk pemohon bila diperlukan"
                )}${_scopeId}>${ssrInterpolate(adminNote.value)}</textarea></div>`);
                if (statusErrors.value.length > 0) {
                  _push2(`<div role="alert" class="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"${_scopeId}><p class="font-semibold"${_scopeId}>Status belum dapat diperbarui:</p><ul class="mt-1 list-disc space-y-0.5 pl-5"${_scopeId}><!--[-->`);
                  ssrRenderList(statusErrors.value, (errorMessage, index) => {
                    _push2(`<li${_scopeId}>${ssrInterpolate(errorMessage)}</li>`);
                  });
                  _push2(`<!--]--></ul></div>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`<div class="flex justify-end"${_scopeId}>`);
                _push2(ssrRenderComponent(_sfc_main$3, {
                  type: "submit",
                  variant: selectedNextStatus.value === "rejected" ? "danger" : "primary",
                  "is-loading": isUpdatingStatus.value,
                  disabled: isUpdatingStatus.value
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(isUpdatingStatus.value ? "Memperbarui status..." : selectedNextStatus.value === "approved" ? "Setujui Pengajuan" : selectedNextStatus.value === "revision" ? "Minta Revisi" : selectedNextStatus.value === "processing" ? "Lanjutkan Diproses" : "Tolak Pengajuan")}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(isUpdatingStatus.value ? "Memperbarui status..." : selectedNextStatus.value === "approved" ? "Setujui Pengajuan" : selectedNextStatus.value === "revision" ? "Minta Revisi" : selectedNextStatus.value === "processing" ? "Lanjutkan Diproses" : "Tolak Pengajuan"), 1)
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
                _push2(`</div></form>`);
              }
              _push2(`</section>`);
            } else {
              _push2(`<!---->`);
            }
            if (canEditFormSection.value) {
              _push2(`<section class="mt-6 rounded-xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-8"${_scopeId}><h2 class="text-xl font-semibold text-neutral-950"${_scopeId}>${ssrInterpolate(isAdminDataCorrection.value ? "Periksa biodata pemohon" : application.value.status === "revision" ? "Perbaiki pengajuan" : "Lengkapi draf pengajuan")}</h2><p class="mt-2 text-sm leading-6 text-neutral-600"${_scopeId}>${ssrInterpolate(isAdminDataCorrection.value ? "Koreksi data yang akan digunakan untuk membuat surat." : "Simpan perubahan biodata dan berkas sebelum mengirim pengajuan ke admin.")}</p><form novalidate${ssrRenderAttr("aria-busy", unref(form).processing)} class="mt-6"${_scopeId}>`);
              _push2(ssrRenderComponent(_sfc_main$5, {
                "model-value": unref(form).data_pemohon,
                errors: unref(form).errors,
                disabled: unref(form).processing,
                onUpdateField: handleUpdateField
              }, null, _parent2, _scopeId));
              if (templateSchema.value && templateSchema.value.extra_fields.length > 0) {
                _push2(`<div class="mt-6 border-t border-neutral-200 pt-6"${_scopeId}><h3 class="text-base font-semibold text-neutral-900"${_scopeId}> Isian Khusus ${ssrInterpolate(((_k = application.value.jenis_surat) == null ? void 0 : _k.name) || "Surat")}</h3>`);
                _push2(ssrRenderComponent(_sfc_main$6, {
                  schema: templateSchema.value,
                  "model-value": unref(form).data_pemohon,
                  errors: unref(form).errors,
                  disabled: unref(form).processing,
                  class: "mt-4",
                  onUpdateField: handleUpdateExtraField
                }, null, _parent2, _scopeId));
                _push2(`</div>`);
              } else {
                _push2(`<!---->`);
              }
              if (canSubmit.value) {
                _push2(`<section class="mt-4 border-t border-neutral-200 pt-6"${_scopeId}><h3 class="text-base font-semibold text-neutral-900"${_scopeId}>Berkas persyaratan</h3>`);
                _push2(ssrRenderComponent(_sfc_main$7, {
                  "model-value": unref(form).berkas,
                  requirements: ((_l = application.value.jenis_surat) == null ? void 0 : _l.persyaratans) || [],
                  uploaded: application.value.berkas || [],
                  "pengajuan-id": application.value.id,
                  errors: unref(form).errors,
                  disabled: unref(form).processing,
                  class: "mt-4",
                  onSelectFile: handleSelectFile,
                  onRemoveFile: handleRemoveFile,
                  onPreviewFile: openAttachmentPreview
                }, null, _parent2, _scopeId));
                _push2(`</section>`);
              } else {
                _push2(`<!---->`);
              }
              if (canSubmit.value) {
                _push2(`<div class="${ssrRenderClass([
                  isChecklistComplete.value && !hasUnsavedSelectedFiles.value ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-amber-200 bg-amber-50 text-amber-900",
                  "mt-6 rounded-xl border p-4 text-sm"
                ])}"${_scopeId}><p class="font-semibold"${_scopeId}>Checklist kelengkapan sebelum kirim ke admin</p><ul class="mt-2 space-y-1 text-xs leading-5"${_scopeId}><li${_scopeId}>${ssrInterpolate(missingBiodataFields.value.length === 0 ? "✓" : "•")} Biodata wajib: ${ssrInterpolate(missingBiodataFields.value.length === 0 ? "lengkap" : `belum diisi (${missingBiodataFields.value.join(", ")})`)}</li><li${_scopeId}>${ssrInterpolate(missingRequirementNames.value.length === 0 ? "✓" : "•")} Berkas persyaratan: ${ssrInterpolate(missingRequirementNames.value.length === 0 ? "lengkap" : `belum diunggah (${missingRequirementNames.value.join(", ")})`)}</li>`);
                if (hasUnsavedSelectedFiles.value) {
                  _push2(`<li${_scopeId}> • Ada berkas baru yang belum disimpan — klik &quot;Simpan perubahan&quot; terlebih dahulu. </li>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</ul></div>`);
              } else {
                _push2(`<!---->`);
              }
              if (unref(form).progress) {
                _push2(ssrRenderComponent(_sfc_main$4, {
                  progress: unref(form).progress.percentage,
                  class: "mt-5"
                }, null, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              _push2(`<div class="print:hidden mt-6 flex flex-col gap-3 border-t border-neutral-200 pt-6 sm:flex-row sm:items-center sm:justify-between"${_scopeId}><div class="flex flex-col gap-3 sm:flex-row sm:items-center"${_scopeId}>`);
              _push2(ssrRenderComponent(_sfc_main$3, {
                type: "submit",
                variant: "secondary",
                "additional-class": "w-full sm:w-auto",
                disabled: unref(form).processing,
                "is-loading": unref(form).processing && activeOperation.value === "save"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(unref(form).processing && activeOperation.value === "save" ? "Menyimpan perubahan..." : isAdminDataCorrection.value ? "Simpan koreksi" : "Simpan perubahan")}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(unref(form).processing && activeOperation.value === "save" ? "Menyimpan perubahan..." : isAdminDataCorrection.value ? "Simpan koreksi" : "Simpan perubahan"), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              if (canDeleteDraft.value) {
                _push2(ssrRenderComponent(_sfc_main$3, {
                  type: "button",
                  variant: "danger",
                  "additional-class": "w-full sm:w-auto",
                  disabled: unref(form).processing || isDeletingDraft.value,
                  onClick: ($event) => showDeleteDraftConfirm.value = true
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(` Hapus Draf `);
                    } else {
                      return [
                        createTextVNode(" Hapus Draf ")
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div><div class="flex flex-col gap-2 sm:flex-row sm:items-center"${_scopeId}>`);
              if (unref(form).recentlySuccessful) {
                _push2(`<p role="status" class="text-sm text-emerald-800"${_scopeId}> Perubahan tersimpan. </p>`);
              } else {
                _push2(`<!---->`);
              }
              if (canSubmit.value) {
                _push2(ssrRenderComponent(_sfc_main$3, {
                  type: "button",
                  "additional-class": "w-full sm:w-auto",
                  disabled: unref(form).processing || hasUnsavedSelectedFiles.value,
                  "is-loading": unref(form).processing && activeOperation.value === "submit",
                  onClick: requestSubmitToAdmin
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(unref(form).processing && activeOperation.value === "submit" ? "Mengirim pengajuan..." : application.value.status === "revision" ? "Kirim Ulang ke Admin" : "Kirim ke admin")}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(unref(form).processing && activeOperation.value === "submit" ? "Mengirim pengajuan..." : application.value.status === "revision" ? "Kirim Ulang ke Admin" : "Kirim ke admin"), 1)
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div></div></form></section>`);
            } else {
              _push2(`<section class="mt-6 rounded-xl border border-neutral-200 bg-white p-5 sm:p-8"${_scopeId}><h2 class="text-xl font-semibold text-neutral-950"${_scopeId}>Biodata pemohon</h2><dl class="mt-5 grid gap-4 sm:grid-cols-2"${_scopeId}><!--[-->`);
              ssrRenderList(unref(applicantFields), (field) => {
                _push2(`<div class="${ssrRenderClass([{ "sm:col-span-2": field.fullWidth }, "min-w-0 rounded-lg bg-neutral-50 p-4"])}"${_scopeId}><dt class="text-xs font-semibold text-neutral-500"${_scopeId}>${ssrInterpolate(field.label)}</dt><dd class="mt-2 whitespace-pre-wrap break-words text-sm text-neutral-900"${_scopeId}>${ssrInterpolate(unref(applicantValue)(application.value.data_pemohon, field.key))}</dd></div>`);
              });
              _push2(`<!--]--></dl></section>`);
            }
            if (!canSubmit.value) {
              _push2(`<section class="mt-6 rounded-xl border border-neutral-200 bg-white p-5 sm:p-8"${_scopeId}><h2 class="text-xl font-semibold text-neutral-950"${_scopeId}>Berkas persyaratan</h2>`);
              if (activeUploadedFiles.value.length) {
                _push2(`<ul class="mt-4 divide-y divide-neutral-200 rounded-lg border border-neutral-200"${_scopeId}><!--[-->`);
                ssrRenderList(activeUploadedFiles.value, (file) => {
                  var _a2;
                  _push2(`<li class="flex min-w-0 flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"${_scopeId}><div class="min-w-0"${_scopeId}><p class="break-all font-medium text-neutral-900"${_scopeId}>${ssrInterpolate(file.nama_asli)}</p><p class="mt-1 text-sm text-neutral-500"${_scopeId}>${ssrInterpolate(((_a2 = file.persyaratan) == null ? void 0 : _a2.name) || file.mime_type)}</p></div><div class="print:hidden flex shrink-0 flex-wrap items-center gap-3"${_scopeId}><button type="button" class="rounded-lg px-2 py-2 text-sm font-semibold text-primary-700 hover:bg-primary-50"${_scopeId}> Pratinjau </button><a${ssrRenderAttr("href", _ctx.route("pengajuan.berkas", [application.value.id, file.id]))} class="rounded-lg px-2 py-2 text-sm font-semibold text-primary-700 hover:bg-primary-50"${_scopeId}> Unduh berkas </a></div></li>`);
                });
                _push2(`<!--]--></ul>`);
              } else {
                _push2(`<p class="mt-3 text-sm text-neutral-500"${_scopeId}>Belum ada berkas yang diunggah.</p>`);
              }
              _push2(`</section>`);
            } else {
              _push2(`<!---->`);
            }
            if (historicalFiles.value.length > 0) {
              _push2(`<section class="print:hidden mt-6 rounded-xl border border-neutral-200 bg-neutral-50 p-5 sm:p-6"${_scopeId}><h2 class="text-base font-semibold text-neutral-900"${_scopeId}>Arsip Berkas Persyaratan Nonaktif</h2><p class="mt-1 text-xs text-neutral-500"${_scopeId}> Berkas yang pernah diunggah pada persyaratan yang sudah tidak aktif untuk jenis surat ini. </p><ul class="mt-3 divide-y divide-neutral-200 rounded-lg border border-neutral-200 bg-white"${_scopeId}><!--[-->`);
              ssrRenderList(historicalFiles.value, (file) => {
                _push2(`<li class="flex min-w-0 flex-col gap-2 p-3.5 sm:flex-row sm:items-center sm:justify-between"${_scopeId}><div class="min-w-0"${_scopeId}><p class="break-all text-sm font-medium text-neutral-800"${_scopeId}>${ssrInterpolate(file.nama_asli)}</p><p class="mt-0.5 text-xs text-neutral-500"${_scopeId}>${ssrInterpolate(file.persyaratan_name || file.mime_type)}</p></div><div class="flex shrink-0 items-center gap-3"${_scopeId}><button type="button" class="text-xs font-semibold text-primary-700 hover:text-primary-900"${_scopeId}> Pratinjau </button><a${ssrRenderAttr("href", _ctx.route("pengajuan.berkas", [application.value.id, file.id]))} class="text-xs font-semibold text-primary-700 hover:text-primary-900"${_scopeId}> Unduh </a></div></li>`);
              });
              _push2(`<!--]--></ul></section>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div role="tabpanel" aria-labelledby="history-tab" class="print:hidden mt-6" style="${ssrRenderStyle(activeTab.value === "history" ? null : { display: "none" })}"${_scopeId}><section class="rounded-xl border border-neutral-200 bg-white"${_scopeId}><div class="border-b border-neutral-200 px-5 py-4"${_scopeId}><h2 class="text-xl font-semibold text-neutral-950"${_scopeId}>Riwayat Perubahan</h2><p class="mt-1 text-sm text-neutral-600"${_scopeId}> Catatan aktivitas pada pengajuan ini, termasuk pembuatan, pengiriman, perubahan data, unggah berkas, dan keputusan admin. </p></div>`);
            if (formattedLogs.value.length) {
              _push2(`<div class="divide-y divide-neutral-200 p-5"${_scopeId}><!--[-->`);
              ssrRenderList(formattedLogs.value, (log) => {
                _push2(`<div class="py-4 first:pt-0 last:pb-0"${_scopeId}><div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"${_scopeId}><div class="flex items-center gap-3"${_scopeId}><span class="${ssrRenderClass([
                  unref(logActionColors)[log.action] || "border-neutral-200 bg-neutral-100 text-neutral-700",
                  "shrink-0 rounded-full border px-3 py-1 text-xs font-semibold"
                ])}"${_scopeId}>${ssrInterpolate(unref(logActionLabels)[log.action] || log.action)}</span><time${ssrRenderAttr("datetime", log.created_at)} class="whitespace-nowrap text-sm text-neutral-500"${_scopeId}>${ssrInterpolate(unref(formatSubmissionDate)(log.created_at, true))}</time></div>`);
                if (log.user) {
                  _push2(`<div class="flex items-center gap-2 text-sm text-neutral-500"${_scopeId}><span class="font-medium text-neutral-700"${_scopeId}>${ssrInterpolate(log.user.name)}</span></div>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div>`);
                if (log.oldDataText || log.newDataText) {
                  _push2(`<div class="mt-3 text-sm"${_scopeId}>`);
                  if (log.oldDataText) {
                    _push2(`<div class="mb-2"${_scopeId}><p class="font-medium text-neutral-700"${_scopeId}>Sebelumnya:</p><pre class="mt-1 overflow-x-auto whitespace-pre-wrap rounded-lg bg-neutral-50 p-3 font-sans text-xs leading-5 text-neutral-700"${_scopeId}>${ssrInterpolate(log.oldDataText)}</pre></div>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  if (log.newDataText) {
                    _push2(`<div${_scopeId}><p class="font-medium text-neutral-700"${_scopeId}>Menjadi:</p><pre class="mt-1 overflow-x-auto whitespace-pre-wrap rounded-lg bg-neutral-50 p-3 font-sans text-xs leading-5 text-neutral-700"${_scopeId}>${ssrInterpolate(log.newDataText)}</pre></div>`);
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
            _push2(ssrRenderComponent(_sfc_main$8, {
              show: showSubmitConfirm.value,
              "max-width": "md",
              onClose: ($event) => showSubmitConfirm.value = false
            }, {
              header: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<h2 class="text-lg font-semibold text-neutral-900"${_scopeId2}>Kirim pengajuan ke admin?</h2>`);
                } else {
                  return [
                    createVNode("h2", { class: "text-lg font-semibold text-neutral-900" }, "Kirim pengajuan ke admin?")
                  ];
                }
              }),
              footer: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$3, {
                    type: "button",
                    variant: "secondary",
                    onClick: ($event) => showSubmitConfirm.value = false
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
                  _push3(ssrRenderComponent(_sfc_main$3, {
                    type: "button",
                    variant: "primary",
                    "is-loading": unref(form).processing && activeOperation.value === "submit",
                    onClick: confirmSubmitToAdmin
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(` Ya, Kirim `);
                      } else {
                        return [
                          createTextVNode(" Ya, Kirim ")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_sfc_main$3, {
                      type: "button",
                      variant: "secondary",
                      onClick: ($event) => showSubmitConfirm.value = false
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Batal ")
                      ]),
                      _: 1
                    }, 8, ["onClick"]),
                    createVNode(_sfc_main$3, {
                      type: "button",
                      variant: "primary",
                      "is-loading": unref(form).processing && activeOperation.value === "submit",
                      onClick: confirmSubmitToAdmin
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Ya, Kirim ")
                      ]),
                      _: 1
                    }, 8, ["is-loading"])
                  ];
                }
              }),
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<p class="text-sm leading-6 text-neutral-600"${_scopeId2}> Setelah dikirim, data dan berkas akan diperiksa oleh petugas kelurahan dan tidak dapat diubah sampai ada permintaan revisi. </p>`);
                } else {
                  return [
                    createVNode("p", { class: "text-sm leading-6 text-neutral-600" }, " Setelah dikirim, data dan berkas akan diperiksa oleh petugas kelurahan dan tidak dapat diubah sampai ada permintaan revisi. ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$8, {
              show: showStatusConfirm.value,
              "max-width": "md",
              onClose: ($event) => showStatusConfirm.value = false
            }, {
              header: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<h2 class="text-lg font-semibold text-neutral-900"${_scopeId2}> Konfirmasi perubahan status: ${ssrInterpolate(unref(statusLabels)[selectedNextStatus.value] || selectedNextStatus.value)}</h2>`);
                } else {
                  return [
                    createVNode("h2", { class: "text-lg font-semibold text-neutral-900" }, " Konfirmasi perubahan status: " + toDisplayString(unref(statusLabels)[selectedNextStatus.value] || selectedNextStatus.value), 1)
                  ];
                }
              }),
              footer: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$3, {
                    type: "button",
                    variant: "secondary",
                    onClick: ($event) => showStatusConfirm.value = false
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
                  _push3(ssrRenderComponent(_sfc_main$3, {
                    type: "button",
                    variant: selectedNextStatus.value === "rejected" ? "danger" : "primary",
                    "is-loading": isUpdatingStatus.value,
                    onClick: confirmStatusUpdate
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(` Ya, Simpan Status `);
                      } else {
                        return [
                          createTextVNode(" Ya, Simpan Status ")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_sfc_main$3, {
                      type: "button",
                      variant: "secondary",
                      onClick: ($event) => showStatusConfirm.value = false
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Batal ")
                      ]),
                      _: 1
                    }, 8, ["onClick"]),
                    createVNode(_sfc_main$3, {
                      type: "button",
                      variant: selectedNextStatus.value === "rejected" ? "danger" : "primary",
                      "is-loading": isUpdatingStatus.value,
                      onClick: confirmStatusUpdate
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Ya, Simpan Status ")
                      ]),
                      _: 1
                    }, 8, ["variant", "is-loading"])
                  ];
                }
              }),
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                var _a2, _b2;
                if (_push3) {
                  _push3(`<div class="space-y-3 text-sm leading-6 text-neutral-600"${_scopeId2}><p${_scopeId2}> Status pengajuan <strong${_scopeId2}>${ssrInterpolate((_a2 = application.value.jenis_surat) == null ? void 0 : _a2.name)}</strong> akan diubah menjadi <strong${_scopeId2}>${ssrInterpolate(unref(statusLabels)[selectedNextStatus.value] || selectedNextStatus.value)}</strong>. </p>`);
                  if (isPermanentDecision.value) {
                    _push3(`<p class="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900"${_scopeId2}> Keputusan ini bersifat final dan tidak dapat dikembalikan ke antrean proses. </p>`);
                  } else {
                    _push3(`<!---->`);
                  }
                  if (adminNote.value.trim()) {
                    _push3(`<p class="rounded-lg bg-neutral-50 p-3 text-xs text-neutral-700"${_scopeId2}><strong${_scopeId2}>Catatan:</strong> ${ssrInterpolate(adminNote.value.trim())}</p>`);
                  } else {
                    _push3(`<!---->`);
                  }
                  _push3(`</div>`);
                } else {
                  return [
                    createVNode("div", { class: "space-y-3 text-sm leading-6 text-neutral-600" }, [
                      createVNode("p", null, [
                        createTextVNode(" Status pengajuan "),
                        createVNode("strong", null, toDisplayString((_b2 = application.value.jenis_surat) == null ? void 0 : _b2.name), 1),
                        createTextVNode(" akan diubah menjadi "),
                        createVNode("strong", null, toDisplayString(unref(statusLabels)[selectedNextStatus.value] || selectedNextStatus.value), 1),
                        createTextVNode(". ")
                      ]),
                      isPermanentDecision.value ? (openBlock(), createBlock("p", {
                        key: 0,
                        class: "rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900"
                      }, " Keputusan ini bersifat final dan tidak dapat dikembalikan ke antrean proses. ")) : createCommentVNode("", true),
                      adminNote.value.trim() ? (openBlock(), createBlock("p", {
                        key: 1,
                        class: "rounded-lg bg-neutral-50 p-3 text-xs text-neutral-700"
                      }, [
                        createVNode("strong", null, "Catatan:"),
                        createTextVNode(" " + toDisplayString(adminNote.value.trim()), 1)
                      ])) : createCommentVNode("", true)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$8, {
              show: showDeleteDraftConfirm.value,
              "max-width": "md",
              onClose: ($event) => showDeleteDraftConfirm.value = false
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
                  _push3(ssrRenderComponent(_sfc_main$3, {
                    type: "button",
                    variant: "secondary",
                    onClick: ($event) => showDeleteDraftConfirm.value = false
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
                  _push3(ssrRenderComponent(_sfc_main$3, {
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
                    createVNode(_sfc_main$3, {
                      type: "button",
                      variant: "secondary",
                      onClick: ($event) => showDeleteDraftConfirm.value = false
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Batal ")
                      ]),
                      _: 1
                    }, 8, ["onClick"]),
                    createVNode(_sfc_main$3, {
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
                var _a2, _b2;
                if (_push3) {
                  _push3(`<p class="text-sm leading-6 text-neutral-600"${_scopeId2}> Draf <strong${_scopeId2}>${ssrInterpolate((_a2 = application.value.jenis_surat) == null ? void 0 : _a2.name)}</strong> beserta berkas yang diunggah akan dihapus permanen. </p>`);
                } else {
                  return [
                    createVNode("p", { class: "text-sm leading-6 text-neutral-600" }, [
                      createTextVNode(" Draf "),
                      createVNode("strong", null, toDisplayString((_b2 = application.value.jenis_surat) == null ? void 0 : _b2.name), 1),
                      createTextVNode(" beserta berkas yang diunggah akan dihapus permanen. ")
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$8, {
              show: Boolean(previewTarget.value),
              "max-width": "4xl",
              onClose: ($event) => previewTarget.value = null
            }, {
              header: withCtx((_2, _push3, _parent3, _scopeId2) => {
                var _a2, _b2, _c2, _d2;
                if (_push3) {
                  _push3(`<div${_scopeId2}><h2 class="text-base font-semibold text-neutral-900"${_scopeId2}>${ssrInterpolate((_a2 = previewTarget.value) == null ? void 0 : _a2.title)}</h2><p class="mt-0.5 break-all text-xs text-neutral-500"${_scopeId2}>${ssrInterpolate((_b2 = previewTarget.value) == null ? void 0 : _b2.fileName)}</p></div>`);
                } else {
                  return [
                    createVNode("div", null, [
                      createVNode("h2", { class: "text-base font-semibold text-neutral-900" }, toDisplayString((_c2 = previewTarget.value) == null ? void 0 : _c2.title), 1),
                      createVNode("p", { class: "mt-0.5 break-all text-xs text-neutral-500" }, toDisplayString((_d2 = previewTarget.value) == null ? void 0 : _d2.fileName), 1)
                    ])
                  ];
                }
              }),
              footer: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$3, {
                    type: "button",
                    variant: "secondary",
                    onClick: ($event) => previewTarget.value = null
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(` Tutup `);
                      } else {
                        return [
                          createTextVNode(" Tutup ")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  if (previewTarget.value) {
                    _push3(`<a${ssrRenderAttr("href", previewTarget.value.downloadUrl)} class="btn-primary btn-sm"${_scopeId2}> Unduh Berkas </a>`);
                  } else {
                    _push3(`<!---->`);
                  }
                } else {
                  return [
                    createVNode(_sfc_main$3, {
                      type: "button",
                      variant: "secondary",
                      onClick: ($event) => previewTarget.value = null
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Tutup ")
                      ]),
                      _: 1
                    }, 8, ["onClick"]),
                    previewTarget.value ? (openBlock(), createBlock("a", {
                      key: 0,
                      href: previewTarget.value.downloadUrl,
                      class: "btn-primary btn-sm"
                    }, " Unduh Berkas ", 8, ["href"])) : createCommentVNode("", true)
                  ];
                }
              }),
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  if (previewTarget.value) {
                    _push3(`<div class="flex min-h-[300px] items-center justify-center rounded-lg bg-neutral-100 p-2"${_scopeId2}>`);
                    if (previewTarget.value.kind === "pdf") {
                      _push3(`<iframe${ssrRenderAttr("src", previewTarget.value.previewUrl)}${ssrRenderAttr("title", previewTarget.value.title)} class="h-[68vh] w-full rounded bg-white"${_scopeId2}></iframe>`);
                    } else if (previewTarget.value.kind === "image") {
                      _push3(`<img${ssrRenderAttr("src", previewTarget.value.previewUrl)}${ssrRenderAttr("alt", previewTarget.value.fileName)} class="max-h-[68vh] w-auto rounded object-contain"${_scopeId2}>`);
                    } else {
                      _push3(`<div class="p-8 text-center text-sm text-neutral-600"${_scopeId2}><p${_scopeId2}>Pratinjau tidak tersedia untuk format berkas ini.</p></div>`);
                    }
                    _push3(`</div>`);
                  } else {
                    _push3(`<!---->`);
                  }
                } else {
                  return [
                    previewTarget.value ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "flex min-h-[300px] items-center justify-center rounded-lg bg-neutral-100 p-2"
                    }, [
                      previewTarget.value.kind === "pdf" ? (openBlock(), createBlock("iframe", {
                        key: 0,
                        src: previewTarget.value.previewUrl,
                        title: previewTarget.value.title,
                        class: "h-[68vh] w-full rounded bg-white"
                      }, null, 8, ["src", "title"])) : previewTarget.value.kind === "image" ? (openBlock(), createBlock("img", {
                        key: 1,
                        src: previewTarget.value.previewUrl,
                        alt: previewTarget.value.fileName,
                        class: "max-h-[68vh] w-auto rounded object-contain"
                      }, null, 8, ["src", "alt"])) : (openBlock(), createBlock("div", {
                        key: 2,
                        class: "p-8 text-center text-sm text-neutral-600"
                      }, [
                        createVNode("p", null, "Pratinjau tidak tersedia untuk format berkas ini.")
                      ]))
                    ])) : createCommentVNode("", true)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode("div", { class: "mx-auto max-w-5xl" }, [
                createVNode("div", { class: "print:hidden mb-5 flex flex-wrap items-center justify-between gap-3" }, [
                  createVNode(unref(Link), {
                    href: backLinkHref.value,
                    class: "inline-flex rounded-lg text-sm font-semibold text-neutral-600 hover:text-primary-700"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(backLinkLabel.value), 1)
                    ]),
                    _: 1
                  }, 8, ["href"]),
                  createVNode("div", { class: "flex flex-wrap items-center gap-2" }, [
                    unref(isConnected) ? (openBlock(), createBlock("span", {
                      key: 0,
                      class: "inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700"
                    }, [
                      createVNode("span", {
                        class: "h-1.5 w-1.5 rounded-full bg-emerald-500",
                        "aria-hidden": "true"
                      }),
                      createTextVNode(" Pembaruan langsung aktif ")
                    ])) : createCommentVNode("", true),
                    createVNode(_sfc_main$3, {
                      type: "button",
                      variant: "outline",
                      size: "sm",
                      onClick: printReceipt
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Cetak Tanda Terima ")
                      ]),
                      _: 1
                    }),
                    application.value.status === "rejected" && ((_m = application.value.jenis_surat) == null ? void 0 : _m.id) && isOwner.value ? (openBlock(), createBlock(unref(Link), {
                      key: 1,
                      href: _ctx.route("pengajuan.create", application.value.jenis_surat.id),
                      class: "btn-primary btn-sm"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Ajukan Ulang ")
                      ]),
                      _: 1
                    }, 8, ["href"])) : createCommentVNode("", true)
                  ])
                ]),
                createVNode("div", { class: "print-receipt rounded-xl border border-neutral-200 bg-white p-5 sm:p-6" }, [
                  createVNode("div", { class: "flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between" }, [
                    createVNode("div", { class: "min-w-0" }, [
                      createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-600" }, " Kelurahan Tobekgodang — Tanda Terima Pengajuan "),
                      createVNode("h2", { class: "mt-2 break-words text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl" }, toDisplayString(((_n = application.value.jenis_surat) == null ? void 0 : _n.name) || "Pengajuan surat"), 1),
                      ((_o = application.value.user) == null ? void 0 : _o.name) || ((_p = application.value.data_pemohon) == null ? void 0 : _p.nama) ? (openBlock(), createBlock("p", {
                        key: 0,
                        class: "mt-1 text-sm text-neutral-600"
                      }, " Pemohon: " + toDisplayString(((_q = application.value.data_pemohon) == null ? void 0 : _q.nama) || ((_r = application.value.user) == null ? void 0 : _r.name)), 1)) : createCommentVNode("", true)
                    ]),
                    createVNode("span", {
                      class: [
                        "shrink-0 rounded-full px-4 py-2 text-sm font-semibold",
                        ((_s = unref(statusPresentation)[application.value.status]) == null ? void 0 : _s.classes) || "bg-neutral-100 text-neutral-700"
                      ]
                    }, toDisplayString(((_t = unref(statusPresentation)[application.value.status]) == null ? void 0 : _t.label) || "Status belum tersedia"), 3)
                  ]),
                  createVNode("dl", { class: "mt-6 grid gap-4 border-t border-neutral-100 pt-5 sm:grid-cols-2 lg:grid-cols-3" }, [
                    createVNode("div", null, [
                      createVNode("dt", { class: "text-xs font-semibold text-neutral-500" }, "Tanggal dibuat"),
                      createVNode("dd", { class: "mt-1.5 text-sm font-medium text-neutral-900" }, toDisplayString(unref(formatSubmissionDate)(application.value.created_at, true)), 1)
                    ]),
                    createVNode("div", null, [
                      createVNode("dt", { class: "text-xs font-semibold text-neutral-500" }, "Tanggal dikirim"),
                      createVNode("dd", { class: "mt-1.5 text-sm font-medium text-neutral-900" }, toDisplayString(application.value.submitted_at ? unref(formatSubmissionDate)(application.value.submitted_at, true) : "Belum dikirim"), 1)
                    ]),
                    application.value.nomor_surat ? (openBlock(), createBlock("div", { key: 0 }, [
                      createVNode("dt", { class: "text-xs font-semibold text-neutral-500" }, "Nomor Surat"),
                      createVNode("dd", { class: "mt-1.5 font-mono text-sm font-medium text-neutral-900" }, toDisplayString(application.value.nomor_surat), 1)
                    ])) : createCommentVNode("", true)
                  ])
                ]),
                application.value.catatan_admin ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: ["mt-5 rounded-lg border p-4", adminNoteBannerClass.value]
                }, [
                  createVNode("p", { class: "text-sm font-semibold" }, "Catatan admin"),
                  createVNode("p", { class: "mt-1 whitespace-pre-wrap text-sm" }, toDisplayString(application.value.catatan_admin), 1)
                ], 2)) : createCommentVNode("", true),
                createVNode("section", {
                  class: ["mt-6 overflow-hidden rounded-xl border shadow-sm", application.value.status === "approved" ? "border-emerald-200 bg-gradient-to-br from-emerald-50/70 via-white to-white" : "border-primary-200 bg-gradient-to-br from-primary-50/60 via-white to-white"]
                }, [
                  createVNode("div", { class: "flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6" }, [
                    createVNode("div", { class: "space-y-1.5" }, [
                      createVNode("div", { class: "flex flex-wrap items-center gap-2" }, [
                        createVNode("h2", { class: "text-lg font-semibold text-neutral-950" }, "Surat Resmi (PDF & Word)"),
                        application.value.status === "approved" ? (openBlock(), createBlock("span", {
                          key: 0,
                          class: "inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800"
                        }, " ✓ Siap Cetak Resmi ")) : (openBlock(), createBlock("span", {
                          key: 1,
                          class: "inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800"
                        }, " Draf — Belum Disahkan "))
                      ]),
                      createVNode("p", { class: "max-w-2xl text-xs leading-5 text-neutral-600" }, [
                        application.value.status === "approved" ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                          createTextVNode(" Nomor surat resmi dan blok tanda tangan elektronik sudah terpasang. Pilih "),
                          createVNode("strong", null, "Word (.docx)"),
                          createTextVNode(" bila admin perlu mengedit sebelum tanda tangan / Srikandi. ")
                        ], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [
                          createTextVNode(" Pratinjau & unduhan saat ini memakai watermark "),
                          createVNode("strong", null, "Draf — Belum Disahkan"),
                          createTextVNode(". Format otomatis mengikuti template resmi Kelurahan Tobekgodang. ")
                        ], 64))
                      ])
                    ]),
                    createVNode("div", { class: "flex flex-wrap items-center gap-2" }, [
                      createVNode(_sfc_main$3, {
                        type: "button",
                        variant: "secondary",
                        size: "sm",
                        onClick: openGeneratedPdfPreview
                      }, {
                        default: withCtx(() => [
                          createTextVNode(" Pratinjau PDF ")
                        ]),
                        _: 1
                      }),
                      createVNode("a", {
                        href: generatedPdfDownloadUrl.value,
                        class: "btn-outline btn-sm whitespace-nowrap"
                      }, " Unduh PDF ", 8, ["href"]),
                      createVNode("a", {
                        href: generatedDocxUrl.value,
                        class: "btn-primary btn-sm whitespace-nowrap"
                      }, " Unduh Word (.docx) ", 8, ["href"])
                    ])
                  ])
                ], 2),
                hasResultDocument.value || canUploadResult.value ? (openBlock(), createBlock("section", {
                  key: 1,
                  class: "mt-6 rounded-xl border border-emerald-200 bg-emerald-50/40 p-5 shadow-sm sm:p-6"
                }, [
                  createVNode("div", { class: "flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between" }, [
                    createVNode("div", null, [
                      createVNode("h2", { class: "text-lg font-semibold text-neutral-950" }, "Surat Jadi (PDF)"),
                      createVNode("p", { class: "mt-1 text-sm text-neutral-600" }, " Dokumen resmi hasil pengajuan surat yang telah disetujui. ")
                    ]),
                    hasResultDocument.value ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "print:hidden flex shrink-0 flex-wrap gap-2"
                    }, [
                      createVNode(_sfc_main$3, {
                        type: "button",
                        size: "sm",
                        variant: "outline",
                        onClick: openResultPreview
                      }, {
                        default: withCtx(() => [
                          createTextVNode(" Pratinjau PDF ")
                        ]),
                        _: 1
                      }),
                      createVNode("a", {
                        href: _ctx.route("pengajuan.hasil.download", application.value.id),
                        class: "btn-primary btn-sm"
                      }, " Unduh Surat Jadi ", 8, ["href"])
                    ])) : createCommentVNode("", true)
                  ]),
                  hasResultDocument.value ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "mt-4 rounded-lg border border-emerald-200 bg-white p-4 text-sm"
                  }, [
                    createVNode("p", { class: "break-all font-semibold text-neutral-900" }, toDisplayString(application.value.hasil_surat_nama || "Surat jadi (PDF)"), 1),
                    createVNode("p", { class: "mt-1 text-xs text-neutral-500" }, [
                      createTextVNode(" Diunggah " + toDisplayString(unref(formatSubmissionDate)(application.value.hasil_surat_uploaded_at, true)) + " ", 1),
                      ((_u = application.value.result_uploader) == null ? void 0 : _u.name) ? (openBlock(), createBlock("span", { key: 0 }, " oleh " + toDisplayString(application.value.result_uploader.name), 1)) : createCommentVNode("", true)
                    ])
                  ])) : (openBlock(), createBlock("p", {
                    key: 1,
                    class: "mt-4 text-sm text-neutral-600"
                  }, " Belum ada dokumen surat jadi yang diunggah. ")),
                  canUploadResult.value ? (openBlock(), createBlock("form", {
                    key: 2,
                    class: "print:hidden mt-4 border-t border-emerald-200/80 pt-4",
                    onSubmit: withModifiers(uploadResultPdf, ["prevent"])
                  }, [
                    createVNode("label", {
                      for: "result-pdf-input",
                      class: "label-base"
                    }, toDisplayString(hasResultDocument.value ? "Ganti Surat Jadi (PDF, maks. 5 MB)" : "Unggah Surat Jadi (PDF, maks. 5 MB)"), 1),
                    createVNode("div", { class: "mt-2 flex flex-col gap-3 sm:flex-row sm:items-center" }, [
                      createVNode("input", {
                        id: "result-pdf-input",
                        ref_key: "resultInputRef",
                        ref: resultInputRef,
                        name: "hasil_surat",
                        type: "file",
                        accept: ".pdf,application/pdf",
                        disabled: unref(resultForm).processing,
                        class: "block w-full min-w-0 text-sm text-neutral-700 file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-100 file:px-4 file:py-2.5 file:text-sm file:font-semibold file:text-emerald-800 hover:file:bg-emerald-200",
                        onChange: handleSelectResultFile
                      }, null, 40, ["disabled"]),
                      createVNode(_sfc_main$3, {
                        type: "submit",
                        size: "sm",
                        "additional-class": "shrink-0",
                        "is-loading": unref(resultForm).processing,
                        disabled: unref(resultForm).processing || !unref(resultForm).hasil_surat
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(resultForm).processing ? "Mengunggah..." : hasResultDocument.value ? "Ganti PDF" : "Unggah PDF"), 1)
                        ]),
                        _: 1
                      }, 8, ["is-loading", "disabled"])
                    ]),
                    resultClientError.value || unref(resultForm).errors.hasil_surat ? (openBlock(), createBlock("p", {
                      key: 0,
                      role: "alert",
                      class: "mt-2 text-sm text-red-600"
                    }, toDisplayString(resultClientError.value || unref(resultForm).errors.hasil_surat), 1)) : createCommentVNode("", true),
                    unref(resultForm).progress ? (openBlock(), createBlock(_sfc_main$4, {
                      key: 1,
                      progress: unref(resultForm).progress.percentage,
                      class: "mt-3"
                    }, null, 8, ["progress"])) : createCommentVNode("", true)
                  ], 32)) : createCommentVNode("", true)
                ])) : createCommentVNode("", true),
                createVNode("div", { class: "print:hidden mt-6 border-b border-neutral-200" }, [
                  createVNode("nav", {
                    class: "flex gap-1",
                    role: "tablist",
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
                      ((_v = application.value.logs) == null ? void 0 : _v.length) ? (openBlock(), createBlock("span", {
                        key: 0,
                        class: "ml-2 rounded-full bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-600"
                      }, toDisplayString(application.value.logs.length), 1)) : createCommentVNode("", true)
                    ], 10, ["aria-selected", "onClick"])
                  ])
                ]),
                Object.keys(unref(form).errors).length ? (openBlock(), createBlock("div", {
                  key: 2,
                  id: "submission-errors",
                  tabindex: "-1",
                  role: "alert",
                  class: "print:hidden mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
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
                  "aria-labelledby": "detail-tab",
                  class: "print-force-visible"
                }, [
                  canManageStatus.value ? (openBlock(), createBlock("section", {
                    key: 0,
                    class: "print:hidden mt-6 rounded-xl border border-primary-200 bg-primary-50/40 p-5 shadow-sm sm:p-6"
                  }, [
                    createVNode("h2", { class: "text-lg font-semibold text-neutral-950" }, "Keputusan & Proses Admin"),
                    createVNode("p", { class: "mt-1 text-sm text-neutral-600" }, toDisplayString(application.value.status === "submitted" ? "Mulai memproses pengajuan ini untuk memeriksa berkas dan menentukan keputusan." : application.value.status === "revision" ? "Lanjutkan proses setelah warga memperbaiki pengajuan, atau tolak dengan catatan alasan wajib." : "Pilih tindak lanjut. Catatan wajib diisi untuk Perlu Revisi maupun Ditolak."), 1),
                    application.value.status === "submitted" ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "mt-4 space-y-3"
                    }, [
                      statusErrors.value.length > 0 ? (openBlock(), createBlock("div", {
                        key: 0,
                        role: "alert",
                        class: "rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                      }, [
                        createVNode("p", { class: "font-semibold" }, "Status belum dapat diperbarui:"),
                        createVNode("ul", { class: "mt-1 list-disc space-y-0.5 pl-5" }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(statusErrors.value, (errorMessage, index) => {
                            return openBlock(), createBlock("li", { key: index }, toDisplayString(errorMessage), 1);
                          }), 128))
                        ])
                      ])) : createCommentVNode("", true),
                      createVNode("div", { class: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end" }, [
                        createVNode(_sfc_main$3, {
                          type: "button",
                          "is-loading": isUpdatingStatus.value,
                          disabled: isUpdatingStatus.value,
                          onClick: ($event) => requestStatusUpdate("processing")
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(isUpdatingStatus.value ? "Memperbarui status..." : "Mulai Diproses"), 1)
                          ]),
                          _: 1
                        }, 8, ["is-loading", "disabled", "onClick"])
                      ])
                    ])) : (openBlock(), createBlock("form", {
                      key: 1,
                      class: "mt-4 space-y-4",
                      onSubmit: withModifiers(($event) => requestStatusUpdate(), ["prevent"])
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
                            disabled: isUpdatingStatus.value,
                            onChange: ($event) => hasUnsavedStatusDraft.value = true
                          }, [
                            (openBlock(true), createBlock(Fragment, null, renderList(statusOptions.value, (option) => {
                              return openBlock(), createBlock("option", {
                                key: option.value,
                                value: option.value
                              }, toDisplayString(option.label), 9, ["value"]);
                            }), 128))
                          ], 40, ["onUpdate:modelValue", "disabled", "onChange"]), [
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
                          noteIsRequired.value ? (openBlock(), createBlock("span", {
                            key: 0,
                            "aria-hidden": "true",
                            class: "text-red-500"
                          }, "*")) : (openBlock(), createBlock("span", {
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
                          placeholder: selectedNextStatus.value === "rejected" ? "Jelaskan alasan penolakan" : selectedNextStatus.value === "revision" ? "Jelaskan biodata atau berkas yang perlu diperbaiki warga" : "Tambahkan catatan untuk pemohon bila diperlukan",
                          onInput: ($event) => hasUnsavedStatusDraft.value = true
                        }, null, 40, ["onUpdate:modelValue", "disabled", "placeholder", "onInput"]), [
                          [vModelText, adminNote.value]
                        ])
                      ]),
                      statusErrors.value.length > 0 ? (openBlock(), createBlock("div", {
                        key: 0,
                        role: "alert",
                        class: "rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                      }, [
                        createVNode("p", { class: "font-semibold" }, "Status belum dapat diperbarui:"),
                        createVNode("ul", { class: "mt-1 list-disc space-y-0.5 pl-5" }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(statusErrors.value, (errorMessage, index) => {
                            return openBlock(), createBlock("li", { key: index }, toDisplayString(errorMessage), 1);
                          }), 128))
                        ])
                      ])) : createCommentVNode("", true),
                      createVNode("div", { class: "flex justify-end" }, [
                        createVNode(_sfc_main$3, {
                          type: "submit",
                          variant: selectedNextStatus.value === "rejected" ? "danger" : "primary",
                          "is-loading": isUpdatingStatus.value,
                          disabled: isUpdatingStatus.value
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(isUpdatingStatus.value ? "Memperbarui status..." : selectedNextStatus.value === "approved" ? "Setujui Pengajuan" : selectedNextStatus.value === "revision" ? "Minta Revisi" : selectedNextStatus.value === "processing" ? "Lanjutkan Diproses" : "Tolak Pengajuan"), 1)
                          ]),
                          _: 1
                        }, 8, ["variant", "is-loading", "disabled"])
                      ])
                    ], 40, ["onSubmit"]))
                  ])) : createCommentVNode("", true),
                  canEditFormSection.value ? (openBlock(), createBlock("section", {
                    key: 1,
                    class: "mt-6 rounded-xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-8"
                  }, [
                    createVNode("h2", { class: "text-xl font-semibold text-neutral-950" }, toDisplayString(isAdminDataCorrection.value ? "Periksa biodata pemohon" : application.value.status === "revision" ? "Perbaiki pengajuan" : "Lengkapi draf pengajuan"), 1),
                    createVNode("p", { class: "mt-2 text-sm leading-6 text-neutral-600" }, toDisplayString(isAdminDataCorrection.value ? "Koreksi data yang akan digunakan untuk membuat surat." : "Simpan perubahan biodata dan berkas sebelum mengirim pengajuan ke admin."), 1),
                    createVNode("form", {
                      novalidate: "",
                      "aria-busy": unref(form).processing,
                      class: "mt-6",
                      onSubmit: withModifiers(saveChanges, ["prevent"])
                    }, [
                      createVNode(_sfc_main$5, {
                        "model-value": unref(form).data_pemohon,
                        errors: unref(form).errors,
                        disabled: unref(form).processing,
                        onUpdateField: handleUpdateField
                      }, null, 8, ["model-value", "errors", "disabled"]),
                      templateSchema.value && templateSchema.value.extra_fields.length > 0 ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "mt-6 border-t border-neutral-200 pt-6"
                      }, [
                        createVNode("h3", { class: "text-base font-semibold text-neutral-900" }, " Isian Khusus " + toDisplayString(((_w = application.value.jenis_surat) == null ? void 0 : _w.name) || "Surat"), 1),
                        createVNode(_sfc_main$6, {
                          schema: templateSchema.value,
                          "model-value": unref(form).data_pemohon,
                          errors: unref(form).errors,
                          disabled: unref(form).processing,
                          class: "mt-4",
                          onUpdateField: handleUpdateExtraField
                        }, null, 8, ["schema", "model-value", "errors", "disabled"])
                      ])) : createCommentVNode("", true),
                      canSubmit.value ? (openBlock(), createBlock("section", {
                        key: 1,
                        class: "mt-4 border-t border-neutral-200 pt-6"
                      }, [
                        createVNode("h3", { class: "text-base font-semibold text-neutral-900" }, "Berkas persyaratan"),
                        createVNode(_sfc_main$7, {
                          "model-value": unref(form).berkas,
                          requirements: ((_x = application.value.jenis_surat) == null ? void 0 : _x.persyaratans) || [],
                          uploaded: application.value.berkas || [],
                          "pengajuan-id": application.value.id,
                          errors: unref(form).errors,
                          disabled: unref(form).processing,
                          class: "mt-4",
                          onSelectFile: handleSelectFile,
                          onRemoveFile: handleRemoveFile,
                          onPreviewFile: openAttachmentPreview
                        }, null, 8, ["model-value", "requirements", "uploaded", "pengajuan-id", "errors", "disabled"])
                      ])) : createCommentVNode("", true),
                      canSubmit.value ? (openBlock(), createBlock("div", {
                        key: 2,
                        class: [
                          "mt-6 rounded-xl border p-4 text-sm",
                          isChecklistComplete.value && !hasUnsavedSelectedFiles.value ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-amber-200 bg-amber-50 text-amber-900"
                        ]
                      }, [
                        createVNode("p", { class: "font-semibold" }, "Checklist kelengkapan sebelum kirim ke admin"),
                        createVNode("ul", { class: "mt-2 space-y-1 text-xs leading-5" }, [
                          createVNode("li", null, toDisplayString(missingBiodataFields.value.length === 0 ? "✓" : "•") + " Biodata wajib: " + toDisplayString(missingBiodataFields.value.length === 0 ? "lengkap" : `belum diisi (${missingBiodataFields.value.join(", ")})`), 1),
                          createVNode("li", null, toDisplayString(missingRequirementNames.value.length === 0 ? "✓" : "•") + " Berkas persyaratan: " + toDisplayString(missingRequirementNames.value.length === 0 ? "lengkap" : `belum diunggah (${missingRequirementNames.value.join(", ")})`), 1),
                          hasUnsavedSelectedFiles.value ? (openBlock(), createBlock("li", { key: 0 }, ' • Ada berkas baru yang belum disimpan — klik "Simpan perubahan" terlebih dahulu. ')) : createCommentVNode("", true)
                        ])
                      ], 2)) : createCommentVNode("", true),
                      unref(form).progress ? (openBlock(), createBlock(_sfc_main$4, {
                        key: 3,
                        progress: unref(form).progress.percentage,
                        class: "mt-5"
                      }, null, 8, ["progress"])) : createCommentVNode("", true),
                      createVNode("div", { class: "print:hidden mt-6 flex flex-col gap-3 border-t border-neutral-200 pt-6 sm:flex-row sm:items-center sm:justify-between" }, [
                        createVNode("div", { class: "flex flex-col gap-3 sm:flex-row sm:items-center" }, [
                          createVNode(_sfc_main$3, {
                            type: "submit",
                            variant: "secondary",
                            "additional-class": "w-full sm:w-auto",
                            disabled: unref(form).processing,
                            "is-loading": unref(form).processing && activeOperation.value === "save"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(unref(form).processing && activeOperation.value === "save" ? "Menyimpan perubahan..." : isAdminDataCorrection.value ? "Simpan koreksi" : "Simpan perubahan"), 1)
                            ]),
                            _: 1
                          }, 8, ["disabled", "is-loading"]),
                          canDeleteDraft.value ? (openBlock(), createBlock(_sfc_main$3, {
                            key: 0,
                            type: "button",
                            variant: "danger",
                            "additional-class": "w-full sm:w-auto",
                            disabled: unref(form).processing || isDeletingDraft.value,
                            onClick: ($event) => showDeleteDraftConfirm.value = true
                          }, {
                            default: withCtx(() => [
                              createTextVNode(" Hapus Draf ")
                            ]),
                            _: 1
                          }, 8, ["disabled", "onClick"])) : createCommentVNode("", true)
                        ]),
                        createVNode("div", { class: "flex flex-col gap-2 sm:flex-row sm:items-center" }, [
                          unref(form).recentlySuccessful ? (openBlock(), createBlock("p", {
                            key: 0,
                            role: "status",
                            class: "text-sm text-emerald-800"
                          }, " Perubahan tersimpan. ")) : createCommentVNode("", true),
                          canSubmit.value ? (openBlock(), createBlock(_sfc_main$3, {
                            key: 1,
                            type: "button",
                            "additional-class": "w-full sm:w-auto",
                            disabled: unref(form).processing || hasUnsavedSelectedFiles.value,
                            "is-loading": unref(form).processing && activeOperation.value === "submit",
                            onClick: requestSubmitToAdmin
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(unref(form).processing && activeOperation.value === "submit" ? "Mengirim pengajuan..." : application.value.status === "revision" ? "Kirim Ulang ke Admin" : "Kirim ke admin"), 1)
                            ]),
                            _: 1
                          }, 8, ["disabled", "is-loading"])) : createCommentVNode("", true)
                        ])
                      ])
                    ], 40, ["aria-busy"])
                  ])) : (openBlock(), createBlock("section", {
                    key: 2,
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
                    key: 3,
                    class: "mt-6 rounded-xl border border-neutral-200 bg-white p-5 sm:p-8"
                  }, [
                    createVNode("h2", { class: "text-xl font-semibold text-neutral-950" }, "Berkas persyaratan"),
                    activeUploadedFiles.value.length ? (openBlock(), createBlock("ul", {
                      key: 0,
                      class: "mt-4 divide-y divide-neutral-200 rounded-lg border border-neutral-200"
                    }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(activeUploadedFiles.value, (file) => {
                        var _a2;
                        return openBlock(), createBlock("li", {
                          key: file.id,
                          class: "flex min-w-0 flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
                        }, [
                          createVNode("div", { class: "min-w-0" }, [
                            createVNode("p", { class: "break-all font-medium text-neutral-900" }, toDisplayString(file.nama_asli), 1),
                            createVNode("p", { class: "mt-1 text-sm text-neutral-500" }, toDisplayString(((_a2 = file.persyaratan) == null ? void 0 : _a2.name) || file.mime_type), 1)
                          ]),
                          createVNode("div", { class: "print:hidden flex shrink-0 flex-wrap items-center gap-3" }, [
                            createVNode("button", {
                              type: "button",
                              class: "rounded-lg px-2 py-2 text-sm font-semibold text-primary-700 hover:bg-primary-50",
                              onClick: ($event) => openAttachmentPreview(file)
                            }, " Pratinjau ", 8, ["onClick"]),
                            createVNode("a", {
                              href: _ctx.route("pengajuan.berkas", [application.value.id, file.id]),
                              class: "rounded-lg px-2 py-2 text-sm font-semibold text-primary-700 hover:bg-primary-50"
                            }, " Unduh berkas ", 8, ["href"])
                          ])
                        ]);
                      }), 128))
                    ])) : (openBlock(), createBlock("p", {
                      key: 1,
                      class: "mt-3 text-sm text-neutral-500"
                    }, "Belum ada berkas yang diunggah."))
                  ])) : createCommentVNode("", true),
                  historicalFiles.value.length > 0 ? (openBlock(), createBlock("section", {
                    key: 4,
                    class: "print:hidden mt-6 rounded-xl border border-neutral-200 bg-neutral-50 p-5 sm:p-6"
                  }, [
                    createVNode("h2", { class: "text-base font-semibold text-neutral-900" }, "Arsip Berkas Persyaratan Nonaktif"),
                    createVNode("p", { class: "mt-1 text-xs text-neutral-500" }, " Berkas yang pernah diunggah pada persyaratan yang sudah tidak aktif untuk jenis surat ini. "),
                    createVNode("ul", { class: "mt-3 divide-y divide-neutral-200 rounded-lg border border-neutral-200 bg-white" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(historicalFiles.value, (file) => {
                        return openBlock(), createBlock("li", {
                          key: file.id,
                          class: "flex min-w-0 flex-col gap-2 p-3.5 sm:flex-row sm:items-center sm:justify-between"
                        }, [
                          createVNode("div", { class: "min-w-0" }, [
                            createVNode("p", { class: "break-all text-sm font-medium text-neutral-800" }, toDisplayString(file.nama_asli), 1),
                            createVNode("p", { class: "mt-0.5 text-xs text-neutral-500" }, toDisplayString(file.persyaratan_name || file.mime_type), 1)
                          ]),
                          createVNode("div", { class: "flex shrink-0 items-center gap-3" }, [
                            createVNode("button", {
                              type: "button",
                              class: "text-xs font-semibold text-primary-700 hover:text-primary-900",
                              onClick: ($event) => openAttachmentPreview(file)
                            }, " Pratinjau ", 8, ["onClick"]),
                            createVNode("a", {
                              href: _ctx.route("pengajuan.berkas", [application.value.id, file.id]),
                              class: "text-xs font-semibold text-primary-700 hover:text-primary-900"
                            }, " Unduh ", 8, ["href"])
                          ])
                        ]);
                      }), 128))
                    ])
                  ])) : createCommentVNode("", true)
                ], 512), [
                  [vShow, activeTab.value === "detail"]
                ]),
                withDirectives(createVNode("div", {
                  role: "tabpanel",
                  "aria-labelledby": "history-tab",
                  class: "print:hidden mt-6"
                }, [
                  createVNode("section", { class: "rounded-xl border border-neutral-200 bg-white" }, [
                    createVNode("div", { class: "border-b border-neutral-200 px-5 py-4" }, [
                      createVNode("h2", { class: "text-xl font-semibold text-neutral-950" }, "Riwayat Perubahan"),
                      createVNode("p", { class: "mt-1 text-sm text-neutral-600" }, " Catatan aktivitas pada pengajuan ini, termasuk pembuatan, pengiriman, perubahan data, unggah berkas, dan keputusan admin. ")
                    ]),
                    formattedLogs.value.length ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "divide-y divide-neutral-200 p-5"
                    }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(formattedLogs.value, (log) => {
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
                              createVNode("time", {
                                datetime: log.created_at,
                                class: "whitespace-nowrap text-sm text-neutral-500"
                              }, toDisplayString(unref(formatSubmissionDate)(log.created_at, true)), 9, ["datetime"])
                            ]),
                            log.user ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "flex items-center gap-2 text-sm text-neutral-500"
                            }, [
                              createVNode("span", { class: "font-medium text-neutral-700" }, toDisplayString(log.user.name), 1)
                            ])) : createCommentVNode("", true)
                          ]),
                          log.oldDataText || log.newDataText ? (openBlock(), createBlock("div", {
                            key: 0,
                            class: "mt-3 text-sm"
                          }, [
                            log.oldDataText ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "mb-2"
                            }, [
                              createVNode("p", { class: "font-medium text-neutral-700" }, "Sebelumnya:"),
                              createVNode("pre", { class: "mt-1 overflow-x-auto whitespace-pre-wrap rounded-lg bg-neutral-50 p-3 font-sans text-xs leading-5 text-neutral-700" }, toDisplayString(log.oldDataText), 1)
                            ])) : createCommentVNode("", true),
                            log.newDataText ? (openBlock(), createBlock("div", { key: 1 }, [
                              createVNode("p", { class: "font-medium text-neutral-700" }, "Menjadi:"),
                              createVNode("pre", { class: "mt-1 overflow-x-auto whitespace-pre-wrap rounded-lg bg-neutral-50 p-3 font-sans text-xs leading-5 text-neutral-700" }, toDisplayString(log.newDataText), 1)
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
              ]),
              createVNode(_sfc_main$8, {
                show: showSubmitConfirm.value,
                "max-width": "md",
                onClose: ($event) => showSubmitConfirm.value = false
              }, {
                header: withCtx(() => [
                  createVNode("h2", { class: "text-lg font-semibold text-neutral-900" }, "Kirim pengajuan ke admin?")
                ]),
                footer: withCtx(() => [
                  createVNode(_sfc_main$3, {
                    type: "button",
                    variant: "secondary",
                    onClick: ($event) => showSubmitConfirm.value = false
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" Batal ")
                    ]),
                    _: 1
                  }, 8, ["onClick"]),
                  createVNode(_sfc_main$3, {
                    type: "button",
                    variant: "primary",
                    "is-loading": unref(form).processing && activeOperation.value === "submit",
                    onClick: confirmSubmitToAdmin
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" Ya, Kirim ")
                    ]),
                    _: 1
                  }, 8, ["is-loading"])
                ]),
                default: withCtx(() => [
                  createVNode("p", { class: "text-sm leading-6 text-neutral-600" }, " Setelah dikirim, data dan berkas akan diperiksa oleh petugas kelurahan dan tidak dapat diubah sampai ada permintaan revisi. ")
                ]),
                _: 1
              }, 8, ["show", "onClose"]),
              createVNode(_sfc_main$8, {
                show: showStatusConfirm.value,
                "max-width": "md",
                onClose: ($event) => showStatusConfirm.value = false
              }, {
                header: withCtx(() => [
                  createVNode("h2", { class: "text-lg font-semibold text-neutral-900" }, " Konfirmasi perubahan status: " + toDisplayString(unref(statusLabels)[selectedNextStatus.value] || selectedNextStatus.value), 1)
                ]),
                footer: withCtx(() => [
                  createVNode(_sfc_main$3, {
                    type: "button",
                    variant: "secondary",
                    onClick: ($event) => showStatusConfirm.value = false
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" Batal ")
                    ]),
                    _: 1
                  }, 8, ["onClick"]),
                  createVNode(_sfc_main$3, {
                    type: "button",
                    variant: selectedNextStatus.value === "rejected" ? "danger" : "primary",
                    "is-loading": isUpdatingStatus.value,
                    onClick: confirmStatusUpdate
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" Ya, Simpan Status ")
                    ]),
                    _: 1
                  }, 8, ["variant", "is-loading"])
                ]),
                default: withCtx(() => {
                  var _a2;
                  return [
                    createVNode("div", { class: "space-y-3 text-sm leading-6 text-neutral-600" }, [
                      createVNode("p", null, [
                        createTextVNode(" Status pengajuan "),
                        createVNode("strong", null, toDisplayString((_a2 = application.value.jenis_surat) == null ? void 0 : _a2.name), 1),
                        createTextVNode(" akan diubah menjadi "),
                        createVNode("strong", null, toDisplayString(unref(statusLabels)[selectedNextStatus.value] || selectedNextStatus.value), 1),
                        createTextVNode(". ")
                      ]),
                      isPermanentDecision.value ? (openBlock(), createBlock("p", {
                        key: 0,
                        class: "rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900"
                      }, " Keputusan ini bersifat final dan tidak dapat dikembalikan ke antrean proses. ")) : createCommentVNode("", true),
                      adminNote.value.trim() ? (openBlock(), createBlock("p", {
                        key: 1,
                        class: "rounded-lg bg-neutral-50 p-3 text-xs text-neutral-700"
                      }, [
                        createVNode("strong", null, "Catatan:"),
                        createTextVNode(" " + toDisplayString(adminNote.value.trim()), 1)
                      ])) : createCommentVNode("", true)
                    ])
                  ];
                }),
                _: 1
              }, 8, ["show", "onClose"]),
              createVNode(_sfc_main$8, {
                show: showDeleteDraftConfirm.value,
                "max-width": "md",
                onClose: ($event) => showDeleteDraftConfirm.value = false
              }, {
                header: withCtx(() => [
                  createVNode("h2", { class: "text-lg font-semibold text-neutral-900" }, "Hapus draf pengajuan?")
                ]),
                footer: withCtx(() => [
                  createVNode(_sfc_main$3, {
                    type: "button",
                    variant: "secondary",
                    onClick: ($event) => showDeleteDraftConfirm.value = false
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" Batal ")
                    ]),
                    _: 1
                  }, 8, ["onClick"]),
                  createVNode(_sfc_main$3, {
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
                  var _a2;
                  return [
                    createVNode("p", { class: "text-sm leading-6 text-neutral-600" }, [
                      createTextVNode(" Draf "),
                      createVNode("strong", null, toDisplayString((_a2 = application.value.jenis_surat) == null ? void 0 : _a2.name), 1),
                      createTextVNode(" beserta berkas yang diunggah akan dihapus permanen. ")
                    ])
                  ];
                }),
                _: 1
              }, 8, ["show", "onClose"]),
              createVNode(_sfc_main$8, {
                show: Boolean(previewTarget.value),
                "max-width": "4xl",
                onClose: ($event) => previewTarget.value = null
              }, {
                header: withCtx(() => {
                  var _a2, _b2;
                  return [
                    createVNode("div", null, [
                      createVNode("h2", { class: "text-base font-semibold text-neutral-900" }, toDisplayString((_a2 = previewTarget.value) == null ? void 0 : _a2.title), 1),
                      createVNode("p", { class: "mt-0.5 break-all text-xs text-neutral-500" }, toDisplayString((_b2 = previewTarget.value) == null ? void 0 : _b2.fileName), 1)
                    ])
                  ];
                }),
                footer: withCtx(() => [
                  createVNode(_sfc_main$3, {
                    type: "button",
                    variant: "secondary",
                    onClick: ($event) => previewTarget.value = null
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" Tutup ")
                    ]),
                    _: 1
                  }, 8, ["onClick"]),
                  previewTarget.value ? (openBlock(), createBlock("a", {
                    key: 0,
                    href: previewTarget.value.downloadUrl,
                    class: "btn-primary btn-sm"
                  }, " Unduh Berkas ", 8, ["href"])) : createCommentVNode("", true)
                ]),
                default: withCtx(() => [
                  previewTarget.value ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "flex min-h-[300px] items-center justify-center rounded-lg bg-neutral-100 p-2"
                  }, [
                    previewTarget.value.kind === "pdf" ? (openBlock(), createBlock("iframe", {
                      key: 0,
                      src: previewTarget.value.previewUrl,
                      title: previewTarget.value.title,
                      class: "h-[68vh] w-full rounded bg-white"
                    }, null, 8, ["src", "title"])) : previewTarget.value.kind === "image" ? (openBlock(), createBlock("img", {
                      key: 1,
                      src: previewTarget.value.previewUrl,
                      alt: previewTarget.value.fileName,
                      class: "max-h-[68vh] w-auto rounded object-contain"
                    }, null, 8, ["src", "alt"])) : (openBlock(), createBlock("div", {
                      key: 2,
                      class: "p-8 text-center text-sm text-neutral-600"
                    }, [
                      createVNode("p", null, "Pratinjau tidak tersedia untuk format berkas ini.")
                    ]))
                  ])) : createCommentVNode("", true)
                ]),
                _: 1
              }, 8, ["show", "onClose"])
            ];
          }
        }),
        _: 2
      }, [
        isAdmin.value ? {
          name: "header",
          fn: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<h1 class="section-title"${_scopeId}>Detail Pengajuan</h1>`);
            } else {
              return [
                createVNode("h1", { class: "section-title" }, "Detail Pengajuan")
              ];
            }
          }),
          key: "0"
        } : void 0,
        isAdmin.value ? {
          name: "description",
          fn: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<p class="section-subtitle"${_scopeId}>Tinjau berkas, koreksi data pemohon, dan perbarui status pengajuan.</p>`);
            } else {
              return [
                createVNode("p", { class: "section-subtitle" }, "Tinjau berkas, koreksi data pemohon, dan perbarui status pengajuan.")
              ];
            }
          }),
          key: "1"
        } : void 0
      ])), _parent);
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
