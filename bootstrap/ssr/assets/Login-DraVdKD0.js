import { defineComponent, computed, ref, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, createCommentVNode, withKeys, withModifiers, withDirectives, vModelCheckbox, nextTick, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrRenderClass, ssrRenderDynamicModel } from "vue/server-renderer";
import { _ as _sfc_main$3 } from "./BaseButton-Be2AQ8dW.js";
import { _ as _sfc_main$2 } from "./BaseInput-ylKUwkyE.js";
import { _ as _sfc_main$1 } from "./GuestLayout-BpiCieHO.js";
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
    const activeTab = ref("nik");
    const nikTabRef = ref(null);
    const emailTabRef = ref(null);
    const nikInputRef = ref(null);
    const emailInputRef = ref(null);
    const form = useForm({
      login_type: "nik",
      nik: "",
      email: "",
      password: "",
      remember: false
    });
    const formErrors = computed(() => form.errors);
    const switchTab = (mode, focusTarget = "input") => {
      if (activeTab.value === mode) return;
      activeTab.value = mode;
      form.login_type = mode;
      form.clearErrors();
      nextTick(() => {
        var _a, _b, _c, _d;
        if (focusTarget === "tab") {
          if (mode === "nik") {
            (_a = nikTabRef.value) == null ? void 0 : _a.focus();
          } else {
            (_b = emailTabRef.value) == null ? void 0 : _b.focus();
          }
          return;
        }
        if (mode === "nik") {
          (_c = nikInputRef.value) == null ? void 0 : _c.focus();
          return;
        }
        (_d = emailInputRef.value) == null ? void 0 : _d.focus();
      });
    };
    const submit = () => {
      if (form.processing) return;
      form.transform((data) => {
        if (activeTab.value === "nik") {
          return {
            login_type: "nik",
            nik: data.nik.trim(),
            password: data.password,
            remember: data.remember
          };
        }
        return {
          login_type: "email",
          email: data.email.trim(),
          password: data.password,
          remember: data.remember
        };
      }).post(route("login"), {
        onError: () => nextTick(() => {
          var _a, _b, _c;
          const errors = formErrors.value;
          if (activeTab.value === "nik" && (errors.nik || errors.identifier)) {
            (_a = nikInputRef.value) == null ? void 0 : _a.focus();
          } else if (activeTab.value === "email" && (errors.email || errors.identifier)) {
            (_b = emailInputRef.value) == null ? void 0 : _b.focus();
          } else if (errors.password) {
            (_c = document.getElementById("password")) == null ? void 0 : _c.focus();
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
            _push2(`<div class="mb-6"${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600"${_scopeId}>${ssrInterpolate(activeTab.value === "nik" ? "Portal Warga" : "Portal Admin")}</p><h1 class="mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"${_scopeId}>Masuk ke akun</h1><p class="mt-2 text-sm leading-6 text-neutral-600"${_scopeId}>${ssrInterpolate(activeTab.value === "nik" ? "Masuk menggunakan NIK 16 digit untuk mengajukan dan memantau layanan surat." : "Masuk menggunakan email admin untuk mengelola layanan surat kelurahan.")}</p></div><div role="tablist" aria-label="Metode masuk" class="mb-6 grid grid-cols-2 gap-1 rounded-xl border border-neutral-200 bg-neutral-100 p-1"${_scopeId}><button id="tab-nik" type="button" role="tab"${ssrRenderAttr("tabindex", activeTab.value === "nik" ? 0 : -1)}${ssrRenderAttr("aria-selected", activeTab.value === "nik")} aria-controls="login-panel" class="${ssrRenderClass([
              activeTab.value === "nik" ? "bg-white text-primary-700 shadow-sm" : "text-neutral-600 hover:text-neutral-900",
              "rounded-lg px-3 py-2 text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-primary-500"
            ])}"${_scopeId}> Warga (NIK) </button><button id="tab-email" type="button" role="tab"${ssrRenderAttr("tabindex", activeTab.value === "email" ? 0 : -1)}${ssrRenderAttr("aria-selected", activeTab.value === "email")} aria-controls="login-panel" class="${ssrRenderClass([
              activeTab.value === "email" ? "bg-white text-primary-700 shadow-sm" : "text-neutral-600 hover:text-neutral-900",
              "rounded-lg px-3 py-2 text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-primary-500"
            ])}"${_scopeId}> Admin (Email) </button></div><div id="login-panel" role="tabpanel"${ssrRenderAttr("aria-labelledby", activeTab.value === "nik" ? "tab-nik" : "tab-email")}${_scopeId}><form${ssrRenderAttr("aria-busy", unref(form).processing)} class="space-y-4"${_scopeId}>`);
            if (formErrors.value.identifier) {
              _push2(`<div role="alert" class="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"${_scopeId}>${ssrInterpolate(formErrors.value.identifier)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="space-y-1"${_scopeId}>`);
            if (activeTab.value === "nik") {
              _push2(ssrRenderComponent(_sfc_main$2, {
                ref_key: "nikInputRef",
                ref: nikInputRef,
                modelValue: unref(form).nik,
                "onUpdate:modelValue": ($event) => unref(form).nik = $event,
                id: "nik",
                name: "nik",
                type: "text",
                inputmode: "numeric",
                maxlength: "16",
                pattern: "[0-9]{16}",
                label: "NIK (16 Digit)",
                placeholder: "Masukkan 16 digit NIK",
                "has-error": Boolean(formErrors.value.nik || formErrors.value.identifier),
                "error-message": formErrors.value.nik,
                required: "",
                autocomplete: "username",
                autofocus: ""
              }, null, _parent2, _scopeId));
            } else {
              _push2(ssrRenderComponent(_sfc_main$2, {
                ref_key: "emailInputRef",
                ref: emailInputRef,
                modelValue: unref(form).email,
                "onUpdate:modelValue": ($event) => unref(form).email = $event,
                id: "email",
                name: "email",
                type: "email",
                label: "Alamat Email",
                placeholder: "admin@kelurahan.go.id",
                "has-error": Boolean(formErrors.value.email || formErrors.value.identifier),
                "error-message": formErrors.value.email,
                required: "",
                autocomplete: "username"
              }, null, _parent2, _scopeId));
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
            if (activeTab.value === "email" && __props.canResetPassword) {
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
            _push2(`</div>`);
            if (activeTab.value === "nik") {
              _push2(`<div class="space-y-1.5 text-xs leading-5 text-neutral-500"${_scopeId}><p${_scopeId}>`);
              if (__props.canResetPassword) {
                _push2(ssrRenderComponent(unref(Link), {
                  href: _ctx.route("password.request"),
                  class: "font-medium text-primary-600 transition-colors hover:text-primary-700"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(` Lupa kata sandi (untuk akun ber-email)? `);
                    } else {
                      return [
                        createTextVNode(" Lupa kata sandi (untuk akun ber-email)? ")
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              _push2(`</p><p${_scopeId}>Akun tanpa email dapat menghubungi admin kelurahan untuk mengatur ulang kata sandi.</p></div>`);
            } else {
              _push2(`<!---->`);
            }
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
            _push2(`</p></div></form></div></div>`);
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
                  createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-600" }, toDisplayString(activeTab.value === "nik" ? "Portal Warga" : "Portal Admin"), 1),
                  createVNode("h1", { class: "mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl" }, "Masuk ke akun"),
                  createVNode("p", { class: "mt-2 text-sm leading-6 text-neutral-600" }, toDisplayString(activeTab.value === "nik" ? "Masuk menggunakan NIK 16 digit untuk mengajukan dan memantau layanan surat." : "Masuk menggunakan email admin untuk mengelola layanan surat kelurahan."), 1)
                ]),
                createVNode("div", {
                  role: "tablist",
                  "aria-label": "Metode masuk",
                  class: "mb-6 grid grid-cols-2 gap-1 rounded-xl border border-neutral-200 bg-neutral-100 p-1",
                  onKeydown: [
                    withKeys(withModifiers(($event) => switchTab(activeTab.value === "nik" ? "email" : "nik", "tab"), ["prevent"]), ["left"]),
                    withKeys(withModifiers(($event) => switchTab(activeTab.value === "nik" ? "email" : "nik", "tab"), ["prevent"]), ["right"])
                  ]
                }, [
                  createVNode("button", {
                    id: "tab-nik",
                    ref_key: "nikTabRef",
                    ref: nikTabRef,
                    type: "button",
                    role: "tab",
                    tabindex: activeTab.value === "nik" ? 0 : -1,
                    "aria-selected": activeTab.value === "nik",
                    "aria-controls": "login-panel",
                    class: [
                      "rounded-lg px-3 py-2 text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-primary-500",
                      activeTab.value === "nik" ? "bg-white text-primary-700 shadow-sm" : "text-neutral-600 hover:text-neutral-900"
                    ],
                    onClick: ($event) => switchTab("nik", "input")
                  }, " Warga (NIK) ", 10, ["tabindex", "aria-selected", "onClick"]),
                  createVNode("button", {
                    id: "tab-email",
                    ref_key: "emailTabRef",
                    ref: emailTabRef,
                    type: "button",
                    role: "tab",
                    tabindex: activeTab.value === "email" ? 0 : -1,
                    "aria-selected": activeTab.value === "email",
                    "aria-controls": "login-panel",
                    class: [
                      "rounded-lg px-3 py-2 text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-primary-500",
                      activeTab.value === "email" ? "bg-white text-primary-700 shadow-sm" : "text-neutral-600 hover:text-neutral-900"
                    ],
                    onClick: ($event) => switchTab("email", "input")
                  }, " Admin (Email) ", 10, ["tabindex", "aria-selected", "onClick"])
                ], 40, ["onKeydown"]),
                createVNode("div", {
                  id: "login-panel",
                  role: "tabpanel",
                  "aria-labelledby": activeTab.value === "nik" ? "tab-nik" : "tab-email"
                }, [
                  createVNode("form", {
                    onSubmit: withModifiers(submit, ["prevent"]),
                    "aria-busy": unref(form).processing,
                    class: "space-y-4"
                  }, [
                    formErrors.value.identifier ? (openBlock(), createBlock("div", {
                      key: 0,
                      role: "alert",
                      class: "rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
                    }, toDisplayString(formErrors.value.identifier), 1)) : createCommentVNode("", true),
                    createVNode("div", { class: "space-y-1" }, [
                      activeTab.value === "nik" ? (openBlock(), createBlock(_sfc_main$2, {
                        key: 0,
                        ref_key: "nikInputRef",
                        ref: nikInputRef,
                        modelValue: unref(form).nik,
                        "onUpdate:modelValue": ($event) => unref(form).nik = $event,
                        id: "nik",
                        name: "nik",
                        type: "text",
                        inputmode: "numeric",
                        maxlength: "16",
                        pattern: "[0-9]{16}",
                        label: "NIK (16 Digit)",
                        placeholder: "Masukkan 16 digit NIK",
                        "has-error": Boolean(formErrors.value.nik || formErrors.value.identifier),
                        "error-message": formErrors.value.nik,
                        required: "",
                        autocomplete: "username",
                        autofocus: ""
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "has-error", "error-message"])) : (openBlock(), createBlock(_sfc_main$2, {
                        key: 1,
                        ref_key: "emailInputRef",
                        ref: emailInputRef,
                        modelValue: unref(form).email,
                        "onUpdate:modelValue": ($event) => unref(form).email = $event,
                        id: "email",
                        name: "email",
                        type: "email",
                        label: "Alamat Email",
                        placeholder: "admin@kelurahan.go.id",
                        "has-error": Boolean(formErrors.value.email || formErrors.value.identifier),
                        "error-message": formErrors.value.email,
                        required: "",
                        autocomplete: "username"
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "has-error", "error-message"])),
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
                        activeTab.value === "email" && __props.canResetPassword ? (openBlock(), createBlock(unref(Link), {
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
                      activeTab.value === "nik" ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "space-y-1.5 text-xs leading-5 text-neutral-500"
                      }, [
                        createVNode("p", null, [
                          __props.canResetPassword ? (openBlock(), createBlock(unref(Link), {
                            key: 0,
                            href: _ctx.route("password.request"),
                            class: "font-medium text-primary-600 transition-colors hover:text-primary-700"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(" Lupa kata sandi (untuk akun ber-email)? ")
                            ]),
                            _: 1
                          }, 8, ["href"])) : createCommentVNode("", true)
                        ]),
                        createVNode("p", null, "Akun tanpa email dapat menghubungi admin kelurahan untuk mengatur ulang kata sandi.")
                      ])) : createCommentVNode("", true),
                      hasKelurahanContact.value ? (openBlock(), createBlock("div", {
                        key: 1,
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
                ], 8, ["aria-labelledby"])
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
