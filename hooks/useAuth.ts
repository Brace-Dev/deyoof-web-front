"use client";

import { useState, useCallback } from "react";
import { useRouter } from "@/navigation";
import { toast } from "sonner";
import {
  login as loginApi,
  register as registerApi,
  verifyEmail as verifyEmailApi,
  resendVerification as resendVerificationApi,
} from "@/components/auth/api";
import { useAuthActions, usePendingVerification } from "@/lib/auth-store";

export function useAuth() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const {
    login: storeLogin,
    logout: storeLogout,
    setPendingVerification,
    clearPendingVerification,
  } = useAuthActions();
  const pendingVerification = usePendingVerification();

  const login = useCallback(
    async (email: string, password: string) => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await loginApi({ email, password });
        storeLogin(response.data.user, response.data.tokens);
        toast.success("تم تسجيل الدخول بنجاح");
        router.push("/");
        return { success: true };
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "حدث خطأ أثناء تسجيل الدخول";
        setError(message);
        return { success: false, error: message };
      } finally {
        setIsLoading(false);
      }
    },
    [storeLogin, router],
  );

  const register = useCallback(
    async (data: FormData) => {
      setIsLoading(true);
      setError(null);
      try {
        await registerApi(data);
        const email = data.get("email") as string;
        setPendingVerification(email);
        toast.success("تم إرسال رمز التحقق إلى بريدك الإلكتروني");
        return { success: true };
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "حدث خطأ أثناء التسجيل";
        setError(message);
        return { success: false, error: message };
      } finally {
        setIsLoading(false);
      }
    },
    [setPendingVerification],
  );

  const verifyEmail = useCallback(
    async (verificationCode: string) => {
      if (!pendingVerification?.email) {
        const message = "لا يوجد بريد إلكتروني للتحقق منه";
        setError(message);
        return { success: false, error: message };
      }

      setIsLoading(true);
      setError(null);
      try {
        await verifyEmailApi({
          email: pendingVerification.email,
          verification_code: verificationCode,
        });
        clearPendingVerification();
        toast.success("تم التحقق من البريد الإلكتروني بنجاح");
        return { success: true };
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "حدث خطأ أثناء التحقق";
        setError(message);
        return { success: false, error: message };
      } finally {
        setIsLoading(false);
      }
    },
    [pendingVerification, clearPendingVerification],
  );

  const resendVerification = useCallback(async () => {
    if (!pendingVerification?.email) {
      const message = "لا يوجد بريد إلكتروني لإعادة الإرسال إليه";
      setError(message);
      return { success: false, error: message };
    }

    setIsLoading(true);
    setError(null);
    try {
      await resendVerificationApi({ email: pendingVerification.email });
      toast.success("تم إرسال رمز التحقق مرة أخرى");
      return { success: true };
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "حدث خطأ أثناء إعادة الإرسال";
      setError(message);
      return { success: false, error: message };
    } finally {
      setIsLoading(false);
    }
  }, [pendingVerification]);

  const logout = useCallback(() => {
    storeLogout();
    router.push("/");
    toast.success("تم تسجيل الخروج بنجاح");
  }, [storeLogout, router]);

  return {
    login,
    register,
    verifyEmail,
    resendVerification,
    logout,
    isLoading,
    error,
    clearError: () => setError(null),
  };
}
