// client/src/app/login/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

const field = "mt-1 h-11 w-full rounded-lg border border-line px-3";

const demos = [
  ["Admin", "admin@bechedaw.com", "Admin123"],
  ["Approved Seller", "seller@bechedaw.com", "Seller123"],
  ["Pending Seller", "pending@bechedaw.com", "Seller123"],
  ["Buyer", "buyer@bechedaw.com", "Buyer123"],
  ["Banned User", "banned@bechedaw.com", "Buyer123"],
];

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function login(email: string, password: string) {
    setLoading(true);
    const { error } = await authClient.signIn.email({ email, password });
    setLoading(false);
    if (error) return toast.error(error.message || "Email or password is incorrect.");
    toast.success("You are logged in.");
    router.push("/");
    router.refresh();
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    login(String(form.get("email")), String(form.get("password")));
  }

  return (
    <div className="bg-mist px-4 py-14">
      <div className="mx-auto grid max-w-5xl items-start gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-line bg-white p-6 sm:p-8">
          <h2 className="text-2xl font-bold">Try a demo account</h2>
          <p className="mt-1 text-muted">Choose an account to see how it works.</p>
          <div className="mt-4 grid gap-3">
            {demos.map(([role, email, password]) => (
              <button key={email} type="button" disabled={loading} onClick={() => login(email, password)}
                className="block w-full cursor-pointer rounded-lg border border-line p-3 text-left hover:border-ink hover:bg-mist disabled:opacity-50">
                <span className="block font-semibold">{role}</span>
                <span className="text-sm text-muted">{email} / {password}</span>
              </button>
            ))}
          </div>
        </section>

        <form onSubmit={handleSubmit} className="rounded-2xl border border-line bg-white p-6 sm:p-8">
          <h1 className="text-4xl font-bold">Login</h1>
          <label className="mt-6 block font-semibold">Email
            <input name="email" type="email" required autoComplete="email" className={field} />
          </label>
          <label className="mt-4 block font-semibold">Password
            <input name="password" type="password" required autoComplete="current-password" className={field} />
          </label>
          <Button type="submit" className="mt-6 w-full" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </Button>
          <p className="mt-4 text-center">New here? <Link href="/register" className="font-semibold text-leaf underline">Create an account</Link></p>
        </form>
      </div>
    </div>
  );
}
