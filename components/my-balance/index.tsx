"use client";
import { ChevronLeftCircle, RefreshCw } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import { useState, useMemo, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Input } from "../ui/input";
import CurrentBalance from "./current-balance";
import { DataTable } from "./table";
import { getColumns } from "./table/columns";
import { useTransactions } from "@/hooks";
import { toast } from "sonner";
import { BalanceTableSkeleton, CurrentBalanceSkeleton } from "./skeleton";
import { Alert, AlertDescription } from "../ui/alert";
import Image from "next/image";

export default function MyBalanceComponent() {
  const t = useTranslations();
  const locale = useLocale();
  const dir = locale === "ar" ? "rtl" : "ltr";
  const router = useRouter();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");

  // Use transactions hook
  const {
    transactions,
    currentBalance,
    isLoading,
    isError,
    // error,
    pagination,
    setPage,
    requestTopup,
    isTopupLoading,
    topupError,
    refetch,
  } = useTransactions();

  // Get columns with translations and locale
  const columns = useMemo(() => getColumns(t), [t]);

  // Show toast on topup error
  useEffect(() => {
    if (topupError) {
      toast.error(t("index.topup_failed"));
    }
  }, [topupError, t]);

  const handleSendRequest = async () => {
    const amountValue = parseFloat(amount.replace(/,/g, ""));
    if (isNaN(amountValue) || amountValue <= 0) {
      toast.error(t("index.invalid_amount"));
      return;
    }

    const success = await requestTopup({
      amount: amountValue,
      reason: reason || t("index.balance_topup_request"),
    });

    if (success) {
      toast.success(t("index.topup_request_sent"));
      setIsDialogOpen(false);
      setAmount("");
      setReason("");
    }
  };

  const formatNumber = (value: string) => {
    // Remove all non-digits
    const digits = value.replace(/\D/g, "");
    // Add commas every 3 digits
    return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };
  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ChevronLeftCircle
            onClick={() => router.back()}
            className="rtl:rotate-180 cursor-pointer fill-gray-500 text-black/50 size-7"
          />
          <h2 className="md:text-2xl text-lg font-bold">
            {t("index.my_balance")}
          </h2>
        </div>
        <div>
          <Button
            className="bg-blue-500 hover:bg-blue-700"
            onClick={() => setIsDialogOpen(true)}
          >
            {t("index.order_balance")}
          </Button>
        </div>
      </div>

      {/* Error State */}
      {isError && (
        <Alert variant="destructive" className="mb-6">
          <AlertDescription className="flex items-center justify-between">
            <span>{t("index.fetch_error")}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => refetch()}
              className="flex items-center gap-2"
            >
              <RefreshCw className="h-4 w-4" />
              {t("index.retry")}
            </Button>
          </AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 md:gap-6 gap-4">
        <div className="lg:col-span-1 order-first md:order-last relative overflow-hidden">
          <Image
            src="/imgs/balance-bg.svg"
            alt="Balance Background"
            width={200}
            height={200}
            className=" object-contain absolute z-10 w-full"
          />
          <div className="z-50 sm:max-w-80 max-w-64 mx-auto">
            {isLoading ? (
              <CurrentBalanceSkeleton />
            ) : (
              <CurrentBalance balance={currentBalance} locale={locale} />
            )}
          </div>
        </div>
        <div className="lg:col-span-3 space-y-4">
          {isLoading ? (
            <BalanceTableSkeleton />
          ) : (
            <DataTable
              columns={columns}
              data={transactions}
              pagination={pagination}
              onPageChange={setPage}
              isLoading={isLoading}
            />
          )}
        </div>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md" dir={dir}>
          <DialogHeader>
            <DialogTitle className="text-start">
              {t("index.request_balance_charge")}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                {t("index.amount")}
              </label>
              <Input
                type="text"
                value={amount}
                onChange={(e) => {
                  const formatted = formatNumber(e.target.value);
                  setAmount(formatted);
                }}
                placeholder="100,000"
                className="w-full"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                {t("index.reason")}
              </label>
              <Input
                type="text"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder={t("index.reason_placeholder")}
                className="w-full"
              />
            </div>
            <div className="flex gap-3 pt-2">
              <Button
                onClick={handleSendRequest}
                disabled={isTopupLoading}
                className="flex-1 bg-blue-500 hover:bg-blue-700 text-white"
              >
                {isTopupLoading ? t("index.sending") : t("index.send_request")}
              </Button>
              <Button
                onClick={() => setIsDialogOpen(false)}
                variant="ghost"
                className="flex-1"
              >
                {t("index.close")}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
