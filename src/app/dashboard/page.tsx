"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const DashboardPage = () => {
  const { data: session } = authClient.useSession();
  const router = useRouter();

  useEffect(() => {
    if (session) router.replace(`/dashboard/${session.user.role === "admin" || session.user.role === "seller" ? session.user.role : "user"}`);
  }, [session, router]);

  return <p className="p-10">Opening your dashboard...</p>;
};

export default DashboardPage;
