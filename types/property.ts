export type ListingPurpose = "For Sale" | "For Rent";

export type SampleProperty = {
  id: string;
  title: string;
  location: string;
  price: number;
  purpose: ListingPurpose;
  type: string;
  bedrooms?: number;
  bathrooms?: number;
  lotArea?: number;
  floorArea?: number;
  image: string;
};
