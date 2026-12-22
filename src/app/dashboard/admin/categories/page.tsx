"use client";

import { useState } from "react";
import { toast } from "sonner";
import ManageTable from "@/components/dashboard/manage-table";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";

const CategoriesPage = () => {
  const [refresh, setRefresh] = useState(0);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    try {
      await api("/manage/categories", "POST", Object.fromEntries(new FormData(form)));
      toast.success("Category added");
      form.reset();
      setRefresh(refresh + 1);
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  const form = (
    <form onSubmit={handleSubmit} className="mt-4 flex flex-wrap gap-2">
      <input name="name" required placeholder="Name" aria-label="Name" className="h-10 rounded-lg border border-line px-3" />
      <input name="description" placeholder="Description" aria-label="Description" className="h-10 rounded-lg border border-line px-3" />
      <input name="image" type="url" placeholder="Image link" aria-label="Image link" className="h-10 rounded-lg border border-line px-3" />
      <Button type="submit" size="sm">Add category</Button>
    </form>
  );

  return (
    <ManageTable
      title="Manage categories"
      path="/manage/categories"
      top={form}
      refresh={refresh}
      columns={[["name", "Name"], ["description", "Description"], ["status", "Status"], ["listings", "Listings"]]}
      actions={[
        { label: "Rename", run: (row) => { const name = window.prompt("New name", row.name); return name ? api(`/manage/categories/${row._id}`, "PATCH", { name }) : Promise.reject(new Error("Cancelled")); } },
        { label: "Edit details", run: (row) => {
          const description = window.prompt("Description", row.description === "-" ? "" : row.description);
          if (description === null) return Promise.reject(new Error("Cancelled"));
          const image = window.prompt("Image link (https://...). Leave empty to keep the default photo.", "");
          if (image === null) return Promise.reject(new Error("Cancelled"));
          return api(`/manage/categories/${row._id}`, "PATCH", { description, ...(image && { image }) });
        } },
        { label: "Show or hide", run: (row) => api(`/manage/categories/${row._id}`, "PATCH", { toggle: true }) },
        { label: "Delete", confirm: "Delete this category?", run: (row) => api(`/manage/categories/${row._id}`, "DELETE") },
      ]}
    />
  );
};

export default CategoriesPage;
