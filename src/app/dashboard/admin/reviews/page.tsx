"use client";

import ManageTable from "@/components/dashboard/manage-table";
import { api } from "@/lib/api";

const ReviewsPage = () => (
  <ManageTable
    title="Manage reviews"
    path="/manage/reviews"
    columns={[["reviewer", "Reviewer"], ["rating", "Rating"], ["comment", "Comment"], ["date", "Date"]]}
    actions={[{ label: "Remove", confirm: "Remove this review?", run: (row) => api(`/manage/reviews/${row._id}`, "DELETE") }]}
  />
);

export default ReviewsPage;
