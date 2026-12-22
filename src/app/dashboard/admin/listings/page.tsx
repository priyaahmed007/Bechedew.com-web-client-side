"use client";

import ManageTable from "@/components/dashboard/manage-table";
import { api } from "@/lib/api";

const ListingsPage = () => (
  <ManageTable
    title="Manage listings"
    path="/manage/listings"
    search
    filters={[
      { name: "status", label: "Any status", options: ["pending", "approved", "rejected", "sold"] },
      { name: "sort", label: "Sort: newest", options: ["newest", "oldest", "price-asc", "price-desc", "views"] },
    ]}
    columns={[["title", "Title"], ["price", "Price"], ["status", "Status"], ["featured", "Featured"], ["views", "Views"]]}
    actions={[
      { label: "Approve", show: (row) => row.status === "pending", run: (row) => api(`/admin/listings/${row._id}`, "PATCH", { decision: "approved" }) },
      { label: "Reject", show: (row) => row.status === "pending", run: (row) => api(`/admin/listings/${row._id}`, "PATCH", { decision: "rejected" }) },
      { label: "Feature", show: (row) => row.featured === "No", run: (row) => api(`/manage/listings/${row._id}`, "PATCH", { action: "feature" }) },
      { label: "Unfeature", show: (row) => row.featured === "Yes", run: (row) => api(`/manage/listings/${row._id}`, "PATCH", { action: "unfeature" }) },
      { label: "Remove", confirm: "Remove this listing?", run: (row) => api(`/manage/listings/${row._id}`, "PATCH", { action: "remove" }) },
    ]}
  />
);

export default ListingsPage;
