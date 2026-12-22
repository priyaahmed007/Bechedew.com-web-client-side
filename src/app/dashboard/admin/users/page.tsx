"use client";

import ManageTable from "@/components/dashboard/manage-table";
import { api } from "@/lib/api";

const UsersPage = () => (
  <ManageTable
    title="Manage users"
    path="/manage/users"
    search
    columns={[["name", "Name"], ["email", "Email"], ["role", "Role"], ["seller", "Seller status"], ["status", "Account"]]}
    actions={[
      { label: "View", run: async (row) => { window.location.href = `/dashboard/admin/users/${row._id}`; } },
      { label: "Ban", show: (row) => row.status === "Active", confirm: "Ban this user?", run: (row) => api(`/manage/users/${row._id}`, "PATCH", { action: "ban" }) },
      { label: "Unban", show: (row) => row.status === "Banned", run: (row) => api(`/manage/users/${row._id}`, "PATCH", { action: "unban" }) },
      { label: "Make seller", show: (row) => row.role === "user", confirm: "Promote to seller?", run: (row) => api(`/manage/users/${row._id}`, "PATCH", { action: "promote" }) },
    ]}
  />
);

export default UsersPage;
