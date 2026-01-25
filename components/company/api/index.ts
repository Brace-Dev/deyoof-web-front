import { api } from "@/lib/api";
import type {
  CompanyProfileResponse,
  CompanyBalanceResponse,
  TransactionsResponse,
  ChargeBalanceRequest,
  ChargeBalanceResponse,
  ReservationsResponse,
  UpdateProfileRequest,
  UpdateProfileResponse,
  VerifyEmailChangeRequest,
  VerifyEmailChangeResponse,
} from "@/types/company";

export async function getCompanyProfile() {
  return api.get<CompanyProfileResponse>("auth/company/profile");
}

export async function getCompanyBalance() {
  return api.get<CompanyBalanceResponse>("auth/company/balance");
}

export async function getTransactions(params?: { page?: number; limit?: number }) {
  return api.get<TransactionsResponse>("auth/company/transactions", { params });
}

export async function chargeBalance(data: ChargeBalanceRequest) {
  return api.post<ChargeBalanceResponse>("auth/company/balance/topup", data);
}

export async function getReservations(params?: { page?: number; limit?: number }) {
  return api.get<ReservationsResponse>("auth/company/reservations", { params });
}

export async function updateCompanyProfile(data: UpdateProfileRequest) {
  const formData = new FormData();

  if (data.logo) formData.append("logo", data.logo);
  if (data.first_name) formData.append("first_name", data.first_name);
  if (data.last_name) formData.append("last_name", data.last_name);
  if (data.name) formData.append("name", data.name);
  if (data.phone) formData.append("phone", data.phone);
  if (data.email) formData.append("email", data.email);
  if (data.password) formData.append("password", data.password);

  return api.post<UpdateProfileResponse>("auth/company/profile/update", formData);
}

export async function verifyEmailChange(data: VerifyEmailChangeRequest) {
  return api.post<VerifyEmailChangeResponse>("auth/company/verify-email-change", data);
}
