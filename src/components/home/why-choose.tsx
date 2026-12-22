import { BadgeCheck, ClipboardCheck, CreditCard, MessageCircle, Star } from "lucide-react";

const benefits = [
  { title: "Verified Sellers", text: "An admin approves every seller before they can list.", Icon: BadgeCheck },
  { title: "Moderated Listings", text: "Each listing is reviewed before it goes public.", Icon: ClipboardCheck },
  { title: "Secure Payments", text: "Online payment through SSLCommerz, checked on our server.", Icon: CreditCard },
  { title: "Community Reviews", text: "Ratings come from buyers with delivered orders.", Icon: Star },
  { title: "AI Shopping Assistant", text: "Describe what you need and get matching listings.", Icon: MessageCircle },
];

export function WhyChoose() {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-[1fr_2fr]">
      <h2 className="text-4xl font-bold">Why choose Bechedaw.com?</h2>
      <ul className="divide-y divide-line border-y border-line">
        {benefits.map(({ title, text, Icon }) => (
          <li key={title} className="flex items-center gap-5 py-5">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-marigold"><Icon className="size-6" aria-hidden="true" /></span>
            <div>
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
