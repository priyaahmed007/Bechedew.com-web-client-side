"use client";

import { Heart } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

const WishlistButton = ({ id }: { id: string }) => {
  const { data: session } = authClient.useSession();

  const handleClick = async () => {
    if (!session) return toast.error("Please log in to save items");
    try {
      const { saved } = await api(`/account/wishlist/${id}`, "POST");
      toast.success(saved ? "Saved to wishlist" : "Removed from wishlist");
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  return <Button variant="outline" onClick={handleClick}><Heart className="mr-2 size-4" />Wishlist</Button>;
};

export default WishlistButton;
