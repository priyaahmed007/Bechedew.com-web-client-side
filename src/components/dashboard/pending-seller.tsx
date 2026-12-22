import Link from "next/link";
import { Button } from "@/components/ui/button";

const PendingSeller = ({ status }: { status?: string }) => (
  <div className="max-w-lg rounded-2xl border border-line bg-white p-8">
    <h1 className="text-3xl font-bold">{status === "rejected" ? "Seller application rejected" : "Waiting for approval"}</h1>
    <p className="mt-3 text-muted">
      {status === "rejected"
        ? "An admin rejected your seller account. You can still buy on Bechedaw.com. Contact support@bechedaw.com if you think this is a mistake."
        : "An admin is reviewing your seller account. You will get a notification when it is approved. Until then you can browse and buy."}
    </p>
    <div className="mt-6 flex gap-3">
      <Button asChild><Link href="/listings">Explore Listings</Link></Button>
      <Button asChild variant="outline"><Link href="/dashboard/notifications">Notifications</Link></Button>
    </div>
  </div>
);

export default PendingSeller;
