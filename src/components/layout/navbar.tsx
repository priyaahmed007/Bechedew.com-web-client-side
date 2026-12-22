"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { logout, menuItems, ProfileMenu } from "./profile-menu";
import { Logo } from "./logo";
import { SearchForm } from "./search-form";

const links = [
  { href: "/", label: "Home" },
  { href: "/listings", label: "Browse Listings" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = links.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      onClick={() => setOpen(false)}
      aria-current={pathname === link.href ? "page" : undefined}
      className={cn(
        "border-b-2 py-2 font-medium hover:border-marigold",
        pathname === link.href ? "border-marigold" : "border-transparent",
      )}
    >
      {link.label}
    </Link>
  ));

  const { data: session } = authClient.useSession();
  const role = session?.user.role;

  const guestButtons = (
    <>
      <Button asChild variant="ghost"><Link href="/login" onClick={() => setOpen(false)}>Login</Link></Button>
      <Button asChild><Link href="/register" onClick={() => setOpen(false)}>Register</Link></Button>
    </>
  );

  const mobileAccount = session ? (
    <>
      {menuItems(role).map(([label, href]) => (
        <Link key={href} href={href} onClick={() => setOpen(false)} className="py-2 font-medium">{label}</Link>
      ))}
      <Button onClick={logout}>Logout</Button>
    </>
  ) : (
    <div className="flex gap-2 pt-2">{guestButtons}</div>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="mx-auto flex h-18 max-w-7xl items-center gap-6 px-4">
        <Logo />
        <SearchForm className="hidden max-w-md flex-1 md:flex" />
        <div className="ml-auto hidden gap-2 lg:flex">
          {session ? <ProfileMenu name={session.user.name} image={session.user.image} role={role} /> : guestButtons}
        </div>
        <Button
          variant="ghost" size="icon" className="ml-auto lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      <nav className="mx-auto hidden max-w-7xl gap-7 px-4 lg:flex">{navLinks}</nav>
      {open && (
        <div className="flex flex-col gap-2 border-t border-line px-4 py-4 lg:hidden">
          <SearchForm className="md:hidden" />
          {navLinks}
          {mobileAccount}
        </div>
      )}
    </header>
  );
}
