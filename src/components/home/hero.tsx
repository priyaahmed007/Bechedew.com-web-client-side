"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Armchair, BookOpen, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";

const tags = [
  { name: "Phones", note: "Ready for a new pocket", Icon: Smartphone, color: "bg-marigold text-ink", drop: "h-10", tilt: -5 },
  { name: "Furniture", note: "Room for one more home", Icon: Armchair, color: "bg-leaf text-white", drop: "h-24", tilt: 3 },
  { name: "Books", note: "Another reader is waiting", Icon: BookOpen, color: "bg-white text-ink", drop: "h-16", tilt: -2 },
];

export function Hero() {
  return (
    <section className="overflow-hidden bg-mist">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-2">
        <div className="self-center py-14 lg:py-20">
          <h1 className="text-5xl font-extrabold leading-[1.02] sm:text-7xl">Sell what you&apos;ve outgrown. Find what you need.</h1>
          <p className="mt-6 max-w-lg text-xl text-muted">
            Buy and sell pre-owned goods with approved sellers, checked listings and secure online payment.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="accent"><Link href="/register">Start Selling</Link></Button>
            <Button asChild variant="outline"><Link href="/listings">Explore Listings</Link></Button>
          </div>
        </div>

        {/* Price tags hanging from a line */}
        <div className="relative flex items-start justify-center gap-3 border-t-4 border-ink pb-14 sm:gap-6">
          {tags.map(({ name, note, Icon, color, drop, tilt }, index) => (
            <motion.div
              key={name}
              className="flex w-1/3 max-w-44 origin-top flex-col items-center"
              initial={{ rotate: tilt * 3 }}
              animate={{ rotate: tilt }}
              whileHover={{ rotate: -tilt }}
              transition={{ type: "spring", stiffness: 60, damping: 6, delay: index * 0.1 }}
            >
              <span className={`w-0.5 bg-ink ${drop}`} />
              <Link href={`/listings?category=${name}`} className="block w-full drop-shadow-lg">
                <div className={`tag flex aspect-[2/3] flex-col items-center px-3 pt-4 text-center ${color}`}>
                  <span className="tag-hole" />
                  <Icon className="my-auto size-14 sm:size-20" strokeWidth={1.4} aria-hidden="true" />
                  <span className="font-display text-lg font-bold sm:text-2xl">{name}</span>
                  <span className="mb-4 mt-1 hidden text-sm sm:block">{note}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
