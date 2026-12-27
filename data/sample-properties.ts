import type { SampleProperty } from "@/types/property";

// Development-only illustrations. Replace with Supabase published listings.
export const sampleProperties: SampleProperty[] = [
  {
    id: "sample-1",
    title: "Modern Tropical Villa",
    location: "Maria Luisa Estate Park, Cebu City",
    price: 18500000,
    purpose: "For Sale",
    type: "House and Lot",
    bedrooms: 4,
    bathrooms: 3,
    lotArea: 320,
    floorArea: 280,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "sample-2",
    title: "Ocean-View City Residence",
    location: "Cebu Business Park, Cebu City",
    price: 32000000,
    purpose: "For Sale",
    type: "Condominium",
    bedrooms: 3,
    bathrooms: 2,
    floorArea: 145,
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "sample-3",
    title: "Quiet Family Townhouse",
    location: "Minglanilla, Cebu",
    price: 38000,
    purpose: "For Rent",
    type: "Townhouse",
    bedrooms: 3,
    bathrooms: 2,
    lotArea: 90,
    floorArea: 112,
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
  },
];
