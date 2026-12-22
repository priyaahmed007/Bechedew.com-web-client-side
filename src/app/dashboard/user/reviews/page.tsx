"use client";

import ManageTable from "@/components/dashboard/manage-table";

const MyReviewsPage = () => (
  <ManageTable
    title="My reviews"
    path="/account/my-reviews"
    columns={[["listing", "Listing"], ["rating", "Rating"], ["comment", "Comment"], ["date", "Date"]]}
  />
);

export default MyReviewsPage;
