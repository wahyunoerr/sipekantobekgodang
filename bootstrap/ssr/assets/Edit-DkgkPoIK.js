import { defineComponent, computed, ref, onMounted, unref, withCtx, createTextVNode, createVNode, withModifiers, withDirectives, openBlock, createBlock, Fragment, renderList, toDisplayString, vModelSelect, createCommentVNode, vModelText, nextTick, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrRenderClass, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrInterpolate } from "vue/server-renderer";
import { _ as _sfc_main$3 } from "./BaseButton-Be2AQ8dW.js";
import { _ as _sfc_main$2 } from "./BaseInput-ylKUwkyE.js";
import { t as toast } from "./useToast-CnMoWclk.js";
import { _ as _sfc_main$1 } from "./AuthenticatedLayout-BTS35VOl.js";
import { i as getTodayIsoDate, r as religionOptions } from "./presentation-BQSfbNcE.js";
import { usePage, useForm, Head, Link } from "@inertiajs/vue3";
import "sweetalert2";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Edit",
  __ssrInlineRender: true,
  setup(__props) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k;
    const page = usePage();
    const user = computed(() => page.props.user);
    const roles = computed(() => page.props.roles ?? []);
    const passwordConfirmation = ref("");
    const passwordConfirmationError = ref("");
    const todayIsoDate = ref(void 0);
    onMounted(() => {
      todayIsoDate.value = getTodayIsoDate();
    });
    const normalizeDateInput = (value) => {
      return value ? String(value).slice(0, 10) : "";
    };
    const form = useForm({
      name: ((_a = user.value) == null ? void 0 : _a.name) ?? "",
      email: ((_b = user.value) == null ? void 0 : _b.email) ?? "",
      password: "",
      role: ((_c = user.value) == null ? void 0 : _c.roles) && user.value.roles.length > 0 ? user.value.roles[0].name : "",
      nik: ((_d = user.value) == null ? void 0 : _d.nik) ?? "",
      nokk: ((_e = user.value) == null ? void 0 : _e.nokk) ?? "",
      alamat: ((_f = user.value) == null ? void 0 : _f.alamat) ?? "",
      jenis_kelamin: ((_g = user.value) == null ? void 0 : _g.jenis_kelamin) ?? "",
      tempat_lahir: ((_h = user.value) == null ? void 0 : _h.tempat_lahir) ?? "",
      tanggal_lahir: normalizeDateInput((_i = user.value) == null ? void 0 : _i.tanggal_lahir),
      agama: ((_j = user.value) == null ? void 0 : _j.agama) ?? "",
      pekerjaan: ((_k = user.value) == null ? void 0 : _k.pekerjaan) ?? ""
    });
    const availableReligionOptions = computed(() => {
      if (form.agama && !religionOptions.includes(form.agama)) {
        return [...religionOptions, form.agama];
      }
      return religionOptions;
    });
    const isAdminRole = computed(() => form.role === "admin");
    const getFirstErrorMessage = (errors, fallback) => {
      const value = Object.values(errors)[0];
      if (Array.isArray(value)) return value[0] || fallback;
      return value || fallback;
    };
    const submit = () => {
      if (form.processing) return;
      passwordConfirmationError.value = "";
      if (form.password && form.password !== passwordConfirmation.value) {
        passwordConfirmationError.value = "Konfirmasi kata sandi tidak cocok.";
        toast.error("Konfirmasi kata sandi tidak cocok.");
        nextTick(() => {
          var _a2;
          return (_a2 = document.getElementById("password_confirmation")) == null ? void 0 : _a2.focus();
        });
        return;
      }
      form.put(route("users.update", user.value.uuid), {
        preserveScroll: true,
        onError: (errors) => {
          toast.error(getFirstErrorMessage(errors, "Gagal memperbarui pengguna. Periksa kembali data Anda."));
          nextTick(() => {
            var _a2;
            const firstKey = Object.keys(errors)[0];
            if (firstKey) {
              (_a2 = document.getElementById(firstKey)) == null ? void 0 : _a2.focus();
            }
          });
        }
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Ubah Pengguna" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h1 class="section-title"${_scopeId}>Ubah Pengguna</h1>`);
          } else {
            return [
              createVNode("h1", { class: "section-title" }, "Ubah Pengguna")
            ];
          }
        }),
        description: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="section-subtitle"${_scopeId}>Perbarui informasi akun, data identitas, atau peran pengguna.</p>`);
          } else {
            return [
              createVNode("p", { class: "section-subtitle" }, "Perbarui informasi akun, data identitas, atau peran pengguna.")
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="mx-auto max-w-3xl"${_scopeId}><div class="card-base p-6 sm:p-8"${_scopeId}><form${ssrRenderAttr("aria-busy", unref(form).processing)} class="space-y-6"${_scopeId}><div class="grid grid-cols-1 gap-x-5 sm:grid-cols-2"${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "name",
              name: "name",
              modelValue: unref(form).name,
              "onUpdate:modelValue": ($event) => unref(form).name = $event,
              label: "Nama Lengkap",
              placeholder: "Masukkan nama lengkap",
              required: "",
              autocomplete: "name",
              "has-error": Boolean(unref(form).errors.name),
              "error-message": unref(form).errors.name
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "email",
              name: "email",
              type: "email",
              modelValue: unref(form).email,
              "onUpdate:modelValue": ($event) => unref(form).email = $event,
              label: isAdminRole.value ? "Alamat Email" : "Email (opsional bila NIK diisi)",
              placeholder: isAdminRole.value ? "nama@email.com" : "nama@email.com (boleh dikosongkan)",
              required: isAdminRole.value,
              autocomplete: "email",
              "has-error": Boolean(unref(form).errors.email),
              "error-message": unref(form).errors.email
            }, null, _parent2, _scopeId));
            _push2(`<div class="mb-4"${_scopeId}><label for="role" class="label-base"${_scopeId}> Peran <span class="ml-0.5 text-red-500"${_scopeId}>*</span></label><select id="role" name="role" required class="${ssrRenderClass([{ "border-red-500 focus:border-red-500 focus:ring-red-500": Boolean(unref(form).errors.role) }, "input-base mt-1"])}"${_scopeId}><option value="" disabled${ssrIncludeBooleanAttr(Array.isArray(unref(form).role) ? ssrLooseContain(unref(form).role, "") : ssrLooseEqual(unref(form).role, "")) ? " selected" : ""}${_scopeId}>Pilih peran pengguna</option><!--[-->`);
            ssrRenderList(roles.value, (role) => {
              _push2(`<option${ssrRenderAttr("value", role.name)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).role) ? ssrLooseContain(unref(form).role, role.name) : ssrLooseEqual(unref(form).role, role.name)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(role.name)}</option>`);
            });
            _push2(`<!--]--></select>`);
            if (unref(form).errors.role) {
              _push2(`<p class="mt-1 text-xs text-red-600"${_scopeId}>${ssrInterpolate(unref(form).errors.role)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="mb-4"${_scopeId}><label for="jenis_kelamin" class="label-base"${_scopeId}>Jenis Kelamin</label><select id="jenis_kelamin" name="jenis_kelamin" class="${ssrRenderClass([{ "border-red-500 focus:border-red-500 focus:ring-red-500": Boolean(unref(form).errors.jenis_kelamin) }, "input-base mt-1"])}"${_scopeId}><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(form).jenis_kelamin) ? ssrLooseContain(unref(form).jenis_kelamin, "") : ssrLooseEqual(unref(form).jenis_kelamin, "")) ? " selected" : ""}${_scopeId}>Pilih jenis kelamin</option><option value="L"${ssrIncludeBooleanAttr(Array.isArray(unref(form).jenis_kelamin) ? ssrLooseContain(unref(form).jenis_kelamin, "L") : ssrLooseEqual(unref(form).jenis_kelamin, "L")) ? " selected" : ""}${_scopeId}>Laki-laki</option><option value="P"${ssrIncludeBooleanAttr(Array.isArray(unref(form).jenis_kelamin) ? ssrLooseContain(unref(form).jenis_kelamin, "P") : ssrLooseEqual(unref(form).jenis_kelamin, "P")) ? " selected" : ""}${_scopeId}>Perempuan</option></select>`);
            if (unref(form).errors.jenis_kelamin) {
              _push2(`<p class="mt-1 text-xs text-red-600"${_scopeId}>${ssrInterpolate(unref(form).errors.jenis_kelamin)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "nik",
              name: "nik",
              modelValue: unref(form).nik,
              "onUpdate:modelValue": ($event) => unref(form).nik = $event,
              label: "NIK",
              placeholder: "16 digit NIK",
              required: !isAdminRole.value && !unref(form).email.trim(),
              inputmode: "numeric",
              maxlength: "16",
              "has-error": Boolean(unref(form).errors.nik),
              "error-message": unref(form).errors.nik
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "nokk",
              name: "nokk",
              modelValue: unref(form).nokk,
              "onUpdate:modelValue": ($event) => unref(form).nokk = $event,
              label: "Nomor KK",
              placeholder: "16 digit nomor KK",
              inputmode: "numeric",
              maxlength: "16",
              "has-error": Boolean(unref(form).errors.nokk),
              "error-message": unref(form).errors.nokk
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "tempat_lahir",
              name: "tempat_lahir",
              modelValue: unref(form).tempat_lahir,
              "onUpdate:modelValue": ($event) => unref(form).tempat_lahir = $event,
              label: "Tempat Lahir",
              placeholder: "Masukkan tempat lahir",
              "has-error": Boolean(unref(form).errors.tempat_lahir),
              "error-message": unref(form).errors.tempat_lahir
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "tanggal_lahir",
              name: "tanggal_lahir",
              type: "date",
              modelValue: unref(form).tanggal_lahir,
              "onUpdate:modelValue": ($event) => unref(form).tanggal_lahir = $event,
              label: "Tanggal Lahir",
              max: todayIsoDate.value,
              "has-error": Boolean(unref(form).errors.tanggal_lahir),
              "error-message": unref(form).errors.tanggal_lahir
            }, null, _parent2, _scopeId));
            _push2(`<div class="mb-4"${_scopeId}><label for="agama" class="label-base"${_scopeId}>Agama</label><select id="agama" name="agama" class="${ssrRenderClass([{ "border-red-500 focus:border-red-500 focus:ring-red-500": Boolean(unref(form).errors.agama) }, "input-base mt-1"])}"${_scopeId}><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(form).agama) ? ssrLooseContain(unref(form).agama, "") : ssrLooseEqual(unref(form).agama, "")) ? " selected" : ""}${_scopeId}>Pilih agama</option><!--[-->`);
            ssrRenderList(availableReligionOptions.value, (religion) => {
              _push2(`<option${ssrRenderAttr("value", religion)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).agama) ? ssrLooseContain(unref(form).agama, religion) : ssrLooseEqual(unref(form).agama, religion)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(religion)}</option>`);
            });
            _push2(`<!--]--></select>`);
            if (unref(form).errors.agama) {
              _push2(`<p class="mt-1 text-xs text-red-600"${_scopeId}>${ssrInterpolate(unref(form).errors.agama)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "pekerjaan",
              name: "pekerjaan",
              modelValue: unref(form).pekerjaan,
              "onUpdate:modelValue": ($event) => unref(form).pekerjaan = $event,
              label: "Pekerjaan",
              placeholder: "Masukkan pekerjaan",
              "has-error": Boolean(unref(form).errors.pekerjaan),
              "error-message": unref(form).errors.pekerjaan
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "password",
              name: "password",
              type: "password",
              modelValue: unref(form).password,
              "onUpdate:modelValue": ($event) => unref(form).password = $event,
              label: "Kata Sandi Baru",
              placeholder: "Kosongkan jika tidak diubah",
              autocomplete: "new-password",
              "has-error": Boolean(unref(form).errors.password),
              "error-message": unref(form).errors.password
            }, {
              helper: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Kosongkan jika tidak ingin mengubah kata sandi akun.`);
                } else {
                  return [
                    createTextVNode("Kosongkan jika tidak ingin mengubah kata sandi akun.")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "password_confirmation",
              name: "password_confirmation",
              type: "password",
              modelValue: passwordConfirmation.value,
              "onUpdate:modelValue": ($event) => passwordConfirmation.value = $event,
              label: "Konfirmasi Kata Sandi Baru",
              placeholder: "Ulangi kata sandi baru",
              autocomplete: "new-password",
              "has-error": Boolean(passwordConfirmationError.value),
              "error-message": passwordConfirmationError.value
            }, null, _parent2, _scopeId));
            _push2(`</div><div${_scopeId}><label for="alamat" class="label-base"${_scopeId}>Alamat</label><textarea id="alamat" name="alamat" rows="3" placeholder="Masukkan alamat lengkap sesuai domisili" class="${ssrRenderClass([{ "border-red-500 focus:border-red-500 focus:ring-red-500": Boolean(unref(form).errors.alamat) }, "input-base mt-1"])}"${_scopeId}>${ssrInterpolate(unref(form).alamat)}</textarea>`);
            if (unref(form).errors.alamat) {
              _push2(`<p class="mt-1 text-xs text-red-600"${_scopeId}>${ssrInterpolate(unref(form).errors.alamat)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:flex-row sm:justify-end"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("users.index"),
              class: "btn-secondary text-center"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Kembali `);
                } else {
                  return [
                    createTextVNode(" Kembali ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$3, {
              type: "submit",
              variant: "primary",
              "is-loading": unref(form).processing,
              disabled: unref(form).processing
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Simpan Perubahan `);
                } else {
                  return [
                    createTextVNode(" Simpan Perubahan ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></form></div></div>`);
          } else {
            return [
              createVNode("div", { class: "mx-auto max-w-3xl" }, [
                createVNode("div", { class: "card-base p-6 sm:p-8" }, [
                  createVNode("form", {
                    onSubmit: withModifiers(submit, ["prevent"]),
                    "aria-busy": unref(form).processing,
                    class: "space-y-6"
                  }, [
                    createVNode("div", { class: "grid grid-cols-1 gap-x-5 sm:grid-cols-2" }, [
                      createVNode(_sfc_main$2, {
                        id: "name",
                        name: "name",
                        modelValue: unref(form).name,
                        "onUpdate:modelValue": ($event) => unref(form).name = $event,
                        label: "Nama Lengkap",
                        placeholder: "Masukkan nama lengkap",
                        required: "",
                        autocomplete: "name",
                        "has-error": Boolean(unref(form).errors.name),
                        "error-message": unref(form).errors.name
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "has-error", "error-message"]),
                      createVNode(_sfc_main$2, {
                        id: "email",
                        name: "email",
                        type: "email",
                        modelValue: unref(form).email,
                        "onUpdate:modelValue": ($event) => unref(form).email = $event,
                        label: isAdminRole.value ? "Alamat Email" : "Email (opsional bila NIK diisi)",
                        placeholder: isAdminRole.value ? "nama@email.com" : "nama@email.com (boleh dikosongkan)",
                        required: isAdminRole.value,
                        autocomplete: "email",
                        "has-error": Boolean(unref(form).errors.email),
                        "error-message": unref(form).errors.email
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "placeholder", "required", "has-error", "error-message"]),
                      createVNode("div", { class: "mb-4" }, [
                        createVNode("label", {
                          for: "role",
                          class: "label-base"
                        }, [
                          createTextVNode(" Peran "),
                          createVNode("span", { class: "ml-0.5 text-red-500" }, "*")
                        ]),
                        withDirectives(createVNode("select", {
                          id: "role",
                          name: "role",
                          "onUpdate:modelValue": ($event) => unref(form).role = $event,
                          required: "",
                          class: ["input-base mt-1", { "border-red-500 focus:border-red-500 focus:ring-red-500": Boolean(unref(form).errors.role) }]
                        }, [
                          createVNode("option", {
                            value: "",
                            disabled: ""
                          }, "Pilih peran pengguna"),
                          (openBlock(true), createBlock(Fragment, null, renderList(roles.value, (role) => {
                            return openBlock(), createBlock("option", {
                              key: role.id,
                              value: role.name
                            }, toDisplayString(role.name), 9, ["value"]);
                          }), 128))
                        ], 10, ["onUpdate:modelValue"]), [
                          [vModelSelect, unref(form).role]
                        ]),
                        unref(form).errors.role ? (openBlock(), createBlock("p", {
                          key: 0,
                          class: "mt-1 text-xs text-red-600"
                        }, toDisplayString(unref(form).errors.role), 1)) : createCommentVNode("", true)
                      ]),
                      createVNode("div", { class: "mb-4" }, [
                        createVNode("label", {
                          for: "jenis_kelamin",
                          class: "label-base"
                        }, "Jenis Kelamin"),
                        withDirectives(createVNode("select", {
                          id: "jenis_kelamin",
                          name: "jenis_kelamin",
                          "onUpdate:modelValue": ($event) => unref(form).jenis_kelamin = $event,
                          class: ["input-base mt-1", { "border-red-500 focus:border-red-500 focus:ring-red-500": Boolean(unref(form).errors.jenis_kelamin) }]
                        }, [
                          createVNode("option", { value: "" }, "Pilih jenis kelamin"),
                          createVNode("option", { value: "L" }, "Laki-laki"),
                          createVNode("option", { value: "P" }, "Perempuan")
                        ], 10, ["onUpdate:modelValue"]), [
                          [vModelSelect, unref(form).jenis_kelamin]
                        ]),
                        unref(form).errors.jenis_kelamin ? (openBlock(), createBlock("p", {
                          key: 0,
                          class: "mt-1 text-xs text-red-600"
                        }, toDisplayString(unref(form).errors.jenis_kelamin), 1)) : createCommentVNode("", true)
                      ]),
                      createVNode(_sfc_main$2, {
                        id: "nik",
                        name: "nik",
                        modelValue: unref(form).nik,
                        "onUpdate:modelValue": ($event) => unref(form).nik = $event,
                        label: "NIK",
                        placeholder: "16 digit NIK",
                        required: !isAdminRole.value && !unref(form).email.trim(),
                        inputmode: "numeric",
                        maxlength: "16",
                        "has-error": Boolean(unref(form).errors.nik),
                        "error-message": unref(form).errors.nik
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "required", "has-error", "error-message"]),
                      createVNode(_sfc_main$2, {
                        id: "nokk",
                        name: "nokk",
                        modelValue: unref(form).nokk,
                        "onUpdate:modelValue": ($event) => unref(form).nokk = $event,
                        label: "Nomor KK",
                        placeholder: "16 digit nomor KK",
                        inputmode: "numeric",
                        maxlength: "16",
                        "has-error": Boolean(unref(form).errors.nokk),
                        "error-message": unref(form).errors.nokk
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "has-error", "error-message"]),
                      createVNode(_sfc_main$2, {
                        id: "tempat_lahir",
                        name: "tempat_lahir",
                        modelValue: unref(form).tempat_lahir,
                        "onUpdate:modelValue": ($event) => unref(form).tempat_lahir = $event,
                        label: "Tempat Lahir",
                        placeholder: "Masukkan tempat lahir",
                        "has-error": Boolean(unref(form).errors.tempat_lahir),
                        "error-message": unref(form).errors.tempat_lahir
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "has-error", "error-message"]),
                      createVNode(_sfc_main$2, {
                        id: "tanggal_lahir",
                        name: "tanggal_lahir",
                        type: "date",
                        modelValue: unref(form).tanggal_lahir,
                        "onUpdate:modelValue": ($event) => unref(form).tanggal_lahir = $event,
                        label: "Tanggal Lahir",
                        max: todayIsoDate.value,
                        "has-error": Boolean(unref(form).errors.tanggal_lahir),
                        "error-message": unref(form).errors.tanggal_lahir
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "max", "has-error", "error-message"]),
                      createVNode("div", { class: "mb-4" }, [
                        createVNode("label", {
                          for: "agama",
                          class: "label-base"
                        }, "Agama"),
                        withDirectives(createVNode("select", {
                          id: "agama",
                          name: "agama",
                          "onUpdate:modelValue": ($event) => unref(form).agama = $event,
                          class: ["input-base mt-1", { "border-red-500 focus:border-red-500 focus:ring-red-500": Boolean(unref(form).errors.agama) }]
                        }, [
                          createVNode("option", { value: "" }, "Pilih agama"),
                          (openBlock(true), createBlock(Fragment, null, renderList(availableReligionOptions.value, (religion) => {
                            return openBlock(), createBlock("option", {
                              key: religion,
                              value: religion
                            }, toDisplayString(religion), 9, ["value"]);
                          }), 128))
                        ], 10, ["onUpdate:modelValue"]), [
                          [vModelSelect, unref(form).agama]
                        ]),
                        unref(form).errors.agama ? (openBlock(), createBlock("p", {
                          key: 0,
                          class: "mt-1 text-xs text-red-600"
                        }, toDisplayString(unref(form).errors.agama), 1)) : createCommentVNode("", true)
                      ]),
                      createVNode(_sfc_main$2, {
                        id: "pekerjaan",
                        name: "pekerjaan",
                        modelValue: unref(form).pekerjaan,
                        "onUpdate:modelValue": ($event) => unref(form).pekerjaan = $event,
                        label: "Pekerjaan",
                        placeholder: "Masukkan pekerjaan",
                        "has-error": Boolean(unref(form).errors.pekerjaan),
                        "error-message": unref(form).errors.pekerjaan
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "has-error", "error-message"]),
                      createVNode(_sfc_main$2, {
                        id: "password",
                        name: "password",
                        type: "password",
                        modelValue: unref(form).password,
                        "onUpdate:modelValue": ($event) => unref(form).password = $event,
                        label: "Kata Sandi Baru",
                        placeholder: "Kosongkan jika tidak diubah",
                        autocomplete: "new-password",
                        "has-error": Boolean(unref(form).errors.password),
                        "error-message": unref(form).errors.password
                      }, {
                        helper: withCtx(() => [
                          createTextVNode("Kosongkan jika tidak ingin mengubah kata sandi akun.")
                        ]),
                        _: 1
                      }, 8, ["modelValue", "onUpdate:modelValue", "has-error", "error-message"]),
                      createVNode(_sfc_main$2, {
                        id: "password_confirmation",
                        name: "password_confirmation",
                        type: "password",
                        modelValue: passwordConfirmation.value,
                        "onUpdate:modelValue": ($event) => passwordConfirmation.value = $event,
                        label: "Konfirmasi Kata Sandi Baru",
                        placeholder: "Ulangi kata sandi baru",
                        autocomplete: "new-password",
                        "has-error": Boolean(passwordConfirmationError.value),
                        "error-message": passwordConfirmationError.value
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "has-error", "error-message"])
                    ]),
                    createVNode("div", null, [
                      createVNode("label", {
                        for: "alamat",
                        class: "label-base"
                      }, "Alamat"),
                      withDirectives(createVNode("textarea", {
                        id: "alamat",
                        name: "alamat",
                        "onUpdate:modelValue": ($event) => unref(form).alamat = $event,
                        rows: "3",
                        placeholder: "Masukkan alamat lengkap sesuai domisili",
                        class: ["input-base mt-1", { "border-red-500 focus:border-red-500 focus:ring-red-500": Boolean(unref(form).errors.alamat) }]
                      }, null, 10, ["onUpdate:modelValue"]), [
                        [vModelText, unref(form).alamat]
                      ]),
                      unref(form).errors.alamat ? (openBlock(), createBlock("p", {
                        key: 0,
                        class: "mt-1 text-xs text-red-600"
                      }, toDisplayString(unref(form).errors.alamat), 1)) : createCommentVNode("", true)
                    ]),
                    createVNode("div", { class: "flex flex-col-reverse gap-3 border-t border-neutral-100 pt-5 sm:flex-row sm:justify-end" }, [
                      createVNode(unref(Link), {
                        href: _ctx.route("users.index"),
                        class: "btn-secondary text-center"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(" Kembali ")
                        ]),
                        _: 1
                      }, 8, ["href"]),
                      createVNode(_sfc_main$3, {
                        type: "submit",
                        variant: "primary",
                        "is-loading": unref(form).processing,
                        disabled: unref(form).processing
                      }, {
                        default: withCtx(() => [
                          createTextVNode(" Simpan Perubahan ")
                        ]),
                        _: 1
                      }, 8, ["is-loading", "disabled"])
                    ])
                  ], 40, ["aria-busy"])
                ])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Users/Edit.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
