import { defineComponent, ref, computed, watch, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderAttr } from "vue/server-renderer";
import { usePage, Link } from "@inertiajs/vue3";
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "SiteHeader",
  __ssrInlineRender: true,
  setup(__props) {
    const isMobileMenuOpen = ref(false);
    const page = usePage();
    const authUser = computed(() => {
      var _a;
      return ((_a = page.props.auth) == null ? void 0 : _a.user) ?? null;
    });
    const isAdmin = computed(() => {
      var _a, _b;
      return ((_b = (_a = authUser.value) == null ? void 0 : _a.roles) == null ? void 0 : _b.includes("admin")) ?? false;
    });
    const currentPath = computed(() => page.url.split("?")[0].split("#")[0] || "/");
    watch(
      () => page.url,
      () => {
        isMobileMenuOpen.value = false;
      }
    );
    const navigationItems = computed(() => [
      { label: "Beranda", href: route("home"), matchPath: "/" },
      { label: "Profil", href: route("public.profile"), matchPath: "/profil-kelurahan" },
      { label: "Pelayanan", href: `${route("home")}#pelayanan`, matchPath: "/#pelayanan" },
      { label: "Berita", href: route("public.news"), matchPath: "/berita" },
      { label: "Kegiatan", href: route("public.activities"), matchPath: "/kegiatan" }
    ]);
    const isNavItemActive = (item) => {
      if (item.matchPath === "/#pelayanan") {
        return page.url.includes("#pelayanan");
      }
      if (item.matchPath === "/") {
        return currentPath.value === "/" && !page.url.includes("#pelayanan");
      }
      return currentPath.value.startsWith(item.matchPath);
    };
    const closeMobileMenu = () => {
      isMobileMenuOpen.value = false;
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<header${ssrRenderAttrs(mergeProps({ class: "sticky top-0 z-50 border-b border-neutral-200 bg-white/95 text-neutral-950 backdrop-blur-xl" }, _attrs))}><div class="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[88px] lg:px-8">`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("home"),
        "aria-label": "Beranda Kelurahan Tobek Godang",
        class: "flex shrink-0 items-center gap-3"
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
      ssrRenderList(navigationItems.value, (item) => {
        _push(ssrRenderComponent(unref(Link), {
          key: item.matchPath,
          href: item.href,
          "aria-current": isNavItemActive(item) ? "page" : void 0,
          class: [
            "rounded-full px-4 py-2 text-sm font-semibold transition",
            isNavItemActive(item) ? "bg-primary-50 text-primary-700" : "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950"
          ]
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
          href: _ctx.route("pengajuan.riwayat"),
          class: "rounded-full border border-neutral-300 px-4 py-2 text-sm font-semibold text-neutral-800 transition hover:border-neutral-400"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Riwayat `);
            } else {
              return [
                createTextVNode(" Riwayat ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(unref(Link), {
          href: _ctx.route("profile.edit"),
          class: "rounded-full px-3 py-2 text-sm font-semibold text-neutral-700 transition hover:bg-neutral-100 hover:text-neutral-950"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Profil `);
            } else {
              return [
                createTextVNode(" Profil ")
              ];
            }
          }),
          _: 1
        }, _parent));
        if (isAdmin.value) {
          _push(ssrRenderComponent(unref(Link), {
            href: _ctx.route("dashboard"),
            class: "rounded-full bg-neutral-950 px-4 py-2 text-sm font-bold text-white transition hover:bg-neutral-800"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` Dashboard `);
              } else {
                return [
                  createTextVNode(" Dashboard ")
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(ssrRenderComponent(unref(Link), {
          href: _ctx.route("logout"),
          method: "post",
          as: "button",
          class: "rounded-full px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 hover:text-red-700"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Keluar `);
            } else {
              return [
                createTextVNode(" Keluar ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<!--]-->`);
      } else {
        _push(`<!--[-->`);
        _push(ssrRenderComponent(unref(Link), {
          href: _ctx.route("login"),
          class: "rounded-full px-4 py-2 text-sm font-semibold text-neutral-700 transition hover:bg-neutral-100 hover:text-neutral-950"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Masuk `);
            } else {
              return [
                createTextVNode(" Masuk ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(unref(Link), {
          href: _ctx.route("register"),
          class: "rounded-full border border-neutral-300 px-4 py-2 text-sm font-semibold text-neutral-800 transition hover:border-neutral-400"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Buat Akun `);
            } else {
              return [
                createTextVNode(" Buat Akun ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(unref(Link), {
          href: _ctx.route("pengajuan.riwayat"),
          class: "rounded-full bg-primary-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-primary-700"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Layanan Surat `);
            } else {
              return [
                createTextVNode(" Layanan Surat ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<!--]-->`);
      }
      _push(`</div><button type="button" class="shrink-0 rounded-xl border border-neutral-300 p-3 text-neutral-800 lg:hidden"${ssrRenderAttr("aria-expanded", isMobileMenuOpen.value)} aria-controls="mobile-navigation"${ssrRenderAttr("aria-label", isMobileMenuOpen.value ? "Tutup menu" : "Buka menu")}><svg aria-hidden="true" class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"${ssrRenderAttr("d", isMobileMenuOpen.value ? "M6 6l12 12M6 18L18 6" : "M4 6h16M4 12h16M4 18h16")}></path></svg></button></div>`);
      if (isMobileMenuOpen.value) {
        _push(`<div id="mobile-navigation" class="border-t border-neutral-200 bg-white px-4 pb-5 pt-3 lg:hidden"><nav class="mx-auto grid max-w-7xl gap-1" aria-label="Navigasi mobile"><!--[-->`);
        ssrRenderList(navigationItems.value, (item) => {
          _push(ssrRenderComponent(unref(Link), {
            key: item.matchPath,
            href: item.href,
            "aria-current": isNavItemActive(item) ? "page" : void 0,
            class: [
              "rounded-xl px-4 py-3 text-sm font-semibold transition",
              isNavItemActive(item) ? "bg-primary-50 text-primary-700" : "text-neutral-700 hover:bg-neutral-100"
            ],
            onClick: closeMobileMenu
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
              class: "rounded-xl bg-neutral-950 px-4 py-3 text-center text-sm font-bold text-white",
              onClick: closeMobileMenu
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(` Dashboard `);
                } else {
                  return [
                    createTextVNode(" Dashboard ")
                  ];
                }
              }),
              _: 1
            }, _parent));
          } else {
            _push(`<!---->`);
          }
          _push(ssrRenderComponent(unref(Link), {
            href: _ctx.route("pengajuan.riwayat"),
            class: "rounded-xl bg-primary-600 px-4 py-3 text-center text-sm font-bold text-white",
            onClick: closeMobileMenu
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` Riwayat Surat `);
              } else {
                return [
                  createTextVNode(" Riwayat Surat ")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`<div class="grid grid-cols-2 gap-2">`);
          _push(ssrRenderComponent(unref(Link), {
            href: _ctx.route("profile.edit"),
            class: "rounded-xl border border-neutral-300 px-4 py-3 text-center text-sm font-semibold text-neutral-800",
            onClick: closeMobileMenu
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` Profil `);
              } else {
                return [
                  createTextVNode(" Profil ")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(ssrRenderComponent(unref(Link), {
            href: _ctx.route("logout"),
            method: "post",
            as: "button",
            class: "rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-center text-sm font-semibold text-red-700",
            onClick: closeMobileMenu
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` Keluar `);
              } else {
                return [
                  createTextVNode(" Keluar ")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div><!--]-->`);
        } else {
          _push(`<!--[--><div class="grid grid-cols-2 gap-2">`);
          _push(ssrRenderComponent(unref(Link), {
            href: _ctx.route("login"),
            class: "rounded-xl border border-neutral-300 px-4 py-3 text-center text-sm font-semibold text-neutral-800",
            onClick: closeMobileMenu
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` Masuk `);
              } else {
                return [
                  createTextVNode(" Masuk ")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(ssrRenderComponent(unref(Link), {
            href: _ctx.route("register"),
            class: "rounded-xl border border-neutral-300 px-4 py-3 text-center text-sm font-semibold text-neutral-800",
            onClick: closeMobileMenu
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` Buat Akun `);
              } else {
                return [
                  createTextVNode(" Buat Akun ")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div>`);
          _push(ssrRenderComponent(unref(Link), {
            href: _ctx.route("pengajuan.riwayat"),
            class: "rounded-xl bg-primary-600 px-4 py-3 text-center text-sm font-bold text-white",
            onClick: closeMobileMenu
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` Layanan Surat `);
              } else {
                return [
                  createTextVNode(" Layanan Surat ")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`<!--]-->`);
        }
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
    const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<footer${ssrRenderAttrs(mergeProps({ class: "border-t border-white/10 bg-neutral-950 text-white" }, _attrs))}><div class="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8 lg:py-16"><div><div class="flex flex-wrap items-center gap-4">`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("home"),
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
      _push(`<div><p class="text-xs uppercase tracking-[0.2em] text-primary-300">Portal Resmi</p><p class="mt-1 font-bold">Kelurahan Tobek Godang</p></div></div><p class="mt-5 max-w-md text-sm leading-7 text-neutral-400"> Portal informasi, pelayanan, dan pengajuan surat Kelurahan Tobek Godang yang mudah diakses warga. </p></div><div><p class="text-sm font-bold">Navigasi</p><div class="mt-4 grid gap-3 text-sm text-neutral-400">`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("public.profile"),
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
        href: _ctx.route("public.news"),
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
        href: _ctx.route("public.activities"),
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
        href: `${_ctx.route("home")}#pelayanan`,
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
        href: _ctx.route("login"),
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
        href: _ctx.route("register"),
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
      _push(`</div></div></div><div class="border-t border-white/10"><div class="mx-auto max-w-7xl px-4 py-5 text-xs text-neutral-500 sm:px-6 lg:px-8"> © ${ssrInterpolate(unref(currentYear))} Kelurahan Tobek Godang </div></div></footer>`);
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
