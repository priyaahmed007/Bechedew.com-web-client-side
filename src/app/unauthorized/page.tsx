import Link from "next/link";
import { Button } from "@/components/ui/button";

const UnauthorizedPage = () => (
  <div className="px-4 py-28 text-center">
    <h1 className="text-4xl font-bold">You cannot open this page</h1>
    <p className="mt-4 text-muted">Log in with an account that has access.</p>
    <div className="mt-8 flex justify-center gap-3">
      <Button asChild><Link href="/login">Login</Link></Button>
      <Button asChild variant="outline"><Link href="/">Return to homepage</Link></Button>
    </div>
  </div>
);

export default UnauthorizedPage;
