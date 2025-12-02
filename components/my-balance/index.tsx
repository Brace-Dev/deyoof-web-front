"use client";
import { ChevronLeftCircle } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import { useState, useMemo } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Input } from "../ui/input";
import CurrentBalance from "./current-balance";
import { DataTable } from "./table";
import { getColumns, Transaction } from "./table/columns";

// Generate dummy transaction data
const generateDummyData = (): Transaction[] => {
  const transactions: Transaction[] = [];
  const dates = [
    "27 Aug 2026",
    "26 Aug 2026",
    "25 Aug 2026",
    "24 Aug 2026",
    "23 Aug 2026",
    "22 Aug 2026",
    "21 Aug 2026",
    "20 Aug 2026",
  ];

  for (let i = 0; i < 48; i++) {
    const isCredit = i % 2 === 0;
    const date = dates[i % dates.length];
    transactions.push({
      id: `txn-${i + 1}`,
      date,
      time: "9:51 AM",
      amount: 15000,
      type: isCredit ? "credit" : "debit",
      description: isCredit
        ? `شحن رصيدك 15.000 دج من حسابك`
        : `من حسابك 15.000 دج من حسابك`,
    });
  }

  return transactions;
};

export default function MyBalanceComponent() {
  const t = useTranslations();
  const locale = useLocale();
  const dir = locale === "ar" ? "rtl" : "ltr";
  const router = useRouter();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [amount, setAmount] = useState("");

  // Generate dummy data
  const data = useMemo(() => generateDummyData(), []);

  // Get columns with translations
  const columns = useMemo(() => getColumns(t), [t]);

  const handleSendRequest = () => {
    // Handle the request submission here
    console.log("Amount:", amount);
    setIsDialogOpen(false);
    // You can add API call or other logic here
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 md:gap-6 gap-4">
        <div className="lg:col-span-1 order-first md:order-last">
          <CurrentBalance balance={10000} />
        </div>
        <div className="lg:col-span-3 space-y-4">
        <DataTable columns={columns} data={data} />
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
                onChange={(e) => setAmount(e.target.value)}
                placeholder="100,000 ريال د.ج"
                className="w-full"
              />
            </div>
            <div className="flex gap-3 pt-2">
              <Button
                onClick={handleSendRequest}
                className="flex-1 bg-blue-500 hover:bg-blue-700 text-white"
              >
                {t("index.send_request")}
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
