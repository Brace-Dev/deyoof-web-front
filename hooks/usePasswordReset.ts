"use client";

import { useState, useCallback } from "react";
import { toast } from "sonner";
import {
  requestPasswordReset as requestPasswordResetApi,
  verifyResetCode as verifyResetCodeApi,
  setNewPassword as setNewPasswordApi,
} from "@/components/auth/api";

export function usePasswordReset() {
  const [email, setEmail] = useState<string>("");
  const [resetToken, setResetToken] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const requestReset = useCallback(async (emailAddress: string) => {
    setIsLoading(true);
    setError(null);
    try {
      await requestPasswordResetApi({ email: emailAddress });
      setEmail(emailAddress);
      toast.success("تم إرسال رمز التحقق إلى بريدك الإلكتروني");
      return { success: true };
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "حدث خطأ أثناء إرسال رمز التحقق";
      setError(message);
      toast.error(message);
      return { success: false, error: message };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const verifyCode = useCallback(
    async (verificationCode: string) => {
      if (!email) {
        const message = "لا يوجد بريد إلكتروني للتحقق منه";
        setError(message);
        return { success: false, error: message };
      }

      setIsLoading(true);
      setError(null);
      try {
        const response = await verifyResetCodeApi({
          email,
          verification_code: verificationCode,
        });
        setResetToken(response.data.reset_token);
        toast.success("تم التحقق من الرمز بنجاح");
        return { success: true };
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "رمز التحقق غير صحيح";
        setError(message);
        toast.error(message);
        return { success: false, error: message };
      } finally {
        setIsLoading(false);
      }
    },
    [email]
  );

  const resetPassword = useCallback(
    async (newPassword: string, confirmPassword: string) => {
      if (!resetToken) {
        const message = "لم يتم التحقق من الرمز بعد";
        setError(message);
        return { success: false, error: message };
      }

      setIsLoading(true);
      setError(null);
      try {
        await setNewPasswordApi({
          reset_token: resetToken,
          new_password: newPassword,
          confirm_password: confirmPassword,
        });
        toast.success("تم تغيير كلمة المرور بنجاح");
        return { success: true };
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "حدث خطأ أثناء تغيير كلمة المرور";
        setError(message);
        toast.error(message);
        return { success: false, error: message };
      } finally {
        setIsLoading(false);
      }
    },
    [resetToken]
  );

  const resendCode = useCallback(async () => {
    if (!email) {
      const message = "لا يوجد بريد إلكتروني لإعادة الإرسال إليه";
      setError(message);
      return { success: false, error: message };
    }

    setIsLoading(true);
    setError(null);
    try {
      await requestPasswordResetApi({ email });
      toast.success("تم إرسال رمز التحقق مرة أخرى");
      return { success: true };
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "حدث خطأ أثناء إعادة الإرسال";
      setError(message);
      toast.error(message);
      return { success: false, error: message };
    } finally {
      setIsLoading(false);
    }
  }, [email]);

  const clearState = useCallback(() => {
    setEmail("");
    setResetToken("");
    setError(null);
  }, []);

  return {
    email,
    resetToken,
    isLoading,
    error,
    requestReset,
    verifyCode,
    resetPassword,
    resendCode,
    clearState,
    clearError: () => setError(null),
  };
}
