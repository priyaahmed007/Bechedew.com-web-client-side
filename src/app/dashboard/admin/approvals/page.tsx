"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";

interface Item { _id: string; name?: string; email?: string; title?: string; price?: number; document?: string }

const ApprovalsPage = () => {
  const [data, setData] = useState<{ sellers: Item[]; listings: Item[]; applications: Item[] }>();
  const [message, setMessage] = useState("Loading...");

  const load = () => api("/admin/pending").then(setData).catch((error) => setMessage(error.message));
  useEffect(() => { load(); }, []);

  const decide = async (type: string, id: string, decision: string) => {
    try {
      await api(`/admin/${type}/${id}`, "PATCH", { decision });
      toast.success(`Marked ${decision}`);
      load();
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  if (!data) return <p className="p-10">{message}</p>;

  return (
    <div>
      {(["applications", "sellers", "listings"] as const).map((type) => (
        <section key={type} className="mb-10">
          <h2 className="text-2xl font-bold capitalize">Pending {type}</h2>
          {data[type].length === 0 && <p className="mt-2 text-muted">Nothing is waiting.</p>}
          {data[type].map((item) => (
            <div key={item._id} className="mt-3 flex flex-wrap items-center gap-3 rounded-xl border border-line p-4">
              <p className="mr-auto">{item.title ?? `${item.name} (${item.email})`}{item.price ? `, ৳${item.price}` : ""}</p>
              {item.document && <a href={item.document} target="_blank" rel="noreferrer" className="underline">View document</a>}
              <Button size="sm" onClick={() => decide(type, item._id, "approved")}>Approve</Button>
              <Button size="sm" variant="outline" onClick={() => decide(type, item._id, "rejected")}>Reject</Button>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
};

export default ApprovalsPage;
