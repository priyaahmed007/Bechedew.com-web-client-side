/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { picture } from "@/lib/photos";
import { formatPrice } from "@/lib/utils";
import type { Listing } from "@/types/listing";

export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-line transition-shadow hover:shadow-xl">
      <img src={picture(listing)} alt={listing.title} loading="lazy" className="aspect-[4/3] w-full bg-mist object-cover" />
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-sm">
          <span className="truncate text-muted">{listing.categoryName}</span>
          <span className="shrink-0 rounded-full bg-mist px-3 py-0.5 font-semibold capitalize text-leaf">{listing.condition.replace("-", " ")}</span>
        </div>
        <h3 className="mt-2 line-clamp-1 text-lg font-bold">{listing.title}</h3>
        <p className="mt-1 line-clamp-2 min-h-12 text-muted">{listing.description}</p>
        <p className="mt-3 w-fit rounded-md bg-marigold px-3 py-1 font-display text-xl font-bold">{formatPrice(listing.price)}</p>
        <p className="mt-3 flex items-center gap-1 text-sm text-muted"><MapPin className="size-4" />{listing.location}</p>
        <Button asChild variant="outline" className="mt-4 w-full"><Link href={`/listings/${listing._id}`}>View Details</Link></Button>
      </div>
    </article>
  );
}
