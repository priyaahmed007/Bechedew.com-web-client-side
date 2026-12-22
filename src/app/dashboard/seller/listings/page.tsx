"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import type { Listing } from "@/types/listing";

type Row = Listing & { status: string; views: number };

const MyListings = () => {
  const [rows, setRows] = useState<Row[]>([]);
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    api("/seller/listings")
      .then(({ data }) => { setRows(data); setMessage(data.length ? "" : "No listings yet."); })
      .catch((error) => setMessage(error.message));
  }, []);

  const remove = async (id: string) => {
    if (!window.confirm("Delete this listing?")) return;
    try {
      await api(`/seller/listings/${id}`, "DELETE");
      setRows(rows.filter((row) => row._id !== id));
      toast.success("Listing deleted");
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">My listings</h1>
        <Button asChild><Link href="/dashboard/seller/listings/create">Create listing</Link></Button>
      </div>
      {message && <p className="mt-6">{message}</p>}
      {rows.map((row) => (
        <div key={row._id} className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-line p-4">
          <div className="mr-auto">
            <p className="font-bold">{row.title}</p>
            <p className="text-muted">{formatPrice(row.price)}, {row.status}, {row.views} views</p>
          </div>
          <Button asChild variant="outline" size="sm"><Link href={`/dashboard/seller/listings/${row._id}/edit`}>Edit</Link></Button>
          <Button size="sm" onClick={() => remove(row._id)}>Delete</Button>
        </div>
      ))}
    </div>
  );
};

export default MyListings;
