import { defineComponent, computed, ref, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, Fragment, renderList, withModifiers, createCommentVNode, nextTick, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrIncludeBooleanAttr, ssrRenderClass } from "vue/server-renderer";
import { usePage, useForm, Head, Link } from "@inertiajs/vue3";
import { _ as _sfc_main$1 } from "./PortalLayout-CIC1WI53.js";
import { _ as _sfc_main$6 } from "./BaseButton-Be2AQ8dW.js";
import { _ as _sfc_main$5 } from "./UploadProgress-CQwzvMmR.js";
import _sfc_main$2 from "./ApplicantFields-BjVNJNDi.js";
import _sfc_main$3 from "./ExtraTemplateFields-DXqasbRt.js";
import _sfc_main$4 from "./RequirementUploads-shywxEoC.js";
import { b as applicantData, c as applicantFields, d as applicantValue, e as errorInputId } from "./presentation-DosPRCSJ.js";
import "./BaseInput-ylKUwkyE.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Create",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const letterType = computed(() => page.props.jenisSurat);
    const templateSchema = computed(() => page.props.templateSchema ?? null);
    const applicantDefaults = computed(() => page.props.applicantDefaults ?? {});
    const referralForm = computed(
      () => page.props.referralForm ?? null
    );
    const currentStep = ref(1);
    const stepKeys = ["biodata", "persyaratan", "tinjauan"];
    const stepLabels = ["Biodata", "Persyaratan", "Tinjau"];
    const hasAutoFilledProfile = computed(
      () => Boolean(applicantDefaults.value.nama || applicantDefaults.value.nik)
    );
    const initialFormData = (() => {
      var _a;
      const merged = {
        ...applicantData(applicantDefaults.value)
      };
      for (const field of ((_a = templateSchema.value) == null ? void 0 : _a.extra_fields) ?? []) {
        if (!(field.key in merged)) {
          merged[field.key] = applicantDefaults.value[field.key] ?? "";
        }
      }
      return merged;
    })();
    const form = useForm({
      jenis_surat_id: letterType.value.id,
      step: "biodata",
      data_pemohon: initialFormData,
      berkas: {}
    });
    const isLastStep = computed(() => currentStep.value === 3);
    const missingBiodataLabels = computed(() => {
      var _a;
      const baseMissing = applicantFields.filter((field) => {
        var _a2;
        return !field.optional && !((_a2 = form.data_pemohon[field.key]) == null ? void 0 : _a2.trim());
      }).map((field) => field.label);
      const record = form.data_pemohon;
      const extraMissing = (((_a = templateSchema.value) == null ? void 0 : _a.extra_fields) ?? []).filter((field) => {
        var _a2;
        return field.required && !((_a2 = record[field.key]) == null ? void 0 : _a2.trim());
      }).map((field) => field.label);
      return [...baseMissing, ...extraMissing];
    });
    const extraFieldReviewItems = computed(() => {
      var _a;
      const record = form.data_pemohon;
      return (((_a = templateSchema.value) == null ? void 0 : _a.extra_fields) ?? []).map((field) => {
        var _a2, _b;
        const rawValue = ((_a2 = record[field.key]) == null ? void 0 : _a2.trim()) || "";
        let displayValue = rawValue || "Belum diisi";
        if (rawValue && field.type === "select" && field.options) {
          displayValue = ((_b = field.options.find((opt) => opt.value === rawValue)) == null ? void 0 : _b.label) ?? rawValue;
        }
        return {
          key: field.key,
          label: field.label,
          displayValue,
          isEmpty: !rawValue
        };
      });
    });
    const missingRequirementLabels = computed(() => {
      return (letterType.value.persyaratans || []).filter((requirement) => !form.berkas[requirement.id]).map((requirement) => requirement.name);
    });
    const goToStep = (stepNumber) => {
      if (form.processing || stepNumber < 1 || stepNumber > 3) {
        return;
      }
      currentStep.value = stepNumber;
      form.step = stepKeys[stepNumber - 1];
    };
    const goToNextStep = () => {
      if (currentStep.value < 3) {
        goToStep(currentStep.value + 1);
      }
    };
    const goToPreviousStep = () => {
      if (currentStep.value > 1) {
        goToStep(currentStep.value - 1);
      }
    };
    const focusErrorField = async (errorKey) => {
      var _a;
      if (errorKey.startsWith("data_pemohon")) {
        goToStep(1);
      } else if (errorKey.startsWith("berkas")) {
        goToStep(2);
      }
      await nextTick();
      (_a = document.getElementById(errorInputId(errorKey))) == null ? void 0 : _a.focus();
    };
    const submitDraft = () => {
      if (form.processing) {
        return;
      }
      form.step = stepKeys[currentStep.value - 1];
      form.post(route("pengajuan.store"), {
        onError: (errors) => focusErrorField(Object.keys(errors)[0] || "")
      });
    };
    const handleUpdateField = (key, value) => {
      form.data_pemohon[key] = value;
    };
    const handleUpdateExtraField = (key, value) => {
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
      _push(ssrRenderComponent(unref(Head), {
        title: `Ajukan ${letterType.value.name}`
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="mx-auto max-w-5xl"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("pengajuan.riwayat"),
              class: "mb-5 inline-flex rounded-lg text-sm font-semibold text-neutral-600 hover:text-primary-700"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` ← Riwayat surat `);
                } else {
                  return [
                    createTextVNode(" ← Riwayat surat ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div class="mb-6"${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600"${_scopeId}>Layanan Surat</p><h1 class="mt-2 break-words text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"${_scopeId}>${ssrInterpolate(letterType.value.name)}</h1><p class="mt-2 text-sm leading-6 text-neutral-600"${_scopeId}> Anda dapat menyimpan draf di setiap langkah dan melengkapinya nanti sebelum dikirim ke admin. </p></div><ol aria-label="Langkah pengajuan" class="mb-6 grid grid-cols-3 gap-2 rounded-xl border border-neutral-200 bg-white p-3 sm:gap-4 sm:p-5"${_scopeId}><!--[-->`);
            ssrRenderList(stepLabels, (label, index) => {
              _push2(`<li${ssrRenderAttr("aria-current", currentStep.value === index + 1 ? "step" : void 0)}${_scopeId}><button type="button"${ssrIncludeBooleanAttr(unref(form).processing) ? " disabled" : ""} class="flex w-full min-w-0 flex-col items-center gap-2 rounded-lg p-1.5 text-center transition hover:bg-neutral-50 disabled:opacity-60 sm:flex-row sm:text-left"${_scopeId}><span class="${ssrRenderClass([
                currentStep.value >= index + 1 ? "bg-primary-600 text-white" : "bg-neutral-100 text-neutral-500",
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold"
              ])}"${_scopeId}>${ssrInterpolate(index + 1)}</span><span class="${ssrRenderClass([currentStep.value === index + 1 ? "text-neutral-900" : "text-neutral-500", "text-xs font-semibold sm:text-sm"])}"${_scopeId}>${ssrInterpolate(label)}</span></button></li>`);
            });
            _push2(`<!--]--></ol><form novalidate${ssrRenderAttr("aria-busy", unref(form).processing)} class="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-8"${_scopeId}>`);
            if (Object.keys(unref(form).errors).length) {
              _push2(`<div id="submission-errors" tabindex="-1" role="alert" class="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"${_scopeId}><p class="font-semibold"${_scopeId}>Pengajuan belum dapat disimpan</p><ul class="mt-2 space-y-1"${_scopeId}><!--[-->`);
              ssrRenderList(unref(form).errors, (message, errorKey) => {
                _push2(`<li${_scopeId}><button type="button" class="rounded text-left underline underline-offset-2"${_scopeId}>${ssrInterpolate(message)}</button></li>`);
              });
              _push2(`<!--]--></ul></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (currentStep.value === 1) {
              _push2(`<section${_scopeId}><h2 class="text-xl font-semibold text-neutral-950"${_scopeId}>Biodata pemohon</h2><p class="mt-2 text-sm leading-6 text-neutral-600"${_scopeId}> Gunakan data sesuai identitas. Kolom bertanda * wajib dilengkapi sebelum pengajuan dikirim ke admin, tetapi boleh disimpan sementara sebagai draf. </p>`);
              if (hasAutoFilledProfile.value) {
                _push2(`<div class="mt-4 flex items-center gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50/80 px-4 py-2.5 text-xs font-medium text-emerald-900"${_scopeId}><svg class="h-4 w-4 shrink-0 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"${_scopeId}></path></svg><span${_scopeId}>Data identitas otomatis diisi dari profil akun Anda. Periksa kembali dan lengkapi isian khusus surat di bawah.</span></div>`);
              } else {
                _push2(`<!---->`);
              }
              if (missingBiodataLabels.value.length > 0) {
                _push2(`<div class="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-900"${_scopeId}><span class="font-semibold"${_scopeId}>Belum diisi (${ssrInterpolate(missingBiodataLabels.value.length)} kolom wajib):</span> ${ssrInterpolate(missingBiodataLabels.value.join(", "))}</div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(ssrRenderComponent(_sfc_main$2, {
                "model-value": unref(form).data_pemohon,
                errors: unref(form).errors,
                disabled: unref(form).processing,
                required: false,
                "mark-required": "",
                class: "mt-6",
                onUpdateField: handleUpdateField
              }, null, _parent2, _scopeId));
              if (templateSchema.value && templateSchema.value.extra_fields.length > 0) {
                _push2(`<div class="mt-8 border-t border-neutral-200 pt-6"${_scopeId}><h3 class="text-base font-semibold text-neutral-900"${_scopeId}> Isian Khusus ${ssrInterpolate(letterType.value.name)}</h3><p class="mt-1 text-xs leading-5 text-neutral-500"${_scopeId}> Kolom di bawah ini otomatis mengisi bagian kosong pada format surat resmi Kelurahan Tobekgodang (PDF &amp; Word). </p>`);
                _push2(ssrRenderComponent(_sfc_main$3, {
                  schema: templateSchema.value,
                  "model-value": unref(form).data_pemohon,
                  errors: unref(form).errors,
                  disabled: unref(form).processing,
                  "mark-required": "",
                  class: "mt-4",
                  onUpdateField: handleUpdateExtraField
                }, null, _parent2, _scopeId));
                _push2(`</div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</section>`);
            } else if (currentStep.value === 2) {
              _push2(`<section${_scopeId}><h2 class="text-xl font-semibold text-neutral-950"${_scopeId}>Unggah persyaratan</h2><p class="mt-2 text-sm leading-6 text-neutral-600"${_scopeId}> Pastikan berkas jelas dan sesuai persyaratan yang diminta. Anda tetap bisa menyimpan draf meski berkas belum lengkap. </p>`);
              if (referralForm.value) {
                _push2(`<div class="mt-4 flex flex-col gap-3 rounded-xl border border-primary-200 bg-primary-50/70 p-4 sm:flex-row sm:items-center sm:justify-between"${_scopeId}><div${_scopeId}><p class="text-sm font-semibold text-primary-950"${_scopeId}> Belum punya ${ssrInterpolate(referralForm.value.title)} dari RT/RW? </p><p class="mt-0.5 text-xs leading-5 text-primary-900/80"${_scopeId}> Unduh formulir kosong (.docx, ${ssrInterpolate(referralForm.value.size_label)}), cetak &amp; minta tanda tangan RT/RW, lalu unggah di bawah. `);
                _push2(ssrRenderComponent(unref(Link), {
                  href: _ctx.route("public.formulir-pengantar"),
                  class: "font-semibold underline underline-offset-2"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(` Lihat semua formulir `);
                    } else {
                      return [
                        createTextVNode(" Lihat semua formulir ")
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
                _push2(`</p></div><a${ssrRenderAttr("href", referralForm.value.url)}${ssrRenderAttr("download", referralForm.value.filename)} class="btn-primary btn-sm shrink-0 whitespace-nowrap"${_scopeId}> Unduh ${ssrInterpolate(referralForm.value.title)}</a></div>`);
              } else {
                _push2(`<!---->`);
              }
              if (missingRequirementLabels.value.length > 0) {
                _push2(`<div class="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-900"${_scopeId}><span class="font-semibold"${_scopeId}>Berkas belum dipilih (${ssrInterpolate(missingRequirementLabels.value.length)}):</span> ${ssrInterpolate(missingRequirementLabels.value.join(", "))}</div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(ssrRenderComponent(_sfc_main$4, {
                "model-value": unref(form).berkas,
                requirements: letterType.value.persyaratans || [],
                errors: unref(form).errors,
                disabled: unref(form).processing,
                required: false,
                "mark-required": "",
                class: "mt-6",
                onSelectFile: handleSelectFile,
                onRemoveFile: handleRemoveFile
              }, null, _parent2, _scopeId));
              _push2(`</section>`);
            } else {
              _push2(`<section${_scopeId}><h2 class="text-xl font-semibold text-neutral-950"${_scopeId}>Tinjau pengajuan</h2><p class="mt-2 text-sm leading-6 text-neutral-600"${_scopeId}> Periksa kembali biodata dan berkas. Pengajuan akan disimpan sebagai draf terlebih dahulu sebelum dikirim ke admin. </p>`);
              if (missingBiodataLabels.value.length > 0 || missingRequirementLabels.value.length > 0) {
                _push2(`<div class="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"${_scopeId}><p class="font-semibold"${_scopeId}>Ringkasan kelengkapan sebelum pengiriman ke admin:</p><ul class="mt-2 list-disc space-y-1 pl-5 text-xs leading-5"${_scopeId}>`);
                if (missingBiodataLabels.value.length > 0) {
                  _push2(`<li${_scopeId}> Biodata wajib belum lengkap: ${ssrInterpolate(missingBiodataLabels.value.join(", "))}</li>`);
                } else {
                  _push2(`<!---->`);
                }
                if (missingRequirementLabels.value.length > 0) {
                  _push2(`<li${_scopeId}> Berkas wajib belum dipilih: ${ssrInterpolate(missingRequirementLabels.value.join(", "))}</li>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</ul></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<dl class="mt-6 grid gap-4 sm:grid-cols-2"${_scopeId}><!--[-->`);
              ssrRenderList(unref(applicantFields), (field) => {
                _push2(`<div class="${ssrRenderClass([{ "sm:col-span-2": field.fullWidth }, "min-w-0 rounded-lg bg-neutral-50 p-4"])}"${_scopeId}><dt class="text-xs font-semibold text-neutral-500"${_scopeId}>${ssrInterpolate(field.label)}</dt><dd class="mt-2 whitespace-pre-wrap break-words text-sm text-neutral-900"${_scopeId}>${ssrInterpolate(unref(applicantValue)(unref(form).data_pemohon, field.key))}</dd></div>`);
              });
              _push2(`<!--]--></dl>`);
              if (extraFieldReviewItems.value.length > 0) {
                _push2(`<div class="mt-6"${_scopeId}><h3 class="text-sm font-semibold text-neutral-900"${_scopeId}>Isian Khusus ${ssrInterpolate(letterType.value.name)}</h3><dl class="mt-3 grid gap-3 sm:grid-cols-2"${_scopeId}><!--[-->`);
                ssrRenderList(extraFieldReviewItems.value, (item) => {
                  _push2(`<div class="min-w-0 rounded-lg border border-primary-100 bg-primary-50/40 p-3.5"${_scopeId}><dt class="text-xs font-semibold text-primary-800"${_scopeId}>${ssrInterpolate(item.label)}</dt><dd class="${ssrRenderClass([item.isEmpty ? "italic text-amber-700" : "text-neutral-900", "mt-1.5 whitespace-pre-wrap break-words text-sm"])}"${_scopeId}>${ssrInterpolate(item.displayValue)}</dd></div>`);
                });
                _push2(`<!--]--></dl></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<h3 class="mt-6 text-sm font-semibold"${_scopeId}>Berkas yang akan disimpan</h3><ul class="mt-3 space-y-3"${_scopeId}><!--[-->`);
              ssrRenderList(letterType.value.persyaratans, (requirement) => {
                var _a;
                _push2(`<li class="rounded-lg border border-neutral-200 p-4 text-sm"${_scopeId}><p class="font-semibold"${_scopeId}>${ssrInterpolate(requirement.name)}</p><p class="mt-1 break-all text-neutral-600"${_scopeId}>${ssrInterpolate(((_a = unref(form).berkas[requirement.id]) == null ? void 0 : _a.name) || "Belum dipilih")}</p></li>`);
              });
              _push2(`<!--]--></ul></section>`);
            }
            if (unref(form).progress) {
              _push2(ssrRenderComponent(_sfc_main$5, {
                progress: unref(form).progress.percentage,
                class: "mt-6"
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="mt-6 flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:pt-6"${_scopeId}><div class="flex flex-col-reverse gap-3 sm:flex-row"${_scopeId}>`);
            if (currentStep.value > 1) {
              _push2(`<button type="button"${ssrIncludeBooleanAttr(unref(form).processing) ? " disabled" : ""} class="btn-secondary w-full sm:w-auto"${_scopeId}> Kembali </button>`);
            } else {
              _push2(`<!---->`);
            }
            if (!isLastStep.value) {
              _push2(ssrRenderComponent(_sfc_main$6, {
                type: "button",
                variant: "outline",
                "additional-class": "w-full sm:w-auto",
                disabled: unref(form).processing,
                "is-loading": unref(form).processing,
                onClick: submitDraft
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(unref(form).processing ? "Menyimpan draf..." : "Simpan Draf")}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(unref(form).processing ? "Menyimpan draf..." : "Simpan Draf"), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
            _push2(ssrRenderComponent(_sfc_main$6, {
              type: "submit",
              "additional-class": "w-full sm:w-auto",
              disabled: unref(form).processing,
              "is-loading": unref(form).processing && isLastStep.value
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(form).processing && isLastStep.value ? "Menyimpan draf..." : isLastStep.value ? "Simpan Draf" : "Lanjut")}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(form).processing && isLastStep.value ? "Menyimpan draf..." : isLastStep.value ? "Simpan Draf" : "Lanjut"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></form></div>`);
          } else {
            return [
              createVNode("div", { class: "mx-auto max-w-5xl" }, [
                createVNode(unref(Link), {
                  href: _ctx.route("pengajuan.riwayat"),
                  class: "mb-5 inline-flex rounded-lg text-sm font-semibold text-neutral-600 hover:text-primary-700"
                }, {
                  default: withCtx(() => [
                    createTextVNode(" ← Riwayat surat ")
                  ]),
                  _: 1
                }, 8, ["href"]),
                createVNode("div", { class: "mb-6" }, [
                  createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-600" }, "Layanan Surat"),
                  createVNode("h1", { class: "mt-2 break-words text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl" }, toDisplayString(letterType.value.name), 1),
                  createVNode("p", { class: "mt-2 text-sm leading-6 text-neutral-600" }, " Anda dapat menyimpan draf di setiap langkah dan melengkapinya nanti sebelum dikirim ke admin. ")
                ]),
                createVNode("ol", {
                  "aria-label": "Langkah pengajuan",
                  class: "mb-6 grid grid-cols-3 gap-2 rounded-xl border border-neutral-200 bg-white p-3 sm:gap-4 sm:p-5"
                }, [
                  (openBlock(), createBlock(Fragment, null, renderList(stepLabels, (label, index) => {
                    return createVNode("li", {
                      key: label,
                      "aria-current": currentStep.value === index + 1 ? "step" : void 0
                    }, [
                      createVNode("button", {
                        type: "button",
                        disabled: unref(form).processing,
                        class: "flex w-full min-w-0 flex-col items-center gap-2 rounded-lg p-1.5 text-center transition hover:bg-neutral-50 disabled:opacity-60 sm:flex-row sm:text-left",
                        onClick: ($event) => goToStep(index + 1)
                      }, [
                        createVNode("span", {
                          class: [
                            "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                            currentStep.value >= index + 1 ? "bg-primary-600 text-white" : "bg-neutral-100 text-neutral-500"
                          ]
                        }, toDisplayString(index + 1), 3),
                        createVNode("span", {
                          class: ["text-xs font-semibold sm:text-sm", currentStep.value === index + 1 ? "text-neutral-900" : "text-neutral-500"]
                        }, toDisplayString(label), 3)
                      ], 8, ["disabled", "onClick"])
                    ], 8, ["aria-current"]);
                  }), 64))
                ]),
                createVNode("form", {
                  novalidate: "",
                  "aria-busy": unref(form).processing,
                  class: "rounded-xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-8",
                  onSubmit: withModifiers(($event) => isLastStep.value ? submitDraft() : goToNextStep(), ["prevent"])
                }, [
                  Object.keys(unref(form).errors).length ? (openBlock(), createBlock("div", {
                    key: 0,
                    id: "submission-errors",
                    tabindex: "-1",
                    role: "alert",
                    class: "mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                  }, [
                    createVNode("p", { class: "font-semibold" }, "Pengajuan belum dapat disimpan"),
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
                  currentStep.value === 1 ? (openBlock(), createBlock("section", { key: 1 }, [
                    createVNode("h2", { class: "text-xl font-semibold text-neutral-950" }, "Biodata pemohon"),
                    createVNode("p", { class: "mt-2 text-sm leading-6 text-neutral-600" }, " Gunakan data sesuai identitas. Kolom bertanda * wajib dilengkapi sebelum pengajuan dikirim ke admin, tetapi boleh disimpan sementara sebagai draf. "),
                    hasAutoFilledProfile.value ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "mt-4 flex items-center gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50/80 px-4 py-2.5 text-xs font-medium text-emerald-900"
                    }, [
                      (openBlock(), createBlock("svg", {
                        class: "h-4 w-4 shrink-0 text-emerald-600",
                        fill: "none",
                        stroke: "currentColor",
                        viewBox: "0 0 24 24",
                        "aria-hidden": "true"
                      }, [
                        createVNode("path", {
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          "stroke-width": "2",
                          d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        })
                      ])),
                      createVNode("span", null, "Data identitas otomatis diisi dari profil akun Anda. Periksa kembali dan lengkapi isian khusus surat di bawah.")
                    ])) : createCommentVNode("", true),
                    missingBiodataLabels.value.length > 0 ? (openBlock(), createBlock("div", {
                      key: 1,
                      class: "mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-900"
                    }, [
                      createVNode("span", { class: "font-semibold" }, "Belum diisi (" + toDisplayString(missingBiodataLabels.value.length) + " kolom wajib):", 1),
                      createTextVNode(" " + toDisplayString(missingBiodataLabels.value.join(", ")), 1)
                    ])) : createCommentVNode("", true),
                    createVNode(_sfc_main$2, {
                      "model-value": unref(form).data_pemohon,
                      errors: unref(form).errors,
                      disabled: unref(form).processing,
                      required: false,
                      "mark-required": "",
                      class: "mt-6",
                      onUpdateField: handleUpdateField
                    }, null, 8, ["model-value", "errors", "disabled"]),
                    templateSchema.value && templateSchema.value.extra_fields.length > 0 ? (openBlock(), createBlock("div", {
                      key: 2,
                      class: "mt-8 border-t border-neutral-200 pt-6"
                    }, [
                      createVNode("h3", { class: "text-base font-semibold text-neutral-900" }, " Isian Khusus " + toDisplayString(letterType.value.name), 1),
                      createVNode("p", { class: "mt-1 text-xs leading-5 text-neutral-500" }, " Kolom di bawah ini otomatis mengisi bagian kosong pada format surat resmi Kelurahan Tobekgodang (PDF & Word). "),
                      createVNode(_sfc_main$3, {
                        schema: templateSchema.value,
                        "model-value": unref(form).data_pemohon,
                        errors: unref(form).errors,
                        disabled: unref(form).processing,
                        "mark-required": "",
                        class: "mt-4",
                        onUpdateField: handleUpdateExtraField
                      }, null, 8, ["schema", "model-value", "errors", "disabled"])
                    ])) : createCommentVNode("", true)
                  ])) : currentStep.value === 2 ? (openBlock(), createBlock("section", { key: 2 }, [
                    createVNode("h2", { class: "text-xl font-semibold text-neutral-950" }, "Unggah persyaratan"),
                    createVNode("p", { class: "mt-2 text-sm leading-6 text-neutral-600" }, " Pastikan berkas jelas dan sesuai persyaratan yang diminta. Anda tetap bisa menyimpan draf meski berkas belum lengkap. "),
                    referralForm.value ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "mt-4 flex flex-col gap-3 rounded-xl border border-primary-200 bg-primary-50/70 p-4 sm:flex-row sm:items-center sm:justify-between"
                    }, [
                      createVNode("div", null, [
                        createVNode("p", { class: "text-sm font-semibold text-primary-950" }, " Belum punya " + toDisplayString(referralForm.value.title) + " dari RT/RW? ", 1),
                        createVNode("p", { class: "mt-0.5 text-xs leading-5 text-primary-900/80" }, [
                          createTextVNode(" Unduh formulir kosong (.docx, " + toDisplayString(referralForm.value.size_label) + "), cetak & minta tanda tangan RT/RW, lalu unggah di bawah. ", 1),
                          createVNode(unref(Link), {
                            href: _ctx.route("public.formulir-pengantar"),
                            class: "font-semibold underline underline-offset-2"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(" Lihat semua formulir ")
                            ]),
                            _: 1
                          }, 8, ["href"])
                        ])
                      ]),
                      createVNode("a", {
                        href: referralForm.value.url,
                        download: referralForm.value.filename,
                        class: "btn-primary btn-sm shrink-0 whitespace-nowrap"
                      }, " Unduh " + toDisplayString(referralForm.value.title), 9, ["href", "download"])
                    ])) : createCommentVNode("", true),
                    missingRequirementLabels.value.length > 0 ? (openBlock(), createBlock("div", {
                      key: 1,
                      class: "mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-900"
                    }, [
                      createVNode("span", { class: "font-semibold" }, "Berkas belum dipilih (" + toDisplayString(missingRequirementLabels.value.length) + "):", 1),
                      createTextVNode(" " + toDisplayString(missingRequirementLabels.value.join(", ")), 1)
                    ])) : createCommentVNode("", true),
                    createVNode(_sfc_main$4, {
                      "model-value": unref(form).berkas,
                      requirements: letterType.value.persyaratans || [],
                      errors: unref(form).errors,
                      disabled: unref(form).processing,
                      required: false,
                      "mark-required": "",
                      class: "mt-6",
                      onSelectFile: handleSelectFile,
                      onRemoveFile: handleRemoveFile
                    }, null, 8, ["model-value", "requirements", "errors", "disabled"])
                  ])) : (openBlock(), createBlock("section", { key: 3 }, [
                    createVNode("h2", { class: "text-xl font-semibold text-neutral-950" }, "Tinjau pengajuan"),
                    createVNode("p", { class: "mt-2 text-sm leading-6 text-neutral-600" }, " Periksa kembali biodata dan berkas. Pengajuan akan disimpan sebagai draf terlebih dahulu sebelum dikirim ke admin. "),
                    missingBiodataLabels.value.length > 0 || missingRequirementLabels.value.length > 0 ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
                    }, [
                      createVNode("p", { class: "font-semibold" }, "Ringkasan kelengkapan sebelum pengiriman ke admin:"),
                      createVNode("ul", { class: "mt-2 list-disc space-y-1 pl-5 text-xs leading-5" }, [
                        missingBiodataLabels.value.length > 0 ? (openBlock(), createBlock("li", { key: 0 }, " Biodata wajib belum lengkap: " + toDisplayString(missingBiodataLabels.value.join(", ")), 1)) : createCommentVNode("", true),
                        missingRequirementLabels.value.length > 0 ? (openBlock(), createBlock("li", { key: 1 }, " Berkas wajib belum dipilih: " + toDisplayString(missingRequirementLabels.value.join(", ")), 1)) : createCommentVNode("", true)
                      ])
                    ])) : createCommentVNode("", true),
                    createVNode("dl", { class: "mt-6 grid gap-4 sm:grid-cols-2" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(unref(applicantFields), (field) => {
                        return openBlock(), createBlock("div", {
                          key: field.key,
                          class: ["min-w-0 rounded-lg bg-neutral-50 p-4", { "sm:col-span-2": field.fullWidth }]
                        }, [
                          createVNode("dt", { class: "text-xs font-semibold text-neutral-500" }, toDisplayString(field.label), 1),
                          createVNode("dd", { class: "mt-2 whitespace-pre-wrap break-words text-sm text-neutral-900" }, toDisplayString(unref(applicantValue)(unref(form).data_pemohon, field.key)), 1)
                        ], 2);
                      }), 128))
                    ]),
                    extraFieldReviewItems.value.length > 0 ? (openBlock(), createBlock("div", {
                      key: 1,
                      class: "mt-6"
                    }, [
                      createVNode("h3", { class: "text-sm font-semibold text-neutral-900" }, "Isian Khusus " + toDisplayString(letterType.value.name), 1),
                      createVNode("dl", { class: "mt-3 grid gap-3 sm:grid-cols-2" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(extraFieldReviewItems.value, (item) => {
                          return openBlock(), createBlock("div", {
                            key: item.key,
                            class: "min-w-0 rounded-lg border border-primary-100 bg-primary-50/40 p-3.5"
                          }, [
                            createVNode("dt", { class: "text-xs font-semibold text-primary-800" }, toDisplayString(item.label), 1),
                            createVNode("dd", {
                              class: ["mt-1.5 whitespace-pre-wrap break-words text-sm", item.isEmpty ? "italic text-amber-700" : "text-neutral-900"]
                            }, toDisplayString(item.displayValue), 3)
                          ]);
                        }), 128))
                      ])
                    ])) : createCommentVNode("", true),
                    createVNode("h3", { class: "mt-6 text-sm font-semibold" }, "Berkas yang akan disimpan"),
                    createVNode("ul", { class: "mt-3 space-y-3" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(letterType.value.persyaratans, (requirement) => {
                        var _a;
                        return openBlock(), createBlock("li", {
                          key: requirement.id,
                          class: "rounded-lg border border-neutral-200 p-4 text-sm"
                        }, [
                          createVNode("p", { class: "font-semibold" }, toDisplayString(requirement.name), 1),
                          createVNode("p", { class: "mt-1 break-all text-neutral-600" }, toDisplayString(((_a = unref(form).berkas[requirement.id]) == null ? void 0 : _a.name) || "Belum dipilih"), 1)
                        ]);
                      }), 128))
                    ])
                  ])),
                  unref(form).progress ? (openBlock(), createBlock(_sfc_main$5, {
                    key: 4,
                    progress: unref(form).progress.percentage,
                    class: "mt-6"
                  }, null, 8, ["progress"])) : createCommentVNode("", true),
                  createVNode("div", { class: "mt-6 flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:pt-6" }, [
                    createVNode("div", { class: "flex flex-col-reverse gap-3 sm:flex-row" }, [
                      currentStep.value > 1 ? (openBlock(), createBlock("button", {
                        key: 0,
                        type: "button",
                        disabled: unref(form).processing,
                        class: "btn-secondary w-full sm:w-auto",
                        onClick: goToPreviousStep
                      }, " Kembali ", 8, ["disabled"])) : createCommentVNode("", true),
                      !isLastStep.value ? (openBlock(), createBlock(_sfc_main$6, {
                        key: 1,
                        type: "button",
                        variant: "outline",
                        "additional-class": "w-full sm:w-auto",
                        disabled: unref(form).processing,
                        "is-loading": unref(form).processing,
                        onClick: submitDraft
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(form).processing ? "Menyimpan draf..." : "Simpan Draf"), 1)
                        ]),
                        _: 1
                      }, 8, ["disabled", "is-loading"])) : createCommentVNode("", true)
                    ]),
                    createVNode(_sfc_main$6, {
                      type: "submit",
                      "additional-class": "w-full sm:w-auto",
                      disabled: unref(form).processing,
                      "is-loading": unref(form).processing && isLastStep.value
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(form).processing && isLastStep.value ? "Menyimpan draf..." : isLastStep.value ? "Simpan Draf" : "Lanjut"), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled", "is-loading"])
                  ])
                ], 40, ["aria-busy", "onSubmit"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Pengajuan/Create.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
