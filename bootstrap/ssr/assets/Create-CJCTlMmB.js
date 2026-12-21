import { defineComponent, computed, ref, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, Fragment, renderList, withModifiers, createCommentVNode, nextTick, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrRenderClass, ssrIncludeBooleanAttr } from "vue/server-renderer";
import { usePage, useForm, Head, Link } from "@inertiajs/vue3";
import { _ as _sfc_main$1 } from "./PortalLayout-Bc5iRSpX.js";
import { _ as _sfc_main$5 } from "./BaseButton-C6rEbm-i.js";
import _sfc_main$2 from "./ApplicantFields-HkNXxzJL.js";
import _sfc_main$3 from "./RequirementUploads-CMuei16b.js";
import { _ as _sfc_main$4 } from "./UploadProgress-CF7hWAD1.js";
import { a as applicantData, b as applicantFields, c as applicantValue, e as errorInputId } from "./presentation-CDlUkOjs.js";
import "./SiteFooter-RhyNzJQN.js";
import "./BaseInput-BBicd_KL.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Create",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const jenisSurat = computed(() => page.props.jenisSurat);
    const step = ref(1);
    const wizardForm = ref(null);
    const form = useForm({
      jenis_surat_id: jenisSurat.value.id,
      step: "biodata",
      data_pemohon: applicantData(),
      berkas: {}
    });
    const steps = ["Biodata", "Persyaratan", "Tinjau"];
    function nextStep() {
      var _a;
      if (form.processing) return;
      const activeSection = (_a = wizardForm.value) == null ? void 0 : _a.querySelector("section");
      if (activeSection) {
        const fields = activeSection.querySelectorAll("[required]");
        for (const field of fields) {
          if (!field.reportValidity()) return;
        }
      }
      if (step.value < 3) step.value += 1;
    }
    function previousStep() {
      if (form.processing) return;
      if (step.value > 1) step.value -= 1;
    }
    async function focusError(key) {
      var _a;
      if (key.startsWith("data_pemohon")) step.value = 1;
      if (key.startsWith("berkas")) step.value = 2;
      await nextTick();
      (_a = document.getElementById(errorInputId(key))) == null ? void 0 : _a.focus();
    }
    function submit() {
      if (form.processing) return;
      form.post(route("pengajuan.store"), {
        onError: (errors) => focusError(Object.keys(errors)[0] || "")
      });
    }
    const isLastStep = computed(() => step.value === 3);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), {
        title: `Ajukan ${jenisSurat.value.name}`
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
                  _push3(`← Riwayat surat`);
                } else {
                  return [
                    createTextVNode("← Riwayat surat")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div class="mb-6"${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600"${_scopeId}>Layanan Surat</p><h1 class="mt-2 break-words text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"${_scopeId}>${ssrInterpolate(jenisSurat.value.name)}</h1><p class="mt-2 text-sm leading-6 text-neutral-600"${_scopeId}>Lengkapi pengajuan. Anda dapat meninjaunya sebelum dikirim ke admin.</p></div><ol aria-label="Langkah pengajuan" class="mb-6 grid grid-cols-3 gap-2 rounded-xl border border-neutral-200 bg-white p-3 sm:gap-4 sm:p-5"${_scopeId}><!--[-->`);
            ssrRenderList(steps, (label, index) => {
              _push2(`<li${ssrRenderAttr("aria-current", step.value === index + 1 ? "step" : void 0)} class="flex min-w-0 flex-col items-center gap-2 text-center sm:flex-row sm:text-left"${_scopeId}><span class="${ssrRenderClass([step.value >= index + 1 ? "bg-primary-600 text-white" : "bg-neutral-100 text-neutral-500", "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold"])}"${_scopeId}>${ssrInterpolate(index + 1)}</span><span class="${ssrRenderClass([step.value === index + 1 ? "text-neutral-900" : "text-neutral-500", "text-xs font-semibold sm:text-sm"])}"${_scopeId}>${ssrInterpolate(label)}</span></li>`);
            });
            _push2(`<!--]--></ol><form novalidate${ssrRenderAttr("aria-busy", unref(form).processing)} class="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-8"${_scopeId}>`);
            if (Object.keys(unref(form).errors).length) {
              _push2(`<div id="submission-errors" tabindex="-1" role="alert" class="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"${_scopeId}><p class="font-semibold"${_scopeId}>Pengajuan belum dapat disimpan</p><ul class="mt-2 space-y-1"${_scopeId}><!--[-->`);
              ssrRenderList(unref(form).errors, (message, key) => {
                _push2(`<li${_scopeId}><button type="button" class="rounded text-left underline underline-offset-2"${_scopeId}>${ssrInterpolate(message)}</button></li>`);
              });
              _push2(`<!--]--></ul></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (step.value === 1) {
              _push2(`<section${_scopeId}><h2 class="text-xl font-semibold text-neutral-950"${_scopeId}>Biodata pemohon</h2><p class="mt-2 text-sm leading-6 text-neutral-600"${_scopeId}>Gunakan data sesuai identitas. Kolom bertanda * wajib dilengkapi.</p>`);
              _push2(ssrRenderComponent(_sfc_main$2, {
                "model-value": unref(form).data_pemohon,
                errors: unref(form).errors,
                disabled: unref(form).processing,
                required: "",
                class: "mt-6",
                onUpdateField: (key, value) => unref(form).data_pemohon[key] = value
              }, null, _parent2, _scopeId));
              _push2(`</section>`);
            } else if (step.value === 2) {
              _push2(`<section${_scopeId}><h2 class="text-xl font-semibold text-neutral-950"${_scopeId}>Unggah persyaratan</h2><p class="mt-2 text-sm leading-6 text-neutral-600"${_scopeId}>Pastikan berkas jelas dan sesuai persyaratan yang diminta.</p>`);
              _push2(ssrRenderComponent(_sfc_main$3, {
                "model-value": unref(form).berkas,
                requirements: jenisSurat.value.persyaratans || [],
                errors: unref(form).errors,
                disabled: unref(form).processing,
                required: "",
                class: "mt-6",
                onSelectFile: (id, file) => unref(form).berkas[id] = file,
                onRemoveFile: (id) => delete unref(form).berkas[id]
              }, null, _parent2, _scopeId));
              _push2(`</section>`);
            } else {
              _push2(`<section${_scopeId}><h2 class="text-xl font-semibold text-neutral-950"${_scopeId}>Tinjau pengajuan</h2><p class="mt-2 text-sm leading-6 text-neutral-600"${_scopeId}>Periksa kembali biodata dan berkas. Pengajuan akan disimpan sebagai draf terlebih dahulu.</p><dl class="mt-6 grid gap-4 sm:grid-cols-2"${_scopeId}><!--[-->`);
              ssrRenderList(unref(applicantFields), (field) => {
                _push2(`<div class="${ssrRenderClass([{ "sm:col-span-2": field.fullWidth }, "min-w-0 rounded-lg bg-neutral-50 p-4"])}"${_scopeId}><dt class="text-xs font-semibold text-neutral-500"${_scopeId}>${ssrInterpolate(field.label)}</dt><dd class="mt-2 whitespace-pre-wrap break-words text-sm text-neutral-900"${_scopeId}>${ssrInterpolate(unref(applicantValue)(unref(form).data_pemohon, field.key))}</dd></div>`);
              });
              _push2(`<!--]--></dl><h3 class="mt-6 text-sm font-semibold"${_scopeId}>Berkas yang akan disimpan</h3><ul class="mt-3 space-y-3"${_scopeId}><!--[-->`);
              ssrRenderList(jenisSurat.value.persyaratans, (requirement) => {
                var _a;
                _push2(`<li class="rounded-lg border border-neutral-200 p-4 text-sm"${_scopeId}><p class="font-semibold"${_scopeId}>${ssrInterpolate(requirement.name)}</p><p class="mt-1 break-all text-neutral-600"${_scopeId}>${ssrInterpolate(((_a = unref(form).berkas[requirement.id]) == null ? void 0 : _a.name) || "Belum dipilih")}</p></li>`);
              });
              _push2(`<!--]--></ul></section>`);
            }
            if (unref(form).progress) {
              _push2(ssrRenderComponent(_sfc_main$4, {
                progress: unref(form).progress.percentage,
                class: "mt-6"
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="mt-6 flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:mt-8 sm:flex-row sm:justify-between sm:pt-6"${_scopeId}>`);
            if (step.value > 1) {
              _push2(`<button type="button"${ssrIncludeBooleanAttr(unref(form).processing) ? " disabled" : ""} class="btn-secondary w-full sm:w-auto"${_scopeId}>Kembali</button>`);
            } else {
              _push2(`<span${_scopeId}></span>`);
            }
            _push2(ssrRenderComponent(_sfc_main$5, {
              type: "submit",
              class: "w-full sm:w-auto",
              disabled: unref(form).processing,
              "is-loading": unref(form).processing
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(form).processing ? "Menyimpan draf..." : isLastStep.value ? "Simpan draf" : "Lanjut")}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(form).processing ? "Menyimpan draf..." : isLastStep.value ? "Simpan draf" : "Lanjut"), 1)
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
                    createTextVNode("← Riwayat surat")
                  ]),
                  _: 1
                }, 8, ["href"]),
                createVNode("div", { class: "mb-6" }, [
                  createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-600" }, "Layanan Surat"),
                  createVNode("h1", { class: "mt-2 break-words text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl" }, toDisplayString(jenisSurat.value.name), 1),
                  createVNode("p", { class: "mt-2 text-sm leading-6 text-neutral-600" }, "Lengkapi pengajuan. Anda dapat meninjaunya sebelum dikirim ke admin.")
                ]),
                createVNode("ol", {
                  "aria-label": "Langkah pengajuan",
                  class: "mb-6 grid grid-cols-3 gap-2 rounded-xl border border-neutral-200 bg-white p-3 sm:gap-4 sm:p-5"
                }, [
                  (openBlock(), createBlock(Fragment, null, renderList(steps, (label, index) => {
                    return createVNode("li", {
                      key: label,
                      "aria-current": step.value === index + 1 ? "step" : void 0,
                      class: "flex min-w-0 flex-col items-center gap-2 text-center sm:flex-row sm:text-left"
                    }, [
                      createVNode("span", {
                        class: ["flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold", step.value >= index + 1 ? "bg-primary-600 text-white" : "bg-neutral-100 text-neutral-500"]
                      }, toDisplayString(index + 1), 3),
                      createVNode("span", {
                        class: ["text-xs font-semibold sm:text-sm", step.value === index + 1 ? "text-neutral-900" : "text-neutral-500"]
                      }, toDisplayString(label), 3)
                    ], 8, ["aria-current"]);
                  }), 64))
                ]),
                createVNode("form", {
                  ref_key: "wizardForm",
                  ref: wizardForm,
                  novalidate: "",
                  "aria-busy": unref(form).processing,
                  class: "rounded-xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-8",
                  onSubmit: withModifiers(($event) => isLastStep.value ? submit() : nextStep(), ["prevent"])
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
                      (openBlock(true), createBlock(Fragment, null, renderList(unref(form).errors, (message, key) => {
                        return openBlock(), createBlock("li", { key }, [
                          createVNode("button", {
                            type: "button",
                            class: "rounded text-left underline underline-offset-2",
                            onClick: ($event) => focusError(String(key))
                          }, toDisplayString(message), 9, ["onClick"])
                        ]);
                      }), 128))
                    ])
                  ])) : createCommentVNode("", true),
                  step.value === 1 ? (openBlock(), createBlock("section", { key: 1 }, [
                    createVNode("h2", { class: "text-xl font-semibold text-neutral-950" }, "Biodata pemohon"),
                    createVNode("p", { class: "mt-2 text-sm leading-6 text-neutral-600" }, "Gunakan data sesuai identitas. Kolom bertanda * wajib dilengkapi."),
                    createVNode(_sfc_main$2, {
                      "model-value": unref(form).data_pemohon,
                      errors: unref(form).errors,
                      disabled: unref(form).processing,
                      required: "",
                      class: "mt-6",
                      onUpdateField: (key, value) => unref(form).data_pemohon[key] = value
                    }, null, 8, ["model-value", "errors", "disabled", "onUpdateField"])
                  ])) : step.value === 2 ? (openBlock(), createBlock("section", { key: 2 }, [
                    createVNode("h2", { class: "text-xl font-semibold text-neutral-950" }, "Unggah persyaratan"),
                    createVNode("p", { class: "mt-2 text-sm leading-6 text-neutral-600" }, "Pastikan berkas jelas dan sesuai persyaratan yang diminta."),
                    createVNode(_sfc_main$3, {
                      "model-value": unref(form).berkas,
                      requirements: jenisSurat.value.persyaratans || [],
                      errors: unref(form).errors,
                      disabled: unref(form).processing,
                      required: "",
                      class: "mt-6",
                      onSelectFile: (id, file) => unref(form).berkas[id] = file,
                      onRemoveFile: (id) => delete unref(form).berkas[id]
                    }, null, 8, ["model-value", "requirements", "errors", "disabled", "onSelectFile", "onRemoveFile"])
                  ])) : (openBlock(), createBlock("section", { key: 3 }, [
                    createVNode("h2", { class: "text-xl font-semibold text-neutral-950" }, "Tinjau pengajuan"),
                    createVNode("p", { class: "mt-2 text-sm leading-6 text-neutral-600" }, "Periksa kembali biodata dan berkas. Pengajuan akan disimpan sebagai draf terlebih dahulu."),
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
                    createVNode("h3", { class: "mt-6 text-sm font-semibold" }, "Berkas yang akan disimpan"),
                    createVNode("ul", { class: "mt-3 space-y-3" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(jenisSurat.value.persyaratans, (requirement) => {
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
                  unref(form).progress ? (openBlock(), createBlock(_sfc_main$4, {
                    key: 4,
                    progress: unref(form).progress.percentage,
                    class: "mt-6"
                  }, null, 8, ["progress"])) : createCommentVNode("", true),
                  createVNode("div", { class: "mt-6 flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:mt-8 sm:flex-row sm:justify-between sm:pt-6" }, [
                    step.value > 1 ? (openBlock(), createBlock("button", {
                      key: 0,
                      type: "button",
                      disabled: unref(form).processing,
                      class: "btn-secondary w-full sm:w-auto",
                      onClick: previousStep
                    }, "Kembali", 8, ["disabled"])) : (openBlock(), createBlock("span", { key: 1 })),
                    createVNode(_sfc_main$5, {
                      type: "submit",
                      class: "w-full sm:w-auto",
                      disabled: unref(form).processing,
                      "is-loading": unref(form).processing
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(form).processing ? "Menyimpan draf..." : isLastStep.value ? "Simpan draf" : "Lanjut"), 1)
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
      _push(`<!--]-->`);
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
