import { api } from "@/lib/api";
import type {
  CreateReservationRequest,
  CreateReservationResponse,
  GetReservationResponse,
} from "@/types/reservation";

export async function createReservation(data: CreateReservationRequest) {
  return api.post<CreateReservationResponse>(
    "reservations/create",
    data as unknown as Record<string, unknown>,
  );
}

export async function getReservation(id: string) {
  return api.get<GetReservationResponse>(`auth/company/${id}/reservations`);
}
