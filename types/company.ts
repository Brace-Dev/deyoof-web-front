import type { ApiResponseBase, Pagination } from "./global";

// Company User (from profile response)
export interface CompanyUser {
  id: number;
  name: string;
  email: string;
  phone: string;
  company_type: string;
  is_verified: boolean;
  balance: number;
  credit_limit: number;
  available_credit: number;
  currency: string;
  logo: string;
  payment_terms: string;
  created_date: string;
}

// Transaction (from API response)
export interface Transaction {
  id: number;
  amount: number;
  transaction_type: "topup" | "debit";
  reason: string;
  balance_before: number;
  balance_after?: number;
  state: "draft" | "approved" | "rejected";
  date: string;
  created_date: string;
}

// Room in reservation
export interface ReservationRoom {
  id: number;
  room_id: number;
  name: string;
  quantity: number;
  price_per_night: number;
}

// Reservation (from API response)
export interface Reservation {
  id: number;
  hotel_name: string;
  rooms: ReservationRoom[];
  check_in_date: string;
  check_out_date: string;
  amount: number;
  state: "confirmed" | "pending" | "cancelled";
  created_date: string;
  hotel_id: number;
  company_user: string;
  phone: string;
  email: string;
  customer: { id: number; name: string; email: string; phone: string };
  nights: 1;
}

// API Response types
export interface CompanyProfileResponse extends ApiResponseBase {
  data: {
    user_type: string;
    user_id: number;
    company_user: CompanyUser;
  };
}

export interface CompanyBalanceResponse extends ApiResponseBase {
  data: {
    company_user: Pick<
      CompanyUser,
      | "id"
      | "name"
      | "balance"
      | "credit_limit"
      | "available_credit"
      | "currency"
    >;
    transactions: Transaction[];
  };
}

export interface TransactionsResponse extends ApiResponseBase {
  data: {
    transactions: Transaction[];
    current_balance: number;
    pagination: Pagination;
  };
}

export interface ChargeBalanceRequest {
  amount: number;
  reason: string;
  [key: string]: unknown;
}

export interface ChargeBalanceResponse extends ApiResponseBase {
  data: {
    transaction_id: number;
    transaction: Transaction;
  };
}

export interface ReservationsResponse extends ApiResponseBase {
  data: {
    reservations: Reservation[];
    pagination: Pagination;
  };
}

// Update Profile Request/Response
export interface UpdateProfileRequest {
  logo?: File;
  first_name?: string;
  last_name?: string;
  name?: string;
  phone?: string;
  email?: string;
  password?: string;
}

export interface UpdateProfileResponse extends ApiResponseBase {
  data: {
    company_user: CompanyUser;
  };
}

// Verify Email Change Request/Response
export interface VerifyEmailChangeRequest {
  email: string;
  verification_code: string;
  [key: string]: unknown;
}

export interface VerifyEmailChangeResponse extends ApiResponseBase {
  data: {
    company_user: CompanyUser;
  };
}
