import { defineComponent, getCurrentInstance, computed, ref, watch, nextTick, onMounted, onUnmounted, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderClass, ssrRenderAttr, ssrRenderSlot } from "vue/server-renderer";
const focusableSelector = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "BaseModal",
  __ssrInlineRender: true,
  props: {
    show: { type: Boolean },
    maxWidth: { default: "lg" },
    closeable: { type: Boolean, default: true },
    titleId: {}
  },
  emits: ["update:show", "close"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const instance = getCurrentInstance();
    const modalTitleId = computed(() => props.titleId || `base-modal-title-${(instance == null ? void 0 : instance.uid) ?? 0}`);
    const dialogPanelRef = ref(null);
    let previouslyFocusedElement = null;
    let previousBodyOverflow = "";
    let hasLockedBody = false;
    const lockBodyScroll = () => {
      if (typeof document === "undefined" || hasLockedBody) {
        return;
      }
      previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      hasLockedBody = true;
    };
    const unlockBodyScroll = () => {
      if (typeof document === "undefined" || !hasLockedBody) {
        return;
      }
      document.body.style.overflow = previousBodyOverflow;
      hasLockedBody = false;
    };
    const close = () => {
      if (!props.closeable) {
        return;
      }
      emit("update:show", false);
      emit("close");
    };
    const trapFocus = (event) => {
      if (!dialogPanelRef.value) {
        return;
      }
      const focusableElements = Array.from(
        dialogPanelRef.value.querySelectorAll(focusableSelector)
      ).filter((element) => element.offsetParent !== null);
      if (focusableElements.length === 0) {
        event.preventDefault();
        dialogPanelRef.value.focus();
        return;
      }
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;
      if (event.shiftKey) {
        if (!activeElement || activeElement === firstElement || !dialogPanelRef.value.contains(activeElement)) {
          event.preventDefault();
          lastElement.focus();
        }
      } else if (!activeElement || activeElement === lastElement || !dialogPanelRef.value.contains(activeElement)) {
        event.preventDefault();
        firstElement.focus();
      }
    };
    const handleKeydown = (event) => {
      if (!props.show) {
        return;
      }
      if (event.key === "Escape" && props.closeable) {
        event.preventDefault();
        close();
        return;
      }
      if (event.key === "Tab") {
        trapFocus(event);
      }
    };
    watch(
      () => props.show,
      (isOpen) => {
        var _a;
        if (typeof document === "undefined") {
          return;
        }
        if (isOpen) {
          previouslyFocusedElement = document.activeElement;
          lockBodyScroll();
          nextTick(() => {
            var _a2;
            const firstFocusable = dialogPanelRef.value ? Array.from(dialogPanelRef.value.querySelectorAll(focusableSelector)).find(
              (element) => element.offsetParent !== null
            ) : void 0;
            if (firstFocusable) {
              firstFocusable.focus();
            } else {
              (_a2 = dialogPanelRef.value) == null ? void 0 : _a2.focus();
            }
          });
        } else {
          unlockBodyScroll();
          (_a = previouslyFocusedElement == null ? void 0 : previouslyFocusedElement.focus) == null ? void 0 : _a.call(previouslyFocusedElement);
          previouslyFocusedElement = null;
        }
      },
      { immediate: true }
    );
    onMounted(() => {
      document.addEventListener("keydown", handleKeydown);
    });
    onUnmounted(() => {
      document.removeEventListener("keydown", handleKeydown);
      unlockBodyScroll();
    });
    const maxWidthClass = computed(() => {
      const sizes = {
        sm: "max-w-sm",
        md: "max-w-md",
        lg: "max-w-lg",
        xl: "max-w-xl",
        "2xl": "max-w-2xl",
        "4xl": "max-w-4xl"
      };
      return sizes[props.maxWidth];
    });
    return (_ctx, _push, _parent, _attrs) => {
      if (__props.show) {
        _push(`<div${ssrRenderAttrs(mergeProps({
          class: "fixed inset-0 z-50 flex items-center justify-center p-4",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": _ctx.$slots.header ? modalTitleId.value : void 0
        }, _attrs))}><div class="fixed inset-0 bg-neutral-950/50 backdrop-blur-sm" aria-hidden="true"></div><div tabindex="-1" class="${ssrRenderClass([
          "relative z-10 flex max-h-[90vh] w-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-xl focus:outline-none",
          maxWidthClass.value
        ])}">`);
        if (_ctx.$slots.header) {
          _push(`<div class="flex shrink-0 items-start justify-between gap-4 border-b border-neutral-100 px-6 py-4"><div${ssrRenderAttr("id", modalTitleId.value)} class="min-w-0 flex-1">`);
          ssrRenderSlot(_ctx.$slots, "header", {}, null, _push, _parent);
          _push(`</div>`);
          if (__props.closeable) {
            _push(`<button type="button" class="shrink-0 rounded-lg p-1 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700" aria-label="Tutup dialog"><svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="overflow-y-auto px-6 py-5">`);
        ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
        _push(`</div>`);
        if (_ctx.$slots.footer) {
          _push(`<div class="flex shrink-0 flex-wrap justify-end gap-3 border-t border-neutral-100 bg-neutral-50 px-6 py-4">`);
          ssrRenderSlot(_ctx.$slots, "footer", {}, null, _push, _parent);
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/ui/BaseModal.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as _
};
