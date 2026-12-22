"use client";

import { Button } from "@/components/ui/button";

const field = "mt-1 w-full rounded-lg border border-line px-3 py-2";

const ContactPage = () => {
  // Opens the visitor's own email app with the message filled in
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    window.location.href = `mailto:support@bechedaw.com?subject=${encodeURIComponent(String(form.get("subject")))}&body=${encodeURIComponent(String(form.get("message")))}`;
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto my-12 max-w-xl space-y-4 rounded-2xl border border-line p-6">
      <h1 className="text-4xl font-bold">Contact us</h1>
      <p className="text-muted">Dhaka, Bangladesh. Email support@bechedaw.com</p>
      <label className="block">Subject<input name="subject" required className={field} /></label>
      <label className="block">Message<textarea name="message" required rows={5} className={field} /></label>
      <Button type="submit" className="w-full">Write email</Button>
    </form>
  );
};

export default ContactPage;
