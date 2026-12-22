// client/src/app/register/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShoppingBag, Store } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { uploadImage } from "@/lib/upload";
import { cn } from "@/lib/utils";

const options = [
  { value: "buy", title: "Open a buyer account", text: "Shop, save and review.", Icon: ShoppingBag },
  { value: "sell", title: "Open a seller account", text: "Sell after admin approval.", Icon: Store },
] as const;

const field = "mt-1 h-11 w-full rounded-lg border border-line px-3";

export default function RegisterPage() {
  const router = useRouter();
  const [accountType, setAccountType] = useState<"buy" | "sell">("buy");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const password = String(form.get("password"));
    const file = form.get("image") as File;

    if (!/(?=.*[a-z])(?=.*[A-Z]).{6,}/.test(password)) {
      return toast.error("Password needs 6 or more characters with an uppercase and a lowercase letter.");
    }

    setLoading(true);
    try {
      // The profile image is optional
      const image = file && file.size > 0 ? await uploadImage(file) : undefined;
      const { error } = await authClient.signUp.email({
        name: String(form.get("name")).trim(),
        email: String(form.get("email")),
        password,
        image,
        accountType,
        ...(accountType === "sell" && {
          businessName: String(form.get("businessName")).trim(),
          businessDescription: String(form.get("businessDescription")).trim(),
        }),
      });
      if (error) throw new Error(error.message);
      toast.success(
        accountType === "sell"
          ? "Account created. Your seller status is pending."
          : "Account created. Welcome to Bechedaw.com!",
      );
      router.push("/");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not create the account.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-mist px-4 py-14">
      <form onSubmit={handleSubmit} className="mx-auto max-w-xl rounded-2xl border border-line bg-white p-6 sm:p-10">
        <h1 className="text-4xl font-bold">Create your account</h1>

        <fieldset className="mt-6 grid gap-3 sm:grid-cols-2">
          <legend className="sr-only">Account type</legend>
          {options.map(({ value, title, text, Icon }) => (
            <label key={value} className={cn(
              "cursor-pointer rounded-xl border-2 p-4 has-focus-visible:outline-3 has-focus-visible:outline-leaf",
              accountType === value ? "border-ink bg-marigold" : "border-line",
            )}>
              <input type="radio" name="accountType" value={value} className="sr-only"
                checked={accountType === value} onChange={() => setAccountType(value)} />
              <Icon className="size-7" aria-hidden="true" />
              <span className="mt-2 block font-display text-lg font-bold">{title}</span>
              <span className="block text-sm">{text}</span>
            </label>
          ))}
        </fieldset>

        <label className="mt-5 block font-semibold">Name
          <input name="name" required minLength={2} autoComplete="name" className={field} />
        </label>
        <label className="mt-4 block font-semibold">Email
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
        <label className="mt-4 block font-semibold">Password
          <input name="password" type="password" required minLength={6} autoComplete="new-password" className={field} />
          <span className="text-sm font-normal text-muted">6 or more characters, with A–Z and a–z.</span>
        </label>
        {accountType === "sell" && (
          <>
            <label className="mt-4 block font-semibold">Business name
              <input name="businessName" required minLength={2} className={field} />
            </label>
            <label className="mt-4 block font-semibold">Business description
              <textarea name="businessDescription" required rows={3} className={`${field} h-auto py-2`} />
            </label>
          </>
        )}
        <label className="mt-4 block font-semibold">Profile image (optional)
          <input name="image" type="file" accept="image/*" className="mt-1 block w-full font-normal" />
        </label>

        <Button type="submit" className="mt-6 w-full" disabled={loading}>
          {loading ? "Creating account..." : "Create account"}
        </Button>
        <p className="mt-4 text-center">Already have an account? <Link href="/login" className="font-semibold text-leaf underline">Login</Link></p>
      </form>
    </div>
  );
}
