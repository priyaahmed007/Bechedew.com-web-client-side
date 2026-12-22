"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Message { role: "user" | "model"; text: string }

// Turns /listings/<id> in the answer into a real link
const withLinks = (text: string) =>
  text.split(/(\/listings\/[a-f0-9]{24})/).map((part, index) =>
    part.startsWith("/listings/") ? <Link key={index} href={part} className="underline">View listing</Link> : part,
  );

const ChatWidget = () => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "model", text: "Hi! Tell me what you want to buy, for example: a used phone under 30000 in Dhaka." },
  ]);
  const end = useRef<HTMLDivElement>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const text = String(new FormData(form).get("text")).trim();
    if (!text || loading) return;
    const next: Message[] = [...messages, { role: "user", text }];
    setMessages(next);
    setLoading(true);
    form.reset();
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/assistant`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(1) }),
      });
      const data = await res.json();
      setMessages([...next, { role: "model", text: res.ok ? data.reply : data.message }]);
    } catch {
      setMessages([...next, { role: "model", text: "I could not connect. Please try again." }]);
    } finally {
      setLoading(false);
      setTimeout(() => end.current?.scrollIntoView({ behavior: "smooth" }), 50);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open && (
        <div className="mb-3 flex h-[28rem] w-[calc(100vw-2rem)] max-w-sm flex-col rounded-2xl border border-line bg-white shadow-xl">
          <p className="rounded-t-2xl bg-ink px-4 py-3 font-bold text-white">Bechedaw Assistant</p>
          <div className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
            {messages.map((message, index) => (
              <p key={index} className={message.role === "user" ? "ml-8 whitespace-pre-wrap rounded-xl bg-marigold p-3" : "mr-8 whitespace-pre-wrap rounded-xl bg-mist p-3"}>
                {withLinks(message.text)}
              </p>
            ))}
            {loading && <p className="mr-8 rounded-xl bg-mist p-3 text-muted">Thinking...</p>}
            <div ref={end} />
          </div>
          <form onSubmit={handleSubmit} className="flex gap-2 border-t border-line p-3">
            <input name="text" required maxLength={500} aria-label="Message" placeholder="Ask about products" className="h-10 flex-1 rounded-lg border border-line px-3" />
            <Button type="submit" size="sm" disabled={loading}>Send</Button>
          </form>
        </div>
      )}
      <Button onClick={() => setOpen(!open)} aria-label={open ? "Close assistant" : "Open assistant"} className="ml-auto flex size-14 rounded-full p-0">
        {open ? <X /> : <MessageCircle />}
      </Button>
    </div>
  );
};

export default ChatWidget;
