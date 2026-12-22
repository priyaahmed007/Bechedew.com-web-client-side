export interface Listing {
  _id: string;
  title: string;
  description: string;
  images: string[];
  price: number;
  categoryName: string;
  condition: "new" | "like-new" | "used" | "refurbished";
  location: string;
}
