import Link from "next/link";
import { Button } from "@/components/ui/button";

export function SellCta() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16">
      <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-leaf p-8 text-white md:flex-row md:items-center md:p-12">
        <div>
          <h2 className="text-3xl font-bold sm:text-4xl">Something sitting unused at home?</h2>
          <p className="mt-2 text-lg text-white/90">Apply as a seller and list it once you are approved.</p>
        </div>
        <Button asChild variant="accent"><Link href="/register">Start Selling</Link></Button>
      </div>
    </section>
  );
}
