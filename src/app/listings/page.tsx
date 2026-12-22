import Link from "next/link";
import { ListingCard } from "@/components/listings/listing-card";
import { Button } from "@/components/ui/button";
import { getCategories } from "@/lib/categories";
import type { Listing } from "@/types/listing";

type Params = Record<string, string | undefined>;

const field = "h-11 w-full rounded-lg border border-line bg-white px-3";
const conditions = ["new", "like-new", "used", "refurbished"];

const ListingsPage = async ({ searchParams }: { searchParams: Promise<Params> }) => {
  const params = await searchParams;
  const categories = (await getCategories()).map((category) => category.name);
  const query = new URLSearchParams(
    Object.entries(params).filter((entry): entry is [string, string] => Boolean(entry[1])),
  );
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/listings?${query}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Listings could not load");
  const { data, total, page, totalPages }: { data: Listing[]; total: number; page: number; totalPages: number } =
    await res.json();

  const pageLink = (next: number) => {
    const copy = new URLSearchParams(query);
    copy.set("page", String(next));
    return `/listings?${copy}`;
  };

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-[16rem_1fr]">
      <form key={query.toString()} action="/listings" className="h-fit space-y-3 rounded-xl bg-mist p-4">
        <input name="search" aria-label="Search" placeholder="Search" defaultValue={params.search} className={field} />
        <select name="category" aria-label="Category" defaultValue={params.category ?? ""} className={field}>
          <option value="">All categories</option>
          {categories.map((name) => <option key={name}>{name}</option>)}
        </select>
        <select name="condition" aria-label="Condition" defaultValue={params.condition ?? ""} className={field}>
          <option value="">Any condition</option>
          {conditions.map((name) => <option key={name}>{name}</option>)}
        </select>
        <input name="location" aria-label="Location" placeholder="Location" defaultValue={params.location} className={field} />
        <div className="flex gap-2">
          <input name="min" type="number" min={0} aria-label="Minimum price" placeholder="Min ৳" defaultValue={params.min} className={field} />
          <input name="max" type="number" min={0} aria-label="Maximum price" placeholder="Max ৳" defaultValue={params.max} className={field} />
        </div>
        <select name="sort" aria-label="Sort by" defaultValue={params.sort ?? "newest"} className={field}>
          <option value="newest">Newest</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="popular">Most viewed</option>
        </select>
        <Button type="submit" className="w-full">Apply filters</Button>
        <Button asChild variant="ghost" className="w-full"><Link href="/listings">Clear</Link></Button>
      </form>

      <section>
        <h1 className="text-4xl font-bold">Browse listings</h1>
        <p className="mt-1 text-muted">{total} items found</p>
        {data.length === 0 && <p className="mt-6 rounded-xl bg-mist p-10 text-center">No listings match. Try fewer filters.</p>}
        <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {data.map((listing) => <ListingCard key={listing._id} listing={listing} />)}
        </div>
        {totalPages > 1 && (
          <nav aria-label="Pages" className="mt-8 flex items-center justify-center gap-4">
            {page > 1 && <Button asChild variant="outline"><Link href={pageLink(page - 1)}>Previous</Link></Button>}
            <span>Page {page} of {totalPages}</span>
            {page < totalPages && <Button asChild variant="outline"><Link href={pageLink(page + 1)}>Next</Link></Button>}
          </nav>
        )}
      </section>
    </div>
  );
};

export default ListingsPage;
