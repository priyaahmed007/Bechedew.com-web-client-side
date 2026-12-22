"use client";

import { useEffect, useState } from "react";
import { ListingCard } from "@/components/listings/listing-card";
import { api } from "@/lib/api";
import type { Listing } from "@/types/listing";

const WishlistPage = () => {
  const [items, setItems] = useState<Listing[]>();
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    api("/account/wishlist").then(({ data }) => setItems(data)).catch((error) => setMessage(error.message));
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold">My wishlist</h1>
      {!items && <p className="mt-6">{message}</p>}
      {items?.length === 0 && <p className="mt-6 text-muted">No saved items yet. Use the Wishlist button on a listing.</p>}
      <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {items?.map((listing) => <ListingCard key={listing._id} listing={listing} />)}
      </div>
    </div>
  );
};

export default WishlistPage;
