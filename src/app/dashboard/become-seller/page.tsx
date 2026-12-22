"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";

const field = "mt-1 w-full rounded-lg border border-line px-3 py-2";

const BecomeSellerPage = () => {
  const [status, setStatus] = useState("loading");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api("/account/seller-application")
      .then(({ data }) => setStatus(data?.status ?? "none"))
      .catch((error) => setStatus(error.message));
  }, []);

  useEffect(() => {
    // A full page load makes the session pick up the new seller role
    if (status === "approved") window.location.assign("/dashboard/seller");
  }, [status]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setSaving(true);
    try {
      const file = form.get("document") as File | null;
      let publicId: string | undefined;
      let format: string | undefined;
      // The NID or document is optional
      if (file && file.size > 0) {
        const ticket = await api("/account/upload-ticket");
        const data = new FormData();
        data.append("file", file);
        data.append("api_key", ticket.apiKey);
        data.append("timestamp", ticket.timestamp);
        data.append("signature", ticket.signature);
        data.append("type", "authenticated");
        const res = await fetch(`https://api.cloudinary.com/v1_1/${ticket.cloud}/image/upload`, { method: "POST", body: data });
        if (!res.ok) throw new Error("Document upload failed");
        const uploaded = await res.json();
        publicId = uploaded.public_id;
        format = uploaded.format;
      }
      await api("/account/seller-application", "POST", {
        businessName: form.get("businessName"), businessDescription: form.get("businessDescription"), publicId, format,
      });
      setStatus("pending");
      toast.success("Application sent");
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setSaving(false);
    }
  };

  if (status === "approved") return <p className="p-20 text-center">You are approved. Opening your seller dashboard...</p>;
  if (status === "pending") return <p className="p-20 text-center">Your application is waiting for admin review.</p>;
  if (status !== "none" && status !== "rejected") return <p className="p-20 text-center">{status === "loading" ? "Loading..." : status}</p>;

  return (
    <form onSubmit={handleSubmit} className="mx-auto my-10 max-w-md space-y-4 rounded-2xl border border-line p-6">
      <h1 className="text-3xl font-bold">Become a seller</h1>
      {status === "rejected" && <p role="alert">Your last application was rejected. You can apply again.</p>}
      <label className="block">Business name<input name="businessName" required className={field} /></label>
      <label className="block">Business description<textarea name="businessDescription" required rows={3} className={field} /></label>
      <label className="block">NID or document (optional)<input name="document" type="file" accept="image/*,.pdf" className="mt-1 block w-full" /></label>
      <Button type="submit" className="w-full" disabled={saving}>{saving ? "Sending..." : "Send application"}</Button>
    </form>
  );
};

export default BecomeSellerPage;
