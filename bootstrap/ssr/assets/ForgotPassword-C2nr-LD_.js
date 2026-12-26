import { defineComponent, computed, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, createCommentVNode, withModifiers, nextTick, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr } from "vue/server-renderer";
import { _ as _sfc_main$3 } from "./BaseButton-Be2AQ8dW.js";
import { _ as _sfc_main$2 } from "./BaseInput-ylKUwkyE.js";
import { _ as _sfc_main$1 } from "./GuestLayout-BpiCieHO.js";
import { usePage, useForm, Head, Link } from "@inertiajs/vue3";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ForgotPassword",
  __ssrInlineRender: true,
  props: {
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
    const form = useForm({
      email: ""
    });
    const submit = () => {
      if (form.processing) return;
      form.post(route("password.email"), {
        onError: () => nextTick(() => {
          var _a;
          const firstErrorField = Object.keys(form.errors)[0];
          if (firstErrorField) {
            (_a = document.getElementById(firstErrorField)) == null ? void 0 : _a.focus();
          }
        })
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Lupa Kata Sandi" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b, _c, _d, _e, _f, _g, _h;
          if (_push2) {
            _push2(`<div${_scopeId}><div class="mb-7"${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600"${_scopeId}>Pemulihan Akun</p><h1 class="mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"${_scopeId}>Lupa kata sandi?</h1><p class="mt-2 text-sm leading-6 text-neutral-600"${_scopeId}> Masukkan alamat email akun Anda, dan kami akan mengirimkan tautan untuk mengatur ulang kata sandi. </p></div>`);
            if (__props.status) {
              _push2(`<div role="status" class="mb-4 rounded-lg border border-accent-200 bg-accent-50 p-3 text-sm font-medium text-accent-700"${_scopeId}>${ssrInterpolate(__props.status)}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<form${ssrRenderAttr("aria-busy", unref(form).processing)} class="space-y-4"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "email",
              name: "email",
              type: "email",
              modelValue: unref(form).email,
              "onUpdate:modelValue": ($event) => unref(form).email = $event,
              label: "Alamat Email",
              placeholder: "nama@email.com",
              required: "",
              autofocus: "",
              autocomplete: "username",
              "has-error": Boolean(unref(form).errors.email),
              "error-message": unref(form).errors.email
            }, {
              helper: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Setelah membuka tautan dari email, buat kata sandi baru minimal 8 karakter. `);
                } else {
                  return [
                    createTextVNode(" Setelah membuka tautan dari email, buat kata sandi baru minimal 8 karakter. ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            if (hasKelurahanContact.value) {
              _push2(`<div class="rounded-lg border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-xs leading-5 text-neutral-600"${_scopeId}><p class="font-semibold text-neutral-800"${_scopeId}>Akun tanpa email? Hubungi Kelurahan</p>`);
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
                  _push3(`${ssrInterpolate(unref(form).processing ? "Mengirim..." : "Kirim Tautan Atur Ulang")}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(form).processing ? "Mengirim..." : "Kirim Tautan Atur Ulang"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div class="border-t border-neutral-100 pt-6 text-center text-sm leading-6 text-neutral-600"${_scopeId}> Sudah ingat kata sandi? `);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("login"),
              class: "font-semibold text-primary-600 hover:text-primary-700 transition-colors"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Kembali ke halaman masuk `);
                } else {
                  return [
                    createTextVNode(" Kembali ke halaman masuk ")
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
                  createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-600" }, "Pemulihan Akun"),
                  createVNode("h1", { class: "mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl" }, "Lupa kata sandi?"),
                  createVNode("p", { class: "mt-2 text-sm leading-6 text-neutral-600" }, " Masukkan alamat email akun Anda, dan kami akan mengirimkan tautan untuk mengatur ulang kata sandi. ")
                ]),
                __props.status ? (openBlock(), createBlock("div", {
                  key: 0,
                  role: "status",
                  class: "mb-4 rounded-lg border border-accent-200 bg-accent-50 p-3 text-sm font-medium text-accent-700"
                }, toDisplayString(__props.status), 1)) : createCommentVNode("", true),
                createVNode("form", {
                  onSubmit: withModifiers(submit, ["prevent"]),
                  "aria-busy": unref(form).processing,
                  class: "space-y-4"
                }, [
                  createVNode(_sfc_main$2, {
                    id: "email",
                    name: "email",
                    type: "email",
                    modelValue: unref(form).email,
                    "onUpdate:modelValue": ($event) => unref(form).email = $event,
                    label: "Alamat Email",
                    placeholder: "nama@email.com",
                    required: "",
                    autofocus: "",
                    autocomplete: "username",
                    "has-error": Boolean(unref(form).errors.email),
                    "error-message": unref(form).errors.email
                  }, {
                    helper: withCtx(() => [
                      createTextVNode(" Setelah membuka tautan dari email, buat kata sandi baru minimal 8 karakter. ")
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue", "has-error", "error-message"]),
                  hasKelurahanContact.value ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "rounded-lg border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-xs leading-5 text-neutral-600"
                  }, [
                    createVNode("p", { class: "font-semibold text-neutral-800" }, "Akun tanpa email? Hubungi Kelurahan"),
                    ((_e = kelurahan.value.address) == null ? void 0 : _e.trim()) ? (openBlock(), createBlock("p", { key: 0 }, toDisplayString(kelurahan.value.address), 1)) : createCommentVNode("", true),
                    ((_f = kelurahan.value.hours) == null ? void 0 : _f.trim()) ? (openBlock(), createBlock("p", { key: 1 }, "Jam layanan: " + toDisplayString(kelurahan.value.hours), 1)) : createCommentVNode("", true),
                    ((_g = kelurahan.value.phone) == null ? void 0 : _g.trim()) ? (openBlock(), createBlock("p", { key: 2 }, "Telp: " + toDisplayString(kelurahan.value.phone), 1)) : createCommentVNode("", true),
                    ((_h = kelurahan.value.email) == null ? void 0 : _h.trim()) ? (openBlock(), createBlock("p", {
                      key: 3,
                      class: "break-all"
                    }, "Email: " + toDisplayString(kelurahan.value.email), 1)) : createCommentVNode("", true)
                  ])) : createCommentVNode("", true),
                  createVNode(_sfc_main$3, {
                    type: "submit",
                    variant: "primary",
                    size: "lg",
                    class: "w-full",
                    "is-loading": unref(form).processing,
                    disabled: unref(form).processing
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(form).processing ? "Mengirim..." : "Kirim Tautan Atur Ulang"), 1)
                    ]),
                    _: 1
                  }, 8, ["is-loading", "disabled"]),
                  createVNode("div", { class: "border-t border-neutral-100 pt-6 text-center text-sm leading-6 text-neutral-600" }, [
                    createTextVNode(" Sudah ingat kata sandi? "),
                    createVNode(unref(Link), {
                      href: _ctx.route("login"),
                      class: "font-semibold text-primary-600 hover:text-primary-700 transition-colors"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Kembali ke halaman masuk ")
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Auth/ForgotPassword.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
