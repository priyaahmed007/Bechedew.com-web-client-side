import type { Listing } from "@/types/listing";

// Free photos from unsplash.com (Unsplash License)
const photo = (id: string) => `https://images.unsplash.com/photo-${id}?fm=jpg&q=70&w=800&auto=format&fit=crop`;

export const categoryPhotos: Record<string, string> = {
  Electronics: photo("1628581885470-49a5d56a92af"),
  Furniture: photo("1616137356540-b13b2a04a507"),
  Vehicles: photo("1721461043344-9fb9bd5fbdf3"),
  Books: photo("1686161238569-f32e92b6c363"),
  Fashion: photo("1532453288672-3a27e9be9efd"),
  "Home Appliances": photo("1602028644961-dd13cb5d0c72"),
};

// A seller's uploaded photo comes first. Demo listings get their category photo.
export const picture = (listing: Listing) => {
  const url = listing.images?.[0];
  if (url?.startsWith("https://") && !url.includes("placehold.co")) return url;
  return categoryPhotos[listing.categoryName] ?? categoryPhotos.Electronics;
};
