export const queryKeys = {
  transactions: (page: number) => ["transactions", page] as const,
  companyBalance: ["company-balance"] as const,
  reservation: (id: string) => ["reservation", id] as const,
  reservations: (page: number) => ["reservations", page] as const,
};
