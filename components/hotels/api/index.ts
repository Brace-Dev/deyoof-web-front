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

export async function getHotel(id: number) {
  return api.get<HotelDetailsResponse>(`hotels/${id}`);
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
