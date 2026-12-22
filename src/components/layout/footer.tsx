"use client";

import Link from "next/link";
import { toast } from "sonner";
import { Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "./logo";

const columns = [
  { title: "Explore", links: [["Home", "/"], ["Browse Listings", "/listings"], ["Categories", "/categories"], ["Start Selling", "/register"]] },
  { title: "Company", links: [["About Us", "/about"], ["Contact", "/contact"], ["Terms", "/terms"]] },
];

const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-white/80">A community marketplace for pre-owned things that still have plenty of life left.</p>
          <p className="mt-4 flex items-center gap-2"><MapPin className="size-4" /> Dhaka, Bangladesh</p>
          <a href="mailto:support@bechedaw.com" className="mt-2 flex items-center gap-2 hover:text-marigold"><Mail className="size-4" /> support@bechedaw.com</a>
          <div className="mt-4 flex gap-4">
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X" className="hover:text-marigold"><XIcon /></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-marigold">Facebook</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-marigold">Instagram</a>
          </div>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="text-lg font-bold">{column.title}</h2>
            <ul className="mt-4 space-y-2">
              {column.links.map(([label, href]) => (
                <li key={label}><Link href={href} className="text-white/80 hover:text-marigold">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h2 className="text-lg font-bold">Newsletter</h2>
          <p className="mt-4 text-white/80">Get fresh finds in your inbox.</p>
          <form
            className="mt-3 flex gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              event.currentTarget.reset();
              toast.info("The newsletter is a preview. Your email was not saved.");
            }}
          >
            <input type="email" required aria-label="Email address" placeholder="you@example.com" className="h-11 w-full min-w-0 rounded-lg bg-white px-3 text-ink" />
            <Button type="submit" variant="accent">Subscribe</Button>
          </form>
        </div>
      </div>
      <p className="border-t border-white/15 py-5 text-center text-white/70">© {new Date().getFullYear()} Bechedaw.com. All rights reserved.</p>
    </footer>
  );
}
