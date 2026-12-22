"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

const ErrorPage = ({ reset }: { reset: () => void }) => (
  <div className="px-4 py-24 text-center">
    <h1 className="text-4xl font-bold">This page could not load</h1>
    <div className="mt-6 flex justify-center gap-3">
      <Button onClick={reset}>Try again</Button>
      <Button asChild variant="outline"><Link href="/">Return to homepage</Link></Button>
    </div>
  </div>
);

export default ErrorPage;
