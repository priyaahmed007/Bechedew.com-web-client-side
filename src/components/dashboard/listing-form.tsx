"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { uploadImage } from "@/lib/upload";
import type { Listing } from "@/types/listing";

const field = "mt-1 h-11 w-full rounded-lg border border-line px-3";

const ListingForm = ({ listing }: { listing?: Listing }) => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const files = (form.getAll("files") as File[]).filter((file) => file.size > 0);
    setLoading(true);
    try {
      // Images are optional. Keep the existing ones when none are chosen.
      const images = files.length ? await Promise.all(files.slice(0, 5).map(uploadImage)) : listing?.images ?? [];
      await api(`/seller/listings${listing ? `/${listing._id}` : ""}`, listing ? "PUT" : "POST", { ...Object.fromEntries(form), files: undefined, images });
      toast.success("Saved. Waiting for admin approval.");
      router.push("/dashboard/seller/listings");
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto my-10 max-w-xl space-y-4 rounded-2xl border border-line p-6">
      <h1 className="text-3xl font-bold">{listing ? "Edit listing" : "Create listing"}</h1>
      <label className="block">Title<input name="title" required defaultValue={listing?.title} className={field} /></label>
      <label className="block">Description<textarea name="description" required rows={4} defaultValue={listing?.description} className={`${field} h-auto`} /></label>
      <label className="block">Category
        <select name="category" defaultValue={listing?.categoryName} className={field}>
          {["Electronics", "Furniture", "Vehicles", "Books", "Fashion", "Home Appliances"].map((name) => <option key={name}>{name}</option>)}
        </select>
      </label>
      <label className="block">Condition
        <select name="condition" defaultValue={listing?.condition ?? "used"} className={field}>
          {["new", "like-new", "used", "refurbished"].map((name) => <option key={name}>{name}</option>)}
        </select>
      </label>
      <label className="block">Price (৳)<input name="price" type="number" min={1} required defaultValue={listing?.price} className={field} /></label>
      <label className="block">Location<input name="location" required defaultValue={listing?.location} className={field} /></label>
      <label className="block">Images (up to 5, optional)<input name="files" type="file" accept="image/*" multiple className="mt-1 block w-full" />
        <span className="text-sm text-muted">Leave empty to use the category photo.</span>
      </label>
      <Button type="submit" className="w-full" disabled={loading}>{loading ? "Saving..." : "Save listing"}</Button>
    </form>
  );
};

export default ListingForm;
