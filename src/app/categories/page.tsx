/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { categoryImage, getCategories } from "@/lib/categories";

const CategoriesPage = async () => {
  const categories = await getCategories();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="text-4xl font-bold">Categories</h1>
      {categories.length === 0 && <p className="mt-8 rounded-xl bg-mist p-10 text-center">Categories could not load. Please refresh the page.</p>}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <Link key={category._id} href={`/listings?category=${encodeURIComponent(category.name)}`} className="overflow-hidden rounded-xl border border-line hover:shadow-xl">
            <img src={categoryImage(category)} alt="" className="aspect-[4/3] w-full object-cover" />
            <div className="p-4">
              <p className="text-xl font-bold">{category.name}</p>
              <p className="text-muted">{category.count} {category.count === 1 ? "listing" : "listings"}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoriesPage;
