export interface CreateReservationRequest {
  hotel_id: number;
  // client_name: string;
  client_email: string;
  client_phone: string;
  customers?: { name: string }[];
  rooms: Array<{ id: number; quantity: number }>;
  nights: number;
  check_in_date: string;
  check_out_date: string;
}

export interface ReservationRoom {
  id: number;
  room_id: number;
  quantity: number;
  price_per_night: number;
  subtotal: number;
}

export interface ReservationHotel {
  id: number;
  name: string;
  address: string;
  city: string;
}

export interface ReservationData {
  id: number;
  name: string;
  hotel: ReservationHotel;
  rooms: ReservationRoom[];
  check_in_date: string;
  check_out_date: string;
  nights: number;
  total_amount: number;
  state: "confirmed" | "pending" | "cancelled";
  payment_status: string;
  customer: {
    id: number;
    name: string;
    email: string;
    phone: string;
    family: { name: string }[];
  };
}

export interface CreateReservationResponse {
  success: boolean;
  message: string;
  data: {
    reservation_id: number;
    reservation: ReservationData;
  };
}

// Single reservation details response (from auth/company/{id}/reservations)
export interface ReservationDetailsRoom {
  id: number;
  room_id: number;
  name: string;
  quantity: number;
  price_per_night: number;
}

export interface ReservationDetails {
  id: number;
  hotel_name: string;
  hotel_id: number;
  company_user: string;
  rooms: ReservationDetailsRoom[];
  check_in_date: string;
  check_out_date: string;
  nights: number;
  amount: number;
  state: string;
  phone: string;
  email: string;
  created_date: string;
  hotel_address: string;
  customer: {
    id: number;
    name: string;
    email: string;
    phone: string;
    family: { name: string }[];
  };
}

export interface GetReservationResponse {
  success: boolean;
  message: string;
  data: {
    reservation: ReservationDetails;
  };
}
