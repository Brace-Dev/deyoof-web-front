import { ApiResponseBase, Pagination } from "./global";

// Hotel sub-entities
export interface HotelFacility {
  id: number;
  name: string;
}

export interface HotelImage {
  id: number;
  url: string;
}

export interface HotelReview {
  id: number;
  customer_name: string;
  rating: number;
  content: string;
  create_date: string;
}

// Room sub-entities
export interface RoomFacility {
  facility_id: number;
  facility_room_id: number;
  name: string;
  quantity: number;
}

export interface RoomImage {
  id: number;
  name: string;
  sequence: number;
  image_url: string;
}

// Room info from API
export interface RoomInfo {
  id: number;
  name: string;
  room_size: number;
  quantity: number;
  adults_capacity: number;
  children_capacity: number;
  avaliable: boolean; // Note: typo in API response
  nights: number;
  total_price: number;
  maintenance_mode: boolean;
  base_price_per_night: number;
  description: string;
  images: RoomImage[];
  facilities: RoomFacility[];
}

// Main Hotel entity
export interface Hotel {
  id: number;
  name: string;
  logo_url: string | false;
  cover_image_url: string | false;
  image_url: string | false;
  description: string | false;
  address: string;
  city: string;
  country: string;
  phone: string | false;
  email: string | false;
  website: string | false;
  rating: string | false;
  base_price: number;
  currency: string;
  check_in_time: number;
  check_out_time: number;
  active: boolean;
  facilities: HotelFacility[];
  images: HotelImage[];
  total_rooms: number;
  available_rooms: number;
  created_date: string;
  estimated_total_price?: number;
  nights?: number;
}

// API Request params
export interface HotelsSearchParams {
  [key: string]:
    | string
    | number
    | boolean
    | number[]
    | string[]
    | null
    | undefined;
  page?: number;
  limit?: number;
  search?: string;
  city?: string;
  country?: string;
  min_price?: number;
  max_price?: number;
  rating?: string;
  hotel_type?: string;
  facilities?: string; // comma-separated IDs e.g. "1,3,5"
  refund_policy?: boolean;
  family_allowed?: boolean;
  pets_allowed?: boolean;
  pay_on_arrival?: boolean;
  destination_id?: number;
  date_from?: string; // YYYY-MM-DD
  date_to?: string; // YYYY-MM-DD
}

// API Response
export interface HotelsResponse extends ApiResponseBase {
  data: {
    hotels: Hotel[];
    pagination: Pagination;
  };
}

// Extended Hotel with room_info (from hotels/{id} endpoint)
export interface HotelDetails extends Hotel {
  room_info: RoomInfo[];
  reviews: HotelReview[];
}

// API Response for single hotel
export interface HotelDetailsResponse extends ApiResponseBase {
  data: {
    hotel: HotelDetails;
  };
}

// Filter state for hook
export interface HotelsFilterState {
  search?: string;
  city?: string;
  country?: string;
  min_price?: number;
  max_price?: number;
  rating?: string;
  hotel_type?: string;
  facilities?: string; // comma-separated IDs e.g. "1,3,5"
  refund_policy?: boolean;
  family_allowed?: boolean;
  pets_allowed?: boolean;
  pay_on_arrival?: boolean;
  destination_id?: number;
  date_from?: string; // YYYY-MM-DD
  date_to?: string; // YYYY-MM-DD
}

// Facilities API Response
export interface FacilitiesResponse extends ApiResponseBase {
  data: {
    facilities: HotelFacility[];
    pagination: Pagination;
  };
}

// Destination entity
export interface Destination {
  id: number;
  name: string;
  image: string;
  total_hotels?: number;
  country?: string;
}

// Search history item (stored in localStorage)
export interface SearchHistoryItem {
  text: string;
  destination?: { id: number; name: string };
}

// Destinations API Response
export interface DestinationsResponse extends ApiResponseBase {
  data: {
    destinations: Destination[];
    pagination: Pagination;
  };
}
