"use client";

import { useEffect, useState } from "react";
import ReviewForm from "@/components/dashboard/review-form";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { formatPrice } from "@/lib/utils";

interface Order { _id: string; title: string; amount: number; status: string; paymentStatus: string; shippingAddress: string; reviewed: boolean; refundRequested?: boolean; buyerName?: string }

const OrdersView = ({ show = "both" }: { show?: "both" | "purchases" | "sales" }) => {
  const [data, setData] = useState<{ purchases: Order[]; sales: Order[] }>();
  const [message, setMessage] = useState("Loading...");

  const load = () => api("/orders").then(setData).catch((error) => setMessage(error.message));
  useEffect(() => { load(); }, []);

  const update = async (id: string, status: string) => {
    try {
      await api(`/orders/${id}`, "PATCH", { status });
      toast.success(`Order marked ${status}`);
      load();
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  const requestRefund = async (id: string) => {
    const reason = window.prompt("Why do you want a refund?");
    if (!reason) return;
    try {
      await api(`/orders/${id}/refund-request`, "POST", { reason });
      toast.success("Refund requested. An admin will review it.");
      load();
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  if (!data) return <p className="p-20 text-center">{message}</p>;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      {(["purchases", "sales"] as const).filter((type) => show === "both" || show === type).map((type) => (
        <section key={type} className="mb-10">
          <h2 className="text-2xl font-bold">{type === "purchases" ? "My purchases" : "My sales"}</h2>
          {data[type].length === 0 && <p className="mt-2 text-muted">No orders yet.</p>}
          {data[type].map((order) => (
            <div key={order._id} className="mt-3 flex flex-wrap items-center gap-3 rounded-xl border border-line p-4">
              <div className="mr-auto">
                <p className="font-bold">{order.title}</p>
                <p className="text-muted">{formatPrice(order.amount)}, {order.status}, {order.paymentStatus}</p>
                <p className="text-sm text-muted">Order {order._id}, {order.buyerName ? `buyer ${order.buyerName}, ` : ""}deliver to {order.shippingAddress}</p>
              </div>
              {type === "sales" && order.status === "confirmed" && <Button size="sm" onClick={() => update(order._id, "shipped")}>Mark shipped</Button>}
              {type === "purchases" && order.status === "shipped" && <Button size="sm" onClick={() => update(order._id, "delivered")}>Mark delivered</Button>}
              {type === "sales" && order.status === "shipped" && <Button size="sm" onClick={() => update(order._id, "delivered")}>Mark delivered</Button>}
              {type === "purchases" && order.status === "pending" && order.paymentStatus === "unpaid" && <Button size="sm" variant="outline" onClick={() => window.confirm("Cancel this order?") && update(order._id, "cancelled")}>Cancel</Button>}
              {type === "purchases" && order.paymentStatus === "paid" && ["confirmed", "shipped", "delivered"].includes(order.status) && (
                order.refundRequested
                  ? <span className="text-sm text-muted">Refund requested</span>
                  : <Button size="sm" variant="outline" onClick={() => requestRefund(order._id)}>Request refund</Button>
              )}
              <Button asChild size="sm" variant="outline"><Link href={`/dashboard/orders/${order._id}`}>Details</Link></Button>
              {type === "purchases" && order.status === "delivered" && !order.reviewed && <ReviewForm orderId={order._id} onDone={load} />}
            </div>
          ))}
        </section>
      ))}
    </div>
  );
};

export default OrdersView;
