import type { ApiResponseBase } from "./global";

export interface SocialLinks {
  facebook: string;
  instgram: string; // API typo preserved
  tiktok: string;
  whatsapp: string;
  linkedin: string;
  x: string;
}

export interface MobileAppLinks {
  ios: string;
  android: string;
}

export interface SystemSettings {
  name: string;
  logo: string | false;
  footer_description: string;
  privacy_policy: string;
  terms_conditions: string;
  support_email: string;
  support_phone: string;
  social_links: SocialLinks;
  mobile_app_links: MobileAppLinks;
}

export interface SystemSettingsResponse extends ApiResponseBase {
  data: {
    settings: SystemSettings;
  };
}
