export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  pricePerMonth?: boolean;
  bedrooms: number;
  bathrooms: number;
  area: number; // in square meters
  imageUrl: string;
  status: "FOR SALE" | "FOR RENT";
  badges?: string[];
}
