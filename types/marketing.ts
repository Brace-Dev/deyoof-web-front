import { ApiResponseBase } from "./global";

export interface MarketingContent {
  id: number;
  name: string | false;
  content_type:
    | "reservation_channel"
    | "air_lines"
    | "banners"
    | "partners"
    | "customers_opinion";
  image_url: string;
  customer_name: string | false;
  secondary_text: string | false;
}

export interface MarketingContentResponse extends ApiResponseBase {
  data: MarketingContent[];
}
