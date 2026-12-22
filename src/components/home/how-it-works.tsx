import { PackageCheck, ShieldCheck, Tags, UserPlus } from "lucide-react";

const steps = [
  { title: "Create your account", text: "Join as a buyer or a seller.", Icon: UserPlus },
  { title: "List or browse", text: "Post your product or search for one.", Icon: Tags },
  { title: "Pay securely", text: "Complete your payment online.", Icon: ShieldCheck },
  { title: "Receive and review", text: "Get your product and rate the seller.", Icon: PackageCheck },
];

export function HowItWorks() {
  return (
    <section className="bg-mist">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-4xl font-bold">How Bechedaw.com works</h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ title, text, Icon }, index) => (
            <li key={title} className="border-t-4 border-ink pt-5">
              <div className="flex items-center justify-between">
                <span className="font-display text-5xl font-extrabold text-leaf">{index + 1}</span>
                <Icon className="size-8" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-xl font-bold">{title}</h3>
              <p className="mt-1 text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
