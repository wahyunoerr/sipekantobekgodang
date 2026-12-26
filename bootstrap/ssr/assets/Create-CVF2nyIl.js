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
  __name: "Create",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const roles = computed(() => page.props.roles ?? []);
    const passwordConfirmation = ref("");
    const passwordConfirmationError = ref("");
    const todayIsoDate = ref(void 0);
    onMounted(() => {
      todayIsoDate.value = getTodayIsoDate();
    });
    const form = useForm({
      name: "",
      email: "",
      password: "",
      role: "",
      nik: "",
      nokk: "",
      alamat: "",
      jenis_kelamin: "",
      tempat_lahir: "",
      tanggal_lahir: "",
      agama: "",
      pekerjaan: ""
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
      if (form.password !== passwordConfirmation.value) {
        passwordConfirmationError.value = "Konfirmasi kata sandi tidak cocok.";
        toast.error("Konfirmasi kata sandi tidak cocok.");
        nextTick(() => {
          var _a;
          return (_a = document.getElementById("password_confirmation")) == null ? void 0 : _a.focus();
        });
        return;
      }
      form.post(route("users.store"), {
        preserveScroll: true,
        onError: (errors) => {
          toast.error(getFirstErrorMessage(errors, "Gagal menyimpan pengguna. Periksa kembali data Anda."));
          nextTick(() => {
            var _a;
            const firstKey = Object.keys(errors)[0];
            if (firstKey) {
              (_a = document.getElementById(firstKey)) == null ? void 0 : _a.focus();
            }
          });
        }
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(unref(Head), { title: "Tambah Pengguna" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<h1 class="section-title"${_scopeId}>Tambah Pengguna</h1>`);
          } else {
            return [
              createVNode("h1", { class: "section-title" }, "Tambah Pengguna")
            ];
          }
        }),
        description: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="section-subtitle"${_scopeId}>Tambahkan akun pengguna baru beserta data identitas dan perannya.</p>`);
          } else {
            return [
              createVNode("p", { class: "section-subtitle" }, "Tambahkan akun pengguna baru beserta data identitas dan perannya.")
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
              label: isAdminRole.value ? "Alamat Email" : "Alamat Email (opsional)",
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
            _push2(`</div><div class="mb-4"${_scopeId}><label for="jenis_kelamin" class="label-base"${_scopeId}> Jenis Kelamin `);
            if (!isAdminRole.value) {
              _push2(`<span class="ml-0.5 text-red-500"${_scopeId}>*</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</label><select id="jenis_kelamin" name="jenis_kelamin"${ssrIncludeBooleanAttr(!isAdminRole.value) ? " required" : ""} class="${ssrRenderClass([{ "border-red-500 focus:border-red-500 focus:ring-red-500": Boolean(unref(form).errors.jenis_kelamin) }, "input-base mt-1"])}"${_scopeId}><option value=""${ssrIncludeBooleanAttr(!isAdminRole.value) ? " disabled" : ""}${ssrIncludeBooleanAttr(Array.isArray(unref(form).jenis_kelamin) ? ssrLooseContain(unref(form).jenis_kelamin, "") : ssrLooseEqual(unref(form).jenis_kelamin, "")) ? " selected" : ""}${_scopeId}>Pilih jenis kelamin</option><option value="L"${ssrIncludeBooleanAttr(Array.isArray(unref(form).jenis_kelamin) ? ssrLooseContain(unref(form).jenis_kelamin, "L") : ssrLooseEqual(unref(form).jenis_kelamin, "L")) ? " selected" : ""}${_scopeId}>Laki-laki</option><option value="P"${ssrIncludeBooleanAttr(Array.isArray(unref(form).jenis_kelamin) ? ssrLooseContain(unref(form).jenis_kelamin, "P") : ssrLooseEqual(unref(form).jenis_kelamin, "P")) ? " selected" : ""}${_scopeId}>Perempuan</option></select>`);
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
              label: isAdminRole.value ? "NIK (opsional)" : "NIK",
              placeholder: "16 digit NIK",
              required: !isAdminRole.value,
              inputmode: "numeric",
              maxlength: "16",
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
              id: "nokk",
              name: "nokk",
              modelValue: unref(form).nokk,
              "onUpdate:modelValue": ($event) => unref(form).nokk = $event,
              label: isAdminRole.value ? "Nomor KK (opsional)" : "Nomor KK",
              placeholder: "16 digit nomor KK",
              required: !isAdminRole.value,
              inputmode: "numeric",
              maxlength: "16",
              "has-error": Boolean(unref(form).errors.nokk),
              "error-message": unref(form).errors.nokk
            }, {
              helper: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Masukkan 16 digit angka sesuai Kartu Keluarga.`);
                } else {
                  return [
                    createTextVNode("Masukkan 16 digit angka sesuai Kartu Keluarga.")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "tempat_lahir",
              name: "tempat_lahir",
              modelValue: unref(form).tempat_lahir,
              "onUpdate:modelValue": ($event) => unref(form).tempat_lahir = $event,
              label: isAdminRole.value ? "Tempat Lahir (opsional)" : "Tempat Lahir",
              placeholder: "Masukkan tempat lahir",
              required: !isAdminRole.value,
              "has-error": Boolean(unref(form).errors.tempat_lahir),
              "error-message": unref(form).errors.tempat_lahir
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "tanggal_lahir",
              name: "tanggal_lahir",
              type: "date",
              modelValue: unref(form).tanggal_lahir,
              "onUpdate:modelValue": ($event) => unref(form).tanggal_lahir = $event,
              label: isAdminRole.value ? "Tanggal Lahir (opsional)" : "Tanggal Lahir",
              required: !isAdminRole.value,
              max: todayIsoDate.value,
              "has-error": Boolean(unref(form).errors.tanggal_lahir),
              "error-message": unref(form).errors.tanggal_lahir
            }, null, _parent2, _scopeId));
            _push2(`<div class="mb-4"${_scopeId}><label for="agama" class="label-base"${_scopeId}>${ssrInterpolate(isAdminRole.value ? "Agama (opsional)" : "Agama")} `);
            if (!isAdminRole.value) {
              _push2(`<span class="ml-0.5 text-red-500"${_scopeId}>*</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</label><select id="agama" name="agama"${ssrIncludeBooleanAttr(!isAdminRole.value) ? " required" : ""} class="${ssrRenderClass([{ "border-red-500 focus:border-red-500 focus:ring-red-500": Boolean(unref(form).errors.agama) }, "input-base mt-1"])}"${_scopeId}><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(form).agama) ? ssrLooseContain(unref(form).agama, "") : ssrLooseEqual(unref(form).agama, "")) ? " selected" : ""}${_scopeId}>Pilih agama</option><!--[-->`);
            ssrRenderList(unref(religionOptions), (religion) => {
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
              label: isAdminRole.value ? "Pekerjaan (opsional)" : "Pekerjaan",
              placeholder: "Masukkan pekerjaan",
              required: !isAdminRole.value,
              "has-error": Boolean(unref(form).errors.pekerjaan),
              "error-message": unref(form).errors.pekerjaan
            }, null, _parent2, _scopeId));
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
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$2, {
              id: "password_confirmation",
              name: "password_confirmation",
              type: "password",
              modelValue: passwordConfirmation.value,
              "onUpdate:modelValue": ($event) => passwordConfirmation.value = $event,
              label: "Konfirmasi Kata Sandi",
              placeholder: "Ulangi kata sandi",
              required: "",
              autocomplete: "new-password",
              "has-error": Boolean(passwordConfirmationError.value),
              "error-message": passwordConfirmationError.value
            }, null, _parent2, _scopeId));
            _push2(`</div><div${_scopeId}><label for="alamat" class="label-base"${_scopeId}> Alamat `);
            if (!isAdminRole.value) {
              _push2(`<span class="ml-0.5 text-red-500"${_scopeId}>*</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</label><textarea id="alamat" name="alamat" rows="3"${ssrIncludeBooleanAttr(!isAdminRole.value) ? " required" : ""} placeholder="Masukkan alamat lengkap sesuai domisili" class="${ssrRenderClass([{ "border-red-500 focus:border-red-500 focus:ring-red-500": Boolean(unref(form).errors.alamat) }, "input-base mt-1"])}"${_scopeId}>${ssrInterpolate(unref(form).alamat)}</textarea>`);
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
                  _push3(` Simpan Pengguna `);
                } else {
                  return [
                    createTextVNode(" Simpan Pengguna ")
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
                        label: isAdminRole.value ? "Alamat Email" : "Alamat Email (opsional)",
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
                        }, [
                          createTextVNode(" Jenis Kelamin "),
                          !isAdminRole.value ? (openBlock(), createBlock("span", {
                            key: 0,
                            class: "ml-0.5 text-red-500"
                          }, "*")) : createCommentVNode("", true)
                        ]),
                        withDirectives(createVNode("select", {
                          id: "jenis_kelamin",
                          name: "jenis_kelamin",
                          "onUpdate:modelValue": ($event) => unref(form).jenis_kelamin = $event,
                          required: !isAdminRole.value,
                          class: ["input-base mt-1", { "border-red-500 focus:border-red-500 focus:ring-red-500": Boolean(unref(form).errors.jenis_kelamin) }]
                        }, [
                          createVNode("option", {
                            value: "",
                            disabled: !isAdminRole.value
                          }, "Pilih jenis kelamin", 8, ["disabled"]),
                          createVNode("option", { value: "L" }, "Laki-laki"),
                          createVNode("option", { value: "P" }, "Perempuan")
                        ], 10, ["onUpdate:modelValue", "required"]), [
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
                        label: isAdminRole.value ? "NIK (opsional)" : "NIK",
                        placeholder: "16 digit NIK",
                        required: !isAdminRole.value,
                        inputmode: "numeric",
                        maxlength: "16",
                        "has-error": Boolean(unref(form).errors.nik),
                        "error-message": unref(form).errors.nik
                      }, {
                        helper: withCtx(() => [
                          createTextVNode("Masukkan 16 digit angka sesuai KTP.")
                        ]),
                        _: 1
                      }, 8, ["modelValue", "onUpdate:modelValue", "label", "required", "has-error", "error-message"]),
                      createVNode(_sfc_main$2, {
                        id: "nokk",
                        name: "nokk",
                        modelValue: unref(form).nokk,
                        "onUpdate:modelValue": ($event) => unref(form).nokk = $event,
                        label: isAdminRole.value ? "Nomor KK (opsional)" : "Nomor KK",
                        placeholder: "16 digit nomor KK",
                        required: !isAdminRole.value,
                        inputmode: "numeric",
                        maxlength: "16",
                        "has-error": Boolean(unref(form).errors.nokk),
                        "error-message": unref(form).errors.nokk
                      }, {
                        helper: withCtx(() => [
                          createTextVNode("Masukkan 16 digit angka sesuai Kartu Keluarga.")
                        ]),
                        _: 1
                      }, 8, ["modelValue", "onUpdate:modelValue", "label", "required", "has-error", "error-message"]),
                      createVNode(_sfc_main$2, {
                        id: "tempat_lahir",
                        name: "tempat_lahir",
                        modelValue: unref(form).tempat_lahir,
                        "onUpdate:modelValue": ($event) => unref(form).tempat_lahir = $event,
                        label: isAdminRole.value ? "Tempat Lahir (opsional)" : "Tempat Lahir",
                        placeholder: "Masukkan tempat lahir",
                        required: !isAdminRole.value,
                        "has-error": Boolean(unref(form).errors.tempat_lahir),
                        "error-message": unref(form).errors.tempat_lahir
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "required", "has-error", "error-message"]),
                      createVNode(_sfc_main$2, {
                        id: "tanggal_lahir",
                        name: "tanggal_lahir",
                        type: "date",
                        modelValue: unref(form).tanggal_lahir,
                        "onUpdate:modelValue": ($event) => unref(form).tanggal_lahir = $event,
                        label: isAdminRole.value ? "Tanggal Lahir (opsional)" : "Tanggal Lahir",
                        required: !isAdminRole.value,
                        max: todayIsoDate.value,
                        "has-error": Boolean(unref(form).errors.tanggal_lahir),
                        "error-message": unref(form).errors.tanggal_lahir
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "required", "max", "has-error", "error-message"]),
                      createVNode("div", { class: "mb-4" }, [
                        createVNode("label", {
                          for: "agama",
                          class: "label-base"
                        }, [
                          createTextVNode(toDisplayString(isAdminRole.value ? "Agama (opsional)" : "Agama") + " ", 1),
                          !isAdminRole.value ? (openBlock(), createBlock("span", {
                            key: 0,
                            class: "ml-0.5 text-red-500"
                          }, "*")) : createCommentVNode("", true)
                        ]),
                        withDirectives(createVNode("select", {
                          id: "agama",
                          name: "agama",
                          "onUpdate:modelValue": ($event) => unref(form).agama = $event,
                          required: !isAdminRole.value,
                          class: ["input-base mt-1", { "border-red-500 focus:border-red-500 focus:ring-red-500": Boolean(unref(form).errors.agama) }]
                        }, [
                          createVNode("option", { value: "" }, "Pilih agama"),
                          (openBlock(true), createBlock(Fragment, null, renderList(unref(religionOptions), (religion) => {
                            return openBlock(), createBlock("option", {
                              key: religion,
                              value: religion
                            }, toDisplayString(religion), 9, ["value"]);
                          }), 128))
                        ], 10, ["onUpdate:modelValue", "required"]), [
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
                        label: isAdminRole.value ? "Pekerjaan (opsional)" : "Pekerjaan",
                        placeholder: "Masukkan pekerjaan",
                        required: !isAdminRole.value,
                        "has-error": Boolean(unref(form).errors.pekerjaan),
                        "error-message": unref(form).errors.pekerjaan
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "required", "has-error", "error-message"]),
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
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "has-error", "error-message"]),
                      createVNode(_sfc_main$2, {
                        id: "password_confirmation",
                        name: "password_confirmation",
                        type: "password",
                        modelValue: passwordConfirmation.value,
                        "onUpdate:modelValue": ($event) => passwordConfirmation.value = $event,
                        label: "Konfirmasi Kata Sandi",
                        placeholder: "Ulangi kata sandi",
                        required: "",
                        autocomplete: "new-password",
                        "has-error": Boolean(passwordConfirmationError.value),
                        "error-message": passwordConfirmationError.value
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "has-error", "error-message"])
                    ]),
                    createVNode("div", null, [
                      createVNode("label", {
                        for: "alamat",
                        class: "label-base"
                      }, [
                        createTextVNode(" Alamat "),
                        !isAdminRole.value ? (openBlock(), createBlock("span", {
                          key: 0,
                          class: "ml-0.5 text-red-500"
                        }, "*")) : createCommentVNode("", true)
                      ]),
                      withDirectives(createVNode("textarea", {
                        id: "alamat",
                        name: "alamat",
                        "onUpdate:modelValue": ($event) => unref(form).alamat = $event,
                        rows: "3",
                        required: !isAdminRole.value,
                        placeholder: "Masukkan alamat lengkap sesuai domisili",
                        class: ["input-base mt-1", { "border-red-500 focus:border-red-500 focus:ring-red-500": Boolean(unref(form).errors.alamat) }]
                      }, null, 10, ["onUpdate:modelValue", "required"]), [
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
                          createTextVNode(" Simpan Pengguna ")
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Users/Create.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
