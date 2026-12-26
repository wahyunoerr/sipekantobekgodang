import { defineComponent, computed, unref, withCtx, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, createCommentVNode, Fragment, renderList, withModifiers, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderAttr } from "vue/server-renderer";
import { _ as _sfc_main$2 } from "./BaseButton-Be2AQ8dW.js";
import { _ as _sfc_main$1 } from "./GuestLayout-BpiCieHO.js";
import { useForm, Head, Link } from "@inertiajs/vue3";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "VerifyEmail",
  __ssrInlineRender: true,
  props: {
    status: {}
  },
  setup(__props) {
    const props = __props;
    const form = useForm({});
    const verificationLinkSent = computed(() => props.status === "verification-link-sent");
    const errorMessages = computed(() => {
      return Object.values(form.errors).filter((message) => Boolean(message));
    });
    const submit = () => {
      if (form.processing) return;
      form.post(route("verification.send"));
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Verifikasi Email" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div${_scopeId}><div class="mb-7"${_scopeId}><p class="text-xs font-bold uppercase tracking-[0.18em] text-primary-600"${_scopeId}>Verifikasi Akun</p><h1 class="mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"${_scopeId}>Verifikasi alamat email</h1><p class="mt-2 text-sm leading-6 text-neutral-600"${_scopeId}> Terima kasih telah mendaftar! Sebelum memulai, silakan verifikasi alamat email Anda dengan mengklik tautan yang telah kami kirimkan. Jika Anda belum menerima email tersebut, kami akan dengan senang hati mengirim ulang. </p></div>`);
            if (verificationLinkSent.value) {
              _push2(`<div role="status" class="mb-4 rounded-lg border border-accent-200 bg-accent-50 p-3 text-sm font-medium text-accent-700"${_scopeId}> Tautan verifikasi baru telah dikirim ke alamat email yang Anda daftarkan. </div>`);
            } else {
              _push2(`<!---->`);
            }
            if (errorMessages.value.length > 0) {
              _push2(`<div role="alert" class="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"${_scopeId}><!--[-->`);
              ssrRenderList(errorMessages.value, (message, index) => {
                _push2(`<p${_scopeId}>${ssrInterpolate(message)}</p>`);
              });
              _push2(`<!--]--></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<form${ssrRenderAttr("aria-busy", unref(form).processing)} class="space-y-4"${_scopeId}><div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              type: "submit",
              variant: "primary",
              "is-loading": unref(form).processing,
              disabled: unref(form).processing
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(form).processing ? "Mengirim..." : "Kirim Ulang Email Verifikasi")}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(form).processing ? "Mengirim..." : "Kirim Ulang Email Verifikasi"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("logout"),
              method: "post",
              as: "button",
              class: "text-sm font-medium text-neutral-600 underline hover:text-neutral-900 transition-colors"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Keluar `);
                } else {
                  return [
                    createTextVNode(" Keluar ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div><div class="border-t border-neutral-100 pt-4 text-center"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("home"),
              class: "text-sm font-medium text-primary-600 transition-colors hover:text-primary-700"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Kembali ke beranda `);
                } else {
                  return [
                    createTextVNode(" Kembali ke beranda ")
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
                  createVNode("p", { class: "text-xs font-bold uppercase tracking-[0.18em] text-primary-600" }, "Verifikasi Akun"),
                  createVNode("h1", { class: "mt-2 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl" }, "Verifikasi alamat email"),
                  createVNode("p", { class: "mt-2 text-sm leading-6 text-neutral-600" }, " Terima kasih telah mendaftar! Sebelum memulai, silakan verifikasi alamat email Anda dengan mengklik tautan yang telah kami kirimkan. Jika Anda belum menerima email tersebut, kami akan dengan senang hati mengirim ulang. ")
                ]),
                verificationLinkSent.value ? (openBlock(), createBlock("div", {
                  key: 0,
                  role: "status",
                  class: "mb-4 rounded-lg border border-accent-200 bg-accent-50 p-3 text-sm font-medium text-accent-700"
                }, " Tautan verifikasi baru telah dikirim ke alamat email yang Anda daftarkan. ")) : createCommentVNode("", true),
                errorMessages.value.length > 0 ? (openBlock(), createBlock("div", {
                  key: 1,
                  role: "alert",
                  class: "mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(errorMessages.value, (message, index) => {
                    return openBlock(), createBlock("p", { key: index }, toDisplayString(message), 1);
                  }), 128))
                ])) : createCommentVNode("", true),
                createVNode("form", {
                  onSubmit: withModifiers(submit, ["prevent"]),
                  "aria-busy": unref(form).processing,
                  class: "space-y-4"
                }, [
                  createVNode("div", { class: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between" }, [
                    createVNode(_sfc_main$2, {
                      type: "submit",
                      variant: "primary",
                      "is-loading": unref(form).processing,
                      disabled: unref(form).processing
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(form).processing ? "Mengirim..." : "Kirim Ulang Email Verifikasi"), 1)
                      ]),
                      _: 1
                    }, 8, ["is-loading", "disabled"]),
                    createVNode(unref(Link), {
                      href: _ctx.route("logout"),
                      method: "post",
                      as: "button",
                      class: "text-sm font-medium text-neutral-600 underline hover:text-neutral-900 transition-colors"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Keluar ")
                      ]),
                      _: 1
                    }, 8, ["href"])
                  ]),
                  createVNode("div", { class: "border-t border-neutral-100 pt-4 text-center" }, [
                    createVNode(unref(Link), {
                      href: _ctx.route("home"),
                      class: "text-sm font-medium text-primary-600 transition-colors hover:text-primary-700"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Kembali ke beranda ")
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Auth/VerifyEmail.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
