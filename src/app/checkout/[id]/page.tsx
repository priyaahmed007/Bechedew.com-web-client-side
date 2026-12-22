"use client";

import { use, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";

const field = "mt-1 h-11 w-full rounded-lg border border-line px-3";

const CheckoutPage = ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = use(params);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = Object.fromEntries(new FormData(event.currentTarget));
    setLoading(true);
    try {
      const { url } = await api("/payments/init", "POST", { listingId: id, ...form });
      window.location.assign(url);
    } catch (error) {
      toast.error((error as Error).message);
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto my-10 max-w-md space-y-4 rounded-2xl border border-line p-6">
      <h1 className="text-3xl font-bold">Delivery details</h1>
      <label className="block">Address<textarea name="address" required rows={3} maxLength={255} className={`${field} h-auto`} /></label>
      <label className="block">Phone<input name="phone" required pattern="01[0-9]{9}" placeholder="01XXXXXXXXX" className={field} /></label>
      <Button type="submit" className="w-full" disabled={loading}>{loading ? "Opening payment..." : "Pay with SSLCommerz"}</Button>
    </form>
  );
};

export default CheckoutPage;
