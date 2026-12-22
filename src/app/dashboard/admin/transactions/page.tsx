"use client";

import ManageTable from "@/components/dashboard/manage-table";

const TransactionsPage = () => (
  <ManageTable
    title="Transactions"
    path="/manage/transactions"
    columns={[["transaction", "Transaction ID"], ["order", "Order"], ["buyer", "Buyer"], ["seller", "Seller"], ["amount", "Amount"], ["method", "Method"], ["status", "Status"]]}
  />
);

export default TransactionsPage;
