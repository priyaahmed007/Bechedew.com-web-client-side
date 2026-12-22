"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";

const ReviewForm = ({ orderId, onDone }: { orderId: string; onDone: () => void }) => {
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      await api("/account/reviews", "POST", { orderId, rating: Number(form.get("rating")), comment: form.get("comment") });
      toast.success("Review saved");
      onDone();
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-wrap gap-2">
      <select name="rating" aria-label="Rating" className="h-9 rounded-lg border border-line px-2">
        {[5, 4, 3, 2, 1].map((value) => <option key={value} value={value}>{value} stars</option>)}
      </select>
      <input name="comment" required maxLength={500} aria-label="Comment" placeholder="How was it?" className="h-9 flex-1 rounded-lg border border-line px-3" />
      <Button type="submit" size="sm">Leave a review</Button>
    </form>
  );
};

export default ReviewForm;
