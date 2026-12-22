import { notFound } from "next/navigation";
import Link from "next/link";
import { MapPin, Star } from "lucide-react";
import Gallery from "@/components/listings/gallery";
import WishlistButton from "@/components/listings/wishlist-button";
import { Button } from "@/components/ui/button";
import { picture } from "@/lib/photos";
import { formatPrice } from "@/lib/utils";
import type { Listing } from "@/types/listing";

interface Seller { name: string; rating: number; reviewCount: number }
interface Review { _id: string; name?: string; rating: number; comment: string; createdAt: string }

const Stars = ({ value }: { value: number }) => (
  <span className="inline-flex" role="img" aria-label={`${value} out of 5`}>
    {[1, 2, 3, 4, 5].map((n) => <Star key={n} className={`size-4 ${n <= Math.round(value) ? "fill-marigold text-ink" : "text-line"}`} />)}
  </span>
);

const DetailsPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/listings/${id}`, { cache: "no-store" });
  if (res.status === 404) notFound();
  if (!res.ok) throw new Error("Listing could not load");
  const { data, seller, reviews }: { data: Listing; seller: Seller | null; reviews: Review[] } = await res.json();

  // Real photos first. Demo listings fall back to their category photo.
  const photos = data.images?.filter((url) => url.startsWith("https://") && !url.includes("placehold.co"));
  const images = photos?.length ? photos : [picture(data)];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid gap-10 lg:grid-cols-2">
        <Gallery images={images} title={data.title} />
        <div>
          <p className="capitalize text-leaf">{data.categoryName}, {data.condition.replace("-", " ")}</p>
          <h1 className="mt-2 text-4xl font-bold">{data.title}</h1>
          <p className="mt-4 w-fit rounded-md bg-marigold px-4 py-2 font-display text-3xl font-bold">{formatPrice(data.price)}</p>
          <p className="mt-4 flex items-center gap-2 text-muted"><MapPin className="size-4" />{data.location}</p>
          <p className="mt-6 text-lg">{data.description}</p>

          {seller && (
            <div className="mt-6 rounded-xl border border-line p-4">
              <p className="text-sm text-muted">Sold by</p>
              <p className="text-lg font-bold">{seller.name}</p>
              <p className="mt-1 flex items-center gap-2">
                {seller.reviewCount > 0
                  ? <><Stars value={seller.rating} /><span>{seller.rating} out of 5 from {seller.reviewCount} {seller.reviewCount === 1 ? "review" : "reviews"}</span></>
                  : <span className="text-muted">No reviews yet</span>}
              </p>
            </div>
          )}

          <div className="mt-8 flex gap-3">
            <Button asChild><Link href={`/checkout/${data._id}`}>Buy Now</Link></Button>
            <WishlistButton id={data._id} />
          </div>
        </div>
      </div>

      <section className="mt-14">
        <h2 className="text-3xl font-bold">Reviews for this item</h2>
        {reviews.length === 0 && <p className="mt-4 rounded-xl bg-mist p-8 text-center">No reviews yet. Buyers can review after delivery.</p>}
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {reviews.map((review) => (
            <li key={review._id} className="rounded-xl border border-line p-5">
              <Stars value={review.rating} />
              <p className="mt-2">{review.comment}</p>
              <p className="mt-2 text-sm text-muted">{review.name ?? "Buyer"}, {new Date(review.createdAt).toLocaleDateString("en-GB")}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default DetailsPage;
