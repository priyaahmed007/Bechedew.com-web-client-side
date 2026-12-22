"use client";

import ManageTable from "@/components/dashboard/manage-table";
import { api } from "@/lib/api";

const SellersPage = () => (
  <ManageTable
    title="Manage sellers"
    path="/manage/sellers"
    search
    filters={[{ name: "status", label: "Any seller status", options: ["pending", "approved", "rejected"] }]}
    columns={[["name", "Name"], ["email", "Email"], ["business", "Business"], ["seller", "Seller status"], ["status", "Account"]]}
    actions={[
      { label: "View", run: async (row) => { window.location.href = `/dashboard/admin/users/${row._id}`; } },
      { label: "Approve", show: (row) => row.seller === "pending", run: (row) => api(`/admin/sellers/${row._id}`, "PATCH", { decision: "approved" }) },
      { label: "Reject", show: (row) => row.seller === "pending", run: (row) => api(`/admin/sellers/${row._id}`, "PATCH", { decision: "rejected" }) },
      { label: "Suspend", show: (row) => row.status === "Active" && row.seller === "approved", confirm: "Suspend this seller?", run: (row) => api(`/manage/sellers/${row._id}`, "PATCH", { action: "suspend" }) },
      { label: "Unsuspend", show: (row) => row.status === "Suspended", run: (row) => api(`/manage/sellers/${row._id}`, "PATCH", { action: "unsuspend" }) },
      { label: "Ban", show: (row) => row.status !== "Banned", confirm: "Ban this seller?", run: (row) => api(`/manage/users/${row._id}`, "PATCH", { action: "ban" }) },
    ]}
  />
);

export default SellersPage;
