import { api } from "@/lib/api";
import type {
  HotelsResponse,
  HotelsSearchParams,
  HotelDetailsResponse,
  FacilitiesResponse,
  DestinationsResponse,
} from "@/types/hotel";
import type { MarketingContentResponse } from "@/types/marketing";
import type { SystemSettingsResponse } from "@/types/system-settings";

export async function getHotels(params?: HotelsSearchParams) {
  return api.get<HotelsResponse>("hotels", { params });
}

// Add an interface for the optional parameters
export interface HotelRequestParams {
  date_from?: string | null;
  date_to?: string | null;
}

export async function getHotel(id: number, params?: HotelRequestParams) {
  // Use URLSearchParams to handle the query string construction cleanly
  const queryParams = new URLSearchParams();

  if (params?.date_from) queryParams.set("date_from", params.date_from);
  if (params?.date_to) queryParams.set("date_to", params.date_to);

  const queryString = queryParams.toString();
  const url = `hotels/${id}${queryString ? `?${queryString}` : ""}`;

  return api.get<HotelDetailsResponse>(url);
}

export async function getHotelRooms(id: number) {
  return api.get<HotelDetailsResponse>(`hotel/${id}/rooms`);
}

export async function getFacilities() {
  return api.get<FacilitiesResponse>("facilities");
}

export async function getDestinations() {
  return api.get<DestinationsResponse>("destinations");
}

export async function getMarketingContent() {
  return api.get<MarketingContentResponse>("marketing-content");
}

export async function getSystemSettings() {
  return api.get<SystemSettingsResponse>("public/system-settings");
}
