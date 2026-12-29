import { defineComponent, ref, computed, watch, onUnmounted, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, useSSRContext, reactive } from "vue";
import { ssrRenderAttrs, ssrRenderTeleport, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderAttr, ssrRenderClass, ssrRenderSlot } from "vue/server-renderer";
import { usePage, Link } from "@inertiajs/vue3";
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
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
    const unreadNotificationsCount = computed(() => {
      var _a;
      return ((_a = authUser.value) == null ? void 0 : _a.unread_notifications_count) ?? 0;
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
      { label: "Formulir", href: route("public.formulir-pengantar"), matchPath: "/formulir-pengantar" },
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
    const handleEscapeKey = (event) => {
      if (event.key === "Escape") {
        closeMobileMenu();
      }
    };
    watch(isMobileMenuOpen, (isOpen) => {
      if (typeof document === "undefined") {
        return;
      }
      if (isOpen) {
        document.addEventListener("keydown", handleEscapeKey);
      } else {
        document.removeEventListener("keydown", handleEscapeKey);
      }
    });
    onUnmounted(() => {
      if (typeof document !== "undefined") {
        document.removeEventListener("keydown", handleEscapeKey);
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<header${ssrRenderAttrs(mergeProps({ class: "print:hidden sticky top-0 z-50 border-b border-neutral-200 bg-white/95 text-neutral-950 backdrop-blur-xl" }, _attrs))}>`);
      ssrRenderTeleport(_push, (_push2) => {
        if (isMobileMenuOpen.value) {
          _push2(`<button type="button" aria-label="Tutup menu" class="fixed inset-0 z-40 bg-neutral-950/30 lg:hidden"></button>`);
        } else {
          _push2(`<!---->`);
        }
      }, "body", false, _parent);
      _push(`<div class="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[88px] lg:px-8">`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("home"),
        "aria-label": "Beranda Kelurahan Tobekgodang",
        class: "flex shrink-0 items-center gap-3"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img src="/tobekgodang.png" alt="Logo Kelurahan Tobekgodang" class="h-auto w-28 object-contain sm:w-32"${_scopeId}>`);
          } else {
            return [
              createVNode("img", {
                src: "/tobekgodang.png",
                alt: "Logo Kelurahan Tobekgodang",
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
          href: _ctx.route("notifications.index"),
          class: "relative flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-700 transition hover:bg-neutral-100 hover:text-primary-700",
          "aria-label": unreadNotificationsCount.value > 0 ? `Notifikasi (${unreadNotificationsCount.value} belum dibaca)` : "Notifikasi"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"${_scopeId}></path></svg>`);
              if (unreadNotificationsCount.value > 0) {
                _push2(`<span class="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1 text-[11px] font-bold text-white"${_scopeId}>${ssrInterpolate(unreadNotificationsCount.value > 9 ? "9+" : unreadNotificationsCount.value)}</span>`);
              } else {
                _push2(`<!---->`);
              }
            } else {
              return [
                (openBlock(), createBlock("svg", {
                  class: "h-5 w-5",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24",
                  "aria-hidden": "true"
                }, [
                  createVNode("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "2",
                    d: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                  })
                ])),
                unreadNotificationsCount.value > 0 ? (openBlock(), createBlock("span", {
                  key: 0,
                  class: "absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1 text-[11px] font-bold text-white"
                }, toDisplayString(unreadNotificationsCount.value > 9 ? "9+" : unreadNotificationsCount.value), 1)) : createCommentVNode("", true)
              ];
            }
          }),
          _: 1
        }, _parent));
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
          href: `${_ctx.route("home")}#pelayanan`,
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
      _push(`</div><div class="flex items-center gap-2 lg:hidden">`);
      if (authUser.value) {
        _push(ssrRenderComponent(unref(Link), {
          href: _ctx.route("notifications.index"),
          class: "relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-neutral-300 text-neutral-800",
          "aria-label": unreadNotificationsCount.value > 0 ? `Notifikasi (${unreadNotificationsCount.value} belum dibaca)` : "Notifikasi"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"${_scopeId}></path></svg>`);
              if (unreadNotificationsCount.value > 0) {
                _push2(`<span class="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1 text-[11px] font-bold text-white"${_scopeId}>${ssrInterpolate(unreadNotificationsCount.value > 9 ? "9+" : unreadNotificationsCount.value)}</span>`);
              } else {
                _push2(`<!---->`);
              }
            } else {
              return [
                (openBlock(), createBlock("svg", {
                  class: "h-5 w-5",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24",
                  "aria-hidden": "true"
                }, [
                  createVNode("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "2",
                    d: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                  })
                ])),
                unreadNotificationsCount.value > 0 ? (openBlock(), createBlock("span", {
                  key: 0,
                  class: "absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1 text-[11px] font-bold text-white"
                }, toDisplayString(unreadNotificationsCount.value > 9 ? "9+" : unreadNotificationsCount.value), 1)) : createCommentVNode("", true)
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`<button type="button" class="shrink-0 rounded-xl border border-neutral-300 p-3 text-neutral-800"${ssrRenderAttr("aria-expanded", isMobileMenuOpen.value)} aria-controls="mobile-navigation"${ssrRenderAttr("aria-label", isMobileMenuOpen.value ? "Tutup menu" : "Buka menu")}><svg aria-hidden="true" class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"${ssrRenderAttr("d", isMobileMenuOpen.value ? "M6 6l12 12M6 18L18 6" : "M4 6h16M4 12h16M4 18h16")}></path></svg></button></div></div>`);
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
          _push(ssrRenderComponent(unref(Link), {
            href: _ctx.route("notifications.index"),
            class: "flex items-center justify-center gap-2 rounded-xl border border-neutral-300 px-4 py-3 text-center text-sm font-semibold text-neutral-800",
            onClick: closeMobileMenu
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<span${_scopeId}>Notifikasi</span>`);
                if (unreadNotificationsCount.value > 0) {
                  _push2(`<span class="inline-flex rounded-full bg-red-500 px-2 py-0.5 text-xs font-bold text-white"${_scopeId}>${ssrInterpolate(unreadNotificationsCount.value > 9 ? "9+" : unreadNotificationsCount.value)}</span>`);
                } else {
                  _push2(`<!---->`);
                }
              } else {
                return [
                  createVNode("span", null, "Notifikasi"),
                  unreadNotificationsCount.value > 0 ? (openBlock(), createBlock("span", {
                    key: 0,
                    class: "inline-flex rounded-full bg-red-500 px-2 py-0.5 text-xs font-bold text-white"
                  }, toDisplayString(unreadNotificationsCount.value > 9 ? "9+" : unreadNotificationsCount.value), 1)) : createCommentVNode("", true)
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
            href: `${_ctx.route("home")}#pelayanan`,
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
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/landing/SiteHeader.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "SiteFooter",
  __ssrInlineRender: true,
  setup(__props) {
    const page = usePage();
    const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
    const authUser = computed(() => {
      var _a;
      return ((_a = page.props.auth) == null ? void 0 : _a.user) ?? null;
    });
    const kelurahan = computed(() => {
      return page.props.kelurahan ?? {};
    });
    const hasContactInfo = computed(() => {
      var _a, _b, _c, _d;
      return Boolean(
        ((_a = kelurahan.value.address) == null ? void 0 : _a.trim()) || ((_b = kelurahan.value.hours) == null ? void 0 : _b.trim()) || ((_c = kelurahan.value.phone) == null ? void 0 : _c.trim()) || ((_d = kelurahan.value.email) == null ? void 0 : _d.trim())
      );
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d;
      _push(`<footer${ssrRenderAttrs(mergeProps({ class: "print:hidden border-t border-white/10 bg-neutral-950 text-white" }, _attrs))}><div class="${ssrRenderClass([
        "mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:px-8 lg:py-16",
        hasContactInfo.value ? "md:grid-cols-[1.4fr_1fr_1fr_1.1fr]" : "md:grid-cols-[1.4fr_1fr_1fr]"
      ])}"><div><div class="flex flex-wrap items-center gap-4">`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("home"),
        "aria-label": "Beranda Kelurahan Tobekgodang",
        class: "inline-flex rounded-xl border border-neutral-200 bg-white px-3 py-2 shadow-sm"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img src="/tobekgodang.png" alt="Logo Tobekgodang" class="h-auto w-40 object-contain"${_scopeId}>`);
          } else {
            return [
              createVNode("img", {
                src: "/tobekgodang.png",
                alt: "Logo Tobekgodang",
                class: "h-auto w-40 object-contain"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div><p class="text-xs uppercase tracking-[0.2em] text-primary-300">Portal Resmi</p><p class="mt-1 font-bold">Kelurahan Tobekgodang</p></div></div><p class="mt-5 max-w-md text-sm leading-7 text-neutral-400"> Portal informasi, pelayanan, dan pengajuan surat Kelurahan Tobekgodang yang mudah diakses warga. </p></div><div><p class="text-sm font-bold">Navigasi</p><div class="mt-4 grid gap-3 text-sm text-neutral-400">`);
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
      if (!authUser.value) {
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
      } else {
        _push(`<!---->`);
      }
      if (!authUser.value) {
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
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div>`);
      if (hasContactInfo.value) {
        _push(`<div><p class="text-sm font-bold">Kontak Kelurahan</p><dl class="mt-4 grid gap-2.5 text-sm text-neutral-400">`);
        if ((_a = kelurahan.value.address) == null ? void 0 : _a.trim()) {
          _push(`<div><dt class="sr-only">Alamat</dt><dd>${ssrInterpolate(kelurahan.value.address)}</dd></div>`);
        } else {
          _push(`<!---->`);
        }
        if ((_b = kelurahan.value.hours) == null ? void 0 : _b.trim()) {
          _push(`<div><dt class="sr-only">Jam layanan</dt><dd>${ssrInterpolate(kelurahan.value.hours)}</dd></div>`);
        } else {
          _push(`<!---->`);
        }
        if ((_c = kelurahan.value.phone) == null ? void 0 : _c.trim()) {
          _push(`<div><dt class="sr-only">Telepon</dt><dd>${ssrInterpolate(kelurahan.value.phone)}</dd></div>`);
        } else {
          _push(`<!---->`);
        }
        if ((_d = kelurahan.value.email) == null ? void 0 : _d.trim()) {
          _push(`<div><dt class="sr-only">Email</dt><dd class="break-all">${ssrInterpolate(kelurahan.value.email)}</dd></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</dl></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="border-t border-white/10"><div class="mx-auto max-w-7xl px-4 py-5 text-xs text-neutral-500 sm:px-6 lg:px-8"> © ${ssrInterpolate(unref(currentYear))} Kelurahan Tobekgodang </div></div></footer>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/landing/SiteFooter.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "PortalLayout",
  __ssrInlineRender: true,
  props: {
    fullBleed: { type: Boolean, default: false }
  },
  setup(__props) {
    const props = __props;
    const page = usePage();
    const dismissedFlash = reactive({
      success: false,
      info: false,
      error: false
    });
    const flash = computed(() => {
      return page.props.flash ?? {};
    });
    watch(
      () => page.props.flash,
      () => {
        dismissedFlash.success = false;
        dismissedFlash.info = false;
        dismissedFlash.error = false;
      }
    );
    const visibleSuccess = computed(() => dismissedFlash.success ? null : flash.value.success);
    const visibleInfo = computed(() => dismissedFlash.info ? null : flash.value.info);
    const visibleError = computed(() => dismissedFlash.error ? null : flash.value.error);
    computed(() => page.url.split("?")[0]);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex min-h-screen flex-col bg-surface-50 text-neutral-900" }, _attrs))}>`);
      _push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
      _push(`<main class="${ssrRenderClass(
        props.fullBleed ? "w-full min-w-0 flex-1 overflow-x-hidden" : "mx-auto w-full min-w-0 max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-10 lg:px-8"
      )}">`);
      if (visibleSuccess.value || visibleInfo.value || visibleError.value) {
        _push(`<div class="${ssrRenderClass(
          props.fullBleed ? "print:hidden mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8" : "print:hidden"
        )}">`);
        if (visibleSuccess.value) {
          _push(`<div role="status" class="mb-6 flex items-start justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"><span>${ssrInterpolate(visibleSuccess.value)}</span><button type="button" class="shrink-0 rounded p-0.5 text-emerald-700 hover:bg-emerald-100" aria-label="Tutup pesan sukses"><svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button></div>`);
        } else {
          _push(`<!---->`);
        }
        if (visibleInfo.value) {
          _push(`<div role="status" class="mb-6 flex items-start justify-between gap-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-900"><span>${ssrInterpolate(visibleInfo.value)}</span><button type="button" class="shrink-0 rounded p-0.5 text-sky-700 hover:bg-sky-100" aria-label="Tutup pesan informasi"><svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button></div>`);
        } else {
          _push(`<!---->`);
        }
        if (visibleError.value) {
          _push(`<div role="alert" class="mb-6 flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"><span>${ssrInterpolate(visibleError.value)}</span><button type="button" class="shrink-0 rounded p-0.5 text-red-700 hover:bg-red-100" aria-label="Tutup pesan kesalahan"><svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div></main>`);
      _push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Layouts/PortalLayout.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as _
};
