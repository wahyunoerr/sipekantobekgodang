import { defineComponent, computed, ref, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, createCommentVNode, Fragment, renderList, withDirectives, withModifiers, vShow, nextTick, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderClass, ssrRenderAttr, ssrRenderList, ssrRenderStyle } from "vue/server-renderer";
import { usePage, useForm, Head, Link } from "@inertiajs/vue3";
import { _ as _sfc_main$1 } from "./PortalLayout-Bc5iRSpX.js";
import { _ as _sfc_main$5 } from "./BaseButton-C6rEbm-i.js";
import _sfc_main$2 from "./ApplicantFields-HkNXxzJL.js";
import _sfc_main$3 from "./RequirementUploads-CMuei16b.js";
import { _ as _sfc_main$4 } from "./UploadProgress-CF7hWAD1.js";
import { a as applicantData, s as statusPresentation, f as formatSubmissionDate, b as applicantFields, c as applicantValue, l as logActionColors, d as logActionLabels, g as formatLogData, e as errorInputId } from "./presentation-CDlUkOjs.js";
import "./SiteFooter-RhyNzJQN.js";
import "./BaseInput-BBicd_KL.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Detail",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const pengajuan = computed(() => page.props.pengajuan);
    const canEditRequestData = computed(() => Boolean(page.props.canEditRequestData));
    const canSubmit = computed(() => Boolean(page.props.canSubmit));
    const operation = ref(null);
    const activeTab = ref("detail");
    const form = useForm({
      data_pemohon: applicantData(pengajuan.value.data_pemohon),
      berkas: {}
    });
    async function focusError(key) {
      var _a;
      await nextTick();
      (_a = document.getElementById(errorInputId(key))) == null ? void 0 : _a.focus();
    }
    function saveDraft() {
      if (form.processing || !canEditRequestData.value && !canSubmit.value) return;
      operation.value = "save";
      form.transform((data) => canEditRequestData.value ? { data_pemohon: data.data_pemohon } : data);
      const options = {
        preserveScroll: true,
        onSuccess: () => form.reset("berkas"),
        onError: (errors) => focusError(Object.keys(errors)[0] || ""),
        onFinish: () => {
          operation.value = null;
        }
      };
      if (canEditRequestData.value) form.patch(route("admin.pengajuan.data", pengajuan.value.id), options);
      else form.post(route("pengajuan.update", pengajuan.value.id), options);
    }
    function submitToAdmin() {
      if (form.processing || !canSubmit.value || Object.keys(form.berkas).length) return;
      operation.value = "submit";
      form.transform((data) => ({ data_pemohon: data.data_pemohon }));
      form.post(route("pengajuan.submit", pengajuan.value.id), {
        preserveScroll: true,
        onError: (errors) => focusError(Object.keys(errors)[0] || ""),
        onFinish: () => {
          operation.value = null;
        }
      });
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Detail Pengajuan" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n;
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
            _push2(`<div class="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between"${_scopeId}><div class="min-w-0"${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600"${_scopeId}>Detail Pengajuan</p><h1 class="mt-2 break-words text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"${_scopeId}>${ssrInterpolate(((_a = pengajuan.value.jenis_surat) == null ? void 0 : _a.name) || "Pengajuan surat")}</h1></div><span class="${ssrRenderClass([((_b = unref(statusPresentation)[pengajuan.value.status]) == null ? void 0 : _b.classes) || "bg-neutral-100 text-neutral-700", "shrink-0 rounded-full px-4 py-2 text-sm font-semibold"])}"${_scopeId}>${ssrInterpolate(((_c = unref(statusPresentation)[pengajuan.value.status]) == null ? void 0 : _c.label) || "Status belum tersedia")}</span></div><div class="mt-6 border-b border-neutral-200"${_scopeId}><nav class="flex gap-1" aria-label="Tab navigasi detail pengajuan"${_scopeId}><button type="button" class="${ssrRenderClass([
              "px-4 py-3 text-sm font-semibold rounded-t-lg border-b-2 transition-colors",
              activeTab.value === "detail" ? "border-primary-600 text-primary-600" : "border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300"
            ])}"${ssrRenderAttr("aria-selected", activeTab.value === "detail")} role="tab"${_scopeId}> Detail </button><button type="button" class="${ssrRenderClass([
              "px-4 py-3 text-sm font-semibold rounded-t-lg border-b-2 transition-colors",
              activeTab.value === "history" ? "border-primary-600 text-primary-600" : "border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300"
            ])}"${ssrRenderAttr("aria-selected", activeTab.value === "history")} role="tab"${_scopeId}> Riwayat Perubahan `);
            if ((_d = pengajuan.value.logs) == null ? void 0 : _d.length) {
              _push2(`<span class="ml-2 px-2 py-0.5 text-xs font-medium bg-neutral-100 text-neutral-600 rounded-full"${_scopeId}>${ssrInterpolate(pengajuan.value.logs.length)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</button></nav></div>`);
            if (Object.keys(unref(form).errors).length) {
              _push2(`<div id="submission-errors" tabindex="-1" role="alert" class="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"${_scopeId}><p class="font-semibold"${_scopeId}>Periksa kembali pengajuan</p><ul class="mt-2 space-y-1"${_scopeId}><!--[-->`);
              ssrRenderList(unref(form).errors, (message, key) => {
                _push2(`<li${_scopeId}><button type="button" class="rounded text-left underline underline-offset-2"${_scopeId}>${ssrInterpolate(message)}</button></li>`);
              });
              _push2(`<!--]--></ul></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div role="tabpanel" aria-labelledby="detail-tab" style="${ssrRenderStyle(activeTab.value === "detail" ? null : { display: "none" })}"${_scopeId}><dl class="mt-6 grid gap-4 rounded-xl border border-neutral-200 bg-white p-5 sm:grid-cols-2 sm:p-6"${_scopeId}><div${_scopeId}><dt class="text-xs font-semibold text-neutral-500"${_scopeId}>Tanggal dibuat</dt><dd class="mt-2 text-sm font-medium text-neutral-900"${_scopeId}>${ssrInterpolate(unref(formatSubmissionDate)(pengajuan.value.created_at, true))}</dd></div><div${_scopeId}><dt class="text-xs font-semibold text-neutral-500"${_scopeId}>Tanggal dikirim</dt><dd class="mt-2 text-sm font-medium text-neutral-900"${_scopeId}>${ssrInterpolate(pengajuan.value.submitted_at ? unref(formatSubmissionDate)(pengajuan.value.submitted_at, true) : "Belum dikirim")}</dd></div>`);
            if (pengajuan.value.nomor_surat) {
              _push2(`<div class="sm:col-span-2"${_scopeId}><dt class="text-xs font-semibold text-neutral-500"${_scopeId}>Nomor Surat</dt><dd class="mt-2 text-sm font-medium text-neutral-900 font-mono"${_scopeId}>${ssrInterpolate(pengajuan.value.nomor_surat)}</dd></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</dl>`);
            if (pengajuan.value.catatan_admin) {
              _push2(`<div class="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4"${_scopeId}><p class="text-sm font-semibold text-amber-900"${_scopeId}>Catatan admin</p><p class="mt-1 whitespace-pre-wrap text-sm text-amber-800"${_scopeId}>${ssrInterpolate(pengajuan.value.catatan_admin)}</p></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (canEditRequestData.value || canSubmit.value) {
              _push2(`<section class="mt-6 rounded-xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-8"${_scopeId}><h2 class="text-xl font-semibold text-neutral-950"${_scopeId}>${ssrInterpolate(canEditRequestData.value ? "Periksa biodata pemohon" : "Lengkapi draf pengajuan")}</h2><p class="mt-2 text-sm leading-6 text-neutral-600"${_scopeId}>${ssrInterpolate(canEditRequestData.value ? "Koreksi data yang akan digunakan untuk membuat surat." : "Simpan perubahan biodata dan berkas sebelum mengirim pengajuan ke admin.")}</p><form novalidate${ssrRenderAttr("aria-busy", unref(form).processing)} class="mt-6"${_scopeId}>`);
              _push2(ssrRenderComponent(_sfc_main$2, {
                "model-value": unref(form).data_pemohon,
                errors: unref(form).errors,
                disabled: unref(form).processing,
                onUpdateField: (key, value) => unref(form).data_pemohon[key] = value
              }, null, _parent2, _scopeId));
              if (canSubmit.value) {
                _push2(`<section class="mt-4 border-t border-neutral-200 pt-6"${_scopeId}><h3 class="text-base font-semibold text-neutral-900"${_scopeId}>Berkas persyaratan</h3>`);
                _push2(ssrRenderComponent(_sfc_main$3, {
                  "model-value": unref(form).berkas,
                  requirements: ((_e = pengajuan.value.jenis_surat) == null ? void 0 : _e.persyaratans) || [],
                  uploaded: pengajuan.value.berkas || [],
                  "pengajuan-id": pengajuan.value.id,
                  errors: unref(form).errors,
                  disabled: unref(form).processing,
                  class: "mt-4",
                  onSelectFile: (id, file) => unref(form).berkas[id] = file,
                  onRemoveFile: (id) => delete unref(form).berkas[id]
                }, null, _parent2, _scopeId));
                _push2(`</section>`);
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
              _push2(`<div class="mt-6 flex flex-col gap-3 border-t border-neutral-200 pt-6 sm:flex-row sm:items-center sm:justify-between"${_scopeId}>`);
              _push2(ssrRenderComponent(_sfc_main$5, {
                type: "submit",
                variant: "secondary",
                class: "w-full sm:w-auto",
                disabled: unref(form).processing,
                "is-loading": unref(form).processing && operation.value === "save"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(unref(form).processing && operation.value === "save" ? "Menyimpan perubahan..." : canEditRequestData.value ? "Simpan koreksi" : "Simpan perubahan")}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(unref(form).processing && operation.value === "save" ? "Menyimpan perubahan..." : canEditRequestData.value ? "Simpan koreksi" : "Simpan perubahan"), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              if (unref(form).recentlySuccessful) {
                _push2(`<p role="status" class="text-sm text-emerald-800"${_scopeId}>Perubahan tersimpan.</p>`);
              } else {
                _push2(`<!---->`);
              }
              if (canSubmit.value) {
                _push2(ssrRenderComponent(_sfc_main$5, {
                  type: "button",
                  class: "w-full sm:w-auto",
                  disabled: unref(form).processing || Boolean(Object.keys(unref(form).berkas).length),
                  "is-loading": unref(form).processing && operation.value === "submit",
                  onClick: submitToAdmin
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(unref(form).processing && operation.value === "submit" ? "Mengirim pengajuan..." : "Kirim ke admin")}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(unref(form).processing && operation.value === "submit" ? "Mengirim pengajuan..." : "Kirim ke admin"), 1)
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
              if (canSubmit.value && Object.keys(unref(form).berkas).length) {
                _push2(`<p class="mt-3 text-sm leading-6 text-amber-800"${_scopeId}>Simpan berkas yang baru dipilih sebelum mengirim pengajuan.</p>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</form></section>`);
            } else {
              _push2(`<section class="mt-6 rounded-xl border border-neutral-200 bg-white p-5 sm:p-8"${_scopeId}><h2 class="text-xl font-semibold text-neutral-950"${_scopeId}>Biodata pemohon</h2><dl class="mt-5 grid gap-4 sm:grid-cols-2"${_scopeId}><!--[-->`);
              ssrRenderList(unref(applicantFields), (field) => {
                _push2(`<div class="${ssrRenderClass([{ "sm:col-span-2": field.fullWidth }, "min-w-0 rounded-lg bg-neutral-50 p-4"])}"${_scopeId}><dt class="text-xs font-semibold text-neutral-500"${_scopeId}>${ssrInterpolate(field.label)}</dt><dd class="mt-2 whitespace-pre-wrap break-words text-sm text-neutral-900"${_scopeId}>${ssrInterpolate(unref(applicantValue)(pengajuan.value.data_pemohon, field.key))}</dd></div>`);
              });
              _push2(`<!--]--></dl></section>`);
            }
            if (!canSubmit.value) {
              _push2(`<section class="mt-6 rounded-xl border border-neutral-200 bg-white p-5 sm:p-8"${_scopeId}><h2 class="text-xl font-semibold text-neutral-950"${_scopeId}>Berkas persyaratan</h2>`);
              if ((_f = pengajuan.value.berkas) == null ? void 0 : _f.length) {
                _push2(`<ul class="mt-4 divide-y divide-neutral-200 rounded-lg border border-neutral-200"${_scopeId}><!--[-->`);
                ssrRenderList(pengajuan.value.berkas, (berkas) => {
                  var _a2;
                  _push2(`<li class="flex min-w-0 flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"${_scopeId}><div class="min-w-0"${_scopeId}><p class="break-all font-medium text-neutral-900"${_scopeId}>${ssrInterpolate(berkas.nama_asli)}</p><p class="mt-1 text-sm text-neutral-500"${_scopeId}>${ssrInterpolate(((_a2 = berkas.persyaratan) == null ? void 0 : _a2.name) || berkas.mime_type)}</p></div><a${ssrRenderAttr("href", _ctx.route("pengajuan.berkas", [pengajuan.value.id, berkas.id]))} class="shrink-0 rounded-lg px-2 py-2 text-sm font-semibold text-primary-700 hover:bg-primary-50"${_scopeId}> Unduh berkas </a></li>`);
                });
                _push2(`<!--]--></ul>`);
              } else {
                _push2(`<p class="mt-3 text-sm text-neutral-500"${_scopeId}>Belum ada berkas yang diunggah.</p>`);
              }
              _push2(`</section>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div role="tabpanel" aria-labelledby="history-tab" class="mt-6" style="${ssrRenderStyle(activeTab.value === "history" ? null : { display: "none" })}"${_scopeId}><section class="rounded-xl border border-neutral-200 bg-white"${_scopeId}><div class="border-b border-neutral-200 px-5 py-4"${_scopeId}><h2 class="text-xl font-semibold text-neutral-950"${_scopeId}>Riwayat Perubahan</h2><p class="mt-1 text-sm text-neutral-600"${_scopeId}>Catatan aktivitas pada pengajuan ini, termasuk pembuatan, pengiriman, perubahan data, unggah berkas, dan keputusan admin.</p></div>`);
            if ((_g = pengajuan.value.logs) == null ? void 0 : _g.length) {
              _push2(`<div class="divide-y divide-neutral-200 p-5"${_scopeId}><!--[-->`);
              ssrRenderList(pengajuan.value.logs, (log) => {
                _push2(`<div class="py-4 first:pt-0 last:pb-0"${_scopeId}><div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"${_scopeId}><div class="flex items-center gap-3"${_scopeId}><span class="${ssrRenderClass([unref(logActionColors)[log.action] || "bg-neutral-100 text-neutral-700 border-neutral-200", "shrink-0 rounded-full px-3 py-1 text-xs font-semibold border"])}"${_scopeId}>${ssrInterpolate(unref(logActionLabels)[log.action] || log.action)}</span><time class="text-sm text-neutral-500 whitespace-nowrap"${_scopeId}>${ssrInterpolate(unref(formatSubmissionDate)(log.created_at, true))}</time></div>`);
                if (log.user) {
                  _push2(`<div class="flex items-center gap-2 text-sm text-neutral-500"${_scopeId}><span class="font-medium text-neutral-700"${_scopeId}>${ssrInterpolate(log.user.name)}</span></div>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div>`);
                if (log.old_data || log.new_data) {
                  _push2(`<div class="mt-3 text-sm"${_scopeId}>`);
                  if (log.old_data) {
                    _push2(`<div class="mb-2"${_scopeId}><p class="font-medium text-neutral-700"${_scopeId}>Sebelumnya:</p><pre class="mt-1 whitespace-pre-wrap text-neutral-600 bg-neutral-50 rounded-lg p-3 font-mono text-xs overflow-x-auto"${_scopeId}>${ssrInterpolate(unref(formatLogData)(log.old_data))}</pre></div>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  if (log.new_data) {
                    _push2(`<div${_scopeId}><p class="font-medium text-neutral-700"${_scopeId}>Menjadi:</p><pre class="mt-1 whitespace-pre-wrap text-neutral-600 bg-neutral-50 rounded-lg p-3 font-mono text-xs overflow-x-auto"${_scopeId}>${ssrInterpolate(unref(formatLogData)(log.new_data))}</pre></div>`);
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
                createVNode(unref(Link), {
                  href: _ctx.route("pengajuan.riwayat"),
                  class: "mb-5 inline-flex rounded-lg text-sm font-semibold text-neutral-600 hover:text-primary-700"
                }, {
                  default: withCtx(() => [
                    createTextVNode("← Riwayat surat")
                  ]),
                  _: 1
                }, 8, ["href"]),
                createVNode("div", { class: "flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between" }, [
                  createVNode("div", { class: "min-w-0" }, [
                    createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-600" }, "Detail Pengajuan"),
                    createVNode("h1", { class: "mt-2 break-words text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl" }, toDisplayString(((_h = pengajuan.value.jenis_surat) == null ? void 0 : _h.name) || "Pengajuan surat"), 1)
                  ]),
                  createVNode("span", {
                    class: ["shrink-0 rounded-full px-4 py-2 text-sm font-semibold", ((_i = unref(statusPresentation)[pengajuan.value.status]) == null ? void 0 : _i.classes) || "bg-neutral-100 text-neutral-700"]
                  }, toDisplayString(((_j = unref(statusPresentation)[pengajuan.value.status]) == null ? void 0 : _j.label) || "Status belum tersedia"), 3)
                ]),
                createVNode("div", { class: "mt-6 border-b border-neutral-200" }, [
                  createVNode("nav", {
                    class: "flex gap-1",
                    "aria-label": "Tab navigasi detail pengajuan"
                  }, [
                    createVNode("button", {
                      type: "button",
                      class: [
                        "px-4 py-3 text-sm font-semibold rounded-t-lg border-b-2 transition-colors",
                        activeTab.value === "detail" ? "border-primary-600 text-primary-600" : "border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300"
                      ],
                      onClick: ($event) => activeTab.value = "detail",
                      "aria-selected": activeTab.value === "detail",
                      role: "tab"
                    }, " Detail ", 10, ["onClick", "aria-selected"]),
                    createVNode("button", {
                      type: "button",
                      class: [
                        "px-4 py-3 text-sm font-semibold rounded-t-lg border-b-2 transition-colors",
                        activeTab.value === "history" ? "border-primary-600 text-primary-600" : "border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300"
                      ],
                      onClick: ($event) => activeTab.value = "history",
                      "aria-selected": activeTab.value === "history",
                      role: "tab"
                    }, [
                      createTextVNode(" Riwayat Perubahan "),
                      ((_k = pengajuan.value.logs) == null ? void 0 : _k.length) ? (openBlock(), createBlock("span", {
                        key: 0,
                        class: "ml-2 px-2 py-0.5 text-xs font-medium bg-neutral-100 text-neutral-600 rounded-full"
                      }, toDisplayString(pengajuan.value.logs.length), 1)) : createCommentVNode("", true)
                    ], 10, ["onClick", "aria-selected"])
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
                withDirectives(createVNode("div", {
                  role: "tabpanel",
                  "aria-labelledby": "detail-tab"
                }, [
                  createVNode("dl", { class: "mt-6 grid gap-4 rounded-xl border border-neutral-200 bg-white p-5 sm:grid-cols-2 sm:p-6" }, [
                    createVNode("div", null, [
                      createVNode("dt", { class: "text-xs font-semibold text-neutral-500" }, "Tanggal dibuat"),
                      createVNode("dd", { class: "mt-2 text-sm font-medium text-neutral-900" }, toDisplayString(unref(formatSubmissionDate)(pengajuan.value.created_at, true)), 1)
                    ]),
                    createVNode("div", null, [
                      createVNode("dt", { class: "text-xs font-semibold text-neutral-500" }, "Tanggal dikirim"),
                      createVNode("dd", { class: "mt-2 text-sm font-medium text-neutral-900" }, toDisplayString(pengajuan.value.submitted_at ? unref(formatSubmissionDate)(pengajuan.value.submitted_at, true) : "Belum dikirim"), 1)
                    ]),
                    pengajuan.value.nomor_surat ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "sm:col-span-2"
                    }, [
                      createVNode("dt", { class: "text-xs font-semibold text-neutral-500" }, "Nomor Surat"),
                      createVNode("dd", { class: "mt-2 text-sm font-medium text-neutral-900 font-mono" }, toDisplayString(pengajuan.value.nomor_surat), 1)
                    ])) : createCommentVNode("", true)
                  ]),
                  pengajuan.value.catatan_admin ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4"
                  }, [
                    createVNode("p", { class: "text-sm font-semibold text-amber-900" }, "Catatan admin"),
                    createVNode("p", { class: "mt-1 whitespace-pre-wrap text-sm text-amber-800" }, toDisplayString(pengajuan.value.catatan_admin), 1)
                  ])) : createCommentVNode("", true),
                  canEditRequestData.value || canSubmit.value ? (openBlock(), createBlock("section", {
                    key: 1,
                    class: "mt-6 rounded-xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-8"
                  }, [
                    createVNode("h2", { class: "text-xl font-semibold text-neutral-950" }, toDisplayString(canEditRequestData.value ? "Periksa biodata pemohon" : "Lengkapi draf pengajuan"), 1),
                    createVNode("p", { class: "mt-2 text-sm leading-6 text-neutral-600" }, toDisplayString(canEditRequestData.value ? "Koreksi data yang akan digunakan untuk membuat surat." : "Simpan perubahan biodata dan berkas sebelum mengirim pengajuan ke admin."), 1),
                    createVNode("form", {
                      novalidate: "",
                      "aria-busy": unref(form).processing,
                      class: "mt-6",
                      onSubmit: withModifiers(saveDraft, ["prevent"])
                    }, [
                      createVNode(_sfc_main$2, {
                        "model-value": unref(form).data_pemohon,
                        errors: unref(form).errors,
                        disabled: unref(form).processing,
                        onUpdateField: (key, value) => unref(form).data_pemohon[key] = value
                      }, null, 8, ["model-value", "errors", "disabled", "onUpdateField"]),
                      canSubmit.value ? (openBlock(), createBlock("section", {
                        key: 0,
                        class: "mt-4 border-t border-neutral-200 pt-6"
                      }, [
                        createVNode("h3", { class: "text-base font-semibold text-neutral-900" }, "Berkas persyaratan"),
                        createVNode(_sfc_main$3, {
                          "model-value": unref(form).berkas,
                          requirements: ((_l = pengajuan.value.jenis_surat) == null ? void 0 : _l.persyaratans) || [],
                          uploaded: pengajuan.value.berkas || [],
                          "pengajuan-id": pengajuan.value.id,
                          errors: unref(form).errors,
                          disabled: unref(form).processing,
                          class: "mt-4",
                          onSelectFile: (id, file) => unref(form).berkas[id] = file,
                          onRemoveFile: (id) => delete unref(form).berkas[id]
                        }, null, 8, ["model-value", "requirements", "uploaded", "pengajuan-id", "errors", "disabled", "onSelectFile", "onRemoveFile"])
                      ])) : createCommentVNode("", true),
                      unref(form).progress ? (openBlock(), createBlock(_sfc_main$4, {
                        key: 1,
                        progress: unref(form).progress.percentage,
                        class: "mt-5"
                      }, null, 8, ["progress"])) : createCommentVNode("", true),
                      createVNode("div", { class: "mt-6 flex flex-col gap-3 border-t border-neutral-200 pt-6 sm:flex-row sm:items-center sm:justify-between" }, [
                        createVNode(_sfc_main$5, {
                          type: "submit",
                          variant: "secondary",
                          class: "w-full sm:w-auto",
                          disabled: unref(form).processing,
                          "is-loading": unref(form).processing && operation.value === "save"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(unref(form).processing && operation.value === "save" ? "Menyimpan perubahan..." : canEditRequestData.value ? "Simpan koreksi" : "Simpan perubahan"), 1)
                          ]),
                          _: 1
                        }, 8, ["disabled", "is-loading"]),
                        unref(form).recentlySuccessful ? (openBlock(), createBlock("p", {
                          key: 0,
                          role: "status",
                          class: "text-sm text-emerald-800"
                        }, "Perubahan tersimpan.")) : createCommentVNode("", true),
                        canSubmit.value ? (openBlock(), createBlock(_sfc_main$5, {
                          key: 1,
                          type: "button",
                          class: "w-full sm:w-auto",
                          disabled: unref(form).processing || Boolean(Object.keys(unref(form).berkas).length),
                          "is-loading": unref(form).processing && operation.value === "submit",
                          onClick: submitToAdmin
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(unref(form).processing && operation.value === "submit" ? "Mengirim pengajuan..." : "Kirim ke admin"), 1)
                          ]),
                          _: 1
                        }, 8, ["disabled", "is-loading"])) : createCommentVNode("", true)
                      ]),
                      canSubmit.value && Object.keys(unref(form).berkas).length ? (openBlock(), createBlock("p", {
                        key: 2,
                        class: "mt-3 text-sm leading-6 text-amber-800"
                      }, "Simpan berkas yang baru dipilih sebelum mengirim pengajuan.")) : createCommentVNode("", true)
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
                          createVNode("dd", { class: "mt-2 whitespace-pre-wrap break-words text-sm text-neutral-900" }, toDisplayString(unref(applicantValue)(pengajuan.value.data_pemohon, field.key)), 1)
                        ], 2);
                      }), 128))
                    ])
                  ])),
                  !canSubmit.value ? (openBlock(), createBlock("section", {
                    key: 3,
                    class: "mt-6 rounded-xl border border-neutral-200 bg-white p-5 sm:p-8"
                  }, [
                    createVNode("h2", { class: "text-xl font-semibold text-neutral-950" }, "Berkas persyaratan"),
                    ((_m = pengajuan.value.berkas) == null ? void 0 : _m.length) ? (openBlock(), createBlock("ul", {
                      key: 0,
                      class: "mt-4 divide-y divide-neutral-200 rounded-lg border border-neutral-200"
                    }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(pengajuan.value.berkas, (berkas) => {
                        var _a2;
                        return openBlock(), createBlock("li", {
                          key: berkas.id,
                          class: "flex min-w-0 flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
                        }, [
                          createVNode("div", { class: "min-w-0" }, [
                            createVNode("p", { class: "break-all font-medium text-neutral-900" }, toDisplayString(berkas.nama_asli), 1),
                            createVNode("p", { class: "mt-1 text-sm text-neutral-500" }, toDisplayString(((_a2 = berkas.persyaratan) == null ? void 0 : _a2.name) || berkas.mime_type), 1)
                          ]),
                          createVNode("a", {
                            href: _ctx.route("pengajuan.berkas", [pengajuan.value.id, berkas.id]),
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
                      createVNode("p", { class: "mt-1 text-sm text-neutral-600" }, "Catatan aktivitas pada pengajuan ini, termasuk pembuatan, pengiriman, perubahan data, unggah berkas, dan keputusan admin.")
                    ]),
                    ((_n = pengajuan.value.logs) == null ? void 0 : _n.length) ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "divide-y divide-neutral-200 p-5"
                    }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(pengajuan.value.logs, (log) => {
                        return openBlock(), createBlock("div", {
                          key: log.id,
                          class: "py-4 first:pt-0 last:pb-0"
                        }, [
                          createVNode("div", { class: "flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between" }, [
                            createVNode("div", { class: "flex items-center gap-3" }, [
                              createVNode("span", {
                                class: ["shrink-0 rounded-full px-3 py-1 text-xs font-semibold border", unref(logActionColors)[log.action] || "bg-neutral-100 text-neutral-700 border-neutral-200"]
                              }, toDisplayString(unref(logActionLabels)[log.action] || log.action), 3),
                              createVNode("time", { class: "text-sm text-neutral-500 whitespace-nowrap" }, toDisplayString(unref(formatSubmissionDate)(log.created_at, true)), 1)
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
                              createVNode("pre", { class: "mt-1 whitespace-pre-wrap text-neutral-600 bg-neutral-50 rounded-lg p-3 font-mono text-xs overflow-x-auto" }, toDisplayString(unref(formatLogData)(log.old_data)), 1)
                            ])) : createCommentVNode("", true),
                            log.new_data ? (openBlock(), createBlock("div", { key: 1 }, [
                              createVNode("p", { class: "font-medium text-neutral-700" }, "Menjadi:"),
                              createVNode("pre", { class: "mt-1 whitespace-pre-wrap text-neutral-600 bg-neutral-50 rounded-lg p-3 font-mono text-xs overflow-x-auto" }, toDisplayString(unref(formatLogData)(log.new_data)), 1)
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
      _push(`<!--]-->`);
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
