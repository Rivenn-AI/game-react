import Swal from "sweetalert2";
import { Messages } from "./config";

const ACCENT = "#ff0a78";

export const sweetErrorHandling = async (err: any) => {
  // For an axios error, use the backend's { code, message } answer
  const error = err?.response?.data ?? err;
  const message =
    typeof error === "string" ? error : (error?.message ?? Messages.error1);
  await Swal.fire({
    icon: "error",
    text: message,
    showConfirmButton: false,
  });
};

export const sweetTopSmallSuccessAlert = async (
  msg: string,
  duration: number = 2000,
) => {
  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: duration,
    timerProgressBar: true,
  });

  await Toast.fire({
    icon: "success",
    title: msg,
  });
};

// A nicer window.confirm: resolves to true when the user confirms
export const sweetConfirm = async (
  title: string,
  confirmText: string = "Yes",
): Promise<boolean> => {
  const result = await Swal.fire({
    title,
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: "Cancel",
    confirmButtonColor: ACCENT,
    reverseButtons: true,
  });
  return result.isConfirmed;
};
