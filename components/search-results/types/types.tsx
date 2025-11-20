export interface FilterSectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export interface Preference {
  id: string;
  label: string;
  value?: string;
}

export interface PriceSliderProps {
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
}
export interface AccommodationType {
  id: string;
  label: string;
  value: string;
}