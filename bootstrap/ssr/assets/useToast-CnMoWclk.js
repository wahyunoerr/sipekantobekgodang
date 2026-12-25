import Swal from "sweetalert2";
const defaultOptions = {
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 3e3,
  timerProgressBar: true
};
function useToast() {
  function show(options) {
    return Swal.fire({
      ...defaultOptions,
      ...options
    });
  }
  function success(text, title = "Berhasil") {
    return show({ icon: "success", title, text });
  }
  function error(text, title = "Terjadi kesalahan") {
    return show({ icon: "error", title, text, timer: 5e3 });
  }
  function warning(text, title = "Peringatan") {
    return show({ icon: "warning", title, text, timer: 4e3 });
  }
  function info(text, title = "Informasi") {
    return show({ icon: "info", title, text });
  }
  function confirm(options) {
    return Swal.fire({
      title: options.title,
      text: options.text,
      icon: options.icon ?? "question",
      showCancelButton: true,
      confirmButtonText: options.confirmButtonText ?? "Ya",
      cancelButtonText: options.cancelButtonText ?? "Batal",
      confirmButtonColor: "#4f46e5",
      cancelButtonColor: "#6b7280",
      reverseButtons: true
    });
  }
  function loading(title = "Memproses...") {
    Swal.fire({
      title,
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading()
    });
  }
  function close() {
    Swal.close();
  }
  return {
    show,
    success,
    error,
    warning,
    info,
    confirm,
    loading,
    close
  };
}
const toast = useToast();
export {
  toast as t,
  useToast as u
};
