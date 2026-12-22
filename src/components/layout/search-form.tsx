import Form from "next/form";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export function SearchForm({ className }: { className?: string }) {
  return (
    <Form action="/listings" className={cn("flex items-center rounded-lg border border-line bg-white pl-3", className)}>
      <Search className="size-4 shrink-0 text-muted" aria-hidden="true" />
      <input
        name="search"
        type="search"
        aria-label="Search products"
        placeholder="Search phones, books, sofas"
        className="h-11 w-full min-w-0 bg-transparent px-3 outline-none focus-visible:outline-2"
      />
      <button type="submit" className="mr-1 h-9 cursor-pointer rounded-md bg-ink px-4 font-semibold text-white hover:bg-leaf">
        Search
      </button>
    </Form>
  );
}
