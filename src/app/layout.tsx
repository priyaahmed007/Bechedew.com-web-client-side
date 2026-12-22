import ChatWidget from "@/components/assistant/chat-widget";
import type { Metadata } from "next";
import { Toaster } from "sonner";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource/hind-siliguri/400.css";
import "@fontsource/hind-siliguri/500.css";
import "@fontsource/hind-siliguri/600.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bechedaw.com | Buy and sell pre-owned goods",
  description: "A community marketplace for pre-owned goods in Bangladesh.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Toaster richColors position="top-right" />
        <ChatWidget />
      </body>
    </html>
  );
}
