import { defineComponent, ref, computed, watch, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderAttr } from "vue/server-renderer";
import { usePage, Link } from "@inertiajs/vue3";
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "SiteHeader",
  __ssrInlineRender: true,
  setup(__props) {
    const open = ref(false);
    const page = usePage();
    const authUser = computed(() => {
      var _a;
      return (_a = page.props.auth) == null ? void 0 : _a.user;
    });
    const isAdmin = computed(() => {
      var _a, _b;
      return ((_b = (_a = authUser.value) == null ? void 0 : _a.roles) == null ? void 0 : _b.includes("admin")) ?? false;
    });
    watch(() => page.url, () => {
      open.value = false;
    });
    const navigation = [
      { label: "Beranda", href: "/" },
      { label: "Profil", href: "/profil-kelurahan" },
      { label: "Pelayanan", href: "/#pelayanan" },
      { label: "Berita", href: "/berita" },
      { label: "Kegiatan", href: "/kegiatan" }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<header${ssrRenderAttrs(mergeProps({ class: "sticky top-0 z-50 border-b border-neutral-200 bg-white/95 text-neutral-950 backdrop-blur-xl" }, _attrs))}><div class="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[88px] lg:px-8">`);
      _push(ssrRenderComponent(unref(Link), {
        href: "/",
        "aria-label": "Beranda Kelurahan Tobek Godang",
        class: "flex items-center gap-3"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img src="/tobekgodang.png" alt="Logo Kelurahan Tobek Godang" class="h-auto w-28 object-contain sm:w-32"${_scopeId}>`);
          } else {
            return [
              createVNode("img", {
                src: "/tobekgodang.png",
                alt: "Logo Kelurahan Tobek Godang",
                class: "h-auto w-28 object-contain sm:w-32"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<nav class="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama"><!--[-->`);
      ssrRenderList(navigation, (item) => {
        _push(ssrRenderComponent(unref(Link), {
          key: item.href,
          href: item.href,
          class: "rounded-full px-4 py-2 text-sm font-semibold text-neutral-700 transition hover:bg-neutral-100 hover:text-neutral-950"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(item.label)}`);
            } else {
              return [
                createTextVNode(toDisplayString(item.label), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></nav><div class="hidden items-center gap-2 lg:flex">`);
      if (authUser.value) {
        _push(`<!--[-->`);
        _push(ssrRenderComponent(unref(Link), {
          href: "/pengajuan/riwayat",
          class: "rounded-full border border-neutral-300 px-4 py-2 text-sm font-semibold text-neutral-800 hover:border-neutral-400"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Riwayat`);
            } else {
              return [
                createTextVNode("Riwayat")
              ];
            }
          }),
          _: 1
        }, _parent));
        if (isAdmin.value) {
          _push(ssrRenderComponent(unref(Link), {
            href: _ctx.route("dashboard"),
            class: "rounded-full bg-neutral-950 px-4 py-2 text-sm font-bold text-white"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`Dashboard`);
              } else {
                return [
                  createTextVNode("Dashboard")
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`<!--]-->`);
      } else {
        _push(`<!--[-->`);
        _push(ssrRenderComponent(unref(Link), {
          href: "/login",
          class: "rounded-full px-4 py-2 text-sm font-semibold text-neutral-700 hover:text-neutral-950"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Masuk`);
            } else {
              return [
                createTextVNode("Masuk")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(unref(Link), {
          href: "/pengajuan/riwayat",
          class: "rounded-full bg-primary-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Layanan Surat`);
            } else {
              return [
                createTextVNode("Layanan Surat")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<!--]-->`);
      }
      _push(`</div><button type="button" class="shrink-0 rounded-xl border border-neutral-300 p-3 text-neutral-800 lg:hidden"${ssrRenderAttr("aria-expanded", open.value)} aria-controls="mobile-navigation"${ssrRenderAttr("aria-label", open.value ? "Tutup menu" : "Buka menu")}><svg aria-hidden="true" class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"${ssrRenderAttr("d", open.value ? "M6 6l12 12M6 18L18 6" : "M4 6h16M4 12h16M4 18h16")}></path></svg></button></div>`);
      if (open.value) {
        _push(`<div id="mobile-navigation" class="border-t border-neutral-200 bg-white px-4 pb-5 pt-3 lg:hidden"><nav class="mx-auto grid max-w-7xl gap-1" aria-label="Navigasi mobile"><!--[-->`);
        ssrRenderList(navigation, (item) => {
          _push(ssrRenderComponent(unref(Link), {
            key: item.href,
            href: item.href,
            class: "rounded-xl px-4 py-3 text-sm font-semibold text-neutral-700 hover:bg-neutral-100",
            onClick: ($event) => open.value = false
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(item.label)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(item.label), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--><div class="mt-2 grid gap-2 border-t border-neutral-200 pt-4">`);
        if (authUser.value) {
          _push(`<!--[-->`);
          if (isAdmin.value) {
            _push(ssrRenderComponent(unref(Link), {
              href: _ctx.route("dashboard"),
              class: "rounded-xl border border-neutral-300 px-4 py-3 text-center text-sm font-semibold text-neutral-800"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`Dashboard`);
                } else {
                  return [
                    createTextVNode("Dashboard")
                  ];
                }
              }),
              _: 1
            }, _parent));
          } else {
            _push(`<!---->`);
          }
          _push(`<!--]-->`);
        } else {
          _push(`<div class="grid grid-cols-2 gap-2">`);
          _push(ssrRenderComponent(unref(Link), {
            href: _ctx.route("login"),
            class: "rounded-xl border border-neutral-300 px-4 py-3 text-center text-sm font-semibold text-neutral-800"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`Masuk`);
              } else {
                return [
                  createTextVNode("Masuk")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(ssrRenderComponent(unref(Link), {
            href: _ctx.route("register"),
            class: "rounded-xl border border-neutral-300 px-4 py-3 text-center text-sm font-semibold text-neutral-800"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`Buat akun`);
              } else {
                return [
                  createTextVNode("Buat akun")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div>`);
        }
        _push(ssrRenderComponent(unref(Link), {
          href: _ctx.route("pengajuan.riwayat"),
          class: "rounded-xl bg-primary-600 px-4 py-3 text-center text-sm font-bold text-white"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(authUser.value ? "Riwayat surat" : "Layanan Surat")}`);
            } else {
              return [
                createTextVNode(toDisplayString(authUser.value ? "Riwayat surat" : "Layanan Surat"), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></nav></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</header>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/landing/SiteHeader.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "SiteFooter",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<footer${ssrRenderAttrs(mergeProps({ class: "border-t border-white/10 bg-neutral-950 text-white" }, _attrs))}><div class="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8 lg:py-16"><div><div class="flex flex-wrap items-center gap-4">`);
      _push(ssrRenderComponent(unref(Link), {
        href: "/",
        "aria-label": "Beranda Kelurahan Tobek Godang",
        class: "inline-flex rounded-xl border border-neutral-200 bg-white px-3 py-2 shadow-sm"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img src="/tobekgodang.png" alt="Logo Tobek Godang" class="h-auto w-40 object-contain"${_scopeId}>`);
          } else {
            return [
              createVNode("img", {
                src: "/tobekgodang.png",
                alt: "Logo Tobek Godang",
                class: "h-auto w-40 object-contain"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div><p class="text-xs uppercase tracking-[0.2em] text-primary-300">Portal Resmi</p><p class="mt-1 font-bold">Kelurahan Tobek Godang</p></div></div><p class="mt-5 max-w-md text-sm leading-7 text-neutral-400">Portal informasi, pelayanan, dan pengajuan surat Kelurahan Tobek Godang yang mudah diakses warga.</p></div><div><p class="text-sm font-bold">Navigasi</p><div class="mt-4 grid gap-3 text-sm text-neutral-400">`);
      _push(ssrRenderComponent(unref(Link), {
        href: "/profil-kelurahan",
        class: "hover:text-white"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Profil Kelurahan`);
          } else {
            return [
              createTextVNode("Profil Kelurahan")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(unref(Link), {
        href: "/berita",
        class: "hover:text-white"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Berita`);
          } else {
            return [
              createTextVNode("Berita")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(unref(Link), {
        href: "/kegiatan",
        class: "hover:text-white"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Kegiatan`);
          } else {
            return [
              createTextVNode("Kegiatan")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div><p class="text-sm font-bold">Layanan</p><div class="mt-4 grid gap-3 text-sm text-neutral-400">`);
      _push(ssrRenderComponent(unref(Link), {
        href: "/#pelayanan",
        class: "hover:text-white"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Jenis Pelayanan`);
          } else {
            return [
              createTextVNode("Jenis Pelayanan")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(unref(Link), {
        href: "/login",
        class: "hover:text-white"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Masuk Warga`);
          } else {
            return [
              createTextVNode("Masuk Warga")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(unref(Link), {
        href: "/register",
        class: "hover:text-white"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Daftar Akun`);
          } else {
            return [
              createTextVNode("Daftar Akun")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div><div class="border-t border-white/10"><div class="mx-auto max-w-7xl px-4 py-5 text-xs text-neutral-500 sm:px-6 lg:px-8">© ${ssrInterpolate((/* @__PURE__ */ new Date()).getFullYear())} Kelurahan Tobek Godang</div></div></footer>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/landing/SiteFooter.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main$1 as _,
  _sfc_main as a
};
