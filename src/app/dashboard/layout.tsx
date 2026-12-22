"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import PendingSeller from "@/components/dashboard/pending-seller";
import { logout } from "@/components/layout/profile-menu";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const links = {
  user: [["Overview", "/dashboard/user"], ["My Orders", "/dashboard/user/orders"], ["Become a Seller", "/dashboard/user/become-seller"], ["My Reviews", "/dashboard/user/reviews"], ["Payments", "/dashboard/payments"], ["Wishlist", "/dashboard/wishlist"], ["Notifications", "/dashboard/notifications"], ["Profile", "/dashboard/user/profile"]],
  seller: [["Overview", "/dashboard/seller"], ["My Listings", "/dashboard/seller/listings"], ["My Sales", "/dashboard/seller/sales"], ["My Purchases", "/dashboard/seller/purchases"], ["Payments", "/dashboard/payments"], ["Wishlist", "/dashboard/wishlist"], ["Notifications", "/dashboard/notifications"], ["Profile", "/dashboard/seller/profile"]],
  admin: [["Overview", "/dashboard/admin"], ["Approvals", "/dashboard/admin/approvals"], ["Users", "/dashboard/admin/users"], ["Sellers", "/dashboard/admin/sellers"], ["Listings", "/dashboard/admin/listings"], ["Categories", "/dashboard/admin/categories"], ["Orders", "/dashboard/admin/orders"], ["Transactions", "/dashboard/admin/transactions"], ["Reviews", "/dashboard/admin/reviews"], ["Profile", "/dashboard/profile"]],
};

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();
  const pathname = usePathname();
  const role = (session?.user.role ?? "user") as keyof typeof links;

  useEffect(() => {
    if (!isPending && !session) router.replace("/login");
  }, [isPending, session, router]);

  // Block admin and seller pages for the wrong role
  const blocked = Boolean(session) && ((pathname.startsWith("/dashboard/admin") && role !== "admin") || (pathname.startsWith("/dashboard/seller") && role !== "seller"));
  useEffect(() => {
    if (blocked) router.replace("/unauthorized");
  }, [blocked, router]);

  const sellerStatus = (session?.user as { sellerStatus?: string } | undefined)?.sellerStatus;
  const pending = role === "seller" && sellerStatus !== "approved" && pathname.startsWith("/dashboard/seller") && !pathname.endsWith("/purchases") && !pathname.endsWith("/profile");

  if (!session || blocked) return <p className="p-20 text-center">Loading...</p>;

  const { user } = session;

  return (
    <div className="w-full">
      {/* Dashboard header with the profile section */}
      <div className="flex flex-wrap items-center gap-3 border-b border-line bg-mist px-4 py-3 lg:px-8">
        {user.image ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={user.image} alt="" className="size-11 rounded-full border-2 border-marigold object-cover" /> : (
          <span className="grid size-11 place-items-center rounded-full border-2 border-marigold bg-white font-bold">{user.name.charAt(0).toUpperCase()}</span>
        )}
        <div className="mr-auto">
          <p className="font-bold leading-tight">{user.name}</p>
          <p className="text-sm capitalize text-muted">{role} dashboard</p>
        </div>
        <Button asChild variant="ghost" size="sm"><Link href="/dashboard/notifications">Notifications</Link></Button>
        <Button variant="outline" size="sm" onClick={logout}>Logout</Button>
      </div>
      <div className="grid gap-6 px-4 py-8 md:grid-cols-[14rem_1fr] lg:px-8">
        <nav className="flex gap-2 overflow-x-auto md:flex-col" aria-label="Dashboard">
          {links[role].map(([label, href]) => (
            <Link key={href} href={href} className={cn("whitespace-nowrap rounded-lg px-4 py-2 hover:bg-mist", pathname === href && "bg-ink text-white hover:bg-ink")}>{label}</Link>
          ))}
        </nav>
        <main className="min-w-0">{pending ? <PendingSeller status={sellerStatus} /> : children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
