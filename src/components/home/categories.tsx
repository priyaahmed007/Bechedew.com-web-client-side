import Link from "next/link";
import { Armchair, BookOpen, Car, Refrigerator, Shirt, Smartphone, Tag, type LucideIcon } from "lucide-react";
import { getCategories } from "@/lib/categories";

const icons: Record<string, LucideIcon> = {
  Electronics: Smartphone, Furniture: Armchair, Vehicles: Car, Books: BookOpen, Fashion: Shirt, "Home Appliances": Refrigerator,
};

export async function Categories() {
  const categories = (await getCategories()).slice(0, 6);
  if (categories.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <h2 className="text-4xl font-bold">Popular categories</h2>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {categories.map(({ _id, name }) => {
          const Icon = icons[name] ?? Tag;
          return (
            <Link
              key={_id}
              href={`/listings?category=${encodeURIComponent(name)}`}
              className="group flex h-40 flex-col items-center justify-center gap-4 rounded-xl border border-line text-center transition-colors hover:border-ink hover:bg-marigold"
            >
              <Icon className="size-10 text-leaf group-hover:text-ink" strokeWidth={1.5} aria-hidden="true" />
              <span className="px-2 font-semibold">{name}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
