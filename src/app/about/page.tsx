import Link from "next/link";
import { Button } from "@/components/ui/button";

const points = [
  ["Checked sellers", "An admin approves each seller before they can post."],
  ["Checked listings", "Every new or edited listing is reviewed before it goes public."],
  ["Online payment", "Payments go through SSLCommerz and are verified on our server."],
];

const AboutPage = () => (
  <div className="mx-auto max-w-3xl px-4 py-14">
    <h1 className="text-4xl font-bold">About Bechedaw.com</h1>
    <p className="mt-4 text-lg text-muted">
      Bechedaw.com is a community marketplace for pre-owned goods. It gives buyers and sellers one organised place instead of scattered social media groups.
    </p>
    {points.map(([title, text]) => (
      <div key={title} className="mt-6 border-t-4 border-ink pt-4">
        <h2 className="text-2xl font-bold">{title}</h2>
        <p className="mt-1 text-muted">{text}</p>
      </div>
    ))}
    <Button asChild className="mt-8"><Link href="/listings">Explore Listings</Link></Button>
  </div>
);

export default AboutPage;
