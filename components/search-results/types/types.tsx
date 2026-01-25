export interface FilterSectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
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