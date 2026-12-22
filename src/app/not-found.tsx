import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="px-4 py-28 text-center">
      <h1 className="text-5xl font-extrabold">Page not found</h1>
      <p className="mt-4 text-lg text-muted">This page may have moved, or the link is wrong.</p>
      <Button asChild className="mt-8"><Link href="/">Return to homepage</Link></Button>
    </div>
  );
}
