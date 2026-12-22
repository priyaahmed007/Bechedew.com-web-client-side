"use client";

import { use, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";

interface Order {
  title: string; buyerName: string; sellerName: string; transactionId?: string; amount: number;
  status: string; paymentStatus: string; shippingAddress: string; createdAt: string;
}

const OrderDetailsPage = ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = use(params);
  const [order, setOrder] = useState<Order>();
  const [message, setMessage] = useState("Loading...");

  const { data: session } = authClient.useSession();
  const base = session?.user.role === "admin" ? "/manage/orders" : "/orders";

  useEffect(() => {
    if (!session) return;
    api(`${base}/${id}${base === "/manage/orders" ? "/details" : ""}`).then(({ data }) => setOrder(data)).catch((error) => setMessage(error.message));
  }, [id, base, session]);

  if (!order) return <p className="p-10">{message}</p>;

  const paid = order.paymentStatus === "paid" || order.paymentStatus === "refunded";
  const steps = [
    ["Order placed", true],
    ["Payment received", paid],
    ["Shipped", ["shipped", "delivered"].includes(order.status)],
    ["Delivered", order.status === "delivered"],
  ] as const;

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-3xl font-bold">Order details</h1>
      <div className="space-y-1 rounded-xl border border-line bg-white p-5">
        <p className="text-xl font-bold">{order.title ?? "Removed listing"}</p>
        <p>Amount: ৳{order.amount}</p>
        <p>Order status: {order.status}, payment: {order.paymentStatus}</p>
        <p>Seller: {order.sellerName ?? "-"}</p>
        <p>Buyer: {order.buyerName ?? "-"}</p>
        <p>Delivery address: {order.shippingAddress}</p>
        <p>Placed on {new Date(order.createdAt).toLocaleDateString("en-GB")}</p>
        {order.transactionId && <p>Transaction ID: {order.transactionId}</p>}
      </div>
      <ol className="space-y-2">
        {steps.map(([label, done]) => (
          <li key={label} className={done ? "font-bold text-leaf" : "text-muted"}>{done ? "Done: " : "Waiting: "}{label}</li>
        ))}
      </ol>
      {order.paymentStatus === "paid" && <Button onClick={() => window.print()}>Download receipt (Print or Save as PDF)</Button>}
    </div>
  );
};

export default OrderDetailsPage;
