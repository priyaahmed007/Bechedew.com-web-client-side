"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ListingCard } from "@/components/listings/listing-card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { Listing } from "@/types/listing";

export function FeaturedListings() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [status, setStatus] = useState<"loading" | "error" | "ready">("loading");

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/listings?featured=true&limit=8`);
      if (!res.ok) throw new Error("Request failed");
      const body = await res.json();
      setListings(body.data);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <h2 className="text-4xl font-bold">Featured listings</h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {status === "loading" &&
          Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-[29rem] rounded-xl" />)}
        {status === "ready" && listings.map((listing) => <ListingCard key={listing._id} listing={listing} />)}
      </div>
      {status === "error" && (
        <div className="rounded-xl bg-mist p-10 text-center" role="alert">
          <p className="text-lg">Listings could not load. Check your connection and try again.</p>
          <Button className="mt-4" onClick={load}>Try again</Button>
        </div>
      )}
      {status === "ready" && listings.length === 0 && (
        <div className="rounded-xl bg-mist p-10 text-center">
          <p className="text-lg">No featured listings yet. Have something to sell?</p>
          <Button asChild className="mt-4"><Link href="/register">Start Selling</Link></Button>
        </div>
      )}
    </section>
  );
}
