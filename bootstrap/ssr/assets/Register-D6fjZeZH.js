import { defineComponent, computed, unref, withCtx, createTextVNode, toDisplayString, createVNode, withModifiers, openBlock, createBlock, createCommentVNode, nextTick, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
import { _ as _sfc_main$3 } from "./BaseButton-Be2AQ8dW.js";
import { _ as _sfc_main$2 } from "./BaseInput-ylKUwkyE.js";
import { _ as _sfc_main$1 } from "./GuestLayout-BpiCieHO.js";
import { usePage, useForm, Head, Link } from "@inertiajs/vue3";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Register",
  __ssrInlineRender: true,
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
    const form = useForm({
      name: "",
      nik: "",
      email: "",
      password: "",
      password_confirmation: ""
    });
    const submit = () => {
      if (form.processing) return;
      form.post(route("register"), {
        onError: () => nextTick(() => {
          var _a;
          const firstErrorField = Object.keys(form.errors)[0];
          if (firstErrorField) {
            (_a = document.getElementById(firstErrorField)) == null ? void 0 : _a.focus();
          }
        }),
        onFinish: () => form.reset("password", "password_confirmation")
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Daftar Akun" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b, _c, _d, _e, _f, _g, _h;
          if (_push2) {
            _push2(`<div${_scopeId}><div class="mb-7"${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600"${_scopeId}>Pendaftaran Warga</p><h1 class="mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"${_scopeId}>Buat akun baru</h1><p class="mt-2 text-sm leading-6 text-neutral-600"${_scopeId}>Daftar untuk mengajukan surat dan memantau prosesnya.</p></div><form${ssrRenderAttr("aria-busy", unref(form).processing)} class="space-y-4"${_scopeId}><div class="space-y-1"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "name",
              name: "name",
              modelValue: unref(form).name,
              "onUpdate:modelValue": ($event) => unref(form).name = $event,
              label: "Nama Lengkap",
              placeholder: "Nama sesuai identitas",
              required: "",
              autofocus: "",
              autocomplete: "name",
              "has-error": Boolean(unref(form).errors.name),
              "error-message": unref(form).errors.name
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "nik",
              name: "nik",
              type: "text",
              modelValue: unref(form).nik,
              "onUpdate:modelValue": ($event) => unref(form).nik = $event,
              label: "NIK (16 Digit)",
              placeholder: "Masukkan 16 digit NIK",
              inputmode: "numeric",
              maxlength: "16",
              pattern: "[0-9]{16}",
              required: "",
              autocomplete: "off",
              "has-error": Boolean(unref(form).errors.nik),
              "error-message": unref(form).errors.nik
            }, {
              helper: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Masukkan 16 digit angka sesuai KTP.`);
                } else {
                  return [
                    createTextVNode("Masukkan 16 digit angka sesuai KTP.")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "email",
              name: "email",
              type: "email",
              modelValue: unref(form).email,
              "onUpdate:modelValue": ($event) => unref(form).email = $event,
              label: "Alamat Email (opsional)",
              placeholder: "nama@email.com (boleh dikosongkan)",
              autocomplete: "username",
              "has-error": Boolean(unref(form).errors.email),
              "error-message": unref(form).errors.email
            }, {
              helper: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Opsional. Jika dikosongkan, masuk cukup menggunakan NIK dan kata sandi.`);
                } else {
                  return [
                    createTextVNode("Opsional. Jika dikosongkan, masuk cukup menggunakan NIK dan kata sandi.")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "password",
              name: "password",
              type: "password",
              modelValue: unref(form).password,
              "onUpdate:modelValue": ($event) => unref(form).password = $event,
              label: "Kata Sandi",
              placeholder: "Minimal 8 karakter",
              required: "",
              autocomplete: "new-password",
              "has-error": Boolean(unref(form).errors.password),
              "error-message": unref(form).errors.password
            }, {
              helper: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Minimal 8 karakter.`);
                } else {
                  return [
                    createTextVNode("Minimal 8 karakter.")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "password_confirmation",
              name: "password_confirmation",
              type: "password",
              modelValue: unref(form).password_confirmation,
              "onUpdate:modelValue": ($event) => unref(form).password_confirmation = $event,
              label: "Ulangi Kata Sandi",
              placeholder: "Masukkan kembali kata sandi",
              required: "",
              autocomplete: "new-password",
              "has-error": Boolean(unref(form).errors.password_confirmation),
              "error-message": unref(form).errors.password_confirmation
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
            _push2(ssrRenderComponent(_sfc_main$3, {
              type: "submit",
              variant: "primary",
              size: "lg",
              class: "w-full",
              "is-loading": unref(form).processing,
              disabled: unref(form).processing
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(form).processing ? "Sedang mendaftar..." : "Buat akun")}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(form).processing ? "Sedang mendaftar..." : "Buat akun"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            if (hasKelurahanContact.value) {
              _push2(`<div class="rounded-lg border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-xs leading-5 text-neutral-600"${_scopeId}><p class="font-semibold text-neutral-800"${_scopeId}>Butuh bantuan pendaftaran?</p>`);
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
            _push2(`<div class="border-t border-neutral-100 pt-6 text-center text-sm leading-6 text-neutral-600"${_scopeId}> Sudah punya akun? `);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("login"),
              class: "font-semibold text-primary-600 transition-colors hover:text-primary-700"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Masuk `);
                } else {
                  return [
                    createTextVNode(" Masuk ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></form></div>`);
          } else {
            return [
              createVNode("div", null, [
                createVNode("div", { class: "mb-7" }, [
                  createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-600" }, "Pendaftaran Warga"),
                  createVNode("h1", { class: "mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl" }, "Buat akun baru"),
                  createVNode("p", { class: "mt-2 text-sm leading-6 text-neutral-600" }, "Daftar untuk mengajukan surat dan memantau prosesnya.")
                ]),
                createVNode("form", {
                  onSubmit: withModifiers(submit, ["prevent"]),
                  "aria-busy": unref(form).processing,
                  class: "space-y-4"
                }, [
                  createVNode("div", { class: "space-y-1" }, [
                    createVNode(_sfc_main$2, {
                      id: "name",
                      name: "name",
                      modelValue: unref(form).name,
                      "onUpdate:modelValue": ($event) => unref(form).name = $event,
                      label: "Nama Lengkap",
                      placeholder: "Nama sesuai identitas",
                      required: "",
                      autofocus: "",
                      autocomplete: "name",
                      "has-error": Boolean(unref(form).errors.name),
                      "error-message": unref(form).errors.name
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "has-error", "error-message"]),
                    createVNode(_sfc_main$2, {
                      id: "nik",
                      name: "nik",
                      type: "text",
                      modelValue: unref(form).nik,
                      "onUpdate:modelValue": ($event) => unref(form).nik = $event,
                      label: "NIK (16 Digit)",
                      placeholder: "Masukkan 16 digit NIK",
                      inputmode: "numeric",
                      maxlength: "16",
                      pattern: "[0-9]{16}",
                      required: "",
                      autocomplete: "off",
                      "has-error": Boolean(unref(form).errors.nik),
                      "error-message": unref(form).errors.nik
                    }, {
                      helper: withCtx(() => [
                        createTextVNode("Masukkan 16 digit angka sesuai KTP.")
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue", "has-error", "error-message"]),
                    createVNode(_sfc_main$2, {
                      id: "email",
                      name: "email",
                      type: "email",
                      modelValue: unref(form).email,
                      "onUpdate:modelValue": ($event) => unref(form).email = $event,
                      label: "Alamat Email (opsional)",
                      placeholder: "nama@email.com (boleh dikosongkan)",
                      autocomplete: "username",
                      "has-error": Boolean(unref(form).errors.email),
                      "error-message": unref(form).errors.email
                    }, {
                      helper: withCtx(() => [
                        createTextVNode("Opsional. Jika dikosongkan, masuk cukup menggunakan NIK dan kata sandi.")
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue", "has-error", "error-message"]),
                    createVNode(_sfc_main$2, {
                      id: "password",
                      name: "password",
                      type: "password",
                      modelValue: unref(form).password,
                      "onUpdate:modelValue": ($event) => unref(form).password = $event,
                      label: "Kata Sandi",
                      placeholder: "Minimal 8 karakter",
                      required: "",
                      autocomplete: "new-password",
                      "has-error": Boolean(unref(form).errors.password),
                      "error-message": unref(form).errors.password
                    }, {
                      helper: withCtx(() => [
                        createTextVNode("Minimal 8 karakter.")
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue", "has-error", "error-message"]),
                    createVNode(_sfc_main$2, {
                      id: "password_confirmation",
                      name: "password_confirmation",
                      type: "password",
                      modelValue: unref(form).password_confirmation,
                      "onUpdate:modelValue": ($event) => unref(form).password_confirmation = $event,
                      label: "Ulangi Kata Sandi",
                      placeholder: "Masukkan kembali kata sandi",
                      required: "",
                      autocomplete: "new-password",
                      "has-error": Boolean(unref(form).errors.password_confirmation),
                      "error-message": unref(form).errors.password_confirmation
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "has-error", "error-message"])
                  ]),
                  createVNode(_sfc_main$3, {
                    type: "submit",
                    variant: "primary",
                    size: "lg",
                    class: "w-full",
                    "is-loading": unref(form).processing,
                    disabled: unref(form).processing
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(form).processing ? "Sedang mendaftar..." : "Buat akun"), 1)
                    ]),
                    _: 1
                  }, 8, ["is-loading", "disabled"]),
                  hasKelurahanContact.value ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "rounded-lg border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-xs leading-5 text-neutral-600"
                  }, [
                    createVNode("p", { class: "font-semibold text-neutral-800" }, "Butuh bantuan pendaftaran?"),
                    ((_e = kelurahan.value.address) == null ? void 0 : _e.trim()) ? (openBlock(), createBlock("p", { key: 0 }, toDisplayString(kelurahan.value.address), 1)) : createCommentVNode("", true),
                    ((_f = kelurahan.value.hours) == null ? void 0 : _f.trim()) ? (openBlock(), createBlock("p", { key: 1 }, "Jam layanan: " + toDisplayString(kelurahan.value.hours), 1)) : createCommentVNode("", true),
                    ((_g = kelurahan.value.phone) == null ? void 0 : _g.trim()) ? (openBlock(), createBlock("p", { key: 2 }, "Telp: " + toDisplayString(kelurahan.value.phone), 1)) : createCommentVNode("", true),
                    ((_h = kelurahan.value.email) == null ? void 0 : _h.trim()) ? (openBlock(), createBlock("p", {
                      key: 3,
                      class: "break-all"
                    }, "Email: " + toDisplayString(kelurahan.value.email), 1)) : createCommentVNode("", true)
                  ])) : createCommentVNode("", true),
                  createVNode("div", { class: "border-t border-neutral-100 pt-6 text-center text-sm leading-6 text-neutral-600" }, [
                    createTextVNode(" Sudah punya akun? "),
                    createVNode(unref(Link), {
                      href: _ctx.route("login"),
                      class: "font-semibold text-primary-600 transition-colors hover:text-primary-700"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Masuk ")
                      ]),
                      _: 1
                    }, 8, ["href"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Auth/Register.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
