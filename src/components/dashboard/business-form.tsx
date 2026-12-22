"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";

const field = "mt-1 w-full rounded-lg border border-line px-3 py-2";

const BusinessForm = () => {
  const [data, setData] = useState<{ businessName: string; businessDescription: string }>();

  useEffect(() => {
    api("/seller/profile").then(setData).catch(() => setData({ businessName: "", businessDescription: "" }));
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      await api("/seller/profile", "PUT", Object.fromEntries(new FormData(event.currentTarget)));
      toast.success("Business details saved");
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  if (!data) return null;

  return (
    <form onSubmit={handleSubmit} className="mx-auto my-6 max-w-md space-y-4 rounded-2xl border border-line p-6">
      <h2 className="text-2xl font-bold">Business details</h2>
      <label className="block">Business name<input name="businessName" required defaultValue={data.businessName} className={field} /></label>
      <label className="block">Business description<textarea name="businessDescription" required rows={3} defaultValue={data.businessDescription} className={field} /></label>
      <Button type="submit" className="w-full">Save business details</Button>
    </form>
  );
};

export default BusinessForm;
