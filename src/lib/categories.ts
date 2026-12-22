import { categoryPhotos } from "@/lib/photos";

export interface Category {
  _id: string;
  name: string;
  description?: string;
  image?: string;
  count: number;
}

// Visible categories from the backend (admin changes show up within a minute)
export async function getCategories(): Promise<Category[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/categories`, { next: { revalidate: 60 } });
    if (!res.ok) return [];
    return (await res.json()).data;
  } catch {
    return [];
  }
}

export const categoryImage = (category: Pick<Category, "name" | "image">) =>
  category.image?.startsWith("https://") ? category.image : categoryPhotos[category.name] ?? categoryPhotos.Electronics;
