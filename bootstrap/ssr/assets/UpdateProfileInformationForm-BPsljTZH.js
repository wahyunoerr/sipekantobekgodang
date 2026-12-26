import { defineComponent, computed, unref, createSlots, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderComponent, ssrRenderStyle } from "vue/server-renderer";
import { _ as _sfc_main$2 } from "./BaseButton-Be2AQ8dW.js";
import { _ as _sfc_main$1 } from "./BaseInput-ylKUwkyE.js";
import { usePage, useForm, Link } from "@inertiajs/vue3";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "UpdateProfileInformationForm",
  __ssrInlineRender: true,
  props: {
    mustVerifyEmail: { type: Boolean },
    status: {}
  },
  setup(__props) {
    var _a, _b;
    const page = usePage();
    const user = computed(() => page.props.auth.user);
    const isAdmin = computed(() => {
      var _a2, _b2;
      return ((_b2 = (_a2 = user.value) == null ? void 0 : _a2.roles) == null ? void 0 : _b2.includes("admin")) ?? false;
    });
    const hasNik = computed(() => {
      var _a2;
      return Boolean((_a2 = user.value) == null ? void 0 : _a2.has_nik);
    });
    const isEmailRequired = computed(() => isAdmin.value || !hasNik.value);
    const form = useForm({
      name: ((_a = user.value) == null ? void 0 : _a.name) ?? "",
      email: ((_b = user.value) == null ? void 0 : _b.email) ?? ""
    });
    const isClearingEmail = computed(() => {
      var _a2, _b2;
      return !isEmailRequired.value && Boolean((_b2 = (_a2 = user.value) == null ? void 0 : _a2.email) == null ? void 0 : _b2.trim()) && !form.email.trim();
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(_attrs)}><header><h2 class="text-lg font-semibold text-neutral-900">Informasi Profil</h2><p class="mt-1 text-sm text-neutral-600"> Perbarui informasi profil dan alamat email akun Anda. </p></header><form${ssrRenderAttr("aria-busy", unref(form).processing)} class="mt-6 space-y-5">`);
      _push(ssrRenderComponent(_sfc_main$1, {
        id: "profile_name",
        name: "name",
        modelValue: unref(form).name,
        "onUpdate:modelValue": ($event) => unref(form).name = $event,
        label: "Nama Lengkap",
        placeholder: "Masukkan nama lengkap",
        required: "",
        autofocus: "",
        autocomplete: "name",
        "has-error": Boolean(unref(form).errors.name),
        "error-message": unref(form).errors.name
      }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, {
        id: "profile_email",
        name: "email",
        type: "email",
        modelValue: unref(form).email,
        "onUpdate:modelValue": ($event) => unref(form).email = $event,
        label: isEmailRequired.value ? "Alamat Email" : "Alamat Email (opsional)",
        placeholder: isEmailRequired.value ? "nama@email.com" : "nama@email.com (boleh dikosongkan)",
        required: isEmailRequired.value,
        autocomplete: "username",
        "has-error": Boolean(unref(form).errors.email),
        "error-message": unref(form).errors.email
      }, createSlots({ _: 2 }, [
        !isEmailRequired.value ? {
          name: "helper",
          fn: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Opsional. Jika dikosongkan, masuk cukup menggunakan NIK dan kata sandi. `);
            } else {
              return [
                createTextVNode(" Opsional. Jika dikosongkan, masuk cukup menggunakan NIK dan kata sandi. ")
              ];
            }
          }),
          key: "0"
        } : !isAdmin.value ? {
          name: "helper",
          fn: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Wajib diisi karena akun Anda belum memiliki NIK untuk masuk. `);
            } else {
              return [
                createTextVNode(" Wajib diisi karena akun Anda belum memiliki NIK untuk masuk. ")
              ];
            }
          }),
          key: "1"
        } : void 0
      ]), _parent));
      if (isClearingEmail.value) {
        _push(`<div role="alert" class="rounded-lg border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-900"><p class="font-semibold">Perhatian: menghapus alamat email</p><p class="mt-1 text-xs leading-5"> Jika email dikosongkan dan disimpan, fitur atur ulang kata sandi melalui email tidak lagi tersedia. Anda tetap dapat masuk menggunakan NIK dan kata sandi. </p></div>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.mustVerifyEmail && user.value.email && user.value.email_verified_at === null) {
        _push(`<div class="rounded-lg bg-amber-50 p-4 text-sm text-amber-800"><p> Alamat email Anda belum diverifikasi. `);
        _push(ssrRenderComponent(unref(Link), {
          href: _ctx.route("verification.send"),
          method: "post",
          as: "button",
          class: "font-medium underline hover:text-amber-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Klik di sini untuk mengirim ulang email verifikasi. `);
            } else {
              return [
                createTextVNode(" Klik di sini untuk mengirim ulang email verifikasi. ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</p><div class="mt-2 font-medium text-emerald-700" style="${ssrRenderStyle(__props.status === "verification-link-sent" ? null : { display: "none" })}"> Tautan verifikasi baru telah dikirim ke alamat email Anda. </div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="flex items-center gap-4">`);
      _push(ssrRenderComponent(_sfc_main$2, {
        type: "submit",
        variant: "primary",
        "is-loading": unref(form).processing,
        disabled: unref(form).processing,
        class: "w-full sm:w-auto"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Simpan `);
          } else {
            return [
              createTextVNode(" Simpan ")
            ];
          }
        }),
        _: 1
      }, _parent));
      if (unref(form).recentlySuccessful) {
        _push(`<p class="text-sm font-medium text-emerald-600"> Tersimpan. </p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></form></section>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Profile/Partials/UpdateProfileInformationForm.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
