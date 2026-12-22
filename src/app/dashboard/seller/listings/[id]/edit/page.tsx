"use client";

import { use, useEffect, useState } from "react";
import ListingForm from "@/components/dashboard/listing-form";
import { api } from "@/lib/api";
import type { Listing } from "@/types/listing";

const EditPage = ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = use(params);
  const [listing, setListing] = useState<Listing>();
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    api("/seller/listings")
      .then(({ data }) => {
        setListing(data.find((item: Listing) => item._id === id));
        setMessage("Listing not found");
      })
      .catch((error) => setMessage(error.message));
  }, [id]);

  return listing ? <ListingForm listing={listing} /> : <p className="p-20 text-center">{message}</p>;
};

export default EditPage;
