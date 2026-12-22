"use client";

import ManageTable from "@/components/dashboard/manage-table";
import { api } from "@/lib/api";

const OrdersPage = () => (
  <ManageTable
    title="Manage orders"
    path="/manage/orders"
    search
    filters={[
      { name: "status", label: "Any status", options: ["pending", "confirmed", "shipped", "delivered", "cancelled", "refunded"] },
      { name: "paymentStatus", label: "Any payment", options: ["unpaid", "paid", "failed", "refunded"] },
      { name: "from", label: "From", type: "date" },
      { name: "to", label: "To", type: "date" },
    ]}
    columns={[["order", "Order"], ["listing", "Listing"], ["buyer", "Buyer"], ["amount", "Amount"], ["status", "Status"], ["payment", "Payment"], ["refund", "Refund request"], ["date", "Date"]]}
    actions={[{ label: "Details", run: async (row) => { window.location.href = `/dashboard/orders/${row._id}`; } }, { label: "Refund", show: (row) => row.payment === "paid", confirm: "Mark this order as refunded? Also send the money back in your SSLCommerz panel.", run: (row) => api(`/manage/orders/${row._id}/refund`, "PATCH") }]}
  />
);

export default OrdersPage;
