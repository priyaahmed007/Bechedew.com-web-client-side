"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

export const menuItems = (role?: string) => {
  const items: [string, string][] = [["Dashboard", "/dashboard"]];
  if (role === "seller") items.push(["My Listings", "/dashboard/seller/listings"]);
  if (role === "user") items.push(["My Orders", "/dashboard/user/orders"]);
  if (role === "seller") items.push(["My Orders", "/dashboard/seller/purchases"]);
  if (role === "user") items.push(["Become a Seller", "/dashboard/user/become-seller"]);
  items.push(["Profile Settings", role === "admin" ? "/dashboard/profile" : `/dashboard/${role}/profile`]);
  return items;
};

export const logout = async () => {
  await authClient.signOut();
  window.location.assign("/");
};

export const ProfileMenu = ({ name, image, role }: { name: string; image?: string | null; role?: string }) => {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (event: MouseEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !box.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  return (
    <div ref={box} className="relative">
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Account menu" className="flex size-11 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-marigold bg-mist font-bold">
        {image ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={image} alt={name} className="size-full object-cover" /> : name.charAt(0).toUpperCase()}
      </button>
      {open && (
        <div className="absolute right-0 top-13 z-50 w-56 rounded-xl border border-line bg-white p-2 shadow-xl">
          <p className="truncate px-3 py-2 font-bold">{name}</p>
          {menuItems(role).map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 hover:bg-mist">{label}</Link>
          ))}
          <button onClick={logout} className="block w-full cursor-pointer rounded-lg px-3 py-2 text-left hover:bg-mist">Logout</button>
        </div>
      )}
    </div>
  );
};
