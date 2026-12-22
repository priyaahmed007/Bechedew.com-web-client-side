"use client";

import ManageTable from "@/components/dashboard/manage-table";

const PaymentsPage = () => (
  <ManageTable
    title="Payment history"
    path="/account/payments"
    columns={[["transaction", "Transaction ID"], ["listing", "Listing"], ["amount", "Amount"], ["role", "Type"], ["status", "Status"]]}
  />
);

export default PaymentsPage;
