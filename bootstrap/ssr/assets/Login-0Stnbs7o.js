import { defineComponent, computed, ref, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, createCommentVNode, withModifiers, withDirectives, vModelCheckbox, nextTick, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrRenderDynamicModel } from "vue/server-renderer";
import { _ as _sfc_main$3 } from "./BaseButton-Be2AQ8dW.js";
import { _ as _sfc_main$2 } from "./BaseInput-ylKUwkyE.js";
import { _ as _sfc_main$1 } from "./GuestLayout-Clg_yyHA.js";
import { usePage, useForm, Head, Link } from "@inertiajs/vue3";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Login",
  __ssrInlineRender: true,
  props: {
    canResetPassword: { type: Boolean },
    status: {}
  },
  setup(__props) {
    const page = usePage();
    const kelurahan = computed(() => {
      return page.props.kelurahan ?? {};
    });
    const hasKelurahanContact = computed(() => {
      var _a, _b, _c, _d;
      return Boolean(
        ((_a = kelurahan.value.address) == null ? void 0 : _a.trim()) || ((_b = kelurahan.value.hours) == null ? void 0 : _b.trim()) || ((_c = kelurahan.value.phone) == null ? void 0 : _c.trim()) || ((_d = kelurahan.value.email) == null ? void 0 : _d.trim())
      );
    });
    const identifierInputRef = ref(null);
    const form = useForm({
      identifier: "",
      password: "",
      remember: false
    });
    const formErrors = computed(() => form.errors);
    const identifierError = computed(() => formErrors.value.identifier || formErrors.value.nik || formErrors.value.email);
    const detectedMode = computed(() => {
      const trimmedIdentifier = form.identifier.trim();
      if (!trimmedIdentifier) return null;
      if (/^\d{16}$/.test(trimmedIdentifier)) return "nik";
      if (trimmedIdentifier.includes("@")) return "email";
      return null;
    });
    const detectedModeLabel = computed(() => {
      if (detectedMode.value === "nik") return "Portal Warga";
      if (detectedMode.value === "email") return "Portal Admin";
      return "SIPEKANTOBEKGODANG";
    });
    const submit = () => {
      if (form.processing) return;
      form.transform((data) => ({
        identifier: data.identifier.trim(),
        password: data.password,
        remember: data.remember
      })).post(route("login"), {
        onError: () => nextTick(() => {
          var _a, _b;
          if (identifierError.value) {
            (_a = identifierInputRef.value) == null ? void 0 : _a.focus();
          } else if (formErrors.value.password) {
            (_b = document.getElementById("password")) == null ? void 0 : _b.focus();
          }
        }),
        onFinish: () => form.reset("password")
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Masuk" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b, _c, _d, _e, _f, _g, _h;
          if (_push2) {
            _push2(`<div${_scopeId}>`);
            if (__props.status) {
              _push2(`<div role="status" class="mb-4 flex items-center gap-2 rounded-lg border border-accent-200 bg-accent-50 p-3 text-sm font-medium text-accent-700"${_scopeId}><svg class="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"${_scopeId}></path></svg> ${ssrInterpolate(__props.status)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="mb-6"${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600"${_scopeId}>${ssrInterpolate(detectedModeLabel.value)}</p><h1 class="mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"${_scopeId}>Masuk ke akun</h1><p class="mt-2 text-sm leading-6 text-neutral-600"${_scopeId}> Masukkan NIK 16 digit untuk warga atau alamat email untuk admin. Sistem akan mendeteksi otomatis. </p></div><form${ssrRenderAttr("aria-busy", unref(form).processing)} class="space-y-4"${_scopeId}><div class="space-y-1"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              ref_key: "identifierInputRef",
              ref: identifierInputRef,
              modelValue: unref(form).identifier,
              "onUpdate:modelValue": ($event) => unref(form).identifier = $event,
              id: "identifier",
              name: "identifier",
              type: "text",
              label: "NIK atau Email",
              placeholder: "16 digit NIK (warga) atau email admin",
              "has-error": Boolean(identifierError.value),
              "error-message": identifierError.value,
              required: "",
              autocomplete: "username",
              autofocus: ""
            }, null, _parent2, _scopeId));
            if (detectedMode.value) {
              _push2(`<p role="status" aria-live="polite" class="flex items-center gap-1.5 text-xs font-medium text-primary-700"${_scopeId}><span class="inline-block h-1.5 w-1.5 rounded-full bg-primary-600" aria-hidden="true"${_scopeId}></span> ${ssrInterpolate(detectedMode.value === "nik" ? "Terdeteksi sebagai NIK — masuk sebagai Warga" : "Terdeteksi sebagai email — masuk sebagai Admin")}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(ssrRenderComponent(_sfc_main$2, {
              modelValue: unref(form).password,
              "onUpdate:modelValue": ($event) => unref(form).password = $event,
              id: "password",
              name: "password",
              type: "password",
              label: "Kata Sandi",
              placeholder: "Masukkan kata sandi",
              "has-error": Boolean(formErrors.value.password),
              "error-message": formErrors.value.password,
              required: "",
              autocomplete: "current-password"
            }, null, _parent2, _scopeId));
            _push2(`</div><div class="space-y-2"${_scopeId}><div class="flex flex-wrap items-center justify-between gap-3"${_scopeId}><div class="flex items-center gap-2"${_scopeId}><input id="remember" name="remember" type="checkbox" class="rounded border-neutral-300 text-primary-600 focus:ring-primary-500"${ssrRenderDynamicModel("checkbox", unref(form).remember, void 0)}${_scopeId}><label for="remember" class="text-sm text-neutral-600"${_scopeId}>Ingat saya</label></div>`);
            if (__props.canResetPassword) {
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("password.request"),
                class: "text-sm font-medium text-primary-600 transition-colors hover:text-primary-700"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` Lupa kata sandi? `);
                  } else {
                    return [
                      createTextVNode(" Lupa kata sandi? ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><p class="text-xs leading-5 text-neutral-500"${_scopeId}> Warga tanpa email dapat menghubungi admin kelurahan untuk mengatur ulang kata sandi. </p>`);
            if (hasKelurahanContact.value) {
              _push2(`<div class="rounded-lg border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-xs leading-5 text-neutral-600"${_scopeId}><p class="font-semibold text-neutral-800"${_scopeId}>Bantuan &amp; Layanan Kelurahan</p>`);
              if ((_a = kelurahan.value.address) == null ? void 0 : _a.trim()) {
                _push2(`<p${_scopeId}>${ssrInterpolate(kelurahan.value.address)}</p>`);
              } else {
                _push2(`<!---->`);
              }
              if ((_b = kelurahan.value.hours) == null ? void 0 : _b.trim()) {
                _push2(`<p${_scopeId}>Jam layanan: ${ssrInterpolate(kelurahan.value.hours)}</p>`);
              } else {
                _push2(`<!---->`);
              }
              if ((_c = kelurahan.value.phone) == null ? void 0 : _c.trim()) {
                _push2(`<p${_scopeId}>Telp: ${ssrInterpolate(kelurahan.value.phone)}</p>`);
              } else {
                _push2(`<!---->`);
              }
              if ((_d = kelurahan.value.email) == null ? void 0 : _d.trim()) {
                _push2(`<p class="break-all"${_scopeId}>Email: ${ssrInterpolate(kelurahan.value.email)}</p>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
            _push2(ssrRenderComponent(_sfc_main$3, {
              type: "submit",
              variant: "primary",
              size: "lg",
              "is-loading": unref(form).processing,
              disabled: unref(form).processing,
              class: "mt-2 w-full"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(form).processing ? "Sedang masuk..." : "Masuk")}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(form).processing ? "Sedang masuk..." : "Masuk"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div class="mt-6 border-t border-neutral-100 pt-6"${_scopeId}><p class="text-center text-sm leading-6 text-neutral-600"${_scopeId}> Belum punya akun? `);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("register"),
              class: "font-medium text-primary-600 transition-colors hover:text-primary-700"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Buat akun baru `);
                } else {
                  return [
                    createTextVNode(" Buat akun baru ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</p></div></form></div>`);
          } else {
            return [
              createVNode("div", null, [
                __props.status ? (openBlock(), createBlock("div", {
                  key: 0,
                  role: "status",
                  class: "mb-4 flex items-center gap-2 rounded-lg border border-accent-200 bg-accent-50 p-3 text-sm font-medium text-accent-700"
                }, [
                  (openBlock(), createBlock("svg", {
                    class: "h-4 w-4 shrink-0",
                    fill: "none",
                    stroke: "currentColor",
                    viewBox: "0 0 24 24",
                    "aria-hidden": "true"
                  }, [
                    createVNode("path", {
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round",
                      "stroke-width": "2",
                      d: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    })
                  ])),
                  createTextVNode(" " + toDisplayString(__props.status), 1)
                ])) : createCommentVNode("", true),
                createVNode("div", { class: "mb-6" }, [
                  createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-600" }, toDisplayString(detectedModeLabel.value), 1),
                  createVNode("h1", { class: "mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl" }, "Masuk ke akun"),
                  createVNode("p", { class: "mt-2 text-sm leading-6 text-neutral-600" }, " Masukkan NIK 16 digit untuk warga atau alamat email untuk admin. Sistem akan mendeteksi otomatis. ")
                ]),
                createVNode("form", {
                  onSubmit: withModifiers(submit, ["prevent"]),
                  "aria-busy": unref(form).processing,
                  class: "space-y-4"
                }, [
                  createVNode("div", { class: "space-y-1" }, [
                    createVNode(_sfc_main$2, {
                      ref_key: "identifierInputRef",
                      ref: identifierInputRef,
                      modelValue: unref(form).identifier,
                      "onUpdate:modelValue": ($event) => unref(form).identifier = $event,
                      id: "identifier",
                      name: "identifier",
                      type: "text",
                      label: "NIK atau Email",
                      placeholder: "16 digit NIK (warga) atau email admin",
                      "has-error": Boolean(identifierError.value),
                      "error-message": identifierError.value,
                      required: "",
                      autocomplete: "username",
                      autofocus: ""
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "has-error", "error-message"]),
                    detectedMode.value ? (openBlock(), createBlock("p", {
                      key: 0,
                      role: "status",
                      "aria-live": "polite",
                      class: "flex items-center gap-1.5 text-xs font-medium text-primary-700"
                    }, [
                      createVNode("span", {
                        class: "inline-block h-1.5 w-1.5 rounded-full bg-primary-600",
                        "aria-hidden": "true"
                      }),
                      createTextVNode(" " + toDisplayString(detectedMode.value === "nik" ? "Terdeteksi sebagai NIK — masuk sebagai Warga" : "Terdeteksi sebagai email — masuk sebagai Admin"), 1)
                    ])) : createCommentVNode("", true),
                    createVNode(_sfc_main$2, {
                      modelValue: unref(form).password,
                      "onUpdate:modelValue": ($event) => unref(form).password = $event,
                      id: "password",
                      name: "password",
                      type: "password",
                      label: "Kata Sandi",
                      placeholder: "Masukkan kata sandi",
                      "has-error": Boolean(formErrors.value.password),
                      "error-message": formErrors.value.password,
                      required: "",
                      autocomplete: "current-password"
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "has-error", "error-message"])
                  ]),
                  createVNode("div", { class: "space-y-2" }, [
                    createVNode("div", { class: "flex flex-wrap items-center justify-between gap-3" }, [
                      createVNode("div", { class: "flex items-center gap-2" }, [
                        withDirectives(createVNode("input", {
                          id: "remember",
                          name: "remember",
                          type: "checkbox",
                          class: "rounded border-neutral-300 text-primary-600 focus:ring-primary-500",
                          "onUpdate:modelValue": ($event) => unref(form).remember = $event
                        }, null, 8, ["onUpdate:modelValue"]), [
                          [vModelCheckbox, unref(form).remember]
                        ]),
                        createVNode("label", {
                          for: "remember",
                          class: "text-sm text-neutral-600"
                        }, "Ingat saya")
                      ]),
                      __props.canResetPassword ? (openBlock(), createBlock(unref(Link), {
                        key: 0,
                        href: _ctx.route("password.request"),
                        class: "text-sm font-medium text-primary-600 transition-colors hover:text-primary-700"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(" Lupa kata sandi? ")
                        ]),
                        _: 1
                      }, 8, ["href"])) : createCommentVNode("", true)
                    ]),
                    createVNode("p", { class: "text-xs leading-5 text-neutral-500" }, " Warga tanpa email dapat menghubungi admin kelurahan untuk mengatur ulang kata sandi. "),
                    hasKelurahanContact.value ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "rounded-lg border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-xs leading-5 text-neutral-600"
                    }, [
                      createVNode("p", { class: "font-semibold text-neutral-800" }, "Bantuan & Layanan Kelurahan"),
                      ((_e = kelurahan.value.address) == null ? void 0 : _e.trim()) ? (openBlock(), createBlock("p", { key: 0 }, toDisplayString(kelurahan.value.address), 1)) : createCommentVNode("", true),
                      ((_f = kelurahan.value.hours) == null ? void 0 : _f.trim()) ? (openBlock(), createBlock("p", { key: 1 }, "Jam layanan: " + toDisplayString(kelurahan.value.hours), 1)) : createCommentVNode("", true),
                      ((_g = kelurahan.value.phone) == null ? void 0 : _g.trim()) ? (openBlock(), createBlock("p", { key: 2 }, "Telp: " + toDisplayString(kelurahan.value.phone), 1)) : createCommentVNode("", true),
                      ((_h = kelurahan.value.email) == null ? void 0 : _h.trim()) ? (openBlock(), createBlock("p", {
                        key: 3,
                        class: "break-all"
                      }, "Email: " + toDisplayString(kelurahan.value.email), 1)) : createCommentVNode("", true)
                    ])) : createCommentVNode("", true)
                  ]),
                  createVNode(_sfc_main$3, {
                    type: "submit",
                    variant: "primary",
                    size: "lg",
                    "is-loading": unref(form).processing,
                    disabled: unref(form).processing,
                    class: "mt-2 w-full"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(form).processing ? "Sedang masuk..." : "Masuk"), 1)
                    ]),
                    _: 1
                  }, 8, ["is-loading", "disabled"]),
                  createVNode("div", { class: "mt-6 border-t border-neutral-100 pt-6" }, [
                    createVNode("p", { class: "text-center text-sm leading-6 text-neutral-600" }, [
                      createTextVNode(" Belum punya akun? "),
                      createVNode(unref(Link), {
                        href: _ctx.route("register"),
                        class: "font-medium text-primary-600 transition-colors hover:text-primary-700"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(" Buat akun baru ")
                        ]),
                        _: 1
                      }, 8, ["href"])
                    ])
                  ])
                ], 40, ["aria-busy"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Auth/Login.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
